import { createFileRoute } from "@tanstack/react-router";
import { EyeOff, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { endViewAs } from "@/components/view-as/view-as-bar";
import { viewAsCopy } from "@/components/view-as/view-as-copy";
import {
	clearAuthTokens,
	saveAccessToken,
	saveTokenExpiry,
} from "@/lib/auth/auth-storage";
import {
	defaultLandingPath,
	enterOrganisation,
} from "@/lib/auth/enter-organisation";
import { clearPortalCache } from "@/lib/auth/guards";
import { pickHomePortal } from "@/lib/auth/pick-home-portal";
import { fetchProfile } from "@/lib/auth/use-profile";
import {
	isViewAsTab,
	markViewAsTab,
	takeViewAsStart,
	type ViewAsStart,
} from "@/lib/auth/view-as-tab";

export const Route = createFileRoute("/view-as")({
	component: ViewAsPage,
	head: () => ({
		meta: [
			{ title: "View as | Innocenz" },
			{ name: "robots", content: "noindex" },
		],
	}),
});

/** Opens the portal the pass is for, the way a sign-in does. */
async function openScreen(start: ViewAsStart): Promise<void> {
	markViewAsTab(start);
	clearPortalCache();
	saveAccessToken(start.accessToken);
	saveTokenExpiry(start.expiresAt);
	const profile = await fetchProfile();
	const home = pickHomePortal(profile.portals, profile.roles);
	const kind = start.org?.kind ?? home;
	if (kind !== "agency" && kind !== "outlet") {
		throw new Error(`Nothing to open at ${defaultLandingPath(profile)}`);
	}
	const org =
		profile.organisations.find((o) => o.id === start.org?.id) ??
		profile.organisations.find((o) => o.kind === kind && o.enterable) ??
		null;
	await enterOrganisation(profile, org, kind);
}

/**
 * Where a "View as" tab starts, and where it ends. It starts only with the pass
 * the admin's tab left in this tab's storage; opened any other way, or reloaded,
 * it has nothing to show and says so.
 */
export function ViewAsPage() {
	const [state, setState] = useState<"opening" | "over" | "failed">("opening");

	useEffect(() => {
		const start = takeViewAsStart();
		if (!start) {
			// Opened by hand in an ordinary tab: that person's own session stays.
			if (isViewAsTab()) clearAuthTokens();
			setState("over");
			return;
		}
		openScreen(start).catch(() => {
			clearAuthTokens();
			setState("failed");
		});
	}, []);

	const copy = viewAsCopy();
	return (
		<main className="flex min-h-svh w-full flex-col items-center justify-center gap-4 px-6 text-center">
			{state === "opening" ? (
				<output className="flex items-center gap-2">
					<Loader2 aria-hidden className="h-5 w-5 animate-spin" />
					{copy.opening}
				</output>
			) : (
				<>
					<EyeOff aria-hidden className="h-8 w-8 text-muted-foreground" />
					<h1 className="font-semibold text-2xl">
						{state === "over" ? copy.overTitle : copy.failedTitle}
					</h1>
					<p className="max-w-md text-muted-foreground">
						{state === "over" ? copy.overBody : copy.failedBody}
					</p>
					<Button type="button" onClick={endViewAs}>
						{copy.closeTab}
					</Button>
				</>
			)}
		</main>
	);
}
