import { beforeEach, describe, expect, it } from "vitest";
import {
	clearAuthTokens,
	getAccessToken,
	hasSessionTokens,
	hasValidTokens,
	saveAccessToken,
	saveAuthTokens,
	saveTokenExpiry,
} from "./auth-storage";
import { readTabScoped, writeTabScoped } from "./tab-scoped-storage";
import {
	isViewAsTab,
	leaveViewAsStart,
	markViewAsTab,
	readViewAsPass,
	takeViewAsStart,
} from "./view-as-tab";

const LATER = Date.now() + 600_000;

/** The admin is signed in elsewhere: the seed every new tab starts from. */
function adminSeed() {
	localStorage.setItem("access_token", "admin-token");
	localStorage.setItem("refresh_token", "admin-refresh");
	localStorage.setItem("innocenz.activeOrg", "admin-org");
}

describe("a tab that looks as somebody else", () => {
	beforeEach(() => {
		localStorage.clear();
		sessionStorage.clear();
		adminSeed();
	});

	it("keeps the pass to itself", () => {
		markViewAsTab({ name: "Vivian Tan", expiresAt: LATER });
		saveAccessToken("pass");
		saveTokenExpiry(LATER);
		writeTabScoped("innocenz.activeOrg", "vivian-org");
		expect(getAccessToken()).toBe("pass");
		expect(localStorage.getItem("access_token")).toBe("admin-token");
		expect(localStorage.getItem("innocenz.activeOrg")).toBe("admin-org");
	});

	it("never picks up the admin's own session", () => {
		markViewAsTab({ name: "Vivian Tan", expiresAt: LATER });
		expect(getAccessToken()).toBeNull();
		expect(readTabScoped("innocenz.activeOrg")).toBeNull();
	});

	it("counts as signed in without a refresh token, and ending it signs nobody else out", () => {
		markViewAsTab({ name: "Vivian Tan", expiresAt: LATER });
		saveAccessToken("pass");
		saveTokenExpiry(LATER);
		expect(hasSessionTokens()).toBe(true);
		expect(hasValidTokens()).toBe(true);
		clearAuthTokens();
		expect(hasSessionTokens()).toBe(false);
		expect(localStorage.getItem("refresh_token")).toBe("admin-refresh");
	});

	it("becomes an ordinary tab on an ordinary sign-in", () => {
		markViewAsTab({ name: "Vivian Tan", expiresAt: LATER });
		saveAuthTokens("mine", "my-refresh", LATER);
		expect(isViewAsTab()).toBe(false);
		expect(localStorage.getItem("access_token")).toBe("mine");
	});

	it("an ordinary tab still needs both tokens", () => {
		sessionStorage.setItem("auth_seeded", "1");
		sessionStorage.setItem("access_token", "mine");
		expect(hasSessionTokens()).toBe(false);
	});

	it("hands the pass over once, into an empty tab", () => {
		sessionStorage.setItem("access_token", "copied from the admin's tab");
		leaveViewAsStart(sessionStorage, {
			accessToken: "pass",
			name: "Vivian Tan",
			expiresAt: LATER,
		});
		expect(sessionStorage.getItem("access_token")).toBeNull();
		// Before /view-as has run a line: the admin's session is not picked up.
		expect(isViewAsTab()).toBe(true);
		expect(getAccessToken()).toBeNull();
		expect(takeViewAsStart()?.accessToken).toBe("pass");
		expect(takeViewAsStart()).toBeNull();
	});

	it("reads broken storage as no pass", () => {
		sessionStorage.setItem("iz-view-as", "{");
		expect(readViewAsPass()).toBeNull();
	});
});
