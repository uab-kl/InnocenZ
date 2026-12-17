import { describe, expect, it, vi } from 'vitest';

vi.mock('@/db/index.js', () => ({ db: {} }));
vi.mock('@/util/logger.js', () => ({
  logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
}));

import type { Request, Response } from 'express';
import type { UserType } from '@/features/user/user.model';
import { refuseViewOnlyMutations } from '@/graphql/view-only.plugin';
import { refuseViewOnlyWrites } from '@/middlewares/view-only';
import { resolveApiSessionUser } from './session-guard';
import { mayBeViewed, mayViewAs } from './view-as';
import { viewAsHandler, type ViewAsDeps } from './view-as.controller';

const VIEWER = '11111111-1111-4111-8111-111111111111';
const OWNER = '22222222-2222-4222-8222-222222222222';
const names = (...roleNames: string[]) =>
  roleNames.map((roleName) => ({ roleName }));
const person = (id: string, over: Partial<UserType> = {}) =>
  ({
    id,
    username: 'Vivian Tan',
    email: 'v@example.test',
    status: 'active',
    ...over,
  }) as UserType;

function answer() {
  const res = { status: vi.fn(), json: vi.fn() } as unknown as Response;
  vi.mocked(res.status).mockReturnValue(res);
  return res;
}

function ask(
  over: Partial<ViewAsDeps> & {
    roles?: Record<string, string[]>;
    body?: unknown;
  } = {},
) {
  const roles = over.roles ?? {
    [VIEWER]: ['admin', 'Viewer'],
    [OWNER]: ['Owner'],
  };
  const deps: ViewAsDeps = {
    userById: vi.fn(async (id) => person(id)),
    rolesOf: vi.fn(async (ids: string[]) =>
      ids.flatMap((userId) =>
        (roles[userId] ?? []).map((roleName) => ({ userId, roleName })),
      ),
    ),
    orgBlock: vi.fn(async () => null),
    record: vi.fn(async () => undefined),
    passFor: vi.fn(() => ({ token: 'the-pass', expiresAt: 1 })),
    ...over,
  };
  const req = {
    user: person(VIEWER),
    body: over.body ?? { userId: OWNER },
  } as Request;
  return { deps, req, res: answer(), run: viewAsHandler(deps) };
}

describe('who may look, and at whom', () => {
  it('lets only an admin that is itself view only look', () => {
    expect(mayViewAs(names('admin', 'Viewer'))).toBe(true);
    expect(mayViewAs(names('admin'))).toBe(false);
    expect(mayViewAs(names('Viewer'))).toBe(false);
    expect(mayViewAs(names('Owner', 'Viewer'))).toBe(false);
    expect(mayViewAs([])).toBe(false);
  });
  it('never opens an admin account', () => {
    expect(mayBeViewed(names('Owner', 'pr'))).toBe(true);
    expect(mayBeViewed(names('Owner', 'Admin '))).toBe(false);
  });
});

describe('POST /auth/view-as', () => {
  it('records the look first, then gives the pass', async () => {
    const order: string[] = [];
    const { req, res, run, deps } = ask({
      record: vi.fn(async () => void order.push('record')),
      passFor: vi.fn(() => {
        order.push('pass');
        return { token: 'the-pass', expiresAt: 99 };
      }),
    });
    await run(req, res);
    expect(order).toEqual(['record', 'pass']);
    expect(deps.record).toHaveBeenCalledWith(req, {
      id: OWNER,
      name: 'Vivian Tan',
    });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(vi.mocked(res.json).mock.calls[0][0].data).toEqual({
      accessToken: 'the-pass',
      expiredAt: 99,
      name: 'Vivian Tan',
    });
  });

  it('gives no pass when the look cannot be recorded', async () => {
    const { req, res, run, deps } = ask({
      record: vi.fn(async () => {
        throw new Error('database away');
      }),
    });
    await run(req, res);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(deps.passFor).not.toHaveBeenCalled();
  });

  it.each([
    [
      'a full admin',
      { roles: { [VIEWER]: ['admin'], [OWNER]: ['Owner'] } },
      403,
    ],
    [
      'an agency owner',
      { roles: { [VIEWER]: ['Owner'], [OWNER]: ['Owner'] } },
      403,
    ],
    [
      'looking at an admin',
      { roles: { [VIEWER]: ['admin', 'Viewer'], [OWNER]: ['admin'] } },
      403,
    ],
    ['no account', { userById: vi.fn(async () => null) }, 404],
    [
      'a disabled account',
      {
        userById: vi.fn(async (id: string) =>
          person(id, { status: 'inactive' }),
        ),
      },
      409,
    ],
    [
      'a suspended organisation',
      { orgBlock: vi.fn(async () => 'Your agency is inactive.') },
      409,
    ],
    ['a bad id', { body: { userId: 'x' } }, 400],
  ])('refuses %s, with no record and no pass', async (_name, over, status) => {
    const { req, res, run, deps } = ask(over);
    await run(req, res);
    expect(res.status).toHaveBeenCalledWith(status);
    expect(deps.record).not.toHaveBeenCalled();
    expect(deps.passFor).not.toHaveBeenCalled();
  });
});

describe('using the pass', () => {
  const session = {
    user: person(OWNER),
    issuedAt: new Date(),
    isRefresh: false,
    viewedBy: VIEWER,
  };
  const orgBlock = async () => null;

  it('is the person being looked at, while the admin may still look', async () => {
    const viewAsStillAllowed = vi.fn(async () => true);
    const sessions = {
      getSessionByToken: async () => session,
      viewAsStillAllowed,
    };
    expect((await resolveApiSessionUser('t', { sessions, orgBlock }))?.id).toBe(
      OWNER,
    );
    expect(viewAsStillAllowed).toHaveBeenCalledWith({
      by: VIEWER,
      user: OWNER,
      issuedAt: session.issuedAt,
    });
  });

  it('is nobody once the admin may not look, or when nothing can check it', async () => {
    const refused = {
      getSessionByToken: async () => session,
      viewAsStillAllowed: async () => false,
    };
    expect(
      await resolveApiSessionUser('t', { sessions: refused, orgBlock }),
    ).toBeNull();
    const unchecked = { getSessionByToken: async () => session };
    expect(
      await resolveApiSessionUser('t', { sessions: unchecked, orgBlock }),
    ).toBeNull();
  });

  it('cannot change anything, though the person it names could', async () => {
    const guard = refuseViewOnlyWrites({
      userIdOf: async () => OWNER,
      rolesOf: async () => names('Owner'),
      isPass: () => true,
    });
    const send = async (method: string, path: string) => {
      const res = answer();
      const next = vi.fn();
      const req = {
        method,
        path,
        header: () => 'Bearer pass',
      } as unknown as Request;
      await guard(req, res, next);
      return next.mock.calls.length
        ? 'through'
        : vi.mocked(res.status).mock.calls[0][0];
    };
    expect(await send('GET', '/agency')).toBe('through');
    // A download that marks the batch as paid out is a change, whatever its verb.
    expect(await send('GET', '/payout-batch/b1/export.csv')).toBe(403);
    expect(await send('HEAD', '/Payout-Batch/b1/Export.csv/')).toBe(403);
    expect(await send('GET', '/payout-batch/b1')).toBe('through');
    for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) {
      expect(await send(method, '/shift')).toBe(403);
    }
  });

  it('cannot send a GraphQL mutation either, but may ask', async () => {
    const listener = await refuseViewOnlyMutations().requestDidStart?.(
      {} as never,
    );
    const contextValue = { userRoles: names('Owner'), isPass: true };
    const op = (operation: string) =>
      listener?.didResolveOperation?.({
        operation: { operation },
        contextValue,
      } as never);
    await expect(op('mutation')).rejects.toThrow(/only view/);
    await expect(op('query')).resolves.toBeUndefined();
  });
});
