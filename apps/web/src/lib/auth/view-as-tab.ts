/**
 * THIS TAB IS LOOKING AT SOMEBODY ELSE'S SCREEN ("View as", 17 Dec 2026).
 *
 * A view-only admin opens an agency, an outlet or a PR's app in a NEW TAB, with
 * a pass the server gives for ten minutes and refuses every change for. The
 * server holds those rules (backend `features/auth/view-as.ts`). What this file
 * holds is the other half: the tab must keep the pass to itself.
 *
 * Every session value in this app is kept per tab, with localStorage as the seed
 * for the next new tab. A pass written to that seed would hand the admin's next
 * tab somebody else's identity, so a looking tab neither writes the seed nor
 * reads it: see `auth-storage.ts` and `tab-scoped-storage.ts`.
 *
 * Imports nothing, so both of those can use it.
 */
const PASS_KEY = "iz-view-as";
const START_KEY = "iz-view-as-start";

/** Who this tab is looking as, and when the pass ends (ms epoch). */
export interface ViewAsPass {
	name: string;
	expiresAt: number;
}

/** What the admin's tab leaves in the new tab for /view-as to open. */
export interface ViewAsStart extends ViewAsPass {
	accessToken: string;
	org?: { kind: "agency" | "outlet"; id: string };
}

function tab(): Storage | null {
	try {
		return typeof window === "undefined" ? null : window.sessionStorage;
	} catch {
		return null;
	}
}

function read<T extends ViewAsPass>(key: string): T | null {
	try {
		const raw = tab()?.getItem(key);
		const value = raw ? (JSON.parse(raw) as Partial<T>) : null;
		return typeof value?.name === "string" &&
			typeof value.expiresAt === "number"
			? (value as T)
			: null;
	} catch {
		return null;
	}
}

export function readViewAsPass(): ViewAsPass | null {
	return read<ViewAsPass>(PASS_KEY);
}

export function isViewAsTab(): boolean {
	return tab()?.getItem(PASS_KEY) != null;
}

/** From here on nothing this tab stores leaves it. */
export function markViewAsTab(pass: ViewAsPass): void {
	tab()?.setItem(
		PASS_KEY,
		JSON.stringify({ name: pass.name, expiresAt: pass.expiresAt }),
	);
}

/** An ordinary sign-in in this tab makes it an ordinary tab again. */
export function leaveViewAsTab(): void {
	tab()?.removeItem(PASS_KEY);
}

/** Written by the admin's tab into the NEW tab's own storage, never into a URL. */
export function leaveViewAsStart(target: Storage, start: ViewAsStart): void {
	// A new tab starts with a copy of the opener's session. None of it belongs here.
	target.clear();
	// Marked at once, not when the page has loaded: any code that reads a token
	// before that would copy the admin's own session out of the shared seed.
	target.setItem(
		PASS_KEY,
		JSON.stringify({ name: start.name, expiresAt: start.expiresAt }),
	);
	target.setItem(START_KEY, JSON.stringify(start));
}

/** Read once: a reload of /view-as must not open an old pass again. */
export function takeViewAsStart(): ViewAsStart | null {
	const start = read<ViewAsStart>(START_KEY);
	tab()?.removeItem(START_KEY);
	return start && typeof start.accessToken === "string" ? start : null;
}
