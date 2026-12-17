import type { Request, Response } from 'express';
import { beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * `POST /auth/register` with `viewOnly`: an admin creates an admin who may only
 * look. Both roles are granted together, and any doubt creates NO account — a
 * full admin must never come out of a request for a view-only one.
 */
vi.mock('@/util/logger', () => ({
  logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
}));
vi.mock('@/util/password', () => ({
  hashPassword: vi.fn(async () => 'hashed'),
  comparePassword: vi.fn(),
}));
vi.mock('@/util/r2/user-folder', () => ({
  refreshUserFolder: vi.fn(async () => {}),
}));

import { AuthControllerClass } from './auth.controller';
import { SEEDED_PORTAL_ROLES, isSeededRole } from '@/types/rbac-constant';
import { isViewOnly } from '@/middlewares/view-only';

const ADMIN_ROLE = 'role-admin';
const VIEWER_ROLE = 'role-viewer';

function setup({ caller = ['admin'], viewerSeeded = true } = {}) {
  const authRepository = {
    getRolesForUserIds: vi.fn(async () =>
      caller.map((roleName) => ({ roleName })),
    ),
    getUserRoles: vi.fn(async () => caller.map((roleName) => ({ roleName }))),
    createUserWithRole: vi.fn(async (data: object) => ({
      id: 'new-user',
      ...data,
    })),
  };
  const userRepository = {
    getUserByLoginMethod: vi.fn(async () => null),
    isLoginValueTaken: vi.fn(async () => false),
  };
  const roleRepository = {
    getRoleById: vi.fn(async (id: string) =>
      id === ADMIN_ROLE ? { id, roleName: 'admin' } : { id, roleName: 'pr' },
    ),
    findByNameAndPortalCode: vi.fn(async (roleName: string) =>
      roleName === 'Viewer' && viewerSeeded
        ? { id: VIEWER_ROLE, roleName }
        : null,
    ),
  };
  const none = {} as never;
  const controller = new AuthControllerClass(
    authRepository as never,
    none,
    userRepository as never,
    { update: vi.fn(), getByUserId: vi.fn(async () => null) } as never,
    roleRepository as never,
    none,
    none,
    none,
    none,
    none,
    none,
    none,
    none,
    none,
  );
  return { controller, authRepository };
}

async function register(
  ctx: ReturnType<typeof setup>,
  body: object,
  userId = 'boss',
) {
  const res = {
    statusCode: 0,
    body: null as { message?: string } | null,
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(payload: never) {
      res.body = payload;
      return res;
    },
  };
  await ctx.controller.registerUser(
    {
      body: {
        username: 'Desk',
        email: 'desk@example.com',
        password: 'secret1',
        ...body,
      },
      user: userId ? { id: userId } : undefined,
    } as unknown as Request,
    res as unknown as Response,
  );
  return res;
}

const grants = (ctx: ReturnType<typeof setup>) =>
  ctx.authRepository.createUserWithRole.mock.calls.map((call) =>
    (call as unknown[]).slice(1),
  );

beforeEach(() => vi.clearAllMocks());

describe('POST /auth/register — a view-only admin', () => {
  it('grants admin and Viewer together', async () => {
    const ctx = setup();
    const res = await register(ctx, { roleId: ADMIN_ROLE, viewOnly: true });
    expect(res.statusCode).toBe(201);
    expect(grants(ctx)).toEqual([[ADMIN_ROLE, [VIEWER_ROLE]]]);
  });

  it('leaves an ordinary admin exactly as before', async () => {
    const ctx = setup();
    await register(ctx, { roleId: ADMIN_ROLE });
    expect(grants(ctx)).toEqual([[ADMIN_ROLE]]);
  });

  it('creates nothing when the Viewer role is missing', async () => {
    const ctx = setup({ viewerSeeded: false });
    const res = await register(ctx, { roleId: ADMIN_ROLE, viewOnly: true });
    expect(res.statusCode).toBe(500);
    expect(grants(ctx)).toEqual([]);
  });

  it('creates nothing for a role that is not admin, or a caller who is not', async () => {
    const other = setup();
    expect(
      (
        await register(other, {
          roleId: 'role-pr',
          phoneNum: '0123456789',
          viewOnly: true,
        })
      ).statusCode,
    ).toBe(400);
    const pr = setup({ caller: ['pr'] });
    expect(
      (
        await register(pr, {
          roleId: ADMIN_ROLE,
          phoneNum: '0123456789',
          viewOnly: true,
        })
      ).statusCode,
    ).toBe(400);
    expect([...grants(other), ...grants(pr)]).toEqual([]);
  });

  it('seeds the role the view-only rule looks for, so it cannot be renamed', () => {
    const viewer = SEEDED_PORTAL_ROLES.filter((role) => isViewOnly([role]));
    expect(viewer).toEqual([{ roleName: 'Viewer', portal: null }]);
    expect(isSeededRole('viewer', null)).toBe(true);
  });
});
