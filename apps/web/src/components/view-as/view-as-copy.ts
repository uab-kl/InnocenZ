import { loadLocale, type PortalLocale } from "@/lib/portal-i18n/locale-prefs";

/**
 * The few words of a "View as" tab. Kept out of the portal translations: the bar
 * sits in the root of every page, and that file is far too big to load there.
 */
const COPY = {
	en: {
		lookingAs: "Looking as {name}",
		lookOnly: "Look only",
		close: "Close",
		opening: "Opening the screen…",
		overTitle: "This view has ended",
		overBody:
			"Close this tab. To look again, press View as in the admin website.",
		closeTab: "Close this tab",
		failedTitle: "This screen could not open",
		failedBody:
			"Close this tab and press View as again. If it happens again, this account has no website to show.",
	},
	zh: {
		lookingAs: "正在查看 {name} 的画面",
		lookOnly: "仅可查看",
		close: "关闭",
		opening: "正在打开画面…",
		overTitle: "查看已结束",
		overBody:
			"请关闭此标签页。如需再次查看，请在管理网站按「以此人身份查看」。",
		closeTab: "关闭此标签页",
		failedTitle: "无法打开此画面",
		failedBody:
			"请关闭此标签页，再按一次「以此人身份查看」。如果仍然不行，表示此账户没有可显示的网站。",
	},
} satisfies Record<PortalLocale, Record<string, string>>;

export function viewAsCopy() {
	return COPY[loadLocale()];
}
