import jwt, { JwtPayload } from 'jsonwebtoken';
import { UserTokenInfo } from './jwt.model.js';
import { logger } from '@/util/logger.js';
import { env } from '@/env';
import { VIEW_AS_MINUTES } from '@/features/auth/view-as.js';

interface TokenPayload extends JwtPayload, UserTokenInfo {
  /**
   * WHICH KIND OF TOKEN THIS IS.
   *
   * 🔴 Added because there was no way to tell. Both generators signed the
   * IDENTICAL payload with the same key, and `verifyToken` checks signature,
   * algorithm and expiry — nothing else — so a REFRESH token was accepted
   * everywhere an access token was. Proved live against a running server:
   * `GET /auth/me` answered 200 for a refresh token. The web app keeps that
   * value in `localStorage` under `refresh_token`, so the short access-token
   * life bought nothing: whoever read that key held 7 days of full API access.
   *
   * ⚠️ OPTIONAL, and an ABSENT type means ACCESS. Every token already issued
   * carries no `type`, and refusing those would sign out the entire platform on
   * deploy. Only an explicit `'refresh'` is turned away.
   */
  type?: 'access' | 'refresh';
  /**
   * A "view as" pass: `user` is whose screen it is, `by` is who is looking. Such
   * a token carries NO login name, so it opens nothing except through
   * `AuthRepository.getSessionByToken`. Rules: features/auth/view-as.ts.
   */
  viewAs?: { user: string; by: string };
}

class JwtControllerClass {
  private privateKey: string;
  private publicKey: string;

  constructor() {
    this.privateKey = env.JWT_PRIVATE_KEY.replace(/\\n/g, '\n');
    this.publicKey = env.JWT_PUBLIC_KEY.replace(/\\n/g, '\n');

    if (!this.privateKey || !this.publicKey) {
      logger.warn('[JwtController] JWT keys not properly configured');
    }
  }

  generateAccessToken(userTokenInfo: UserTokenInfo): string {
    if (!this.privateKey) {
      throw new Error('Private key is not defined in environment variables');
    }

    return jwt.sign({ ...userTokenInfo, type: 'access' }, this.privateKey, {
      algorithm: env.JWT_ALGORITHM as jwt.Algorithm,
      expiresIn:
        env.JWT_ACCESS_TOKEN_EXPIRATION as jwt.SignOptions['expiresIn'],
    });
  }

  generateRefreshToken(userTokenInfo: UserTokenInfo): string {
    if (!this.privateKey) {
      throw new Error('Private key is not defined in environment variables');
    }

    return jwt.sign({ ...userTokenInfo, type: 'refresh' }, this.privateKey, {
      algorithm: env.JWT_ALGORITHM as jwt.Algorithm,
      expiresIn:
        env.JWT_REFRESH_TOKEN_EXPIRATION as jwt.SignOptions['expiresIn'],
    });
  }

  /** A pass to look at somebody's screen. Short, and with no refresh token. */
  generateViewAsToken(
    user: string,
    by: string,
  ): { token: string; expiresAt: number } {
    if (!this.privateKey) {
      throw new Error('Private key is not defined in environment variables');
    }
    const token = jwt.sign(
      { type: 'access', viewAs: { user, by } },
      this.privateKey,
      {
        algorithm: env.JWT_ALGORITHM as jwt.Algorithm,
        expiresIn: VIEW_AS_MINUTES * 60,
      },
    );
    return { token, expiresAt: (this.verifyToken(token).exp ?? 0) * 1000 };
  }

  verifyToken(token: string): TokenPayload {
    if (!this.publicKey) {
      throw new Error('Public key is not defined in environment variables');
    }

    return jwt.verify(token, this.publicKey, {
      algorithms: [env.JWT_ALGORITHM as jwt.Algorithm],
    }) as TokenPayload;
  }
}

/**
 * May this token be spent on an ordinary request?
 *
 * A refresh token may not — it buys a new access token at `/auth/refresh` and
 * nothing else. An UNTYPED token may, because every token minted before the
 * `type` claim existed is untyped and those sessions have to keep working.
 */
export function isRefreshToken(
  payload: { type?: string } | null | undefined,
): boolean {
  return payload?.type === 'refresh';
}

/**
 * Does this token SAY it is a "view as" pass? Read without checking the
 * signature, because it is only ever used to refuse: a forged or expired pass
 * must be refused a change just as a good one is.
 */
export function isViewAsToken(token: string): boolean {
  const payload = jwt.decode(token);
  return typeof payload === 'object' && payload !== null && 'viewAs' in payload;
}

export { JwtControllerClass };
