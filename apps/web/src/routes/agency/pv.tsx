import "@agency-portal/components/agency/agency-finance-design.css";
import {
	AgencyReceiptsPanel,
	receiptsInPayrollWeek,
} from "@agency-portal/components/agency/AgencyReceiptsPanel";
import { CancellationFeesPanel } from "@agency-portal/components/agency/CancellationFeesPanel";
import { DisputeQueuePanel } from "@agency-portal/components/agency/DisputeQueuePanel";
import { OvertimeQueuePanel } from "@agency-portal/components/agency/OvertimeQueuePanel";
import { PayrollVerifyPanel } from "@agency-portal/components/agency/PayrollVerifyPanel";
import { SectionHelp } from "@agency-portal/components/agency/SectionHelp";
import { UnchargedFeesPanel } from "@agency-portal/components/agency/UnchargedFeesPanel";
import { PvCardSummary } from "@agency-portal/components/iz/PvCardSummary";
import { PvSummaryView } from "@agency-portal/components/iz/PvSummaryView";
import { IzSheet } from "@agency-portal/components/iz/Sheet";
import { SignatureInkMark } from "@agency-portal/components/iz/SignatureInkMark";
import {
	formatRM,
	IzCard,
	IzCardTitle,
	IzKpiLabel,
	IzPageTitle,
	IzPill,
	IzSelect,
} from "@agency-portal/components/iz/ui";
import { PortalBackButton } from "@agency-portal/components/Nav";
import { OutletMobileFilters } from "@agency-portal/components/outlet/OutletMobileFilters";
import { OutletSection } from "@agency-portal/components/outlet/OutletSection";
import { NavAlertBadge } from "@agency-portal/components/portal/NavAlertBadge";
import { PrSignaturePad } from "@agency-portal/components/pr/PrSignaturePad";
import { useAgencyDisputes } from "@agency-portal/hooks/use-agency-disputes";
import {
	agencyLivePlanLabel,
	useAgencyLivePlan,
} from "@agency-portal/hooks/use-agency-live-plan";
import { useAgencySignerName } from "@agency-portal/hooks/use-agency-member-name";
import { useAgencyOvertime } from "@agency-portal/hooks/use-agency-overtime";
import { useAgencyPvDayReview } from "@agency-portal/hooks/use-agency-pv-day-review";
import {
	isBackedVoucherId,
	useAgencyPvDetailState,
	useAgencyPvs,
	useVoucherPayeeBank,
} from "@agency-portal/hooks/use-agency-pvs";
import { useAgencyReceipts } from "@agency-portal/hooks/use-agency-receipts";
import { useMySignature } from "@agency-portal/hooks/use-my-signature";
import { usePvIssuer } from "@agency-portal/hooks/use-pv-issuer";
import { useVoucherRoster } from "@agency-portal/hooks/use-voucher-roster";
import {
	agencySubscriptionBillingForWeeklyPv,
	ownedByAgency,
} from "@agency-portal/lib/agency-demo";
import {
	agencyPvStatusLabel,
	getAgencyManagedReceiptScans,
	receiptsForPv,
	resolvePvPrLabel,
	resolvePvPrName,
} from "@agency-portal/lib/agency-payroll";
import { agencySubRoleLabel } from "@agency-portal/lib/agency-rbac";
import {
	countPvsNeedingAction,
	countReceiptsNeedingAction,
	type PayrollWeekWork,
	payrollWeekWork,
	voucherIdsWithOpenDispute,
	weekHoldingWork,
} from "@agency-portal/lib/payroll-action-counts";
import {
	formatPayrollDay,
	formatPayrollWeekRange,
	listedWeekSpan,
	type PvLinesState,
	pvLinesReady,
	pvRefLabel,
	pvVoucherRef,
	withLinesStateNote,
	withReadableHeader,
	withReadableLines,
	withRowNumbersFromOne,
} from "@agency-portal/lib/payroll-display";
import type { MoneyKind } from "@agency-portal/lib/payroll-kind-day";
import { dayBelongsToWeekTab } from "@agency-portal/lib/payroll-week-scope";
import {
	DEMO_PV_ISSUED_WEEKS_AGO,
	demoPayrollWeekBoundsForWeeksAgo,
	downloadPvReceipt,
	getLatestPvIssuedMs,
	getPvNetTotal,
	PAYROLL_CYCLE,
	type PrPaymentVoucher,
	type PrPvRow,
	type PrPvStatus,
	type PrReceiptScan,
	pvStatusPillVariant,
	receiptEntryLoggedLabel,
	receiptEntryMethod,
	receiptEntryMethodLabel,
	receiptStatusLabel,
	reconcilePvTotals,
	sortPvsBySales,
} from "@agency-portal/lib/pr-demo";
import {
	disputeDaysRemaining,
	PV_WORKFLOW_STEPS,
	type PvEarningsBreakdown,
	pvBreakdownRows,
	pvWorkflowStepIndex,
	summarizePv,
} from "@agency-portal/lib/pv-breakdown";
import { pvMatchesSearch } from "@agency-portal/lib/pv-list-filters";
import {
	canEditDisputedLines,
	canResendToPr,
	canResolveDispute,
	canSendToPr,
} from "@agency-portal/lib/pv-money-actions";
import { pvPayoutBuckets } from "@agency-portal/lib/pv-payout-buckets";
import { downloadPvBreakdownCsv } from "@agency-portal/lib/pv-pdf";
import { voucherPayeeIc } from "@agency-portal/lib/pv-roster-pr";
import {
	type AgencyPvSortField,
	sortAgencyPvs,
} from "@agency-portal/lib/pv-table-sort";
import {
	buildAgencyPayee,
	formatPvSignStamp,
} from "@agency-portal/lib/pv-template";
import { useStore } from "@agency-portal/lib/store";
import { useAgencyCan } from "@agency-portal/lib/use-portal-can";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
	AlertTriangle,
	CheckCircle2,
	ChevronRight,
	Clock,
	FileText,
	Filter,
	Pencil,
	Receipt,
	Search,
	Send,
	Sheet,
	Shield,
	Wallet,
} from "lucide-react";
import {
	useCallback,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from "react";
import { useAuth } from "@/lib/auth-context";
import { toMutationError } from "@/lib/mutation-error";
import { usePortalLocale } from "@/lib/portal-i18n/context";
import { fill } from "@/lib/portal-i18n/fill";
import { portalRoleLabel } from "@/lib/portal-i18n/portal-role-label";
import type { PortalTranslations } from "@/lib/portal-i18n/translations";
import type { SortState } from "@/lib/table-sort-state";
import { createVoucherExportTicket } from "@/services/payment-voucher";

/**
 * The Sort choices in the payroll "Filter & sort" panel. Each names the
 * question it answers, in the reader's words, rather than a column and an
 * arrow — Issued is not a column on this page (the date sits inside the
 * PR / voucher cell), so a header click could not have offered it.
 */
const PV_SORT_OPTIONS: {
	key: string;
	sort: SortState<AgencyPvSortField>;
	label: (t: PortalTranslations) => string;
}[] = [
	{
		key: "issued-desc",
		sort: { field: "issued", direction: "desc" },
		label: (t) => t.payroll.sortIssuedNewest,
	},
	{
		key: "issued-asc",
		sort: { field: "issued", direction: "asc" },
		label: (t) => t.payroll.sortIssuedOldest,
	},
	{
		key: "pr-asc",
		sort: { field: "pr", direction: "asc" },
		label: (t) => t.payroll.sortPrAz,
	},
	{
		key: "net-desc",
		sort: { field: "net", direction: "desc" },
		label: (t) => t.payroll.sortNetHigh,
	},
	{
		key: "net-asc",
		sort: { field: "net", direction: "asc" },
		label: (t) => t.payroll.sortNetLow,
	},
];

export const Route = createFileRoute("/agency/pv")({
	component: AgencyPV,
	validateSearch: (
		search: Record<string, unknown>,
	): {
		status?: PvStatusFilter;
		pv?: string;
		tab?: PvSubTab;
		receipt?: string;
	} => {
		const status = search.status;
		const valid: PvStatusFilter[] = [
			"PENDING_REVIEW",
			"SENT",
			"SIGNED",
			"DISPUTED",
			"TO_PAY",
		];
		let statusFilter: PvStatusFilter | undefined;
		if (
			typeof status === "string" &&
			valid.includes(status as PvStatusFilter)
		) {
			statusFilter = status as PvStatusFilter;
		}
		const pv =
			typeof search.pv === "string" && search.pv.trim()
				? search.pv.trim()
				: undefined;
		/**
		 * A specific receipt to land on.
		 *
		 * `?tab=receipts` alone was not enough: the receipts list is scoped to the
		 * selected WEEK, so a link from the home page opened whichever week the
		 * page defaults to and showed a list the receipt was not in. The id lets
		 * the page pick the week that actually holds it.
		 */
		const receipt =
			typeof search.receipt === "string" && search.receipt.trim()
				? search.receipt.trim()
				: undefined;
		/**
		 * Which SUB-tab to open on.
		 *
		 * Needed because a dispute is its OWN row, keyed to a day and a component —
		 * it is not a voucher status. So a link from the agency home cannot aim at
		 * one with `?status=DISPUTED`: that filters the voucher list by a status the
		 * voucher does not hold and lands on "No vouchers match these filters" while
		 * the dispute sits one sub-tab away.
		 */
		const validTabs: PvSubTab[] = [
			"vouchers",
			"receipts",
			"disputes",
			"overtime",
		];
		const tab =
			typeof search.tab === "string" &&
			validTabs.includes(search.tab as PvSubTab)
				? (search.tab as PvSubTab)
				: undefined;
		return { status: statusFilter, pv, tab, receipt };
	},
});

function statusPill(status: PrPvStatus) {
	return pvStatusPillVariant(status);
}

/**
 * `PENDING_ANY` is the only value here that is not one status: it is
 * PENDING_REVIEW + SENT, the two ways a voucher can be unsigned. The payment
 * week splits on exactly that line — money that can move versus money that
 * cannot — and asking someone to hold two chips in their head to see one pile
 * is how a queue stops being read.
 */
type PvStatusFilter = "all" | "TO_PAY" | "PENDING_ANY" | PrPvStatus;

type PayrollWeekTab = "this_week" | "last_week" | "last_last_week";

/**
 * Where an arrival looks for work: the page's default (Last Week) first, then
 * the payment week, then the week still running. See `weekHoldingWork`.
 */
const ARRIVAL_ORDER: readonly PayrollWeekTab[] = [
	"last_week",
	"last_last_week",
	"this_week",
];

/*
 * "payouts" is GONE (owner's call, 3 Sep 2026): *"remove the payout run
 * completely"*. The Payout runs tab rendered on This Week and Last Week only —
 * the two weeks nobody pays from — and duplicated what the PAYMENT week's
 * "Signed PVs · manual payment" lane already does, one voucher at a time.
 *
 * The batch itself is NOT deleted: `PayoutRunsPanel`, `use-payout-batches` and
 * the backend's /payout-batch routes are all still here and still tested. What
 * is gone is the way in. Removing the tab rather than the feature keeps the
 * bank-file lane recoverable by mounting it somewhere, instead of needing it
 * rebuilt — and leaves the settled runs in the database addressable.
 */
type PvSubTab = "vouchers" | "receipts" | "disputes" | "overtime";

/**
 * What last week's tab shows — every state a voucher for that week can be in,
 * INCLUDING signed.
 *
 * SIGNED was missing, and the effect was that a voucher vanished from the tab at
 * the exact moment it became real: PV-000004 for 26 Jul–01 Aug sat in the PR's
 * History as "Signed 4 Aug 2026 · RM 700.00" while the agency's Last Week tab
 * for that same week read "0 PVs · No vouchers match these filters". The one
 * screen an agency uses to look back at a week could not show the week's only
 * voucher.
 *
 * PAID is still absent and stays absent: `payrollActivePvs` drops it, because a
 * paid voucher belongs to History. Signed-but-unpaid is the state this tab most
 * needs to show — it is the money still owed.
 */
const LAST_WEEK_REVIEW_STATUSES = new Set<PrPvStatus>([
	"SENT",
	"PENDING_REVIEW",
	"DISPUTED",
	"SIGNED",
]);

/**
 * Does this voucher belong to the tab covering `weekStartIso`–`weekEndIso`?
 *
 * The tabs are Sun–Sat payroll weeks, and since 3 Aug 2026 so is the backend —
 * `week_start` is now a SUNDAY, matching this screen exactly.
 *
 * Matching stays containment-based rather than string equality even though the
 * two now agree. It was written because they did NOT agree: a Sunday tab start
 * could never equal a Monday `week_start`, and equality silently hid every real
 * voucher here. Containment is correct under either convention — a date sits in
 * exactly one Sun–Sat week — so it is the test that cannot break again if the
 * cadence is ever changed. The row still prints its own week wherever one
 * diverges, rather than letting the tab label speak for it.
 */
function pvBelongsToPayrollWeek(
	pv: PrPaymentVoucher,
	weekStartIso: string,
	weekEndIso: string,
	lastWeekStart: string,
	lastLastWeekStart: string,
): boolean {
	if (pv.weekStartIso) {
		return pv.weekStartIso >= weekStartIso && pv.weekStartIso <= weekEndIso;
	}
	const weeksAgo = DEMO_PV_ISSUED_WEEKS_AGO[pv.id];
	if (weeksAgo === 0) return weekStartIso === lastWeekStart;
	if (weeksAgo === 1) return weekStartIso === lastLastWeekStart;
	return false;
}

/**
 * `label` is a FUNCTION of the dictionary, not a string.
 *
 * This sits at module scope, where the locale hook cannot run, so it cannot
 * hold finished copy. It also must not hold a dictionary KEY: a key is itself a
 * `string`, so rendering one type-checks perfectly and ships "statusSent" to
 * the screen — which is exactly what happened here. A resolver function cannot
 * be rendered by accident; forgetting to call it is a type error.
 *
 * `value` stays the API's enum — it is what the chip writes to `?status=`.
 */
const PV_STATUS_FILTERS: {
	value: PvStatusFilter;
	label: (t: PortalTranslations) => string;
}[] = [
	/*
	 * Ordered to follow the VOUCHER'S OWN JOURNEY, not the enum: everything,
	 * then what is still being reviewed, then what went wrong, then what is
	 * ready for money to move (owner, 14 Sep 2026).
	 *
	 * Each week shows a subset (see `statusFiltersForWeek`) and the subset keeps
	 * this order, so the payment week reads All · Pending reviews · Disputed ·
	 * To pay, and the newer weeks All · Pending Agency Review · Sent · Disputed.
	 * `PENDING_ANY` sits with the two chips it stands in for rather than at the
	 * end, which is where it was and why "To pay" came before it.
	 */
	{ value: "all", label: (t) => t.common.all },
	{ value: "PENDING_ANY", label: (t) => t.payroll.statusPendingAny },
	{ value: "PENDING_REVIEW", label: (t) => t.payroll.statusPendingReview },
	{ value: "SENT", label: (t) => t.payroll.statusSent },
	{ value: "DISPUTED", label: (t) => t.payroll.statusDisputed },
	{ value: "TO_PAY", label: (t) => t.payroll.statusSigned },
];

function statusFiltersForWeek(tab: PayrollWeekTab) {
	// "To pay" only means something once a PR has signed, which cannot have
	// happened for a week still running or one awaiting review.
	if (tab === "last_week" || tab === "this_week") {
		// Nothing is signed yet on these weeks, so "unsigned" would select the
		// whole tab — the granular chips are what distinguishes them there.
		return PV_STATUS_FILTERS.filter(
			(f) => f.value !== "TO_PAY" && f.value !== "PENDING_ANY",
		);
	}
	// The payment week asks ONE question — can this money move? — so it offers
	// the split and drops the two chips it is made of. Keeping all four would
	// let someone pick "Pending Agency Review" and believe they were looking at
	// everything still stuck, while the PR-review pile sat one chip away.
	return PV_STATUS_FILTERS.filter(
		(f) => f.value !== "PENDING_REVIEW" && f.value !== "SENT",
	);
}

/**
 * "2026-07-20" -> "20 Jul", so a week range reads "20 Jul – 26 Jul 2026".
 *
 * `T00:00:00` keeps the parse LOCAL — a bare `YYYY-MM-DD` is UTC midnight,
 * which in Asia/Kuala_Lumpur draws the previous day — so the label is read off
 * the local parts and the helper is called with `utc` left false.
 *
 * The month word comes from the dictionary rather than a hardcoded `"en-GB"`,
 * which pinned English regardless of the language switch. `t` is a PARAMETER,
 * last and with no default: module scope cannot call a hook, and a default
 * would pin the label to one language just as firmly as the old tag did.
 */
/*
 * `shortIsoDay` and `pvOwnWeekLabel` moved to `PvCardSummary.tsx` with the card
 * body they were written for — History needs the same week line, and a second
 * copy of a date formatter is how the two cards drifted in the first place.
 */

/**
 * The statuses a voucher for the CURRENT, still-running week can legitimately
 * hold. Same set as last week's: the week being open does not stop an agency
 * reviewing what has accrued so far, and a voucher already sent mid-week (it
 * happens) must not vanish from the only screen that can chase it.
 */
const THIS_WEEK_STATUSES = LAST_WEEK_REVIEW_STATUSES;

function AgencyPV() {
	const { t } = usePortalLocale();
	const navigate = useNavigate();
	const {
		status: statusFromSearch,
		pv: pvFromSearch,
		tab: tabFromSearch,
		receipt: receiptFromSearch,
	} = Route.useSearch();
	const activeAgencyId = useStore((s) => s.activeAgencyId);
	const toast = useStore((s) => s.toast);
	const prReceiptScans = useStore((s) => s.prReceiptScans ?? []);
	const allAgencyPRs = useStore((s) => s.agencyPRs);
	const agencySubRole = useStore((s) => s.agencySubRole);
	const can = useAgencyCan();
	// Tenant scoping — attribute receipts to this agency via its OWNED PRs so a
	// shared PR (member of both agencies) never drags the other agency's payroll in.
	const agencyPRs = useMemo(
		() => ownedByAgency(allAgencyPRs, activeAgencyId),
		[allAgencyPRs, activeAgencyId],
	);
	// Who each VOUCHER is for — its name, IC and filter label — comes from the
	// server's roster; the store's is empty on a real session (see the hook).
	const voucherRoster = useVoucherRoster();
	// Vouchers come from the backend (already agency-scoped server-side); the
	// Receipts sub-tab stays on the demo store — no backend for receipt scans.
	const {
		pvs: prPaymentVouchers,
		isError: pvsFailed,
		isLoading: pvsLoading,
		bulkMarkPaid,
		bulkSendToPr,
	} = useAgencyPvs();
	const [detailId, setDetailId] = useState<string | null>(null);
	const [payrollWeekTab, setPayrollWeekTab] =
		useState<PayrollWeekTab>("last_week");
	const [pvSubTab, setPvSubTab] = useState<PvSubTab>("vouchers");
	// Counts only. Both panels fetch the same queries themselves, and React Query
	// dedupes, so this costs no extra request. The COUNT is the point: these two
	// used to sit open above the fold, and an undecided overtime claim is WHY the
	// week below refuses to send — hiding that behind a click with no number
	// would turn a visible blocker into an invisible one.
	const { disputes: openDisputes, isLoading: disputesLoading } =
		useAgencyDisputes();
	const { claims: pendingOtClaims, isLoading: overtimeLoading } =
		useAgencyOvertime();
	/* Which PR's vouchers to show. Keyed on the PR ID, never the printed label:
	   two people can share a legal name, and the label carries a nickname that
	   an edit to the roster would change under a filter still holding the old
	   spelling. */
	const [prFilter, setPrFilter] = useState<string>("");
	const [statusFilter, setStatusFilter] = useState<PvStatusFilter>("all");
	/* Free text — a PV number, a name, an IC or a venue. See `pvMatchesSearch`. */
	const [search, setSearch] = useState("");
	/*
	 * "field-direction", or "" for the default order. A string because it
	 * drives a <select>; decoded once by `PV_SORT_OPTIONS` below.
	 */
	const [pvSortKey, setPvSortKey] = useState("");
	// The plan the agency is actually billed on, for the header. A demo session
	// has no plan row and keeps the demo line.
	const livePlan = useAgencyLivePlan();
	// Count only — the panel below runs the same query and React Query dedupes it.
	const { receipts: backendReceipts, isLoading: receiptsLoading } =
		useAgencyReceipts();

	const payrollActivePvs = useMemo(
		() => prPaymentVouchers.filter((p) => p.status !== "PAID"),
		[prPaymentVouchers],
	);

	const paid = prPaymentVouchers.filter((p) => p.status === "PAID").length;

	const agencyReceiptScans = useMemo(
		() =>
			getAgencyManagedReceiptScans(
				prReceiptScans,
				agencyPRs,
				prPaymentVouchers,
			),
		[prReceiptScans, agencyPRs, prPaymentVouchers],
	);

	// -1 = the week still running. Same Sun–Sat shape as the other two, so the
	// three tabs are one convention rather than a special case bolted on.
	const thisWeekBounds = useMemo(
		() => demoPayrollWeekBoundsForWeeksAgo(-1),
		[],
	);
	const lastWeekBounds = useMemo(() => demoPayrollWeekBoundsForWeeksAgo(0), []);
	const lastLastWeekBounds = useMemo(
		() => demoPayrollWeekBoundsForWeeksAgo(1),
		[],
	);

	const thisWeekPvs = useMemo(() => {
		return payrollActivePvs.filter(
			(p) =>
				pvBelongsToPayrollWeek(
					p,
					thisWeekBounds.weekStartIso,
					thisWeekBounds.weekEndIso,
					lastWeekBounds.weekStartIso,
					lastLastWeekBounds.weekStartIso,
				) && THIS_WEEK_STATUSES.has(p.status),
		);
	}, [
		payrollActivePvs,
		thisWeekBounds.weekStartIso,
		thisWeekBounds.weekEndIso,
		lastWeekBounds.weekStartIso,
		lastLastWeekBounds.weekStartIso,
	]);

	const lastWeekPvs = useMemo(() => {
		return payrollActivePvs.filter(
			(p) =>
				pvBelongsToPayrollWeek(
					p,
					lastWeekBounds.weekStartIso,
					lastWeekBounds.weekEndIso,
					lastWeekBounds.weekStartIso,
					lastLastWeekBounds.weekStartIso,
				) && LAST_WEEK_REVIEW_STATUSES.has(p.status),
		);
	}, [
		payrollActivePvs,
		lastWeekBounds.weekStartIso,
		lastWeekBounds.weekEndIso,
		lastLastWeekBounds.weekStartIso,
	]);

	/**
	 * The payment week — EVERY voucher in it, not only the signed ones.
	 *
	 * By this week a voucher is *expected* to be signed and ready to pay, and the
	 * tab was written to show only `SIGNED` on that basis. But this is the ONLY
	 * tab whose window contains a two-week-old voucher, so filtering by status
	 * made an unsigned one invisible everywhere: the agency could not review it,
	 * could not send it, and the PR could therefore never sign it — RM 875.00 with
	 * no screen in the whole product, and nothing anywhere saying so.
	 *
	 * A voucher that missed its window is the exception the agency most needs to
	 * see. So the tab shows the week and flags what has not been signed; the
	 * "To pay" status chip still isolates the signed ones for the payment run.
	 */
	/**
	 * PLUS every SIGNED voucher, whatever week it belongs to.
	 *
	 * OWNER RULE (4 Aug 2026): *"after the pr sign the pv, the pv should come out
	 * at the payment week section"*. This tab is the PAYMENT QUEUE — the screen
	 * that answers "who am I paying now" — and it was filtering by CALENDAR DATE
	 * alone. So PV-000004, signed by the PR at 16:30 on 4 Aug, stayed in Last Week
	 * because its week was 26 Jul–01 Aug, while PV-000002 sat here purely by being
	 * older. Signing changed nothing on the one screen that pays it.
	 *
	 * A signature is what makes a voucher payable, so a signature is what puts it
	 * in the queue. `payrollActivePvs` has already dropped PAID, so a voucher
	 * leaves again the moment it is paid.
	 *
	 * It stays in its own week tab as well, deliberately. Removing it there would
	 * mean an agency looking for last week's voucher — by the week it was worked,
	 * which is how everyone refers to it — would not find it where they looked.
	 */
	const lastLastWeekPvs = useMemo(() => {
		const inWindow = payrollActivePvs.filter((p) =>
			pvBelongsToPayrollWeek(
				p,
				lastLastWeekBounds.weekStartIso,
				lastLastWeekBounds.weekEndIso,
				lastWeekBounds.weekStartIso,
				lastLastWeekBounds.weekStartIso,
			),
		);
		/*
		 * EVERYTHING still outstanding, not just the signed ones (owner, 24 Aug).
		 *
		 * The rescue used to read `status === "SIGNED"`, which caught the vouchers
		 * that were already payable and dropped every other kind on the floor.
		 * A voucher that had been SENT but not yet signed, from a week older than
		 * this window, matched no tab at all: not This Week, not Last Week, not
		 * here — because all three test containment on `weekStartIso` and it had
		 * simply aged past the last of them. PV-000006 (02–08 Aug, RM 3,708.20)
		 * was visible on 20 Aug, when this window WAS 02–08 Aug, and vanished when
		 * the window rolled forward on Sunday. DISPUTED and PENDING_REVIEW aged
		 * out the same way. The one voucher the page most wants chased is the
		 * overdue unsigned one, and it was the one that disappeared.
		 *
		 * So the queue now holds every voucher that is not finished. `status` is
		 * not tested at all: `payrollActivePvs` has already dropped PAID, and PAID
		 * is precisely what "resolved" means here — a voucher leaves this tab by
		 * being paid, never by growing old.
		 *
		 * In-window first, everything else after, so the week this tab is named
		 * for still reads as its subject rather than being lost in the queue.
		 * Duplication across tabs is deliberate and pre-existing: an agency
		 * looking for a voucher by the week it was WORKED still finds it there.
		 */
		/*
		 * WHAT THE OTHER TWO TABS ALREADY SHOW IS NOT REPEATED HERE.
		 *
		 * Owner's rule, 7 Sep 2026: *"Payment Week should not show what is in Last
		 * Week and This Week, as those are to let them sort it out between the
		 * Agency and PR. The Payment Week is to only let them see the ones that
		 * are missed out by Last Week and the rest of the PVs that need to be
		 * paid."* Two tabs for two jobs — the newer weeks are where a voucher is
		 * still being settled with the PR, this one is what has fallen out of that
		 * conversation and what is left to pay.
		 *
		 * It also makes the strip ADD UP. This list used to append every unpaid
		 * voucher regardless of age, so one voucher was counted under Last Week
		 * and again here, and the three tab totals could not be summed to anything
		 * — which read as the sidebar dropping a week rather than as the tabs
		 * repeating one. Now each outstanding thing is on exactly one tab, and
		 * This Week + Last Week + Payment Week is the sidebar's number.
		 *
		 * ⚠️ The AGE RESCUE this list exists for is untouched: a voucher older
		 * than every window still lands here (PV-000006 is the case, see above).
		 * Only vouchers the newer tabs are ALREADY showing are dropped, and
		 * dropping those hides nothing — they are one tab away, under the week
		 * they were worked, which is where the owner wants them answered.
		 */
		const shownElsewhere = new Set([
			...inWindow.map((p) => p.id),
			...thisWeekPvs.map((p) => p.id),
			...lastWeekPvs.map((p) => p.id),
		]);
		const stillOutstanding = payrollActivePvs.filter(
			(p) => !shownElsewhere.has(p.id),
		);
		return [...inWindow, ...stillOutstanding];
	}, [
		payrollActivePvs,
		thisWeekPvs,
		lastWeekPvs,
		lastWeekBounds.weekStartIso,
		lastLastWeekBounds.weekStartIso,
		lastLastWeekBounds.weekEndIso,
	]);

	const weekTabPvs = useMemo(() => {
		if (payrollWeekTab === "this_week") return thisWeekPvs;
		if (payrollWeekTab === "last_week") return lastWeekPvs;
		return lastLastWeekPvs;
	}, [payrollWeekTab, thisWeekPvs, lastWeekPvs, lastLastWeekPvs]);

	/**
	 * The first week tab actually holding a voucher of this status, newest first,
	 * or null if none does.
	 *
	 * Exists because a link that names a status must land where that status lives.
	 * Reading it from the data rather than hardcoding a tab means the payout cadence
	 * can move without this going stale — which is exactly how the previous
	 * hardcoded "last_week" ended up pointing at an empty list.
	 */
	const tabHoldingStatus = useCallback(
		(status: PrPvStatus): PayrollWeekTab | null => {
			const holds = (list: PrPaymentVoucher[]) =>
				list.some((p) => p.status === status);
			if (holds(thisWeekPvs)) return "this_week";
			if (holds(lastWeekPvs)) return "last_week";
			if (holds(lastLastWeekPvs)) return "last_last_week";
			return null;
		},
		[thisWeekPvs, lastWeekPvs, lastLastWeekPvs],
	);

	/**
	 * Which tab's list actually holds THIS voucher.
	 *
	 * Membership is not re-derived here: it asks the same three lists the tabs
	 * render, so a voucher can never be "in" a week the tab would not show it
	 * in. `pvBelongsToPayrollWeek` stays the single authority.
	 */
	const tabHoldingPv = useCallback(
		(pvId: string): PayrollWeekTab | null => {
			const holds = (list: PrPaymentVoucher[]) =>
				list.some((p) => p.id === pvId);
			if (holds(thisWeekPvs)) return "this_week";
			if (holds(lastWeekPvs)) return "last_week";
			if (holds(lastLastWeekPvs)) return "last_last_week";
			return null;
		},
		[thisWeekPvs, lastWeekPvs, lastLastWeekPvs],
	);

	useEffect(() => {
		// An explicit `?tab=` wins over the status branches below, which all assume
		// the caller meant the voucher list. A dispute link carries no status —
		// there is no voucher status that means "a dispute exists" — so without
		// this the link would land on Vouchers and show the wrong thing.
		if (tabFromSearch) setPvSubTab(tabFromSearch);
		if (statusFromSearch === ("PAID" as PvStatusFilter)) {
			void navigate({
				to: "/agency/history",
				search: { tab: "paid" },
				replace: true,
			});
			return;
		}
		if (statusFromSearch === "TO_PAY" || statusFromSearch === "SIGNED") {
			setPayrollWeekTab("last_last_week");
			setPvSubTab("vouchers");
			setStatusFilter(statusFromSearch === "TO_PAY" ? "TO_PAY" : "all");
		} else if (
			statusFromSearch === "SENT" ||
			statusFromSearch === "PENDING_REVIEW" ||
			statusFromSearch === "DISPUTED"
		) {
			// Whichever week actually holds a voucher of this status, rather than a
			// hardcoded "last_week". A real pending_review voucher lives in the week
			// still RUNNING, so the agency home's "Pending Agency Review" link landed
			// on Last Week and reported "No vouchers match these filters" while two
			// waited one tab away. last_week stays the fallback, so an empty result
			// still lands somewhere deliberate.
			setPayrollWeekTab(tabHoldingStatus(statusFromSearch) ?? "last_week");
			setPvSubTab("vouchers");
			setStatusFilter(statusFromSearch);
		} else if (statusFromSearch && statusFromSearch !== "PAID") {
			setStatusFilter(statusFromSearch);
		}
		if (pvFromSearch) {
			setDetailId(pvFromSearch);
			/*
			 * The week tab follows the VOUCHER, overriding the status-derived pick
			 * above.
			 *
			 * `?status=` says which KIND of voucher the caller meant; the voucher
			 * itself says which WEEK it belongs to, and only the second one is a
			 * fact about the thing on screen. The agency home links carry both, and
			 * with only the status consulted the tab landed on whichever week held
			 * *a* voucher of that status — This Week, for anything pending review.
			 * The detail then covered the wrong list, and pressing Return revealed
			 * it: a Last Week voucher closed onto the This Week tab.
			 *
			 * Left alone when the voucher is in none of the three lists, so an
			 * unresolvable id keeps the deliberate status pick rather than
			 * snapping somewhere arbitrary.
			 */
			const pvTab = tabHoldingPv(pvFromSearch);
			if (pvTab) setPayrollWeekTab(pvTab);
		}
		// tabHoldingStatus is a dependency on purpose: on first paint the vouchers
		// have not arrived, so the pick above would fall back and stick. Re-running
		// once they load is what makes it land on the right tab — and it cannot then
		// fight a manual tab click, because selectPayrollWeekTab clears these params.
		// tabFromSearch is a real dependency, not a lint appeasement: the sub-tab
		// buttons now clear it (see selectPvSubTab), so a re-run cannot fight a
		// manual click — which is exactly what listing it here would otherwise cause.
	}, [
		statusFromSearch,
		pvFromSearch,
		tabFromSearch,
		navigate,
		tabHoldingStatus,
		// Same reason as tabHoldingStatus: the lists are empty on first paint, so
		// the voucher resolves to no tab until they load. Re-running once they do
		// is what makes the tab land under the open detail.
		tabHoldingPv,
	]);

	const latestIssuedMs = useMemo(
		() => getLatestPvIssuedMs(weekTabPvs),
		[weekTabPvs],
	);

	const activeWeekBounds =
		payrollWeekTab === "last_last_week"
			? lastLastWeekBounds
			: payrollWeekTab === "this_week"
				? thisWeekBounds
				: lastWeekBounds;

	/**
	 * The Vouchers heading names the weeks its LIST covers.
	 *
	 * On the payment week that is not the tab's own seven days: the tab is the
	 * catch-all for everything still unpaid (see `lastLastWeekPvs`), so the
	 * heading read "04 Oct – 10 Oct 2026" over vouchers worked 26 Jul–19 Sep —
	 * the same mismatch the summary line above already stopped printing. The two
	 * newer weeks are strict windows, so their own range is exactly right.
	 */
	const vouchersSectionHint = useMemo(() => {
		if (payrollWeekTab !== "last_last_week") return activeWeekBounds.cycle;
		const span = listedWeekSpan(weekTabPvs);
		return span
			? formatPayrollWeekRange(span.startIso, span.endIso, t)
			: activeWeekBounds.cycle;
	}, [payrollWeekTab, activeWeekBounds.cycle, weekTabPvs, t]);

	/**
	 * WHICH MONEY and WHICH NIGHT — one selection, read by the Receipts feed and
	 * the Dispute queue alike (owner, 3 Sep 2026).
	 *
	 * Held HERE rather than inside either panel because it is one question asked
	 * of two views of the same money: a reviewer narrowing to Thursday's tips on
	 * the paper wants the claims about Thursday's tips when they tap across, and
	 * two private copies would make them re-pick — or worse, quietly disagree,
	 * with the receipts list showing Thursday while the queue beside it showed
	 * the whole week. The same reason the week tab lives here.
	 */
	const [moneyKinds, setMoneyKinds] = useState<MoneyKind[]>([]);
	const [moneyDay, setMoneyDay] = useState<string | null>(null);

	/**
	 * A day belongs to ONE week, so switching weeks has to let it go.
	 *
	 * Keeping it would leave "Thu 3 Sep" selected over a week that does not
	 * contain it — every list empty, and the chip that emptied them not even on
	 * the strip to be un-clicked. The buckets are week-agnostic and stay.
	 */
	// biome-ignore lint/correctness/useExhaustiveDependencies(payrollWeekTab): the tab is the TRIGGER, not a value the effect reads — it exists to clear the day when the week changes.
	useEffect(() => {
		setMoneyDay(null);
	}, [payrollWeekTab]);

	/**
	 * The dispute / overtime counts on the sub-tab labels, scoped to the SELECTED
	 * week — a dispute by its contested day, a claim by the night it was worked.
	 *
	 * These read the same two lists the panels themselves filter, and must use the
	 * same anchor, or the badge says 1 while the panel below it says none. That
	 * disagreement is worse than either number alone: it makes the screen look
	 * broken rather than empty. `dayBelongsToWeekTab` is that shared anchor.
	 */
	/*
	 * The payment week is a CATCH-ALL, for the queues as it already was for the
	 * vouchers (see `lastLastWeekPvs`). Reported 7 Sep 2026: two overtime claims
	 * worked on 20 and 22 Aug — the week of 16–22 Aug, one week older than this
	 * window — blocked their voucher's send while all three Overtime tabs read 0,
	 * because every tab tested strict containment and the claims had simply aged
	 * past the last of them. The voucher they block is still on this tab, rescued
	 * by the same reasoning; the claims were not. An item leaves these queues by
	 * being DECIDED, never by growing old.
	 */
	const weekIncludesOlder = payrollWeekTab === "last_last_week";

	/**
	 * OUTSTANDING WORK, FOR ALL THREE WEEKS AT ONCE.
	 *
	 * One derivation feeds both strips: each WEEK tab shows this week's `total`,
	 * and the four SUB-TABS under whichever week is open show its four parts. The
	 * alternative — counting the active week for the sub-tabs and the other two
	 * weeks somewhere else — is two rules for one question, and the day they
	 * disagree the screen tells you a week is quiet while its own sub-tabs list
	 * work.
	 *
	 * All three weeks are computed on every render rather than lazily, because
	 * the whole point of a number on a tab you are NOT looking at is to be right
	 * before you look. The inputs are already in memory: the three voucher lists
	 * are memoised above, and disputes/receipts/overtime are single unpaginated
	 * queries the page holds anyway.
	 *
	 * ⚠️ `includesOlder` is TRUE only for the payment week. It is the catch-all —
	 * anything older than the oldest window lands there — so counting it on the
	 * other two would report the same aged claim under every tab, which is the
	 * "filter leaking between weeks" fault this scoping was written to fix.
	 */
	const weekWork = useMemo(() => {
		// Built ONCE from every open claim, never per week — see
		// `countPvsNeedingAction` for why a windowed set moves the double-count
		// into the next week instead of removing it.
		const disputedVoucherIds = voucherIdsWithOpenDispute(openDisputes);
		const forWeek = (
			pvs: readonly { id: string; status: PrPvStatus }[],
			bounds: { weekStartIso: string; weekEndIso: string },
			includesOlder: boolean,
		) =>
			payrollWeekWork({
				vouchers: countPvsNeedingAction(pvs, disputedVoucherIds),
				receipts: countReceiptsNeedingAction(
					receiptsInPayrollWeek(
						backendReceipts,
						bounds.weekStartIso,
						bounds.weekEndIso,
						includesOlder,
					),
				),
				disputes: openDisputes.filter((d) =>
					dayBelongsToWeekTab(
						d.disputeDate,
						bounds.weekStartIso,
						bounds.weekEndIso,
						includesOlder,
					),
				).length,
				overtime: pendingOtClaims.filter((c) =>
					dayBelongsToWeekTab(
						c.shiftDate,
						bounds.weekStartIso,
						bounds.weekEndIso,
						includesOlder,
					),
				).length,
			});

		return {
			this_week: forWeek(thisWeekPvs, thisWeekBounds, false),
			last_week: forWeek(lastWeekPvs, lastWeekBounds, false),
			last_last_week: forWeek(lastLastWeekPvs, lastLastWeekBounds, true),
		} satisfies Record<PayrollWeekTab, PayrollWeekWork>;
	}, [
		thisWeekPvs,
		lastWeekPvs,
		lastLastWeekPvs,
		thisWeekBounds,
		lastWeekBounds,
		lastLastWeekBounds,
		backendReceipts,
		openDisputes,
		pendingOtClaims,
	]);

	/** The open week's four sub-tab numbers — the same four the tab above sums. */
	const activeWeekWork = weekWork[payrollWeekTab];

	/*
	 * LAND WHERE THE WORK IS (owner, 17 Nov 2026 — users "dont know … where and
	 * what he need to decide"). The page opened on Last Week, and every To do
	 * link (`?tab=disputes`, …) landed there too, so with the work under Payment
	 * Week the reader arrived on an empty list beside a red badge. Once — after
	 * ALL FOUR sources have loaded, so the pick is never made on half the data —
	 * an EMPTY opening week gives way to the first week that holds the work
	 * (`ARRIVAL_ORDER`), for the pile `?tab=` names or the week's total.
	 *
	 * What it never does: move off a week that has work, override an explicit
	 * `?status` / `?pv` / `?receipt` (each has its own week rule above), run a
	 * second time, or run after the reader has clicked a tab — so deciding the
	 * last claim of a week cannot snap them to another week mid-task.
	 */
	const arrivalSettled = useRef(false);
	const workLoaded =
		!pvsLoading && !disputesLoading && !overtimeLoading && !receiptsLoading;
	useEffect(() => {
		if (arrivalSettled.current || !workLoaded) return;
		arrivalSettled.current = true;
		if (statusFromSearch || pvFromSearch || receiptFromSearch) return;
		const kind = tabFromSearch ?? undefined;
		const here = kind
			? weekWork[payrollWeekTab][kind]
			: weekWork[payrollWeekTab].total;
		if (here > 0) return;
		const pick = weekHoldingWork(weekWork, ARRIVAL_ORDER, kind);
		if (pick) setPayrollWeekTab(pick);
	}, [
		workLoaded,
		weekWork,
		payrollWeekTab,
		statusFromSearch,
		pvFromSearch,
		receiptFromSearch,
		tabFromSearch,
	]);

	/*
	 * IS THE OVERTIME TAB OFFERED ON THIS WEEK?
	 *
	 * Everywhere except the payment week: yes. On the PAYMENT week it was hidden
	 * outright (owner's rule, 3 Aug 2026) on the premise that "by then every
	 * voucher is signed, and a signed voucher's figures are settled". That
	 * premise stopped holding — the payment week now lists UNSIGNED vouchers too,
	 * which the status-chip comment below already acknowledges — and the
	 * consequence was reported on 3 Sep 2026: PV-000009's two undecided claims
	 * sat on a week whose only control for deciding them was not rendered. The
	 * panel's own cross-week line said "switch weeks above to decide them",
	 * naming a week that then offered no tab to switch to.
	 *
	 * So it appears exactly when there is something to decide, which honours the
	 * original rule in the case that rule was written for: a genuinely settled
	 * payment week has no pending claim, so it still shows no tab. `pvSubTab`
	 * keeps it alive while it is the one selected, so deciding the last claim
	 * cannot pull the panel out from under the person deciding it.
	 */
	const showOvertimeTab =
		payrollWeekTab !== "last_last_week" ||
		activeWeekWork.overtime > 0 ||
		pvSubTab === "overtime";

	/*
	 * AND THE SAME FOR DISPUTES, for the same reason and on the same terms.
	 *
	 * Disputes was hidden outright on the payment week on the identical premise
	 * ("by then a voucher's figures are settled"), and that premise had already
	 * been shown not to hold for Overtime. With the catch-all above, an open
	 * dispute older than the oldest window now lands on THIS tab — so hiding the
	 * tab unconditionally would recreate the 7 Sep bug in the other queue: the
	 * panel's own "switch weeks above" line would name a week offering no tab to
	 * switch to. It appears exactly when there is something open to decide, so a
	 * genuinely settled payment week still shows no Disputes tab, which is the
	 * case the owner's rule was written for.
	 */
	const showDisputesTab =
		payrollWeekTab !== "last_last_week" ||
		activeWeekWork.disputes > 0 ||
		pvSubTab === "disputes";

	/**
	 * The WEEK's figures, none of which follow the PR filter — they describe the
	 * tab. `pendingPayout` here is the week's whole outstanding total and stays
	 * in the header tile deliberately (owner, 14 Sep 2026); the filtered twin is
	 * `filteredPendingPayout` below, which answers the same question about the
	 * PR the agency has picked.
	 */
	const activeWeekStats = useMemo(() => {
		const signed = weekTabPvs.filter((p) => p.status === "SIGNED");
		const prCount = new Set(
			weekTabPvs.map((p) => resolvePvPrName(p, voucherRoster)),
		).size;
		return {
			prCount,
			pvCount: weekTabPvs.length,
			pendingPayout:
				Math.round(signed.reduce((sum, p) => sum + getPvNetTotal(p), 0) * 100) /
				100,
		};
	}, [weekTabPvs, voucherRoster]);

	const activeWeekBilling = useMemo(
		() => agencySubscriptionBillingForWeeklyPv(activeWeekStats.pvCount, t),
		[activeWeekStats.pvCount, t],
	);

	/**
	 * Forget where the caller asked us to land. Shared by the week tabs and the
	 * sub-tabs so there is one rule about when a landing instruction expires —
	 * having each button decide for itself is how one of them kept re-applying it.
	 */
	const clearLandingParams = () => {
		if (statusFromSearch || pvFromSearch || tabFromSearch) {
			void navigate({ to: "/agency/pv", search: {}, replace: true });
		}
	};

	const selectPayrollWeekTab = (tab: PayrollWeekTab) => {
		// The reader chose: the one-time arrival pick must never override them.
		arrivalSettled.current = true;
		setPayrollWeekTab(tab);
		setStatusFilter("all");
		// NEITHER queue is bounced any more. `showOvertimeTab` / `showDisputesTab`
		// keep a button rendered whenever it is the selected tab, so the panel and
		// its tab always arrive together — no panel open with no tab above it, and
		// no way back except guessing. Bouncing was the other half of the 3 Sep
		// report: following the panel's own "switch weeks above" advice landed the
		// user on the Vouchers tab instead, which reads as the claims having
		// disappeared. Disputes joined it on 7 Sep, when the payment week became
		// the tab that holds aged open claims.
		// Drop the incoming ?status/?pv/?tab. They are an instruction about where to
		// land, and once the user has picked a tab themselves that instruction is
		// spent — leaving it in the URL lets the effect above re-apply it on the next
		// refetch and pull them off the tab they just chose.
		clearLandingParams();
	};

	/**
	 * Picking a sub-tab by hand, which also spends the `?tab=` instruction.
	 *
	 * The buttons called `setPvSubTab` directly. That was safe only while nothing
	 * in the URL named a sub-tab; now that a link from the agency home does, a bare
	 * setter would be undone the next time the landing effect re-runs — and it
	 * re-runs on every voucher refetch — snapping the user back to Disputes
	 * seconds after they clicked Receipts.
	 */
	const selectPvSubTab = (next: PvSubTab) => {
		arrivalSettled.current = true;
		setPvSubTab(next);
		clearLandingParams();
	};

	const prOptions = useMemo(() => {
		const byId = new Map<string, string>();
		for (const p of weekTabPvs) {
			if (p.prId) byId.set(p.prId, resolvePvPrLabel(p, voucherRoster));
		}
		return [...byId.entries()].sort((a, b) => a[1].localeCompare(b[1]));
	}, [weekTabPvs, voucherRoster]);

	// A PR who has no voucher on the week just switched to cannot stay selected,
	// or the list empties and reads as a week with no work in it.
	useEffect(() => {
		if (prFilter && !prOptions.some(([id]) => id === prFilter)) setPrFilter("");
	}, [prFilter, prOptions]);

	const statusFilteredPvs = useMemo(() => {
		const rows = (
			prFilter ? weekTabPvs.filter((p) => p.prId === prFilter) : weekTabPvs
		).filter((p) =>
			// Searched on the IC the card PRINTS (the profile's), not the voucher's copy.
			pvMatchesSearch(
				{ ...p, prIc: voucherPayeeIc(p, voucherRoster) },
				search,
				resolvePvPrLabel(p, voucherRoster),
			),
		);
		if (statusFilter === "all") return rows;
		if (statusFilter === "TO_PAY" || statusFilter === "SIGNED") {
			return rows.filter((p) => p.status === "SIGNED");
		}
		if (statusFilter === "PENDING_ANY") {
			return rows.filter(
				(p) => p.status === "PENDING_REVIEW" || p.status === "SENT",
			);
		}
		return rows.filter((p) => p.status === statusFilter);
	}, [weekTabPvs, statusFilter, prFilter, search, voucherRoster]);

	/**
	 * What is still owed on the vouchers being LOOKED AT — the header tile's
	 * figure, narrowed to the PR the agency picked.
	 *
	 * ⚠️ It follows the PR filter and deliberately NOT the status chips. Pending
	 * payout already has a status rule inside it (only a SIGNED voucher is owed
	 * and unpaid), so letting "Pending reviews" narrow it too would print
	 * RM 0.00 and read as "nothing is owed" when the money is simply not in the
	 * chip you are standing on. The chips choose which CARDS to show; this is
	 * what the selected PR is owed for the week either way.
	 */
	/*
	 * ⚠️ THREE FIGURES THAT ADD UP, not one that looks wrong.
	 *
	 * This was a single total of the SIGNED vouchers under the heading "Pending
	 * Payout". The rule is right — only a signed voucher is owed and payable —
	 * but alone it reads as a contradiction: an agency looking at a RM 150.00
	 * voucher saw "RM 0.00" directly above it, because that voucher was still
	 * awaiting review. `pvPayoutBuckets` keeps the same payable figure and adds
	 * the two stages the money can otherwise be sitting in, so the card says
	 * where it is instead of appearing to deny it exists.
	 *
	 * The COUNTS travel with the totals so each figure can say what it is made
	 * of. They count VOUCHERS by status, not the cards on screen — those differ
	 * whenever a status chip is on, and a total explained by the wrong number
	 * of vouchers is worse than one left unexplained.
	 */
	const filteredPendingPayout = useMemo(() => {
		const rows = prFilter
			? weekTabPvs.filter((p) => p.prId === prFilter)
			: weekTabPvs;
		return pvPayoutBuckets(rows);
	}, [weekTabPvs, prFilter]);

	/**
	 * BULK SELECTION — which action, if any, this chip is offering.
	 *
	 * Driven by the STATUS CHIP rather than by whatever happens to be ticked, so
	 * the offer is predictable and a selection can never mix two actions: "To
	 * pay" hands out Mark as paid, the pending-review chips hand out Send to PR,
	 * every other view hands out nothing. Both are money-raising acts, so both
	 * sit behind `raisePv` — the same permission their single-voucher twins use.
	 */
	const bulkMode: "pay" | "send" | null = !can("raisePv")
		? null
		: statusFilter === "TO_PAY"
			? "pay"
			: statusFilter === "PENDING_ANY" || statusFilter === "PENDING_REVIEW"
				? "send"
				: null;

	/**
	 * ⚠️ Eligibility is a FLOOR, not a promise.
	 *
	 * Paying needs the PR's counter-signature (SIGNED); sending needs the
	 * agency's own (`financeHeadSignedAt`) on a voucher still awaiting review —
	 * which is exactly "the Pending Reviews one that have been signed by
	 * agency". What this CANNOT see is the per-voucher send gate (undecided
	 * overtime, a receipt still pending): that lives in `useAgencyPvDayReview`,
	 * one hook per voucher, and hooks cannot be called over a list. The server
	 * enforces it regardless and answers 409 with a sentence — so a bulk run
	 * reports what it was refused rather than pretending everything went.
	 */
	const isBulkEligible = (pv: PrPaymentVoucher) =>
		bulkMode === "pay"
			? pv.status === "SIGNED"
			: bulkMode === "send"
				? pv.status === "PENDING_REVIEW" && Boolean(pv.financeHeadSignedAt)
				: false;

	// The status chips apply on every tab now, including the payment week. They
	// were bypassed there because that tab held only SIGNED vouchers and a filter
	// over one status is pointless — now that it shows unsigned ones too, "To pay"
	// is what narrows it back down to the payment run.
	/*
	 * The panel above this list was titled "Filter & sort" and offered no sort
	 * at all. Sorting happens HERE, in the browser, and that is correct for this
	 * page: the week tabs are derived from vouchers already loaded in full, so
	 * there is no pagination for a client sort to fall foul of (the admin list,
	 * which IS paginated, sorts on the server instead).
	 */
	const filteredVouchers = useMemo(() => {
		const base = sortPvsBySales(statusFilteredPvs, "default");
		const chosen = PV_SORT_OPTIONS.find((o) => o.key === pvSortKey);
		return sortAgencyPvs(base, chosen?.sort ?? null, (pv) =>
			resolvePvPrName(pv, voucherRoster),
		);
	}, [statusFilteredPvs, pvSortKey, voucherRoster]);

	// Not memoised: `isBulkEligible` is rebuilt every render (it closes over
	// `bulkMode`), so a dependency list naming it would recompute regardless —
	// a memo that never hits, over a filter of at most a few dozen rows.
	const bulkEligible = filteredVouchers.filter(isBulkEligible);

	const [selectedPvIds, setSelectedPvIds] = useState<string[]>([]);
	const [bulkBusy, setBulkBusy] = useState(false);
	const [bulkArmed, setBulkArmed] = useState(false);

	/*
	 * A tick can only ever mean a voucher STILL on screen and still eligible.
	 * Switching week, PR or chip changes both, and a selection surviving that
	 * would pay vouchers the operator can no longer see.
	 */
	const selectedIds = selectedPvIds.filter((id) =>
		bulkEligible.some((p) => p.id === id),
	);

	/*
	 * DERIVED, not reset by an effect. Changing week, PR or chip empties
	 * `selectedIds` above on the next render all by itself, so an effect
	 * clearing state on those changes would only be a slower way to reach the
	 * same place — and a confirm that outlived its selection is the one thing
	 * that must not happen here.
	 */
	const bulkConfirmArmed = bulkArmed && selectedIds.length > 0;

	/**
	 * Runs the selection through the same endpoint the single-voucher buttons
	 * use, then says what actually happened — ONE sentence, carrying the
	 * server's own words for the first refusal. "12 selected" followed by
	 * silence is how an operator comes to believe money moved when it did not.
	 */
	const runBulkAction = async () => {
		if (!bulkMode || selectedIds.length === 0 || bulkBusy) return;
		setBulkBusy(true);
		try {
			const results =
				bulkMode === "pay"
					? await bulkMarkPaid(selectedIds)
					: await bulkSendToPr(selectedIds);
			const done = results.filter((r) => r.ok).length;
			const refused = results.filter((r) => !r.ok);
			setSelectedPvIds([]);
			setBulkArmed(false);
			if (refused.length === 0) {
				toast(
					fill(
						bulkMode === "pay"
							? t.payroll.bulkPaidDone
							: t.payroll.bulkSentDone,
						{ n: done },
					),
					"success",
				);
			} else {
				toast(
					fill(t.payroll.bulkPartial, {
						done,
						refused: refused.length,
						reason: refused[0]?.message ?? "",
					}),
					"warn",
				);
			}
		} finally {
			setBulkBusy(false);
		}
	};

	/**
	 * Payment-week vouchers nobody has signed — overdue by the screen's own rule.
	 * Counted rather than hidden: this is the number that says money is stuck.
	 */
	const unsignedPaymentWeekPvs = useMemo(
		() => lastLastWeekPvs.filter((p) => p.status !== "SIGNED"),
		[lastLastWeekPvs],
	);

	const visibleStatusFilters = useMemo(
		() => statusFiltersForWeek(payrollWeekTab),
		[payrollWeekTab],
	);

	/**
	 * Land on the week that actually CONTAINS the linked receipt.
	 *
	 * `?tab=receipts` alone dropped the operator on whichever week the page
	 * defaults to (Last Week) — so clicking jk's receipt on the home page opened
	 * a list jk's receipt was not in, and it read as the link being broken.
	 *
	 * Anchored on the receipt's own date and matched against the same three week
	 * ranges the tabs use, so the tab that opens is the tab whose list holds it.
	 * If it belongs to none of them (older than the payment week) the tab is left
	 * alone rather than silently showing an unrelated week.
	 */
	useEffect(() => {
		if (!receiptFromSearch) return;
		const target = backendReceipts.find((r) => r.id === receiptFromSearch);
		const day = target?.receiptDate?.slice(0, 10);
		if (!day) return;
		const inRange = (b: { weekStartIso: string; weekEndIso: string }) =>
			day >= b.weekStartIso && day <= b.weekEndIso;
		if (inRange(thisWeekBounds)) setPayrollWeekTab("this_week");
		else if (inRange(lastWeekBounds)) setPayrollWeekTab("last_week");
		else if (inRange(lastLastWeekBounds)) setPayrollWeekTab("last_last_week");
	}, [
		receiptFromSearch,
		backendReceipts,
		thisWeekBounds,
		lastWeekBounds,
		lastLastWeekBounds,
	]);

	useEffect(() => {
		// "To pay" is offered only on the Payment Week tab; leaving it selected while
		// switching to a week that cannot have signed vouchers filters the list to
		// nothing and reads as an empty week.
		if (
			payrollWeekTab !== "last_last_week" &&
			(statusFilter === "TO_PAY" || statusFilter === "PENDING_ANY")
		) {
			setStatusFilter("all");
		}
	}, [payrollWeekTab, statusFilter]);

	const statusCounts = useMemo(() => {
		const counts: Record<PvStatusFilter, number> = {
			all: weekTabPvs.length,
			PENDING_REVIEW: 0,
			SENT: 0,
			SIGNED: 0,
			TO_PAY: 0,
			DISPUTED: 0,
			PAID: 0,
			PENDING_ANY: 0,
		};
		for (const p of weekTabPvs) {
			counts[p.status] += 1;
			if (p.status === "SIGNED") counts.TO_PAY += 1;
			if (p.status === "PENDING_REVIEW" || p.status === "SENT") {
				counts.PENDING_ANY += 1;
			}
		}
		return counts;
	}, [weekTabPvs]);

	const hasActiveFilters =
		statusFilter !== "all" ||
		prFilter !== "" ||
		search.trim() !== "" ||
		pvSortKey !== "";

	const clearFilters = () => {
		setStatusFilter("all");
		setPrFilter("");
		setSearch("");
		setPvSortKey("");
	};

	const detail = prPaymentVouchers.find((p) => p.id === detailId);

	if (detail) {
		return (
			<div className="iz-screen iz-agency-finance iz-agency-payroll">
				{/* The back control ALONE, exactly as Manage Outlet does it.

				    The lingering black box was never the button — it was `AppTopbar`,
				    which wraps whatever it is given in a `<header class="iz-topbar">`
				    carrying a gradient, a bottom border and 14px of padding. That
				    header exists to hold an avatar and identity beside the back pill;
				    here it held nothing else, so it rendered as a dark strip with one
				    small button parked in it. Manage Outlet never had the box because
				    it never mounted the header — it renders the button directly, which
				    is what this now does too.

				    `--lg` supplies the 42px height, `--pill` the 999px radius, brighter
				    border and brighter label. */}
				<PortalBackButton
					onBack={() => setDetailId(null)}
					className="iz-topbar-back--lg iz-topbar-back--pill"
				/>
				<PvDetail
					pv={detail}
					receiptScans={receiptsForPv(agencyReceiptScans, detail)}
					onClose={() => setDetailId(null)}
				/>
			</div>
		);
	}

	return (
		<div className="iz-screen iz-agency-finance iz-agency-payroll">
			<header>
				{/* The cycle and the calc pill ride INSIDE the one date line rather
				    than forming a second one: they are more facts about today, not a
				    separate subtitle. */}
				<IzPageTitle
					level={1}
					dateTime
					meta={
						<>
							{" · "}
							{t.history.cycleLabel}{" "}
							<span className="text-[var(--iz-gold-l)]">
								{PAYROLL_CYCLE.range}
							</span>
							<IzPill variant="violet" className="ml-1.5 !py-0 !text-[9px]">
								{t.payroll.perItemCalc}
							</IzPill>
						</>
					}
				>
					{t.payroll.title}
				</IzPageTitle>
				<p className="iz-tiny iz-muted2 mt-1">
					{/* The lane, resolved — this is printed beside a signature on a
					    money document, so an unresolved session must not read "Owner". */}
					{agencySubRoleLabel(agencySubRole, t)} · {t.payroll.signingChainHint}
				</p>
			</header>

			{/* Disputes and overtime used to render open here, above the weeks. They
			    now live in the sub-tab row below beside Payment Vouchers / Receipts,
			    at the owner's request, because on a quiet week two empty panels ate
			    the first screen. Their COUNTS ride on the tab labels so an
			    outstanding item is still visible without opening the tab — an
			    undecided overtime claim is why a week refuses to send. Still NOT on
			    the approvals page: that route is gated on `approvePrSignups`, which
			    agency finance does not hold, and finance may decide overtime. */}

			<div className="iz-payroll-tabs mt-3">
				{/* The week still running. Vouchers accrue into it as shifts complete, so
				    without this tab a real voucher for the current week has nowhere to
				    appear at all. */}
				<button
					type="button"
					className={`iz-payroll-tab${payrollWeekTab === "this_week" ? " on" : ""}`}
					aria-pressed={payrollWeekTab === "this_week"}
					onClick={() => selectPayrollWeekTab("this_week")}
				>
					{t.payroll.thisWeek}
					<NavAlertBadge count={weekWork.this_week.total} tone="red" />
				</button>
				<button
					type="button"
					className={`iz-payroll-tab${payrollWeekTab === "last_week" ? " on" : ""}`}
					aria-pressed={payrollWeekTab === "last_week"}
					onClick={() => selectPayrollWeekTab("last_week")}
				>
					{t.payroll.lastWeek}
					<NavAlertBadge count={weekWork.last_week.total} tone="red" />
				</button>
				<button
					type="button"
					className={`iz-payroll-tab${payrollWeekTab === "last_last_week" ? " on" : ""}`}
					aria-pressed={payrollWeekTab === "last_last_week"}
					onClick={() => selectPayrollWeekTab("last_last_week")}
				>
					{t.payroll.paymentWeek}
					<NavAlertBadge count={weekWork.last_last_week.total} tone="red" />
				</button>
			</div>

			<p className="iz-tiny iz-muted2 mt-2">
				{payrollWeekTab === "this_week"
					? `${thisWeekBounds.cycle} · ${t.payroll.inProgressNotClosed}`
					: payrollWeekTab === "last_week"
						? `${lastWeekBounds.cycle} · ${t.payroll.pendingPrReviewOrDispute}`
						: // Not a week at all any more, and no longer only the signed ones:
							// this tab holds EVERY voucher that is not yet paid, from any
							// week, until it is. Naming a date range described a list it had
							// stopped matching, and "Signed vouchers" now describes a subset
							// of what is on screen. Say what the list actually is.
							`${t.payroll.outstandingVouchersPrefix} · ${
								unsignedPaymentWeekPvs.length > 0
									? `${unsignedPaymentWeekPvs.length} ${t.payroll.notSignedYet}`
									: t.payroll.readyToPay
							}`}
				{" · "}
				{activeWeekStats.pvCount} {t.agencyHome.pvs} ·{" "}
				{/* The plan row on a real session — never the demo table priced by
				    this tab's count, which the catch-all payment week can push past
				    the agency's real tier. Nothing while it loads or if the read
				    failed: a wrong plan for a second is still a wrong plan, and a
				    failed read is not "no plan". */}
				{livePlan.backed ? (
					livePlan.isLoading || livePlan.isError ? null : (
						agencyLivePlanLabel(livePlan, t)
					)
				) : (
					<>
						{activeWeekBilling.plan.label} · {activeWeekBilling.priceLabel}
						{activeWeekBilling.plan.renegotiate && (
							<span className="text-[var(--iz-amber)]">
								{" "}
								· {t.payroll.contactAdminPricing}
							</span>
						)}
					</>
				)}
			</p>

			{/* All three tiles describe the WEEK, and none of them follows the PR
			    filter — that is the point of them. The Payment Vouchers section
			    below carries a SECOND pending-payout figure that does follow it
			    (owner, 14 Sep 2026: keep this one, add that one), so the two agree
			    on "All PRs" and differ once a PR is picked. That difference is the
			    feature: this is what the week owes, that is what the selected PR is
			    owed. Whichever changes, they must keep being computed from the same
			    rule — SIGNED and unpaid — or they would disagree for a reason
			    nobody could see. */}
			<div
				className="iz-grid3 iz-agency-payroll-metrics mt-3"
				data-payment-week={payrollWeekTab === "last_last_week"}
			>
				<div className="iz-stat-tile">
					<div className="n iz-nums text-[var(--iz-txt)]">
						{activeWeekStats.prCount}
					</div>
					<IzKpiLabel>PR</IzKpiLabel>
				</div>
				<div className="iz-stat-tile">
					<div className="n">{activeWeekStats.pvCount}</div>
					<IzKpiLabel>PV</IzKpiLabel>
				</div>
				{payrollWeekTab === "last_last_week" && (
					<div className="iz-stat-tile">
						<div className="n iz-nums text-[var(--iz-txt)]">
							{formatRM(activeWeekStats.pendingPayout)}
						</div>
						<IzKpiLabel>{t.payroll.pendingPayout}</IzKpiLabel>
					</div>
				)}
			</div>

			{/* Above the tabs, not inside one: an uncollected fee is not scoped to
			    the voucher/receipt/dispute view someone happens to be on, and
			    burying it under a tab is how it went unbilled in the first place.

			    Not on the PAYMENT WEEK tab at all, though. Those vouchers are signed
			    and queued to pay, and a signed voucher cannot take another line — so
			    every action the panel offers is refused there. It used to render
			    read-only, which is a debt shown to someone forbidden to act on it;
			    the two weeks that CAN still take a charge are where it belongs. */}
			{payrollWeekTab !== "last_last_week" && (
				<div className="mt-2.5">
					{/* `weekStart`/`weekEnd` follow the tabs, so "record this week's
					    penalties" seals the week the operator is looking at, not whatever
					    week today falls in.

					    `canMark` is `raisePv`, NOT `editSettings`: recording and settling
					    charges is payroll bookkeeping, which the finance head does on this
					    very screen. `editSettings` is owner-only and made this a list
					    finance could read but never act on. Writing the fine SCHEDULE
					    stays owner-only — that is policy, this is bookkeeping. */}
					<UnchargedFeesPanel
						canMark={can("raisePv")}
						weekStart={
							payrollWeekTab === "this_week"
								? thisWeekBounds.weekStartIso
								: lastWeekBounds.weekStartIso
						}
						weekEnd={
							payrollWeekTab === "this_week"
								? thisWeekBounds.weekEndIso
								: lastWeekBounds.weekEndIso
						}
					/>
				</div>
			)}

			<div className="iz-payroll-tabs mt-2.5">
				<button
					type="button"
					className={`iz-payroll-tab${pvSubTab === "vouchers" ? " on" : ""}`}
					aria-pressed={pvSubTab === "vouchers"}
					onClick={() => selectPvSubTab("vouchers")}
				>
					{t.payroll.paymentVouchers}
					<NavAlertBadge count={activeWeekWork.vouchers} tone="red" />
				</button>
				<button
					type="button"
					className={`iz-payroll-tab${pvSubTab === "receipts" ? " on" : ""}`}
					aria-pressed={pvSubTab === "receipts"}
					onClick={() => selectPvSubTab("receipts")}
				>
					{t.receipts.receipts}
					<NavAlertBadge count={activeWeekWork.receipts} tone="red" />
				</button>
				{/* Disputes was hidden on the PAYMENT week (owner's rule, 3 Aug 2026):
				    by then a voucher's figures are settled, and a dispute belongs to a
				    week still under review. Overtime USED to be hidden by this same
				    rule and no longer is — see `showOvertimeTab` for why the premise
				    stopped holding, and `showDisputesTab` for why the same answer now
				    applies here: the payment week holds aged open claims, so it has to
				    be able to show them.
				    Both ARE week-scoped (owner's rule, 11 Aug 2026): *"the dispute
				    should sit with the week it is disputed at"*. They were not, and one
				    claim appeared under every week with an identical count while the
				    Vouchers and Receipts counts beside it moved — which reads as the
				    filter leaking between weeks. The blocker they used to keep visible
				    has not been thrown away: each panel counts its off-week open items
				    on a line of its own, and the agency home lists every open one
				    regardless of week. */}
				{showDisputesTab && (
					<button
						type="button"
						className={`iz-payroll-tab${pvSubTab === "disputes" ? " on" : ""}`}
						aria-pressed={pvSubTab === "disputes"}
						onClick={() => selectPvSubTab("disputes")}
					>
						{t.agencyHome.disputes}
						<NavAlertBadge count={activeWeekWork.disputes} tone="red" />
					</button>
				)}
				{/* See `showOvertimeTab`: on the payment week this is offered only
				    while that week still has a claim nobody has decided. */}
				{showOvertimeTab && (
					<button
						type="button"
						className={`iz-payroll-tab${pvSubTab === "overtime" ? " on" : ""}`}
						aria-pressed={pvSubTab === "overtime"}
						onClick={() => selectPvSubTab("overtime")}
					>
						{t.payroll.overtime}
						<NavAlertBadge count={activeWeekWork.overtime} tone="red" />
					</button>
				)}
			</div>

			{pvSubTab === "disputes" && (
				<DisputeQueuePanel
					weekStartIso={activeWeekBounds.weekStartIso}
					weekEndIso={activeWeekBounds.weekEndIso}
					includesOlder={weekIncludesOlder}
					kinds={moneyKinds}
					day={moneyDay}
					onKindsChange={setMoneyKinds}
					onDayChange={setMoneyDay}
				/>
			)}
			{pvSubTab === "overtime" && (
				<OvertimeQueuePanel
					weekStartIso={activeWeekBounds.weekStartIso}
					weekEndIso={activeWeekBounds.weekEndIso}
					includesOlder={weekIncludesOlder}
				/>
			)}

			{pvSubTab === "vouchers" && (
				<OutletSection
					title={t.payroll.paymentVouchers}
					iconKey="Payment Vouchers"
					titleAddon={<SectionHelp text={t.sectionHelp.paymentVouchers} />}
					hint={vouchersSectionHint}
				>
					{/*
					 * The payment week's two notices, SIDE BY SIDE — the same 2-up grid
					 * the voucher cards below use.
					 *
					 * ⚠️ NOT `items-start`, unlike that grid. There it is deliberate: a
					 * voucher with an extra line must not stretch the one beside it,
					 * because each card is a separate record you read on its own. These
					 * two are one row of notices about the same week, and one being three
					 * lines while its neighbour is two just looked broken. Stretching is
					 * the default, so this is the absence of a class, not the presence of
					 * one — worth the note so nobody "fixes" it back by symmetry with the
					 * grid below.
					 *
					 * The overdue note only appears when something is actually unsigned,
					 * so the second column is conditional. Without that, a week with
					 * nothing overdue would leave a half-width card beside a hole.
					 */}
					{payrollWeekTab === "last_last_week" && (
						<div
							className={`mb-2.5 grid gap-2.5 ${
								unsignedPaymentWeekPvs.length > 0 ? "xl:grid-cols-2" : ""
							}`}
						>
							{/* ⚠️ The `!` on the colour utilities is load-bearing.
							    `.iz-card` is un-layered (prototype-theme.css is imported
							    plainly) while Tailwind's utilities sit in `@layer utilities`,
							    and un-layered NORMAL declarations beat layered ones whatever
							    the specificity — so the plain `border-[…]`/`bg-[…]` these two
							    cards carried were discarded in silence, and both rendered
							    with the default grey frame nobody asked for. `!important`
							    reverses layer order, which is what makes the tint land.
							    Verified with getComputedStyle, before and after. */}
							<IzCard
								flat
								className="!mb-0 !border-[rgba(232,194,122,.3)] !bg-[linear-gradient(180deg,rgba(232,194,122,.05),transparent)]"
							>
								{/* Both notices in this row share ONE shape — bold title, then a
								    body line, then a quieter footnote. They sit side by side and
								    are read together, so a title on one and a bare paragraph on
								    the other made the pair look unfinished. */}
								<p className="iz-sm font-bold">
									{t.payroll.signedPvsManualPayment}
								</p>
								<p className="iz-tiny iz-muted2 mt-1">
									{t.payroll.use} <b>{t.payroll.toPay}</b>{" "}
									{t.payroll.useToRecordTransfer} ·{" "}
									<Link
										to="/agency/history"
										search={{ tab: "paid" }}
										className="text-[var(--iz-gold-l)]"
									>
										{paid} {t.payroll.paidInHistory}
									</Link>
								</p>
								<p className="iz-tiny iz-muted2 mt-1">
									{t.payroll.duplicatePaymentBlocked}
								</p>
							</IzCard>
							{unsignedPaymentWeekPvs.length > 0 && (
								<IzCard
									flat
									className="!mb-0 !border-[rgba(244,183,64,.4)] !bg-[rgba(244,183,64,.08)]"
								>
									{/* Two whole sentences rather than an "s"/"is"/"are" the code
								    splices in: Chinese has no plural and no verb agreement, so a
								    template stitched out of English inflections cannot be
								    translated at all — only the English can be repaired. */}
									{/* The whole reason this card exists: by the payment week a voucher
								    should already be signed, so one that is not has fallen out of
								    the flow — and before this tab showed it, nothing anywhere in
								    the product would ever have mentioned it again.

								    The bold COUNT that used to sit above this is gone: the Pending
								    reviews chip one row below carries the same number, and a card
								    whose headline is a figure printed twice reads as two problems
								    rather than one. */}
									{/* Same three parts as the card beside it. The amber stays on
									    the TITLE — the frame and background already carry the
									    alert, and a whole paragraph in amber shouts where its
									    neighbour speaks. */}
									<p className="iz-sm font-bold text-[var(--iz-amber)]">
										{t.agencyPv.overdueTitle}
									</p>
									<p className="iz-tiny iz-muted2 mt-1">
										{t.agencyPv.overdueUnsignedHint}
									</p>
									<p className="iz-tiny iz-muted2 mt-1">
										{t.agencyPv.overdueUnsignedAction}
									</p>
									{/* The LIST used to live here — PR, amount, status, one row
								    each. Removed once the payment week gained its "Pending
								    reviews" chip (owner, 8 Sep 2026): that chip selects exactly
								    this set, and the voucher cards it reveals carry the same
								    three facts plus the IC, the week worked and a status badge.
								    Two renderings of one list is how they start disagreeing, and
								    the weaker one was costing a screenful above the stronger.

								    The two sentences above STAY. A count on a chip cannot say
								    "overdue", and it cannot say that a PR is unable to sign
								    something that was never sent — which is the whole reason a
								    voucher sits here. */}
								</IzCard>
							)}
						</div>
					)}
					{/* Rendered on EVERY week — `visibleStatusFilters` decides WHICH chips
					    each week offers, so the payment week gets All / Disputed / To pay /
					    Pending reviews and the newer weeks keep their granular ones. */}
					<OutletMobileFilters>
						<IzCard flat className="iz-agency-payroll-filters !mb-2.5">
							<div className="iz-payroll-filter-heading">
								<Filter className="h-3.5 w-3.5 shrink-0" />
								{t.payroll.filterAndSort}
								{hasActiveFilters && (
									<button
										type="button"
										className="ml-auto text-[var(--iz-gold-l)]"
										onClick={clearFilters}
									>
										{t.payroll.clearAll}
									</button>
								)}
							</div>

							{/* Same field the Receipts tab uses, so the two lists search alike. */}
							<div className="iz-payroll-filter-search">
								<span className="iz-payroll-filter-label">
									{t.filters.search}
								</span>
								<div className="relative">
									<Search
										className="absolute top-1/2 left-2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--iz-muted)]"
										aria-hidden
									/>
									<input
										type="search"
										className="w-full rounded-lg border border-[var(--iz-line)] bg-[var(--iz-bg2)] py-1.5 pr-2 pl-7 text-xs"
										placeholder={t.agencyPv.searchVouchersPlaceholder}
										value={search}
										onChange={(e) => setSearch(e.target.value)}
										aria-label={t.agencyPv.searchVouchers}
									/>
								</div>
							</div>

							<div className="iz-filter-groups">
								<div className="iz-filter-group">
									<span className="iz-payroll-filter-label">{t.table.pr}</span>
									<IzSelect
										block
										aria-label={t.table.pr}
										value={prFilter}
										onChange={(e) => setPrFilter(e.target.value)}
									>
										<option value="">{t.receipts.allPrs}</option>
										{prOptions.map(([id, label]) => (
											<option key={id} value={id}>
												{label}
											</option>
										))}
									</IzSelect>
								</div>
								<div className="iz-filter-group iz-filter-group--grow">
									<span className="iz-payroll-filter-label">
										{t.table.status}
									</span>
									<IzSelect
										block
										aria-label={t.table.status}
										value={statusFilter}
										onChange={(e) =>
											setStatusFilter(e.target.value as PvStatusFilter)
										}
									>
										{visibleStatusFilters.map((f) => (
											<option key={f.value} value={f.value}>
												{f.label(t)} ({statusCounts[f.value]})
											</option>
										))}
									</IzSelect>
								</div>
								<div className="iz-filter-group">
									<span className="iz-payroll-filter-label">
										{t.payroll.sortBy}
									</span>
									<IzSelect
										block
										aria-label={t.payroll.sortBy}
										value={pvSortKey}
										onChange={(e) => setPvSortKey(e.target.value)}
									>
										<option value="">{t.payroll.sortDefault}</option>
										{PV_SORT_OPTIONS.map((o) => (
											<option key={o.key} value={o.key}>
												{o.label(t)}
											</option>
										))}
									</IzSelect>
								</div>
							</div>
						</IzCard>
					</OutletMobileFilters>

					{/*
					 * Directly above the cards, NOT in the section heading, and built as
					 * a CARD rather than a bare row.
					 *
					 * It started in the heading, which renders above the manual-payment
					 * card, the overdue banner AND the whole filter block — so by the
					 * time the vouchers were on screen the figure had scrolled away
					 * ("where is the one at the bottom here?"). Moved down, it was a
					 * label pinned to one edge and a number to the other with a metre of
					 * gap between them, which reads as debris rather than a total.
					 *
					 * So it borrows the shape the vouchers below it already use — scope
					 * and count on the left, money and its caption right-aligned — and
					 * the card frame of the manual-payment note above it. A total that
					 * looks like the things it totals needs no explaining.
					 */}
					{/* ⚠️ The `!` prefixes are load-bearing, not shouting. `.iz-card`
					    paints its own border and background, and a plain
					    `border-[…]`/`bg-[…]` utility loses to it — which is why the
					    "Signed PVs" note above carries the same two classes and renders
					    with the default grey frame that its author did not intend.
					    Measured with getComputedStyle, not assumed. */}
					{payrollWeekTab === "last_last_week" && (
						<IzCard
							flat
							className="iz-agency-payout-summary iz-between !mb-2.5 !mt-2.5 !border-[rgba(232,194,122,.32)] !bg-[linear-gradient(180deg,rgba(232,194,122,.07),transparent)]"
						>
							<div className="flex min-w-0 items-center gap-2">
								<Wallet className="h-4 w-4 shrink-0 text-[var(--iz-gold-l)]" />
								<div className="min-w-0">
									<p className="iz-sm font-bold">{t.payroll.pendingPayout}</p>
									<p className="iz-tiny iz-muted2 mt-0.5">
										{prFilter
											? (prOptions.find(([id]) => id === prFilter)?.[1] ??
												t.receipts.allPrs)
											: t.receipts.allPrs}{" "}
										·{" "}
										{fill(t.payroll.pendingPayoutCount, {
											n: filteredPendingPayout.toPay.count,
										})}
									</p>
								</div>
							</div>
							{/*
							  WHERE THE MONEY IS, in figures that add up to the total.
							  All three render at one size and one weight (16px, 600 —
							  `.iz-portal .iz-portal-main .iz-heading` is un-layered and
							  outranks `font-bold`), so COLOUR carries the difference:
							  "To pay now", the one that goes to the bank, is in ink;
							  "Awaiting signature" is muted — not payable yet; "Held —
							  disputed" is red. None of them opens anything, so none is
							  lavender. The other two explain the rest instead of leaving
							  the reader to wonder why a RM 150.00 voucher sat under "RM 0.00".
							  A bucket with nothing in it is not drawn — an empty row is
							  width spent saying nothing.
							*/}
							<div className="iz-payout-split shrink-0">
								<div className="iz-payout-split__item iz-payout-split__item--pay">
									<div className="iz-ledger iz-nums iz-heading text-base font-semibold text-[var(--iz-txt)]">
										{formatRM(filteredPendingPayout.toPay.total)}
									</div>
									<p className="iz-tiny iz-muted2 mt-0.5">
										{t.payroll.toPayNow}
									</p>
								</div>
								{filteredPendingPayout.awaiting.count > 0 && (
									<div className="iz-payout-split__item">
										<div className="iz-ledger iz-heading text-base font-bold text-[var(--iz-muted)]">
											{formatRM(filteredPendingPayout.awaiting.total)}
										</div>
										<p className="iz-tiny iz-muted2 mt-0.5">
											{t.payroll.awaitingSignature}
										</p>
									</div>
								)}
								{filteredPendingPayout.disputed.count > 0 && (
									<div className="iz-payout-split__item">
										<div className="iz-ledger iz-heading text-base font-bold text-[var(--iz-red)]">
											{formatRM(filteredPendingPayout.disputed.total)}
										</div>
										<p className="iz-tiny iz-muted2 mt-0.5">
											{t.payroll.heldDisputed}
										</p>
									</div>
								)}
							</div>
						</IzCard>
					)}

					{/*
					 * THE BULK BAR — only where a bulk action exists, and only once
					 * something is actually eligible. An empty selection still shows it,
					 * because the bar is also what tells the reader the ticks are there
					 * and what they will do.
					 *
					 * ⚠️ Mark as paid ARMS before it fires. It records money leaving the
					 * agency across many vouchers at once, the server stamps `paid_at`
					 * the first time and will not re-date it, and there is no undo on
					 * this screen — so the button asks twice. Send to PR does not: it is
					 * reversible by sending again, and a confirm on a routine step is
					 * how people learn to click through confirms.
					 */}
					{bulkMode && bulkEligible.length > 0 && (
						<IzCard flat className="!mb-2.5 !border-[rgba(232,194,122,.32)]">
							{/*
							 * A TOOLBAR, so it is built out of chips — not `.iz-btn`.
							 *
							 * `.iz-btn` is `width: 100%` with 14px padding and an 18px face:
							 * the full-width CTA that closes a panel. Dropped into a row
							 * beside a label it took the whole width and printed itself over
							 * the count, which no `shrink-0` can undo — the width is the
							 * button's own rule, not the flexbox's. `.iz-chip` is the
							 * vocabulary this portal already uses for an action sitting in a
							 * row, at 14px, on the ladder.
							 *
							 * One wrapping flex line rather than `iz-between`: at narrow
							 * widths the action drops to its own line and stays right-aligned
							 * on `ml-auto`, instead of squeezing the label into two.
							 */}
							<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
								<p className="iz-sm font-bold">
									{fill(t.payroll.bulkSelectedCount, {
										n: selectedIds.length,
										total: bulkEligible.length,
									})}
								</p>
								<button
									type="button"
									className="iz-chip"
									disabled={bulkBusy}
									onClick={() => {
										setBulkArmed(false);
										setSelectedPvIds(
											selectedIds.length === bulkEligible.length
												? []
												: bulkEligible.map((p) => p.id),
										);
									}}
								>
									{selectedIds.length === bulkEligible.length
										? t.payroll.bulkClear
										: t.payroll.bulkSelectAll}
								</button>
								{/*
								 * The ACT colour, the owner's colour rule, at chip size: the
								 * approved design's `.iz-btn-primary` / `.iz-btn-gold`
								 * (approved-portal-design.css:236-245), flat violet with white
								 * ink. It forced the prototype's champagne gradient, which the
								 * approved palette retired from every other act button.
								 * `!` because `.iz-chip`'s own glass, line and muted ink are
								 * un-layered CSS, which beats a plain (layered) utility.
								 */}
								<button
									type="button"
									className="iz-chip ml-auto !border-[var(--iz-act-line)] !bg-[var(--iz-act)] font-bold !text-[color:var(--iz-act-ink,#fff)] enabled:hover:!bg-[var(--iz-act-hover)] disabled:!cursor-default disabled:opacity-40"
									disabled={selectedIds.length === 0 || bulkBusy}
									onClick={() => {
										if (bulkMode === "pay" && !bulkConfirmArmed) {
											setBulkArmed(true);
											return;
										}
										void runBulkAction();
									}}
								>
									{bulkMode === "pay" ? (
										<Wallet className="h-3.5 w-3.5 shrink-0" />
									) : (
										<Send className="h-3.5 w-3.5 shrink-0" />
									)}
									{bulkBusy
										? t.payroll.bulkWorking
										: bulkMode === "pay"
											? bulkConfirmArmed
												? fill(t.payroll.bulkConfirmPaid, {
														n: selectedIds.length,
													})
												: t.payroll.bulkMarkPaid
											: t.payroll.bulkSendToPr}
								</button>
							</div>
						</IzCard>
					)}

					{filteredVouchers.length === 0 ? (
						/* The empty state stays FULL WIDTH — it is a sentence about the
						   whole list, and half a row of centred text with a hole beside it
						   reads as a layout fault rather than as an answer. */
						<IzCard className="text-center">
							{/*
							  ⚠️ A FAILED FETCH IS NOT AN EMPTY PAYROLL WEEK.

							  `pvs` is `[]` in both cases, so this card used to tell an
							  agency — in its settled, sentence-ending voice — that nobody
							  is owed anything, when in fact we could not find out. On the
							  one screen that decides who gets paid, that is the most
							  expensive thing it can say wrongly.

							  The filter-clearing button below is suppressed in that state
							  too: clearing filters cannot fix a request that failed, and
							  offering it sends the reader down the wrong path.
							*/}
							<p className="iz-sm iz-muted">
								{pvsFailed
									? t.payroll.couldNotLoadVouchers
									: payrollWeekTab === "last_last_week" && !hasActiveFilters
										? t.payroll.noSignedVouchersThisWeek
										: t.payroll.noVouchersMatch}
							</p>
							{!pvsFailed &&
								payrollWeekTab !== "last_last_week" &&
								hasActiveFilters && (
									<button
										type="button"
										className="iz-chip mt-2"
										onClick={clearFilters}
									>
										{t.payroll.clearFilters}
									</button>
								)}
						</IzCard>
					) : (
						/* Two columns from `xl`, like the Receipts, Disputes and Overtime
						   queues below it. `items-start` so a voucher carrying an extra
						   line does not stretch the one beside it. Nothing in this card
						   truncates — the file has no `truncate` at all — so halving the
						   width costs no words; the id gets `break-words` because a UUID is
						   one unbreakable token that would otherwise run past the card. */
						<div className="iz-approved-voucher-table-scroll">
							<table className="iz-approved-voucher-table">
								<thead>
									<tr>
										<th>{t.approvedDesign.prVoucher}</th>
										<th className="iz-money">{t.approvedDesign.wages}</th>
										<th className="iz-money">{t.approvedDesign.drinksTips}</th>
										<th className="iz-money">
											{t.approvedDesign.otherEarnings}
										</th>
										<th className="iz-money">{t.approvedDesign.deductions}</th>
										<th className="iz-money">{t.payroll.netPayable}</th>
										<th>{t.approvedDesign.statusAction}</th>
									</tr>
								</thead>
								<tbody>
									{filteredVouchers.map((pv) => {
										const selectable = isBulkEligible(pv);
										const ticked = selectedIds.includes(pv.id);
										const amounts = summarizePv(pv);
										// The figure the Deductions cell prints, named once so its
										// red follows the same number (`!== 0`, as pvBreakdownRows:
										// deductions are stored NEGATIVE, so `> 0` would never fire).
										const deductionsRm = amounts.deductions - pv.deduct;
										return (
											<tr key={pv.id}>
												<td>
													<div className="flex gap-3">
														{bulkMode && (
															<label className="flex shrink-0 cursor-pointer items-start pt-4">
																<input
																	type="checkbox"
																	className="h-4 w-4 cursor-pointer accent-[var(--iz-gold-l)] disabled:cursor-not-allowed disabled:opacity-30"
																	checked={ticked}
																	disabled={!selectable || bulkBusy}
																	aria-label={fill(
																		bulkMode === "pay"
																			? t.payroll.bulkSelectForPay
																			: t.payroll.bulkSelectForSend,
																		{ ref: pvVoucherRef(pv) || pv.prName },
																	)}
																	onChange={(e) => {
																		setBulkArmed(false);
																		setSelectedPvIds((prev) =>
																			e.target.checked
																				? [...prev, pv.id]
																				: prev.filter((id) => id !== pv.id),
																		);
																	}}
																/>
															</label>
														)}
														<PvCardSummary
															pv={pv}
															agencyPRs={voucherRoster}
															latestIssuedMs={latestIssuedMs}
														/>
													</div>
												</td>
												<td className="iz-money">{formatRM(amounts.wages)}</td>
												<td className="iz-money">
													{formatRM(amounts.drinks + amounts.tips)}
												</td>
												<td className="iz-money">
													{formatRM(amounts.overtime + amounts.other)}
												</td>
												<td
													className={
														deductionsRm !== 0
															? "iz-money iz-money--deduction"
															: "iz-money"
													}
												>
													{formatRM(deductionsRm)}
												</td>
												<td className="iz-money iz-money--net">
													{formatRM(getPvNetTotal(pv))}
												</td>
												<td>
													<IzPill variant={statusPill(pv.status)}>
														{agencyPvStatusLabel(pv.status, t)}
													</IzPill>
													<button
														type="button"
														className="iz-btn iz-btn-soft"
														onClick={() => setDetailId(pv.id)}
													>
														{t.approvedDesign.reviewVoucher}
													</button>
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
					)}
				</OutletSection>
			)}

			{pvSubTab === "receipts" && (
				<AgencyReceiptsPanel
					weekStartIso={activeWeekBounds.weekStartIso}
					weekEndIso={activeWeekBounds.weekEndIso}
					includesOlder={weekIncludesOlder}
					focusReceiptId={receiptFromSearch}
					kinds={moneyKinds}
					day={moneyDay}
					onKindsChange={setMoneyKinds}
					onDayChange={setMoneyDay}
					onOpenPv={(voucherId) => setDetailId(voucherId)}
				/>
			)}
		</div>
	);
}

// Takes `t` rather than reading it itself: this is a plain helper, not a
// component, so it cannot call the locale hook. Its only caller is a component
// that already holds one.
function receiptScanStatusPill(
	scan: PrReceiptScan,
	t: PortalTranslations,
): {
	variant: "green" | "amber" | "red" | "ink" | "violet" | "gold";
	label: string;
} {
	if (scan.logSource === "manual") {
		if (scan.agencyVerification === "pending")
			return { variant: "amber", label: t.payroll.verify };
		if (scan.agencyVerification === "approved")
			return { variant: "green", label: t.payroll.verified };
		if (scan.agencyVerification === "rejected")
			return { variant: "ink", label: t.payroll.rejected };
	}
	const variant =
		scan.status === "paid"
			? "green"
			: scan.status === "in_pv"
				? "amber"
				: "ink";
	return { variant, label: receiptStatusLabel(scan.status, t) };
}

function ReceiptScanRow({
	scan,
	onClick,
	compact = false,
	onVerify,
}: {
	scan: PrReceiptScan;
	onClick?: () => void;
	/** Hide line items — used on the agency receipts list (details in sheet). */
	compact?: boolean;
	onVerify?: (scanId: string, decision: "approved" | "rejected") => void;
}) {
	const { t } = usePortalLocale();
	const [y, m, d] = scan.date;
	const entry = receiptEntryMethod(scan);
	const pendingSelfLog =
		scan.logSource === "manual" && scan.agencyVerification === "pending";
	const statusPill = receiptScanStatusPill(scan, t);

	const body = (
		<IzCard
			flat
			className={`!mb-2${pendingSelfLog ? " iz-receipt-selflog-pending" : ""}${onClick && !pendingSelfLog ? " !mb-0 transition-colors hover:border-[var(--iz-gold-d)]" : ""}`}
		>
			<div className="iz-between items-start gap-2">
				<div className="min-w-0">
					<div className="flex flex-wrap items-center gap-2">
						<p className="iz-heading text-base font-bold">{scan.receiptRef}</p>
						{/* How it was captured — a label, so neutral; its state is the
						    pill on the right. */}
						{scan.logSource === "manual" && (
							<IzPill variant="label">{t.agencyHub.selfLog}</IzPill>
						)}
					</div>
					<p className="iz-tiny iz-muted2 mt-0.5 iz-nums">{scan.id}</p>
					<p className="iz-tiny iz-muted mt-0.5">
						{scan.prName} · {scan.outlet}
					</p>
					{scan.manualReason && (
						<p className="iz-tiny text-[var(--iz-amber)] mt-1">
							{scan.manualReason}
						</p>
					)}
					{scan.prId && (
						<p className="iz-tiny iz-muted2">
							{t.agencyPv.prIdLabel} {scan.prId}
						</p>
					)}
					<p className="iz-tiny iz-muted2 mt-0.5">
						{receiptEntryLoggedLabel(scan, t)}
					</p>
					<p className="iz-tiny iz-muted2">
						{t.table.shiftDay} {d}/{m}/{y}
					</p>
				</div>
				<div className="flex shrink-0 items-start gap-2 text-right">
					<div>
						{scan.logSource === "manual" ? (
							<IzPill variant={statusPill.variant}>{statusPill.label}</IzPill>
						) : (
							<IzPill variant="label">
								{receiptEntryMethodLabel(entry, t)}
							</IzPill>
						)}
						<p className="iz-ledger mt-1 text-sm font-bold">
							{formatRM(scan.totalLogged)}
						</p>
						<p className="iz-tiny iz-muted2">
							{t.agencyPv.commissionShort} {formatRM(scan.totalCommission)}
						</p>
					</div>
					{onClick && !pendingSelfLog && (
						<ChevronRight
							className="mt-1 h-4 w-4 text-[var(--iz-muted)]"
							aria-hidden
						/>
					)}
				</div>
			</div>
			{!compact && (
				<div className="mt-2 border-t border-[var(--iz-line)] pt-2">
					{scan.items.map((item) => (
						<p
							key={`${scan.id}-${item.label}`}
							className="iz-tiny iz-muted py-0.5"
						>
							{item.qty}× {item.label} · {formatRM(item.amount)}
						</p>
					))}
				</div>
			)}
			{pendingSelfLog && onVerify && (
				<div className="mt-2 flex gap-2 border-t border-[var(--iz-line)] pt-2">
					<button
						type="button"
						className="iz-btn iz-btn-soft flex-1 !py-1.5 !text-xs"
						onClick={() => onVerify(scan.id, "rejected")}
					>
						{t.common.reject}
					</button>
					<button
						type="button"
						className="iz-btn iz-btn-primary flex-1 !py-1.5 !text-xs"
						onClick={() => onVerify(scan.id, "approved")}
					>
						<CheckCircle2 className="h-3 w-3" /> {t.agencyPv.verifySelfLog}
					</button>
				</div>
			)}
		</IzCard>
	);

	if (onClick && !pendingSelfLog) {
		return (
			<button
				type="button"
				className="mb-2 block w-full text-left"
				onClick={onClick}
			>
				{body}
			</button>
		);
	}

	return body;
}

/**
 * The rail's captions, keyed by the STEP's own key.
 *
 * `PV_WORKFLOW_STEPS` is a module-scope const in `pv-breakdown`, so its `label`
 * is a finished English string it has no hook to translate. Resolving here — by
 * key, through a FUNCTION of the dictionary — leaves the order and the enum
 * where they belong and puts only the words under the locale. Holding a key
 * *name* instead would type-check and render "stepRaisePv" on screen.
 *
 * Falls through to the step's own label, so a step added over there still shows
 * something rather than blanking the rail.
 */
const PV_WORKFLOW_STEP_LABELS: Record<
	string,
	(t: PortalTranslations) => string
> = {
	raise: (t) => t.agencyPv.stepRaisePv,
	finance: (t) => t.payroll.financeSign,
	sent: (t) => t.agencyPv.stepSentToPr,
	signed: (t) => t.agencyPv.stepPrSigned,
	paid: (t) => t.agencyPv.stepPaid,
};

function PvWorkflowRail({ status }: { status: PrPvStatus }) {
	const { t } = usePortalLocale();
	const active = pvWorkflowStepIndex(status);
	return (
		<div className="mb-2.5 flex gap-1 overflow-x-auto pb-1">
			{PV_WORKFLOW_STEPS.map((step, idx) => {
				const done = idx <= active;
				const current = idx === active;
				return (
					<div
						key={step.key}
						className={`shrink-0 rounded-lg border px-2 py-1.5 text-center ${
							current
								? "border-[var(--iz-gold)] bg-[rgba(232,194,122,.12)]"
								: done
									? "border-[var(--iz-green)]/40 text-[var(--iz-green)]"
									: "border-[var(--iz-line)] text-[var(--iz-muted)]"
						}`}
					>
						<p className="iz-tiny font-semibold">
							{PV_WORKFLOW_STEP_LABELS[step.key]?.(t) ?? step.label}
						</p>
					</div>
				);
			})}
		</div>
	);
}

function PvBreakdownCard({
	breakdown,
	lines,
}: {
	breakdown: PvEarningsBreakdown;
	lines: PvLinesState;
}) {
	const { t } = usePortalLocale();
	// One shared builder — this list used to be a byte-identical copy of the one
	// in `AgencyPaidPvDetail`, deduction-hiding `> 0` filter and all. Without the
	// real lines the split would be the list row's stand-in filed under "Other",
	// so it waits for them and says so.
	const rows = pvLinesReady(lines) ? pvBreakdownRows(breakdown, t) : [];
	return (
		<IzCard flat className="mb-2.5">
			{/* `uppercase` carries the heading's shouty look, which used to be baked
			    into the literal. Chinese has no case, so the class is a no-op there —
			    a second all-caps key would have been a second term for a heading the
			    dictionary already names. */}
			<p className="iz-card-sect mb-2">{t.payroll.fourPartBreakdown}</p>
			{lines === "loading" && (
				<p className="iz-tiny iz-muted2">{t.agencyPv.breakdownLinesLoading}</p>
			)}
			{lines === "error" && (
				<p className="iz-tiny text-[var(--iz-red)]">
					{t.agencyPv.breakdownLinesFailed}
				</p>
			)}
			{rows.map((r) => (
				<div key={r.key} className="iz-v-sum">
					<span className="iz-muted">{r.label}</span>
					{/* Red on a deduction — the owner's colour code. */}
					<b className={r.tone === "red" ? "text-[var(--iz-red)]" : undefined}>
						{formatRM(r.value)}
					</b>
				</div>
			))}
			<div className="iz-v-sum tot">
				<span>{t.payroll.subtotal}</span>
				<b className="iz-nums font-semibold text-[var(--iz-txt)]">
					{formatRM(breakdown.total)}
				</b>
			</div>
		</IzCard>
	);
}

type FinanceInk = { w: number; h: number; strokes: [number, number][][] };

/**
 * The agency's signature pad — drawn, or one tap with the signature on file.
 *
 * Shared by the two places a voucher asks for it: before the send (the normal
 * rail) and before recording payment on a voucher the PR signed but the agency
 * never did (sent before the 3 Aug 2026 finance gate). Payment now needs both
 * signatures, so without the second place those vouchers could never be paid.
 */
function FinanceSignPad({
	title,
	body,
	signError,
	signOpen,
	onOpenPad,
	onClosePad,
	storedSignature,
	isSigning,
	onSign,
}: {
	title: string;
	body: string;
	signError: string | null;
	signOpen: boolean;
	onOpenPad: () => void;
	onClosePad: () => void;
	storedSignature: FinanceInk | null;
	isSigning: boolean;
	onSign: (ink: FinanceInk) => void;
}) {
	const { t } = usePortalLocale();
	return (
		<div className="mt-2 rounded-xl border border-[rgba(232,194,122,.35)] p-3">
			<p className="iz-sm font-bold">{title}</p>
			<p className="iz-tiny iz-muted2 mt-0.5">{body}</p>
			{signError && (
				<p className="iz-tiny mt-1.5 text-[var(--iz-red,#c0554f)]">
					{signError}
				</p>
			)}
			{signOpen ? (
				<div className="mt-2">
					<PrSignaturePad
						label={t.payroll.drawYourSignature}
						onConfirm={() => {
							/* the PNG is not persisted — strokes are */
						}}
						onConfirmInk={(ink) => onSign(ink)}
						onCancel={onClosePad}
					/>
				</div>
			) : storedSignature ? (
				/*
				 * Tap-to-sign. The stored ink is PRE-LOADED, never applied
				 * automatically: opening the voucher and pressing this is still the
				 * act of signing, and the preview above the button shows exactly
				 * which mark is about to go on the document. Drawing a fresh one
				 * stays available, because a signer must be able to sign as
				 * themselves today rather than as their past self.
				 */
				<>
					<div className="mt-2 flex h-14 items-end rounded-lg border border-[var(--iz-line)] bg-white/95 px-2 py-1">
						<SignatureInkMark
							ink={JSON.stringify(storedSignature)}
							label={t.payroll.yourSignatureOnFile}
							className="h-10 w-full"
						/>
					</div>
					<button
						type="button"
						className="iz-btn iz-btn-primary mt-2 w-full"
						disabled={isSigning}
						onClick={() => onSign(storedSignature)}
					>
						<Pencil className="h-4 w-4" />
						{isSigning ? t.payroll.signing : t.payroll.signWithMySignature}
					</button>
					<button
						type="button"
						className="iz-btn iz-btn-ghost mt-1.5 w-full"
						disabled={isSigning}
						onClick={onOpenPad}
					>
						{t.agencyPv.drawDifferentSignature}
					</button>
				</>
			) : (
				<>
					<button
						type="button"
						className="iz-btn iz-btn-primary mt-2 w-full"
						disabled={isSigning}
						onClick={onOpenPad}
					>
						<Pencil className="h-4 w-4" /> {t.agencyPv.signThisVoucher}
					</button>
					<p className="iz-tiny iz-muted2 mt-1 text-center">
						{t.agencyPv.saveSignatureHint}
					</p>
				</>
			)}
		</div>
	);
}

function PvDetail({
	pv,
	receiptScans,
	onClose,
}: {
	pv: PrPaymentVoucher;
	receiptScans: PrReceiptScan[];
	onClose: () => void;
}) {
	const { t } = usePortalLocale();
	const {
		editLines,
		sendToPr,
		resend,
		resolveDispute,
		overrideSigned,
		financeSign,
		isSigning,
		markPaid,
	} = useAgencyPvs();
	const [signOpen, setSignOpen] = useState(false);
	const [signError, setSignError] = useState<string | null>(null);
	const [bankRef, setBankRef] = useState("");
	const deductId = useId();
	const voucherRoster = useVoucherRoster();
	const toast = useStore((s) => s.toast);
	// The letterhead the printed voucher carries — the signed-in agency, so this
	// document names the same company the PR's copy of it does. Undefined on a
	// demo session, which falls the template back to its own issuer.
	const pvIssuer = usePvIssuer();
	// The list omits line items — pull the full voucher (falls back to the list
	// row until it resolves). `linesState` says which of the two is on screen, so
	// the list row's stand-in is never presented as the voucher's lines.
	const { pv: v, lines: linesState } = useAgencyPvDetailState(pv.id, pv);
	// "signed by" a person — `finance_head_name` can hold an email or a user id.
	const signerName = useAgencySignerName()(v.financeHeadName);
	// Shares the day-review panel's fetch (same query key), so the button and the
	// panel below it can never disagree about whether a day is held.
	const { sendGate } = useAgencyPvDayReview(pv.id);
	const [editing, setEditing] = useState(false);
	const [overrideOpen, setOverrideOpen] = useState(false);
	const [overrideReason, setOverrideReason] = useState("");
	const can = useAgencyCan();
	const canOverride = can("overrideSignedPv");
	/*
	 * IS THIS VOUCHER ON THE WEEK THAT IS STILL RUNNING?
	 *
	 * Owner's rule (12 Aug 2026): a PV under **This Week** carries no signing
	 * function — it signs from Last Week. The reason is that the figures are not
	 * final: a shift worked tonight, a receipt logged tomorrow or a penalty
	 * charged before the send all still change the total, and a finance signature
	 * is an attestation to a total.
	 *
	 * Derived from the VOUCHER's own week, not from which tab happens to be
	 * selected. The tab is where the user clicked; the week is a property of the
	 * document, and it is the same answer whether the card was reached from This
	 * Week, from a `?status=` deep link, or from Payment Week. Gating on the tab
	 * would leave the pad reachable by the other two routes into this card.
	 *
	 * Uses the SAME helper and the SAME three bounds the list uses to sort
	 * vouchers into tabs, so "is in the This Week list" and "is refused a
	 * signature" cannot drift apart.
	 */
	const { weekStillOpen, thisWeekCycle } = useMemo(() => {
		const thisWeek = demoPayrollWeekBoundsForWeeksAgo(-1);
		const lastWeek = demoPayrollWeekBoundsForWeeksAgo(0);
		const lastLastWeek = demoPayrollWeekBoundsForWeeksAgo(1);
		return {
			thisWeekCycle: thisWeek.cycle,
			weekStillOpen: pvBelongsToPayrollWeek(
				v,
				thisWeek.weekStartIso,
				thisWeek.weekEndIso,
				lastWeek.weekStartIso,
				lastLastWeek.weekStartIso,
			),
		};
	}, [v]);
	const [rows, setRows] = useState<PrPvRow[]>(v.rows);
	const [deduct, setDeduct] = useState(v.deduct);

	/**
	 * Has the agency signed? Read from the voucher, never from local state — the
	 * server is the authority, and a locally-remembered signature would leave the
	 * Send button enabled against a 409.
	 */
	const financeSigned = Boolean(v.financeHeadSignedAt);
	/** Who signed for the agency, as the dual-sign row names them. */
	const agencySignerLabel =
		[
			signerName,
			v.financeHeadRole ? portalRoleLabel(v.financeHeadRole, t) : null,
		]
			.filter((part): part is string => Boolean(part?.trim()))
			.join(" · ") || t.agencyPv.agencySignatory;

	/**
	 * The signer's own signature on file, if they have recorded one — the ink the
	 * tap-to-sign button sends. Null means no stored signature OR stored ink that
	 * will not parse, and both cases fall back to the pad: a one-tap button that
	 * posts something the server rejects would be worse than no button.
	 */
	const { ink: storedSignature } = useMySignature();

	const handleFinanceSign = async (ink: {
		w: number;
		h: number;
		strokes: [number, number][][];
	}) => {
		setSignError(null);
		try {
			await financeSign({ id: pv.id, signature: ink });
			setSignOpen(false);
			// A SIGNED voucher was signed late, to be paid — "send it now" would
			// point at a step it passed long ago.
			toast(
				pv.status === "SIGNED"
					? t.agencyPv.voucherSignedCanPay
					: t.payroll.voucherSignedCanSend,
				"success",
			);
		} catch (error) {
			// The server's refusal verbatim: each one is a real rule (already sent,
			// wrong role), not a generic failure the agency has to guess at.
			setSignError(
				(error as { response?: { data?: { message?: string } } } | null)
					?.response?.data?.message ?? t.payroll.couldNotRecordSignature,
			);
		}
	};
	// Refresh the editable copy when the real line items arrive.
	useEffect(() => {
		if (!editing) {
			setRows(v.rows);
			setDeduct(v.deduct);
		}
	}, [v, editing]);

	// The printed voucher needs the REAL account, not a demo fixture — see the
	// note on buildAgencyPayee. Blank when the PR has not entered one.
	const payeeBank = useVoucherPayeeBank(v.id);
	const payee = buildAgencyPayee(v, voucherRoster, payeeBank.data);
	const { logout } = useAuth();
	const [pdfOpening, setPdfOpening] = useState(false);
	/**
	 * Opens the SERVER's voucher PDF in a new tab.
	 *
	 * The tab is opened SYNCHRONOUSLY, before the await, and only then pointed at
	 * the URL. A `window.open` that happens after an awaited request is a popup
	 * the browser did not see the click for, and Safari and Firefox block it —
	 * the user would press PDF and get nothing at all, which is a worse failure
	 * than the HTML tab this replaced.
	 *
	 * A demo voucher has no backend row and therefore no ticket to mint; it says
	 * so rather than opening a tab onto a 404.
	 */
	const openOfficialPdf = async () => {
		if (!pvIssuer.issuer || pdfOpening) return;
		if (!isBackedVoucherId(v.id)) {
			toast(t.payroll.officialPvDemoOnly, "warn");
			return;
		}
		const tab = window.open("", "_blank");
		setPdfOpening(true);
		try {
			const links = await createVoucherExportTicket(v.id, logout);
			if (tab) tab.location.href = links.pdfUrl;
			else window.location.href = links.pdfUrl;
			toast(t.payroll.officialPvOpened, "success");
		} catch (error) {
			tab?.close();
			toast(
				toMutationError(error, t.payroll.officialPvFailed)?.message ??
					t.payroll.officialPvFailed,
				"warn",
			);
		} finally {
			setPdfOpening(false);
		}
	};
	const breakdown = summarizePv(editing ? { ...v, rows, deduct } : v);
	const prHasSigned = Boolean(
		v.prSignedAt || v.status === "PAID" || v.status === "SIGNED",
	);
	const prSigPreview = v.prSignatureDataUrl;
	const disputeDays = disputeDaysRemaining(v.disputedAt);
	const displayPv: PrPaymentVoucher = editing
		? reconcilePvTotals({ ...v, rows, deduct })
		: v;

	const saveEdit = () => {
		// Never save while the rows are the list row's stand-in: that would
		// replace the voucher's real lines with the single "week total" line.
		if (!pvLinesReady(linesState)) return;
		editLines(pv.id, rows, deduct);
		setEditing(false);
	};

	return (
		<>
			<div className="iz-pv-detail-bar mb-2.5">
				<div className="iz-pv-detail-bar-main">
					<IzPill variant={statusPill(pv.status)}>
						{agencyPvStatusLabel(pv.status, t)}
					</IzPill>
					{/* The printed number — the name every document, PDF and PR
					    screen uses. The uuid is a database key, one unbreakable
					    token that tells the reader nothing; it stays the fallback
					    only for a voucher that was never numbered. */}
					<span className="iz-pv-detail-id">{pvVoucherRef(pv) || "—"}</span>
				</div>
				<button type="button" className="iz-chip" onClick={onClose}>
					{t.common.close}
				</button>
			</div>
			{/* `v`, the DETAIL copy — only the detail read carries the IC check.
			    An amber NOTICE, not a door: a plain <div> with no `__cta` and no
			    arrow, so no `a.iz-alert` hover or lift rule can reach it. */}
			{v.prIcMismatch && (
				<div className="iz-alert iz-alert--amber iz-alert--notice">
					<span className="iz-alert__head">
						<AlertTriangle className="iz-alert__icon" aria-hidden />
						<span className="iz-alert__title">
							{t.izPv.prIcDiffersFromProfile}
						</span>
					</span>
				</div>
			)}

			<PvWorkflowRail status={pv.status} />

			<IzCard flat className="mb-2">
				<p className="iz-card-sect">{t.payroll.dualSignPv}</p>
				{/*
					WHO SIGNED, AND AS WHAT — both read off this voucher.
					
					This printed `FINANCE_HEAD_LABEL`, a demo constant reading
					"Finance Head · Atlas Agency". Two things wrong on a real session:
					it announced every signer as the finance head (an OWNER signed
					PV-000010, reported 3 Sep 2026), and it hardcoded ONE agency's
					trading name onto every agency's voucher — the same demo-data leak
					`.cursor/rules/no-demo-data-on-real-sessions.mdc` covers, hidden
					here because the agency testing it happened to be Atlas.
					
					A voucher with no recorded capacity prints the agency alone rather
					than guessing a title; see migration 0149.

					IN WORDS, NOT A FORM WITH BLANKS. The line was "{capacity · agency}:
					{name} · pending", so an unsigned voucher read "Atlas Agency: ·
					pending" — a label, a colon, nothing, and a status that is wrong on
					a PAID voucher sent before the agency signature was required
					(PV-000002 and PV-000006). The name is a PERSON's, through
					`signerDisplayName`, never the email `finance_head_name` can hold.
				*/}
				<p className="iz-tiny mt-1">
					{t.agencyPv.signerFirst} ·{" "}
					{financeSigned
						? fill(t.agencyPv.agencySignedBy, {
								name: agencySignerLabel,
								when: formatPvSignStamp(v.financeHeadSignedAt),
							})
						: pv.status === "SIGNED" || pv.status === "PAID"
							? t.agencyPv.agencyNoSignatureOnRecord
							: t.agencyPv.agencyWaitingToSign}
				</p>
				{/* The drawn mark, read from the voucher's own `finance_head_signature`.
				    Reads `v`, not `pv` — the ink rides on the DETAIL fetch, and the list
				    row has never carried it. The demo data URL is the fallback, not the
				    source: it is drawn from the signer's NAME, so preferring it showed a
				    signature for anyone on file. */}
				{financeSigned && (
					<div className="iz-pv-sig-preview mt-1.5">
						{v.financeHeadSignatureInk ? (
							<SignatureInkMark
								ink={v.financeHeadSignatureInk}
								label={fill(t.agencyPv.signatureOf, {
									name: agencySignerLabel,
								})}
							/>
						) : v.financeHeadSignatureDataUrl ? (
							<img
								src={v.financeHeadSignatureDataUrl}
								alt={fill(t.agencyPv.signatureOf, {
									name: agencySignerLabel,
								})}
							/>
						) : null}
					</div>
				)}
				<p className="iz-tiny iz-muted mt-2">
					{t.agencyPv.signerSecond} · PR ({pv.prName}):
					{prHasSigned ? (
						<>
							{" "}
							<b className="text-[var(--iz-txt)]">{pv.prName}</b>
							{v.prSignedAt ? ` · ${formatPvSignStamp(v.prSignedAt)}` : ""}
							{" · "}
							<span className="text-[var(--iz-green)]">
								{t.agencyPv.eSignOnFile} ✓
							</span>
						</>
					) : pv.status === "SENT" || pv.status === "PENDING_REVIEW" ? (
						` ${t.agencyPv.awaitingManualSign}`
					) : (
						" —"
					)}
				</p>
				{prHasSigned && (v.prSignatureInk || prSigPreview) && (
					<div className="iz-pv-sig-preview mt-1.5">
						{v.prSignatureInk ? (
							<SignatureInkMark
								ink={v.prSignatureInk}
								label={fill(t.agencyPv.signatureOf, { name: pv.prName })}
							/>
						) : (
							<img
								src={prSigPreview}
								alt={fill(t.agencyPv.signatureOf, { name: pv.prName })}
							/>
						)}
					</div>
				)}
			</IzCard>

			<PvBreakdownCard breakdown={breakdown} lines={linesState} />

			{pv.status === "DISPUTED" && (
				<IzCard flat className="mb-2 border-[var(--iz-red)]">
					<p className="iz-tiny font-bold text-[var(--iz-red)]">
						{t.payroll.prDisputeResolveWithin}
					</p>
					{pv.disputedAt && (
						<p className="iz-tiny iz-muted2 mt-0.5">
							{t.agencyPv.raised} {pv.disputedAt}
						</p>
					)}
					{disputeDays !== null && (
						<p className="iz-tiny flex items-center gap-1 text-[var(--iz-amber)] mt-1">
							<Clock className="h-3 w-3" />
							{disputeDays > 0
								? fill(t.agencyPv.daysLeftToAdjust, { n: disputeDays })
								: t.payroll.past7DaysFollowUp}
						</p>
					)}
					{pv.disputeUpdatedAt && (
						<p className="iz-tiny text-[var(--iz-amber)]">
							{t.agencyPv.prUpdated} {pv.disputeUpdatedAt}
						</p>
					)}
					{pv.prDisputeReason && (
						<div className="mt-2 rounded-[12px] border border-[rgba(255,107,107,.2)] bg-[rgba(0,0,0,.15)] p-3">
							<p className="iz-tiny iz-muted2 tracking-wide">
								{t.payroll.prReason}
							</p>
							<p className="iz-sm mt-1 leading-relaxed">{pv.prDisputeReason}</p>
						</div>
					)}
					{pv.disputeNote && (
						<p className="iz-tiny iz-muted mt-2">
							<b className="text-[var(--iz-muted)]">{t.payroll.agencyNote}</b>{" "}
							{pv.disputeNote}
						</p>
					)}
				</IzCard>
			)}

			{/* Readable lines counted from 1, the voucher's own week instead of
			    "Weekly", the signer by name, and an honest stand-in row until the
			    lines arrive — the same reading History's paid voucher gets. */}
			<PvSummaryView
				pv={withLinesStateNote(
					withRowNumbersFromOne(
						withReadableHeader(withReadableLines(displayPv, t), signerName, t),
					),
					linesState,
					t,
				)}
				payee={payee}
				className="mb-2.5"
			/>

			{receiptScans.length > 0 && (
				<OutletSection
					title={t.payroll.receiptScans}
					iconKey="Receipt scans"
					hint={`${receiptScans.length} ${t.payroll.onThisPv}`}
				>
					{receiptScans.map((scan) => (
						<ReceiptScanRow key={scan.id} scan={scan} />
					))}
				</OutletSection>
			)}

			{/*
			 * ⚠️ `can("raisePv")` — these three carried NO permission term while
			 * every sibling write on this page does (`raisePv` at the send and
			 * re-issue buttons, `canOverride` on the signed-PV override,
			 * `canWaive` on cancellation fees).
			 *
			 * An agency DIRECTOR holds `payment_voucher:read` and reaches this page
			 * legitimately, so they were shown "Edit line items" (description,
			 * amount and deduction inputs plus Save), "Resend to PR" and "Resolve
			 * dispute and reassign" — all of which write, and all of which the
			 * server refuses. A Director oversees and does not sign; that is the
			 * distinction the rest of this page already makes.
			 */}
			{canEditDisputedLines(can, pv.status) &&
				rows.length > 0 &&
				pvLinesReady(linesState) && (
					<OutletSection
						title={t.payroll.editLineItems}
						iconKey="Edit line items"
						hint={t.payroll.disputeResolution}
						trailing={
							<button
								type="button"
								className="iz-chip"
								onClick={() => setEditing(!editing)}
							>
								<Pencil className="mr-1 inline h-3 w-3" />{" "}
								{editing ? t.common.cancel : t.common.edit}
							</button>
						}
					>
						<IzCard>
							{rows.map((r, idx) => (
								<div
									key={r.i}
									className="iz-v-sum border-b border-[var(--iz-line)] py-2 last:border-0"
								>
									<div className="min-w-0 pr-2">
										{editing ? (
											<input
												className="w-full rounded bg-[var(--iz-bg2)] px-2 py-1 text-sm"
												value={r.desc}
												onChange={(e) => {
													const next = [...rows];
													next[idx] = { ...r, desc: e.target.value };
													setRows(next);
												}}
											/>
										) : (
											<span className="iz-sm">{r.desc}</span>
										)}
										<p className="iz-tiny iz-muted2 mt-0.5">
											{/* Display only — `rows` keeps the packed ref the save writes back. */}
											{formatPayrollDay(r.date, t)}
											{r.day ? ` (${r.day})` : ""} · {r.outlet} ·{" "}
											{pvRefLabel(r.ref, t)}
										</p>
									</div>
									{editing ? (
										<input
											type="number"
											className="w-20 rounded bg-[var(--iz-bg2)] px-2 py-1 text-right text-sm"
											value={r.amt}
											onChange={(e) => {
												const next = [...rows];
												next[idx] = { ...r, amt: Number(e.target.value) };
												setRows(next);
											}}
										/>
									) : (
										<b className="iz-ledger shrink-0">{formatRM(r.amt)}</b>
									)}
								</div>
							))}
							{editing && (
								<div className="mt-2">
									<label htmlFor={deductId} className="iz-tiny iz-muted">
										{t.payroll.deductions}
									</label>
									<input
										id={deductId}
										type="number"
										className="mt-1 w-full rounded-xl border border-[var(--iz-line)] bg-[var(--iz-bg2)] px-3 py-2 text-sm"
										value={deduct}
										onChange={(e) => setDeduct(Number(e.target.value))}
									/>
									<button
										type="button"
										className="iz-btn iz-btn-primary mt-2 w-full"
										onClick={saveEdit}
									>
										{t.payroll.saveDisputeEdit}
									</button>
								</div>
							)}
						</IzCard>
					</OutletSection>
				)}

			{/* No letterhead, no document — see AgencyPaidPvDetail for the why. */}
			<div className="mt-2.5 flex gap-2">
				{/*
					OPENS THE SERVER'S PDF — the same bytes the PR downloads.
					
					It used to call `downloadPvBreakdownPdf`, which wrote HTML into a
					blank tab: a page that looks like a voucher but has no PDF viewer
					around it — no page controls, no download, no print — while the PR
					opened a real PDF. Two renderings of one signed document, and only
					one of them was a document.
					
					Still gated on `pvIssuer.issuer`: a session that cannot say which
					company it is has no business printing a letterhead, and that rule
					predates this change.
				*/}
				<button
					type="button"
					disabled={!pvIssuer.issuer || pdfOpening}
					className="iz-btn iz-btn-soft min-w-0 flex-1 !py-2.5 !text-xs disabled:opacity-50"
					onClick={() => void openOfficialPdf()}
				>
					<FileText className="h-4 w-4 shrink-0" /> PDF
				</button>
				<button
					type="button"
					disabled={!pvIssuer.issuer}
					className="iz-btn iz-btn-soft min-w-0 flex-1 !py-2.5 !text-xs disabled:opacity-50"
					onClick={() => {
						if (!pvIssuer.issuer) return;
						downloadPvBreakdownCsv(displayPv, payee, pvIssuer.issuer);
						toast(t.payroll.excelDownloaded, "success");
					}}
				>
					<Sheet className="h-4 w-4 shrink-0" /> Excel
				</button>
			</div>
			{!pvIssuer.issuer && (
				<p className="iz-tiny iz-muted2 mt-1.5 text-center">
					{pvIssuer.status === "loading"
						? t.agencyPv.loadingLetterhead
						: t.agencyPv.letterheadUnavailable}
				</p>
			)}
			<p className="iz-tiny iz-muted2 mt-1.5 text-center">
				{t.agencyPv.printLayoutNote}
			</p>

			{/* `pr-demo`'s plain-text receipt, not the letterhead PDF — same name,
			    different function, prints no issuer. Deliberately not gated on
			    `pvIssuer`. */}
			{pv.status === "PAID" && (
				<button
					type="button"
					className="iz-btn iz-btn-primary mt-2 w-full"
					onClick={() => {
						downloadPvReceipt(displayPv, {
							name: payee.name,
							// Blank, never a made-up bank (no payee-bank access = no account).
							bank: payee.bank ?? "",
							acc: payee.accountNo ?? "",
							ic: payee.ic ?? pv.prIc ?? "",
						});
						toast(t.payroll.receiptDownloaded, "success");
					}}
				>
					<Receipt className="h-4 w-4" /> {t.payroll.downloadPaymentReceipt}
				</button>
			)}

			{/* The day review gates this: the backend refuses a send while any day is
			    held or undecided, so the button says why instead of 409-ing. */}
			{canSendToPr(can, pv.status) && (
				<>
					{/*
					 * The agency's own signature, ahead of the send — the rail's
					 * "Finance sign" step, which until 3 Aug 2026 was a label with no
					 * action behind it. The server refuses the send without it (409),
					 * so the pad is offered here rather than letting the button fail.
					 */}
					{/* Why you cannot sign yet, as the amber notice — a plain <div>,
					    never a link: no `__cta`, no arrow, nothing that lifts. */}
					{!financeSigned && weekStillOpen && (
						<div className="iz-alert iz-alert--amber iz-alert--notice mt-2">
							<span className="iz-alert__head">
								<AlertTriangle className="iz-alert__icon" aria-hidden />
								<span className="iz-alert__title">
									{t.agencyPv.signingOpensWhenWeekCloses}
								</span>
							</span>
							{/* Split around the bold tab NAME, not mid-sentence by accident:
							    the cycle rides in as a {cycle} slot so each language can put
							    it where its own grammar wants, and the two halves meet either
							    side of the one word that must stay emphasised. */}
							<span className="iz-alert__meta">
								{fill(t.agencyPv.weekStillOpenBody, { cycle: thisWeekCycle })}{" "}
								<b>{t.payroll.lastWeek}</b> {t.agencyPv.weekStillOpenTail}
							</span>
						</div>
					)}

					{!financeSigned && !weekStillOpen && (
						<FinanceSignPad
							title={t.payroll.financeSignatureRequired}
							body={t.agencyPv.signToAttest}
							signError={signError}
							signOpen={signOpen}
							onOpenPad={() => setSignOpen(true)}
							onClosePad={() => setSignOpen(false)}
							storedSignature={storedSignature}
							isSigning={isSigning}
							onSign={(ink) => void handleFinanceSign(ink)}
						/>
					)}
					{/*
					 * NOT RENDERED AT ALL on the in-progress week — not merely disabled.
					 *
					 * The send cannot happen before the agency signs, and signing cannot
					 * happen before the week closes, so on a live week this button has no
					 * reachable path to working. A greyed control still advertises an
					 * action and invites the reader to hunt for what unlocks it; the
					 * notice above already says what has to happen and when. The server
					 * refuses this lane too (409, same rule), so hiding it is the UI
					 * agreeing with the API rather than being the only thing enforcing it.
					 */}
					{!weekStillOpen && (
						<>
							<button
								type="button"
								className="iz-btn iz-btn-primary mt-2 w-full"
								disabled={!sendGate.allowed || !financeSigned}
								onClick={() => sendToPr(pv.id)}
							>
								<Send className="h-4 w-4" /> {t.agencyPv.sendToPrForESign}
							</button>
							{!financeSigned && (
								<p className="iz-tiny iz-muted2 mt-1 text-center">
									{t.agencyPv.signAboveFirst}
								</p>
							)}
						</>
					)}
					{/* Only once we know WHY. While the fetch is in flight the button is
						    disabled with no caption — a reason would be a guess. The day
						    review is retired, so the pointer goes to the Receipts section
						    where the approve action now lives, and to the Overtime tab for
						    a claim nobody has decided. Keyed on the two concrete blockers
						    rather than on `!allowed`, because the in-flight state is also
						    "not allowed" and has nothing to point at yet. */}
					{/* `sendGate.reason` still arrives in English from the hook; only the
						    pointer after it is under the locale here. */}
					{/* Still under the button, now as the amber notice: a plain <div>,
					    no `__cta`, no arrow — it explains, it does not go anywhere. */}
					{!sendGate.allowed &&
						(sendGate.pendingReceipts.length > 0 ||
							sendGate.pendingOvertime.length > 0) && (
							<div className="iz-alert iz-alert--amber iz-alert--notice mt-2">
								<span className="iz-alert__head">
									<AlertTriangle className="iz-alert__icon" aria-hidden />
									<span className="iz-alert__title">
										{sendGate.reason} —{" "}
										{[
											sendGate.pendingReceipts.length > 0
												? t.agencyPv.approveInPayrollReceipts
												: null,
											sendGate.pendingOvertime.length > 0
												? t.agencyPv.decideInPayrollOvertime
												: null,
										]
											.filter(Boolean)
											.join(" ")}
									</span>
								</span>
							</div>
						)}
				</>
			)}

			{canResendToPr(can, pv.status) && (
				<button
					type="button"
					className="iz-btn iz-btn-soft mt-2 w-full"
					onClick={() => resend(pv.id)}
				>
					{t.agencyPv.resendToPr}
				</button>
			)}

			{canResolveDispute(can, pv.status) && (
				<button
					type="button"
					className="iz-btn iz-btn-primary mt-2"
					onClick={() => resolveDispute(pv.id)}
				>
					{t.agencyPv.resolveDisputeAndReassign}
				</button>
			)}

			{/*
			 * Recording the bank transfer — the last step of the rail, and the one
			 * that had no action behind it: the payment week card has always said
			 * "use To pay to record each bank transfer" while offering nothing to
			 * record it with, so a signed voucher could never become paid.
			 *
			 * Only on a SIGNED voucher: paying one the PR has not counter-signed
			 * would settle a figure nobody agreed to. The bank reference is optional
			 * because a transfer can be real without its reference being to hand,
			 * and blocking the record would lose the more important fact.
			 */}
			{/*
			 * Payment needs BOTH signatures (server-enforced since 28 Sep 2026). A
			 * voucher the PR signed but the agency never did — sent before the
			 * finance gate existed — is offered the pad first; the server accepts
			 * that one missing signature on a signed voucher and refuses to
			 * replace an existing one.
			 */}
			{pv.status === "SIGNED" && can("raisePv") && !financeSigned && (
				<FinanceSignPad
					title={t.payroll.financeSignatureRequired}
					body={t.agencyPv.signBeforePaying}
					signError={signError}
					signOpen={signOpen}
					onOpenPad={() => setSignOpen(true)}
					onClosePad={() => setSignOpen(false)}
					storedSignature={storedSignature}
					isSigning={isSigning}
					onSign={(ink) => void handleFinanceSign(ink)}
				/>
			)}
			{pv.status === "SIGNED" && can("raisePv") && financeSigned && (
				<div className="mt-2 rounded-xl border border-[rgba(93,217,160,.35)] p-3">
					<p className="iz-sm font-bold">{t.payroll.recordPayment}</p>
					<p className="iz-tiny iz-muted2 mt-0.5">{t.agencyPv.markPaidHint}</p>
					<input
						type="text"
						className="mt-2 w-full rounded-lg border border-[var(--iz-line)] bg-[var(--iz-bg2)] px-2 py-1.5 text-xs"
						placeholder={t.payroll.bankReferenceOptional}
						value={bankRef}
						onChange={(e) => setBankRef(e.target.value)}
						aria-label={t.payroll.bankReference}
					/>
					<button
						type="button"
						className="iz-btn iz-btn-primary mt-2 w-full"
						onClick={() => {
							// The amount arrives as a SLOT, already run through formatRM —
							// baking "RM" into a key would give the currency a second home.
							const amount = formatRM(getPvNetTotal(pv));
							markPaid(pv.id, bankRef.trim() || undefined)
								.then(() => {
									setBankRef("");
									toast(fill(t.agencyPv.recordedAsPaid, { amount }), "success");
								})
								// The hook already toasted the server's own refusal sentence.
								.catch(() => undefined);
						}}
					>
						<CheckCircle2 className="h-4 w-4" /> {t.agencyPv.markAsPaid}
					</button>
				</div>
			)}

			{pv.overrideAudit && (
				<IzCard flat className="mt-2 border-[var(--iz-amber)]">
					<p className="iz-tiny flex items-center gap-1 text-[var(--iz-amber)]">
						<Shield className="h-3 w-3" />{" "}
						{fill(t.agencyPv.overriddenByAt, {
							by: pv.overrideAudit.by,
							at: pv.overrideAudit.at,
						})}
					</p>
					<p className="iz-tiny iz-muted mt-1">{pv.overrideAudit.reason}</p>
				</IzCard>
			)}

			{canOverride && (pv.status === "SIGNED" || pv.status === "PAID") && (
				<button
					type="button"
					className="iz-btn iz-btn-ghost mt-2 w-full"
					onClick={() => setOverrideOpen(true)}
				>
					{t.agencyPv.overrideSignedPvAuditLogged}
				</button>
			)}

			<IzSheet open={overrideOpen} onClose={() => setOverrideOpen(false)}>
				<IzCardTitle>{t.payroll.overrideSignedPv}</IzCardTitle>
				<p className="iz-tiny iz-muted mb-3">{t.agencyPv.overrideExplainer}</p>
				<textarea
					className="iz-field-input min-h-[80px]"
					value={overrideReason}
					onChange={(e) => setOverrideReason(e.target.value)}
					placeholder={t.payroll.reasonForOverride}
				/>
				<button
					type="button"
					className="iz-btn iz-btn-primary mt-3 w-full"
					disabled={!overrideReason.trim()}
					onClick={() => {
						overrideSigned(pv.id, overrideReason)
							.then(() => {
								setOverrideOpen(false);
								setOverrideReason("");
								toast(t.agencyPv.voucherReopened, "success");
							})
							// Refusal already toasted by the hook; the sheet stays open
							// with the reason typed, so nothing has to be re-entered.
							.catch(() => undefined);
					}}
				>
					{t.agencyPv.confirmOverride}
				</button>
			</IzSheet>

			{/* The day-review panel is GONE (owner's call, 23 Aug 2026): the
          Payroll › Receipts section is the review now, and the send gate
          asks about receipt statuses rather than day sign-offs. */}
			{/* Cancellation fees are charged AUTOMATICALLY now (0130), so the
          agency's decision is whether to waive one — and that decision belongs
          beside the voucher the deduction is actually on, not on the uncharged
          Finance list, which no longer sees them. Renders nothing when the
          voucher carries none, which is most of them. */}
			<CancellationFeesPanel voucherId={pv.id} canWaive={can("raisePv")} />
			<PayrollVerifyPanel voucherId={pv.id} />

			<button
				type="button"
				className="iz-btn iz-btn-soft mt-2"
				onClick={onClose}
			>
				{t.common.back}
			</button>
		</>
	);
}
