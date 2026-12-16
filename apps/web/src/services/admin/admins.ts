import { getClient } from "@/lib/axios-v1";
import { buildQueryParams } from "@/lib/build-query-params";
import { getRoleIdByName } from "@/services/rbac/roles";
import type { BackendUser } from "./mappers";
import { mapAdminUser } from "./mappers";
import type { CreateAdminInput } from "./schemas";
import type {
	AdminApiResponse,
	AdminsApiResponse,
	AdminsQueryParams,
} from "./types";

export async function fetchAdmins(
	params: AdminsQueryParams = {},
	onRefreshFail: () => void,
): Promise<AdminsApiResponse> {
	const adminRoleId = await getRoleIdByName("admin", onRefreshFail);
	if (!adminRoleId) {
		return {
			success: true,
			message: "OK",
			data: [],
			pagination: {
				page: 1,
				pageSize: params.pageSize ?? 10,
				totalCount: 0,
				totalPages: 1,
				hasNextPage: false,
				hasPrevPage: false,
			},
		};
	}

	const client = getClient(onRefreshFail);
	const queryString = buildQueryParams({
		email: params.email,
		status: params.status,
		roleId: adminRoleId,
		page: params.page,
		pageSize: params.pageSize,
	});

	const response = await client.get<{
		success: boolean;
		message: string;
		data: BackendUser[];
		pagination: AdminsApiResponse["pagination"];
	}>(`/user${queryString}`);

	return {
		success: response.data.success,
		message: response.data.message,
		data: (response.data.data ?? []).map(mapAdminUser),
		pagination: response.data.pagination,
	};
}

/**
 * Turn an account off (or back on).
 *
 * A soft-disable, not a delete: nothing in this system can delete a user, on
 * purpose — `audit_logs`, `user_profile`, `admin_mfa` and `user_role` all
 * reference one, and the audit trail should outlive the person.
 *
 * It takes effect immediately, including on sessions already signed in: the
 * server re-reads the account on every request and refuses a non-active one.
 */
export async function setUserStatus(
	userId: string,
	status: "active" | "inactive" | "blocked",
	onRefreshFail: () => void,
): Promise<{ success: boolean; message: string }> {
	const client = getClient(onRefreshFail);
	const response = await client.patch<{ success: boolean; message: string }>(
		`/user/${userId}/status`,
		{ status },
	);
	return response.data;
}

/**
 * Take a role back from an account.
 *
 * Named by ROLE rather than hardcoding `admin`: the endpoint behind it never
 * cared which role it was removing, only the caller did.
 *
 * The server refuses two cases and says why: removing your OWN role (nobody
 * could undo it — the endpoint that would is the one you just lost) and
 * removing the LAST holder of a role (a platform nobody can administer). Both
 * come back as a message worth showing verbatim.
 */
export async function revokeUserRole(
	userId: string,
	roleName: string,
	onRefreshFail: () => void,
): Promise<{ success: boolean; message: string }> {
	const roleId = await getRoleIdByName(roleName, onRefreshFail);
	if (!roleId) {
		throw new Error(`Role "${roleName}" not found`);
	}
	const client = getClient(onRefreshFail);
	const response = await client.delete<{ success: boolean; message: string }>(
		"/rbac/user-role",
		{ data: { userId, roleId } },
	);
	return response.data;
}

export async function createAdmin(
	input: CreateAdminInput,
	onRefreshFail: () => void,
): Promise<AdminApiResponse> {
	const adminRoleId = await getRoleIdByName("admin", onRefreshFail);
	if (!adminRoleId) {
		throw new Error("Admin role not found");
	}

	const client = getClient(onRefreshFail);
	/*
	 * NO PHONE (Fix First, 28 Sep 2026). This used to send an invented
	 * `'+admin-' + 12 hex` because `/auth/register` required one — and the
	 * server, stripping the letters, read what was left as a real Malaysian
	 * mobile and sent this admin's reset codes to it by WhatsApp and SMS.
	 * `/auth/register` now accepts a missing phone for exactly this call (an
	 * admin creating an admin) and nothing else. An admin adds a real number
	 * later from their own Security settings.
	 */
	const response = await client.post<{
		success: boolean;
		message: string;
		data: BackendUser;
	}>("/auth/register", {
		email: input.email,
		username: input.displayName,
		password: input.password,
		roleId: adminRoleId,
		...(input.viewOnly ? { viewOnly: true } : {}),
	});

	return {
		success: response.data.success,
		message: response.data.message,
		data: mapAdminUser(response.data.data),
	};
}
