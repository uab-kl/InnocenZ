/**
 * VIEW-ONLY ACCOUNTS (16 Dec 2026).
 *
 * An account holding the role "Viewer" sees what its OTHER roles may read, and
 * the server refuses every change it sends, whatever the screen shows. "Viewer"
 * wins over every role beside it, `admin` included: the admin portal needs
 * `admin` to open at all, and admin alone can change everything.
 *
 * WHY: the UAB support desk needs an account that can only look, to take a
 * screenshot of a record as proof for a ticket. `Director` is not it: that role
 * exists for agency and outlet only, and may still change its own password.
 *
 * It sits in FRONT of the whole v1 router, so a new route is refused for a
 * Viewer until it is added to VIEWER_POSTS on purpose. GraphQL is a second door
 * beside v1, closed by `refuseViewOnlyMutations` (graphql/view-only.plugin.ts).
 */
import type { NextFunction, Request, Response } from 'express';

/** The role's name on `main.role`. Any portal, or none. */
export const VIEW_ONLY_ROLE = 'Viewer';

export const VIEW_ONLY_MESSAGE =
  'This account can only view. Changes are not allowed.';

/**
 * The only changes a Viewer may send: opening and renewing its own session, and
 * asking for a pass to look at somebody's screen (features/auth/view-as.ts).
 */
export const VIEWER_POSTS: ReadonlySet<string> = new Set([
  '/auth/login',
  '/auth/refresh',
  '/auth/view-as',
]);

const READS: ReadonlySet<string> = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * GETs that CHANGE something, so a Viewer may not call them. Downloading a payout
 * batch marks it exported and its items sent, after which it cannot be cancelled.
 * Add a GET here when it writes as the person asking.
 */
const READS_THAT_WRITE: ReadonlyArray<RegExp> = [
  /^\/payout-batch\/[^/]+\/export\.csv$/,
];

export function isViewOnly(
  roles: ReadonlyArray<{ roleName: string | null }>,
): boolean {
  return roles.some(
    (role) =>
      role.roleName?.trim().toLowerCase() === VIEW_ONLY_ROLE.toLowerCase(),
  );
}

/** `path` as the v1 router sees it. Express matches any case and a trailing slash. */
export function viewerMayCall(method: string, path: string): boolean {
  const plain = path.toLowerCase().replace(/\/+$/, '');
  if (READS.has(method)) {
    return !READS_THAT_WRITE.some((route) => route.test(plain));
  }
  return method === 'POST' && VIEWER_POSTS.has(plain);
}

export type ViewOnlyDeps = {
  /** Who a token belongs to, or null (the route itself then refuses it). */
  userIdOf: (token: string) => Promise<string | null>;
  rolesOf: (
    userId: string,
  ) => Promise<ReadonlyArray<{ roleName: string | null }>>;
  /**
   * Is this a "view as" pass? It carries the OTHER person, whose roles may well
   * allow a change, so it is refused for what it is and not for who it names.
   */
  isPass: (token: string) => boolean;
};

export function refuseViewOnlyWrites(deps: ViewOnlyDeps) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (viewerMayCall(req.method, req.path)) return next();
    // Read exactly as authenticateJWT reads it, or the two could disagree.
    const token = req.header('Authorization')?.split(' ')[1];
    if (!token) return next();
    let viewOnly: boolean;
    try {
      viewOnly = deps.isPass(token);
      if (!viewOnly) {
        const userId = await deps.userIdOf(token);
        viewOnly = userId !== null && isViewOnly(await deps.rolesOf(userId));
      }
    } catch (error) {
      // Not knowing is not a yes: the change does not go through.
      return next(error);
    }
    if (!viewOnly) return next();
    return res
      .status(403)
      .json({ success: false, message: VIEW_ONLY_MESSAGE, data: null });
  };
}
