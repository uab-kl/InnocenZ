import type { Request, Response } from 'express';
import { z } from 'zod';
import { Error as Messages } from '@/error/index.js';
import type { UserType } from '@/features/user/user.model.js';
import { logger } from '@/util/logger.js';
import { mayBeViewed, mayViewAs, VIEW_AS_MINUTES } from './view-as.js';

const ViewAsBody = z.object({ userId: z.string().uuid() });

export type ViewAsDeps = {
  userById: (id: string) => Promise<UserType | null>;
  rolesOf: (
    userIds: string[],
  ) => Promise<ReadonlyArray<{ userId: string; roleName: string | null }>>;
  /** Why this account's organisation cannot be opened, or null. */
  orgBlock: (userId: string) => Promise<string | null>;
  /** Writes the audit row. A throw here means no pass is given. */
  record: (req: Request, target: { id: string; name: string }) => Promise<void>;
  passFor: (
    target: string,
    viewer: string,
  ) => { token: string; expiresAt: number };
};

/** The name a person is known by on screen, never a phone number. */
export function viewedName(user: UserType): string {
  return user.username?.trim() || user.email?.trim() || 'this account';
}

export function viewAsHandler(deps: ViewAsDeps) {
  const refuse = (res: Response, status: number, message: string) =>
    res.status(status).json({ success: false, message, data: null });

  return async (req: Request, res: Response) => {
    try {
      const viewer = req.user;
      if (!viewer) return refuse(res, 401, Messages.UNAUTHORIZED);

      const body = ViewAsBody.safeParse(req.body);
      if (!body.success)
        return refuse(res, 400, 'Choose whose screen to open.');
      const { userId } = body.data;

      const roles = await deps.rolesOf([viewer.id, userId]);
      if (!mayViewAs(roles.filter((role) => role.userId === viewer.id))) {
        return refuse(
          res,
          403,
          'Only a view-only admin can look as somebody else.',
        );
      }
      const target = await deps.userById(userId);
      if (!target) return refuse(res, 404, 'This account does not exist.');
      if (!mayBeViewed(roles.filter((role) => role.userId === userId))) {
        return refuse(res, 403, 'An admin account cannot be opened this way.');
      }
      // The same two rules a sign-in must pass: the pass would be refused at its
      // first request anyway, and here the admin can be told why.
      if (target.status !== 'active') {
        return refuse(
          res,
          409,
          'This account is not active, so it has no screen to show.',
        );
      }
      const blocked = await deps.orgBlock(userId);
      if (blocked) return refuse(res, 409, blocked);

      const name = viewedName(target);
      await deps.record(req, { id: target.id, name });
      const pass = deps.passFor(target.id, viewer.id);
      return res.status(200).json({
        success: true,
        message: `You can look for ${VIEW_AS_MINUTES} minutes.`,
        data: { accessToken: pass.token, expiredAt: pass.expiresAt, name },
      });
    } catch (error) {
      logger.error('[viewAs] Error:', {
        error: error instanceof Error ? error.message : String(error),
      });
      return refuse(res, 500, Messages.INTERNAL_SERVER_ERROR);
    }
  };
}
