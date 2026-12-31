import {
	addDaysToIso,
	getPayrollWeekSundayIso,
} from "@agency-portal/lib/demo-clock";
import {
	getOutletReportForDates,
	mappedVelvetReportNights,
	VELVET_OUTLET_NAME,
} from "@agency-portal/lib/velvet-week-demo";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import type { ShiftSaleReport } from "@/services/shift-sale";

const h = vi.hoisted(() => ({
	report: { byDay: [], byPr: [], costByPrDay: [] } as ShiftSaleReport,
}));

vi.mock("@agency-portal/lib/outlet-identity", () => ({
	getOutletIdentity: () => ({
		outletId: "outlet-velvet",
		outletName: "Test Venue",
	}),
}));
vi.mock("@agency-portal/hooks/use-outlet-shared-queries", () => ({
	fetchAllOutletAssignments: vi.fn(async () => ({ data: [] })),
	outletAssignmentsKey: ["outlet", "today", "assignments"],
}));
vi.mock("@/lib/auth-context", () => ({
	useAuth: () => ({ logout: vi.fn() }),
}));
vi.mock("@/services/shift-sale", () => ({
	fetchShiftSaleReport: vi.fn(async () => h.report),
}));

import {
	agencyLabelsByPr,
	agencyNamesById,
	priorRangeFor,
	type SalesReportRange,
	useOutletSalesReport,
	wagesByAgency,
} from "./use-outlet-sales-report";

/**
 * THE "PR / AGENCY" COLUMN NAMES WHO SUPPLIED THE PR (22 Oct 2026: Reports →
 * Top performing PRs read "—" on every row, because the builder hard-coded
 * `agency: ""` — the report's cost rows carry no agency at all).
 */

const VENUE = "outlet-velvet";
const JULY_WEEK = { startIso: "2026-07-20", endIso: "2026-07-26" };

const row = (
	over: Partial<Parameters<typeof agencyLabelsByPr>[0][number]>,
) => ({
	prId: "pr-1",
	status: "completed" as const,
	agencyName: "Atlas Agency",
	shiftDate: "2026-07-23",
	outletId: VENUE,
	...over,
});

describe("agencyLabelsByPr", () => {
	it("names the agency that supplied the PR inside the window", () => {
		const labels = agencyLabelsByPr([row({})], VENUE, JULY_WEEK);
		expect(labels.get("pr-1")).toBe("Atlas Agency");
	});

	it("names both agencies, once each, for a PR supplied by two", () => {
		const labels = agencyLabelsByPr(
			[
				row({ agencyName: "Delta Crew" }),
				row({ shiftDate: "2026-07-24" }),
				row({ shiftDate: "2026-07-25" }),
			],
			VENUE,
			JULY_WEEK,
		);
		expect(labels.get("pr-1")).toBe("Atlas Agency · Delta Crew");
	});

	it("leaves out nights outside the window, as the money does", () => {
		const labels = agencyLabelsByPr(
			[row({ agencyName: "Old Agency", shiftDate: "2026-06-01" })],
			VENUE,
			JULY_WEEK,
		);
		expect(labels.has("pr-1")).toBe(false);
	});

	it("honours a custom range's exact days", () => {
		const labels = agencyLabelsByPr([row({ shiftDate: "2026-07-23" })], VENUE, {
			...JULY_WEEK,
			dateIsos: ["2026-07-24"],
		});
		expect(labels.has("pr-1")).toBe(false);
	});

	it("leaves out the non-staffing statuses the cost rows exclude", () => {
		const labels = agencyLabelsByPr(
			[
				row({ status: "cancelled" }),
				row({ status: "no_show" }),
				row({ status: "leave_approved" }),
			],
			VENUE,
			JULY_WEEK,
		);
		expect(labels.has("pr-1")).toBe(false);
	});

	it("never names an agency from another venue on a two-venue account", () => {
		const labels = agencyLabelsByPr(
			[row({ outletId: "outlet-other", agencyName: "Elsewhere Co" })],
			VENUE,
			JULY_WEEK,
		);
		expect(labels.has("pr-1")).toBe(false);
	});

	it("skips a row with no joined agency name rather than printing a blank", () => {
		const labels = agencyLabelsByPr(
			[row({ agencyName: null })],
			VENUE,
			JULY_WEEK,
		);
		expect(labels.has("pr-1")).toBe(false);
	});
});

/**
 * WAGES SPLIT BY THE AGENCY THAT SUPPLIED THEM (22 Oct 2026) — the half of the
 * reconciliation card a statement is checked against. A statement is one
 * agency's bill, so its wages must be that agency's alone.
 */
describe("wagesByAgency", () => {
	const cost = (over: {
		agencyId?: string | null;
		soldOn?: string;
		cost?: number;
	}) => ({
		prId: "pr-1",
		prName: "Mia",
		soldOn: "2026-07-23",
		cost: 100,
		commission: 40,
		overtime: 25,
		agencyId: "agency-atlas",
		...over,
	});

	it("sums wages alone per agency inside the window", () => {
		const byAgency = wagesByAgency(
			[
				cost({}),
				cost({ soldOn: "2026-07-24", cost: 150 }),
				cost({ agencyId: "agency-delta", cost: 80 }),
				cost({ soldOn: "2026-06-01", cost: 999 }),
			],
			JULY_WEEK,
		);
		// Commission and overtime stay out — the statement never billed them.
		expect(byAgency?.get("agency-atlas")).toBe(250);
		expect(byAgency?.get("agency-delta")).toBe(80);
	});

	it("is null when an in-range row carries no agency (an older backend)", () => {
		expect(
			wagesByAgency([cost({ agencyId: undefined })], JULY_WEEK),
		).toBeNull();
	});

	it("ignores an agency-less row outside the window", () => {
		const byAgency = wagesByAgency(
			[cost({}), cost({ agencyId: null, soldOn: "2026-06-01" })],
			JULY_WEEK,
		);
		expect(byAgency?.get("agency-atlas")).toBe(100);
	});
});

describe("agencyNamesById", () => {
	it("names each agency id from the joined name, skipping blanks", () => {
		const names = agencyNamesById([
			{ agencyId: "agency-atlas", agencyName: null },
			{ agencyId: "agency-atlas", agencyName: "Atlas Agency" },
			{ agencyId: "agency-delta", agencyName: "" },
		]);
		expect(names.get("agency-atlas")).toBe("Atlas Agency");
		expect(names.has("agency-delta")).toBe(false);
	});
});

/**
 * "% VS PRIOR" COMPARES LIKE WITH LIKE (31 Dec 2026). Picked nights used to be
 * compared with EVERY night of the block before them.
 */
const picked = (...dateIsos: string[]): SalesReportRange => ({
	startIso: dateIsos[0]!,
	endIso: dateIsos[dateIsos.length - 1]!,
	dateIsos,
});

describe("priorRangeFor", () => {
	it("moves separate nights back by whole weeks, onto the same weekdays", () => {
		expect(priorRangeFor(picked("2026-12-12", "2026-12-26"))).toEqual({
			startIso: "2026-11-21",
			endIso: "2026-12-05",
			dateIsos: ["2026-11-21", "2026-12-05"],
		});
		expect(priorRangeFor(picked("2026-12-19", "2026-12-26")).dateIsos).toEqual([
			"2026-12-05",
			"2026-12-12",
		]);
	});

	it("moves nights in a row back by one week", () => {
		expect(
			priorRangeFor(picked("2026-12-24", "2026-12-25", "2026-12-26")).dateIsos,
		).toEqual(["2026-12-17", "2026-12-18", "2026-12-19"]);
	});

	it("compares one night with the same weekday a week earlier", () => {
		expect(priorRangeFor(picked("2026-12-26")).dateIsos).toEqual([
			"2026-12-19",
		]);
	});

	it("keeps both week views at exactly 7 days back, every night counted", () => {
		// Last week: a full Sun–Sat.
		expect(
			priorRangeFor({ startIso: "2026-12-20", endIso: "2026-12-26" }),
		).toEqual({ startIso: "2026-12-13", endIso: "2026-12-19" });
		// This week: capped at today, so only part of a week.
		expect(
			priorRangeFor({ startIso: "2026-12-27", endIso: "2026-12-30" }),
		).toEqual({ startIso: "2026-12-20", endIso: "2026-12-23" });
	});
});

describe("buildReport's wowGrowthPct", () => {
	const growthFor = async (
		sales: Record<string, number>,
		range: SalesReportRange,
	) => {
		h.report = {
			byDay: Object.entries(sales).map(([soldOn, rm]) => ({
				soldOn,
				drinkSalesRm: rm,
				tipSalesRm: 0,
				serviceSalesRm: 0,
				totalSalesRm: rm,
			})),
			byPr: [],
			costByPrDay: [],
		};
		const client = new QueryClient({
			defaultOptions: { queries: { retry: false } },
		});
		const { result } = renderHook(() => useOutletSalesReport(), {
			wrapper: ({ children }: { children: ReactNode }) =>
				createElement(QueryClientProvider, { client }, children),
		});
		await waitFor(() => expect(result.current.hasData).toBe(true));
		const report = result.current.buildReport(range);
		expect(report).not.toBeNull();
		return report?.wowGrowthPct;
	};

	it("is null when one earlier night has no records", async () => {
		expect(
			await growthFor(
				{ "2026-12-05": 1000, "2026-12-12": 1500, "2026-12-26": 1500 },
				picked("2026-12-12", "2026-12-26"),
			),
		).toBeNull();
	});

	it("still gives a week its percentage when an earlier night is missing", async () => {
		expect(
			await growthFor(
				{ "2026-12-18": 1000, "2026-12-25": 900, "2026-12-26": 600 },
				{ startIso: "2026-12-20", endIso: "2026-12-26" },
			),
		).toBe(50);
	});
});

describe("the demo report follows the same rule", () => {
	const lastSunday = addDaysToIso(getPayrollWeekSundayIso(), -7);

	it("compares picked nights with the same weekdays a week earlier", () => {
		const picks = [addDaysToIso(lastSunday, 1), addDaysToIso(lastSunday, 5)];
		const netOf = (isos: string[]) =>
			mappedVelvetReportNights()
				.filter((n) => isos.includes(n.dateIso))
				.reduce(
					(sum, n) =>
						sum + n.sales - n.prs.reduce((cost, pr) => cost + pr.payout, 0),
					0,
				);
		const earlier = netOf(picks.map((iso) => addDaysToIso(iso, -7)));
		expect(earlier).toBeGreaterThan(0);
		expect(
			getOutletReportForDates(VELVET_OUTLET_NAME, picks)?.wowGrowthPct,
		).toBe(Math.round(((netOf(picks) - earlier) / earlier) * 100));
	});

	it("is null when an earlier night is outside the demo's history", () => {
		const oldest = addDaysToIso(lastSunday, -7);
		const report = getOutletReportForDates(VELVET_OUTLET_NAME, [oldest]);
		expect(report).not.toBeNull();
		expect(report?.wowGrowthPct).toBeNull();
	});
});
