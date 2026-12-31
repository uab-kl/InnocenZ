import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { expect, it, vi } from "vitest";

/**
 * Reports → Custom range: two separate Saturdays were compared with EVERY
 * night of the block before them, so "% vs prior" read far too low.
 */

vi.mock("@agency-portal/lib/outlet-identity", () => ({
	getOutletIdentity: () => ({ outletId: "outlet-1", outletName: "Test Venue" }),
}));
vi.mock("@agency-portal/hooks/use-outlet-shared-queries", () => ({
	fetchAllOutletAssignments: vi.fn(async () => ({ data: [] })),
	outletAssignmentsKey: ["outlet", "today", "assignments"],
}));
vi.mock("@/lib/auth-context", () => ({
	useAuth: () => ({ logout: vi.fn() }),
}));
vi.mock("@/services/shift-sale", () => {
	const night = (soldOn: string, totalSalesRm: number) => ({
		soldOn,
		drinkSalesRm: totalSalesRm,
		tipSalesRm: 0,
		serviceSalesRm: 0,
		totalSalesRm,
	});
	return {
		fetchShiftSaleReport: vi.fn(async () => ({
			byDay: [
				night("2026-11-21", 1000),
				night("2026-12-01", 4000),
				night("2026-12-05", 1000),
				night("2026-12-09", 4000),
				night("2026-12-12", 1500),
				night("2026-12-26", 1500),
			],
			byPr: [],
			costByPrDay: [],
		})),
	};
});

import { useOutletSalesReport } from "./use-outlet-sales-report";

it("compares two picked Saturdays with two earlier Saturdays only", async () => {
	const client = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	const { result } = renderHook(() => useOutletSalesReport(), {
		wrapper: ({ children }: { children: ReactNode }) => (
			<QueryClientProvider client={client}>{children}</QueryClientProvider>
		),
	});
	await waitFor(() => expect(result.current.hasData).toBe(true));

	const report = result.current.buildReport({
		startIso: "2026-12-12",
		endIso: "2026-12-26",
		dateIsos: ["2026-12-12", "2026-12-26"],
	});

	expect(report?.totalSales).toBe(3000);
	// 3000 against 21 Nov + 5 Dec (2000), never the midweek nights between.
	expect(report?.wowGrowthPct).toBe(50);
});
