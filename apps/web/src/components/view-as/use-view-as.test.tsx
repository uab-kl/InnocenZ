import {
	act,
	cleanup,
	fireEvent,
	render,
	renderHook,
	screen,
	waitFor,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
	roles: ["admin", "Viewer"] as string[],
	requestViewAs: vi.fn(),
	toastError: vi.fn(),
	members: [] as Array<{ userId: string; subRole: string; username: string }>,
}));
vi.mock("sonner", () => ({ toast: { error: state.toastError } }));
vi.mock("@/lib/auth-context", () => ({ useAuth: () => ({ logout: vi.fn() }) }));
vi.mock("@/lib/auth/use-current-user", () => ({
	useCurrentUser: () => ({ user: { roles: state.roles } }),
}));
vi.mock("@/lib/auth/view-as-api", () => ({
	requestViewAs: state.requestViewAs,
}));
vi.mock("@/services/agency", () => ({
	fetchAgencyTeamMembers: async () => ({ data: state.members }),
}));
vi.mock("@/services/outlet", () => ({
	fetchOutletTeamMembers: async () => ({ data: state.members }),
}));

import { useViewAs, type ViewAsTarget } from "./use-view-as";
import { timeLeft } from "./view-as-bar";

function memoryStorage(): Storage {
	const values = new Map<string, string>();
	return {
		getItem: (key) => values.get(key) ?? null,
		setItem: (key, value) => void values.set(key, value),
		removeItem: (key) => void values.delete(key),
		clear: () => values.clear(),
		key: (i) => [...values.keys()][i] ?? null,
		get length() {
			return values.size;
		},
	};
}

function Page({ target }: { target: ViewAsTarget }) {
	const { askViewAs, viewAsDialog } = useViewAs();
	return (
		<>
			<button type="button" onClick={() => askViewAs(target)}>
				ask
			</button>
			{viewAsDialog}
		</>
	);
}

const vivian: ViewAsTarget = {
	userId: "u1",
	name: "Vivian Tan",
	app: "portal",
	org: { kind: "agency", id: "a1" },
};

describe("View as", () => {
	beforeEach(() => {
		cleanup();
		state.roles = ["admin", "Viewer"];
		state.members = [];
		state.requestViewAs.mockReset();
		state.toastError.mockReset();
		vi.restoreAllMocks();
	});

	it("is offered to a view-only admin and to nobody else", () => {
		expect(renderHook(() => useViewAs()).result.current.canViewAs).toBe(true);
		state.roles = ["admin"];
		expect(renderHook(() => useViewAs()).result.current.canViewAs).toBe(false);
		state.roles = ["Viewer", "Owner"];
		expect(renderHook(() => useViewAs()).result.current.canViewAs).toBe(false);
	});

	async function openIt(target: ViewAsTarget, tab: unknown) {
		vi.spyOn(window, "open").mockReturnValue(tab as Window);
		render(<Page target={target} />);
		fireEvent.click(screen.getByText("ask"));
		expect(screen.getByText("View as Vivian Tan?")).toBeTruthy();
		expect(state.requestViewAs).not.toHaveBeenCalled();
		fireEvent.click(screen.getByText("Open in a new tab"));
	}

	it("leaves the pass in the new tab's own storage, never in its address", async () => {
		state.requestViewAs.mockResolvedValue({
			accessToken: "the-pass",
			expiredAt: 99,
			name: "Vivian Tan",
		});
		const tab = {
			sessionStorage: memoryStorage(),
			location: { replace: vi.fn() },
			close: vi.fn(),
		};
		tab.sessionStorage.setItem("access_token", "the admin's own");
		await openIt(vivian, tab);
		await waitFor(() => expect(tab.location.replace).toHaveBeenCalled());
		expect(tab.location.replace.mock.calls[0][0]).toMatch(/\/view-as$/);
		expect(tab.sessionStorage.getItem("access_token")).toBeNull();
		expect(tab.sessionStorage.getItem("iz-view-as-start")).toContain(
			"the-pass",
		);
	});

	it("opens a PR in her phone app", async () => {
		state.requestViewAs.mockResolvedValue({
			accessToken: "the-pass",
			expiredAt: 99,
			name: "Vivian Tan",
		});
		const tab = {
			sessionStorage: memoryStorage(),
			location: { replace: vi.fn() },
			close: vi.fn(),
		};
		await openIt({ userId: "u1", name: "Vivian Tan", app: "pr" }, tab);
		await waitFor(() =>
			expect(tab.location.replace).toHaveBeenCalledWith("/pr-app/"),
		);
		expect(tab.sessionStorage.getItem("iz-pr-token")).toBe("the-pass");
	});

	it("closes the empty tab and says why when the server refuses", async () => {
		state.requestViewAs.mockRejectedValue(new Error("Not allowed."));
		const tab = { sessionStorage: memoryStorage(), close: vi.fn() };
		await openIt(vivian, tab);
		await waitFor(() => expect(tab.close).toHaveBeenCalled());
		expect(state.toastError).toHaveBeenCalled();
	});

	it("asks for no pass when the browser blocks the tab", async () => {
		await openIt(vivian, null);
		expect(state.requestViewAs).not.toHaveBeenCalled();
		expect(state.toastError).toHaveBeenCalledWith(
			expect.stringContaining("Allow pop-ups"),
		);
	});

	it("says so when an organisation has no owner to look as", async () => {
		const { result } = renderHook(() => useViewAs());
		await act(() => result.current.askViewAsOwner({ kind: "outlet", id: "o" }));
		expect(state.toastError).toHaveBeenCalledWith(
			expect.stringContaining("No active owner"),
		);
	});

	it("counts down and stops at zero", () => {
		expect(timeLeft(600_000, 55_000)).toBe("9:05");
		expect(timeLeft(1_000, 5_000)).toBe("0:00");
	});
});
