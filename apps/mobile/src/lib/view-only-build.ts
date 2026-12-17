/**
 * THE LOOK-ONLY WEB BUILD (17 Dec 2026).
 *
 * innocenz.net serves this app as a web page at /pr-app/ for one purpose: a
 * view-only admin presses "View as" on a PR and sees her app as she sees it
 * (backend `features/auth/view-as.ts`). PRs use the phone app and nothing else,
 * so that build has NO sign-in and no sign-up screen: without the pass the
 * admin's tab leaves in this tab's storage there is nothing to open.
 *
 * Off in the phone app and in an ordinary web run. Set by apps/web/Dockerfile.
 */
import { Platform } from 'react-native';

export const VIEW_ONLY_BUILD =
  Platform.OS === 'web' && process.env.EXPO_PUBLIC_VIEW_ONLY === '1';

/**
 * NOTHING OUTLIVES THE TAB. The app keeps a few things in localStorage (signed
 * vouchers, the open shift, phone settings) under keys that name no person, which
 * is right on her own phone. Here one browser looks at many PRs, so the next one
 * would show the last one's. In this build localStorage IS the tab's storage.
 * Runs on import, so this file is the first import of index.js.
 */
if (VIEW_ONLY_BUILD) {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get: () =>
      (globalThis as unknown as { sessionStorage: unknown }).sessionStorage,
  });
}

/** Whose app this is, as the admin website named her. */
export function viewedPrName(): string | null {
  try {
    return (
      (
        globalThis as {
          sessionStorage?: { getItem(key: string): string | null };
        }
      ).sessionStorage?.getItem('iz-pr-view-as') ?? null
    );
  } catch {
    return null;
  }
}
