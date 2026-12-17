import { useRouterState } from "@tanstack/react-router";
import { Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { clearAuthTokens } from "@/lib/auth/auth-storage";
import {
	isViewAsTab,
	readViewAsPass,
	type ViewAsPass,
} from "@/lib/auth/view-as-tab";
import { hardNavigate } from "@/lib/hard-navigate";
import { fill } from "@/lib/portal-i18n/fill";
import { viewAsCopy } from "./view-as-copy";

/** "9:05" until the pass ends. */
export function timeLeft(expiresAt: number, now: number): string {
	const seconds = Math.max(0, Math.ceil((expiresAt - now) / 1000));
	return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** Ends the look in this tab. The browser closes only a tab a page opened. */
export function endViewAs(): void {
	if (isViewAsTab()) clearAuthTokens();
	window.close();
	hardNavigate("/view-as");
}

/**
 * The bar of a "View as" tab, on every page of it: whose screen this is, that
 * nothing can be changed, and how long is left. Like the bar Stripe shows while
 * you look at a dashboard as somebody else.
 */
export function ViewAsBar() {
	const path = useRouterState({ select: (s) => s.location.pathname });
	const [pass, setPass] = useState<ViewAsPass | null>(null);
	const [now, setNow] = useState(() => Date.now());

	// sessionStorage does not exist on the server, so the bar appears after the
	// page does. `path` re-reads it on the way from /view-as into the portal.
	// biome-ignore lint/correctness/useExhaustiveDependencies: see above
	useEffect(() => setPass(readViewAsPass()), [path]);

	useEffect(() => {
		if (!pass) return;
		const tick = window.setInterval(() => setNow(Date.now()), 1000);
		return () => window.clearInterval(tick);
	}, [pass]);

	const over = pass !== null && now >= pass.expiresAt;
	const onEndPage = path.endsWith("/view-as");
	useEffect(() => {
		if (!over || onEndPage) return;
		clearAuthTokens();
		hardNavigate("/view-as");
	}, [over, onEndPage]);

	if (!pass || onEndPage) return null;
	const copy = viewAsCopy();
	return (
		<aside
			data-view-as-bar
			aria-label={copy.lookOnly}
			className="fixed bottom-3 left-1/2 z-[80] flex w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-amber-300/60 bg-amber-100 py-1.5 pr-1.5 pl-4 text-amber-950 text-sm shadow-lg"
		>
			<Eye aria-hidden className="h-4 w-4 shrink-0" />
			<span className="min-w-0 truncate font-semibold">
				{/* On a phone the eye says "looking as"; the name is what must fit. */}
				<span className="sm:hidden">{pass.name}</span>
				<span className="max-sm:hidden">
					{fill(copy.lookingAs, { name: pass.name })}
				</span>
			</span>
			<span className="shrink-0 tabular-nums">
				<span className="max-sm:hidden">{copy.lookOnly} · </span>
				{timeLeft(pass.expiresAt, now)}
			</span>
			<button
				type="button"
				onClick={endViewAs}
				className="h-8 shrink-0 rounded-full bg-amber-950 px-3 font-medium text-amber-50 hover:bg-amber-900 focus-visible:outline-2 focus-visible:outline-amber-950 focus-visible:outline-offset-2"
			>
				{copy.close}
			</button>
		</aside>
	);
}
