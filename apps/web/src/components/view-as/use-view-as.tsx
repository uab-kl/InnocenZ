import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/rbac";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import { requestViewAs } from "@/lib/auth/view-as-api";
import { leaveViewAsStart } from "@/lib/auth/view-as-tab";
import { useAuth } from "@/lib/auth-context";
import { toMutationError } from "@/lib/mutation-error";
import { usePortalLocale } from "@/lib/portal-i18n/context";
import { fill } from "@/lib/portal-i18n/fill";
import { localizeHref } from "@/paraglide/runtime";
import { fetchAgencyTeamMembers } from "@/services/agency";
import { fetchOutletTeamMembers } from "@/services/outlet";

/** Where the PR app's own web build is served (apps/web/Dockerfile). */
export const PR_APP_PATH = "/pr-app/";

export type ViewAsTarget = {
	userId: string;
	name: string;
	/** A PR has no website: her screen is the phone app. */
	app: "portal" | "pr";
	/** Which organisation to open, for somebody who works at two. */
	org?: { kind: "agency" | "outlet"; id: string };
};

/**
 * "View as": opens one person's screen in a new tab, to look and nothing else.
 * Only an admin that is itself view only is offered it, and the server holds the
 * same rule (backend `features/auth/view-as.ts`).
 */
export function useViewAs() {
	const { t } = usePortalLocale();
	const { logout } = useAuth();
	const { user } = useCurrentUser();
	const roles = (user?.roles ?? []).map((role) => role.trim().toLowerCase());
	const canViewAs = roles.includes("admin") && roles.includes("viewer");

	const [target, setTarget] = useState<ViewAsTarget | null>(null);
	/** Outlives the close, or the dialog animates out talking about nobody. */
	const [shown, setShown] = useState<ViewAsTarget | null>(null);
	const [busy, setBusy] = useState(false);

	const askViewAs = (next: ViewAsTarget) => {
		setShown(next);
		setTarget(next);
	};

	/** An organisation has no screen of its own: its owner's is the one to open. */
	const askViewAsOwner = async (org: {
		kind: "agency" | "outlet";
		id: string;
	}) => {
		const params = { orgId: org.id, status: "active", pageSize: 100 };
		try {
			const members =
				org.kind === "agency"
					? (await fetchAgencyTeamMembers(params, logout)).data
					: (await fetchOutletTeamMembers(params, logout)).data;
			const owner = members.find((member) => member.subRole === "owner");
			if (!owner) {
				toast.error(t.admin.viewAsNoOwner);
				return;
			}
			askViewAs({
				userId: owner.userId,
				name: owner.username || t.adminUsers.thisAccount,
				app: "portal",
				org,
			});
		} catch (err) {
			toast.error(
				toMutationError(err, t.admin.viewAsFailed)?.message ??
					t.admin.viewAsFailed,
			);
		}
	};

	const open = async () => {
		if (!target || busy) return;
		// Opened inside the click: a tab opened after the answer is a pop-up, and
		// browsers block those.
		const tab = window.open("about:blank", "_blank");
		if (!tab) {
			toast.error(t.admin.viewAsBlocked);
			return;
		}
		setBusy(true);
		try {
			const pass = await requestViewAs(target.userId, logout);
			if (target.app === "pr") {
				tab.sessionStorage.clear();
				// The keys the PR app keeps its own session under, in its own tab.
				tab.sessionStorage.setItem("iz-pr-token", pass.accessToken);
				tab.sessionStorage.setItem(
					"iz-pr-token-expires-at",
					String(pass.expiredAt),
				);
				tab.sessionStorage.setItem("iz-pr-view-as", pass.name);
				tab.location.replace(PR_APP_PATH);
			} else {
				leaveViewAsStart(tab.sessionStorage, {
					accessToken: pass.accessToken,
					name: pass.name,
					expiresAt: pass.expiredAt,
					org: target.org,
				});
				tab.location.replace(localizeHref("/view-as"));
			}
			setTarget(null);
		} catch (err) {
			tab.close();
			setTarget(null);
			// The server's own sentence says which rule refused it.
			toast.error(
				toMutationError(err, t.admin.viewAsFailed)?.message ??
					t.admin.viewAsFailed,
			);
		} finally {
			setBusy(false);
		}
	};

	const viewAsDialog = (
		<ConfirmDialog
			open={target !== null}
			onOpenChange={(next) => {
				if (!next) setTarget(null);
			}}
			title={fill(t.admin.viewAsTitle, { name: shown?.name ?? "" })}
			description={fill(t.admin.viewAsBody, { name: shown?.name ?? "" })}
			confirmLabel={t.admin.viewAsOpen}
			confirmVariant="default"
			isPending={busy}
			onConfirm={() => void open()}
		/>
	);

	return { canViewAs, askViewAs, askViewAsOwner, viewAsDialog };
}
