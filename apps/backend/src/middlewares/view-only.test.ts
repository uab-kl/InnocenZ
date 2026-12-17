import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { ApolloServer } from '@apollo/server';
import express from 'express';
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import type { GraphQLContext } from '@/graphql/context';
import { refuseViewOnlyMutations } from '@/graphql/view-only.plugin';
import {
  isViewOnly,
  refuseViewOnlyWrites,
  VIEW_ONLY_MESSAGE,
  viewerMayCall,
} from './view-only';

/** A real Express tree: the guard in front, every route behind it. */
const changed = vi.fn();
let server: Server;
let base = '';

const ROLES: Record<string, string[]> = {
  viewer: ['admin', 'Viewer'],
  admin: ['admin'],
  agency: ['Owner'],
};

beforeAll(async () => {
  const v1 = express.Router();
  v1.use(
    refuseViewOnlyWrites({
      userIdOf: async (token) => {
        if (token === 'broken') throw new Error('database away');
        return token in ROLES ? token : null;
      },
      rolesOf: async (id) =>
        (ROLES[id] ?? []).map((roleName) => ({ roleName })),
      isPass: (token) => token.startsWith('pass-'),
    }),
  );
  v1.use((req, res) => {
    changed(req.method, req.path);
    res.json({ ok: true });
  });
  const app = express();
  app.use('/api/v1', v1);
  app.use(
    (
      _e: unknown,
      _q: express.Request,
      res: express.Response,
      _n: express.NextFunction,
    ) => {
      res.status(500).json({ ok: false });
    },
  );
  await new Promise<void>((done) => {
    server = app.listen(0, () => done());
  });
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/v1`;
});
afterAll(() => new Promise<void>((done) => server.close(() => done())));
beforeEach(() => changed.mockClear());

const call = (method: string, path: string, token?: string) =>
  fetch(base + path, {
    method,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

describe('a Viewer account', () => {
  it.each(['POST', 'PUT', 'PATCH', 'DELETE'])(
    'is refused %s, admin role or not',
    async (method) => {
      const res = await call(method, '/agency/1', 'viewer');
      expect(res.status).toBe(403);
      expect(await res.json()).toMatchObject({
        success: false,
        message: VIEW_ONLY_MESSAGE,
      });
      expect(changed).not.toHaveBeenCalled();
    },
  );

  it('cannot change its own account either', async () => {
    for (const path of [
      '/auth/password/change/start',
      '/auth/mfa/enroll',
      '/auth/contact-change/start',
    ]) {
      expect((await call('POST', path, 'viewer')).status).toBe(403);
    }
  });

  it('reads, signs in and renews its session', async () => {
    expect((await call('GET', '/agency', 'viewer')).status).toBe(200);
    expect((await call('POST', '/auth/login', 'viewer')).status).toBe(200);
    expect((await call('POST', '/Auth/Refresh/', 'viewer')).status).toBe(200);
  });
});

describe('everybody else', () => {
  it.each(['admin', 'agency', 'unknown-token'])(
    '%s passes to the route',
    async (token) => {
      expect((await call('POST', '/agency', token)).status).toBe(200);
    },
  );

  it('a caller with no token passes: sign-up, webhooks, the landing chat', async () => {
    expect((await call('POST', '/webhooks/whatsapp')).status).toBe(200);
  });

  it('a lookup that fails lets no change through', async () => {
    expect((await call('POST', '/agency', 'broken')).status).toBe(500);
    expect(changed).not.toHaveBeenCalled();
  });
});

describe('the rule itself', () => {
  it('knows the role in any case, and nothing close to it', () => {
    expect(isViewOnly([{ roleName: ' viewer ' }])).toBe(true);
    expect(
      isViewOnly([{ roleName: 'Viewer Manager' }, { roleName: null }]),
    ).toBe(false);
  });

  it('allows no path that only starts like login', () => {
    expect(viewerMayCall('POST', '/auth/login/x')).toBe(false);
    expect(viewerMayCall('DELETE', '/auth/login')).toBe(false);
  });
});

describe('GraphQL, the second door', () => {
  const wrote = vi.fn(() => true);
  const apollo = new ApolloServer<GraphQLContext>({
    typeDefs: 'type Query { a: Boolean } type Mutation { b: Boolean }',
    resolvers: { Query: { a: () => true }, Mutation: { b: wrote } },
    plugins: [refuseViewOnlyMutations()],
  });
  const run = async (query: string, roleNames: string[]) => {
    const contextValue = {
      userRoles: roleNames.map((roleName) => ({
        roleName,
        status: 'active',
        portalCode: null,
      })),
    } as unknown as GraphQLContext;
    const { body } = await apollo.executeOperation({ query }, { contextValue });
    return body.kind === 'single' ? body.singleResult : null;
  };

  it('refuses a Viewer every mutation before its resolver, and answers its queries', async () => {
    const refused = await run('mutation { b }', ['admin', 'Viewer']);
    expect(refused?.errors?.[0]?.message).toBe(VIEW_ONLY_MESSAGE);
    expect(wrote).not.toHaveBeenCalled();
    expect((await run('query { a }', ['admin', 'Viewer']))?.data).toEqual({
      a: true,
    });
  });

  it('leaves everybody else alone', async () => {
    expect((await run('mutation { b }', ['admin']))?.data).toEqual({ b: true });
  });
});
