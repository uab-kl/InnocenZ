/**
 * VIEW AS (17 Dec 2026): a view-only admin opens an agency, an outlet or a PR's
 * app exactly as that person sees it.
 *
 * WHY: an admin account holds no membership, so it can open no agency and no
 * outlet, and a PR's app shows a PR only her own data. When a client reports a
 * problem on one of those screens, support could not see the screen.
 *
 * WHAT IT IS: a PASS, not a sign-in. `POST /auth/view-as` gives a token that
 * names two accounts, whose screen it is and who is looking. Everything it must
 * never be is enforced on the server, on every request:
 *
 *  • LOOK ONLY. Any change sent with a pass is refused in front of the v1 router
 *    (middlewares/view-only.ts) and in GraphQL (graphql/view-only.plugin.ts),
 *    whatever roles the person being looked at holds.
 *  • SHORT. It dies after VIEW_AS_MINUTES and has no refresh token.
 *  • ONLY FOR A VIEW-ONLY ADMIN, and never ONTO an admin. Both are read again
 *    from the database each time the pass is used (`viewAsStillAllowed`), so
 *    disabling the viewer, or taking a role back, ends every open pass.
 *  • RECORDED. The audit row is written BEFORE the pass is given; no record, no
 *    pass.
 *
 * The token carries no login name on purpose: code that does not know about
 * passes looks an account up by `loginMethod`, finds none, and refuses it.
 */
import { isViewOnly } from '@/middlewares/view-only.js';

export const VIEW_AS_MINUTES = 10;

export type RoleName = { roleName: string | null };

function holdsAdmin(roles: ReadonlyArray<RoleName>): boolean {
  return roles.some((role) => role.roleName?.trim().toLowerCase() === 'admin');
}

/** Only an admin that can itself only look. A full admin has no use for a pass. */
export function mayViewAs(roles: ReadonlyArray<RoleName>): boolean {
  return holdsAdmin(roles) && isViewOnly(roles);
}

/** Anyone but an admin: a pass must never open the admin console of somebody else. */
export function mayBeViewed(roles: ReadonlyArray<RoleName>): boolean {
  return !holdsAdmin(roles);
}
