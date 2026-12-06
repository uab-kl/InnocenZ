import { getClient } from "@/lib/axios-v1";
import { buildQueryParams } from "@/lib/build-query-params";

// The /api/v1/pr "personnel" records (main.pr) — distinct from services/pr,
// which lists user accounts holding the "pr" role via /user.

export interface PrPersonnelPagination {
	page: number;
	pageSize: number;
	totalCount: number;
	totalPages: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
}

/**
 * Comcard / identity fields the backend folds in from the PR's linked user
 * account — the same source the admin PR screen reads, so both screens agree.
 * Null when the PR has no linked user account or no profile row yet.
 */
export interface PrPersonnelProfile {
	profileImage: string | null;
	gender: string | null;
	race: string | null;
	/**
	 * ISO date, `YYYY-MM-DD`. DERIVED server-side — the date encoded in the PR's
	 * NRIC when it has one, else the stored profile value.
	 */
	dob: string | null;
	/**
	 * Whole years, derived from `dob` above. READ-ONLY: age follows the PR's IC,
	 * so there is no field to send it back in and the editor renders it locked.
	 * Optional so an older backend reads as "unknown" rather than 0.
	 */
	age?: number | null;
	nationality: string | null;
	/** Spoken languages the PR set on their own profile, e.g. ['English','Hokkien']. */
	languages: string[] | null;
	portfolioPhotos: string[] | null;
	/** Saved auto-generated photo comcard path (`user_profile.comcard_image`). */
	comcardImage: string | null;
	comcardHeightCm: number | null;
	comcardWeightKg: number | null;
}

/**
 * How the PR's OWN agency grades them, from the `agency_pr` link row (0089).
 * Distinct from `PrPersonnelProfile`, which is the person: a PR on two rosters
 * can be graded differently by each agency. Null when no link row exists yet.
 */
export interface PrPersonnelRoster {
	place: string | null;
	yearsExp: number | null;
	/** 'A' | 'B' | 'C'. */
	kpiTier: string | null;
	/** 'basic' | 'commission_only'. */
	payClass: string | null;
}

/**
 * Live performance figures the backend derives from THIS agency's
 * `shift_assignment` and `payment_voucher` rows — never stored, never editable.
 *
 * `attendancePct` is null when the PR has no concluded shift yet, which is a
 * different fact from 0% and must render as an em-dash: a PR who has never been
 * scheduled has not missed anything. `totalPaidRm` counts only vouchers actually
 * marked `paid`, so it is money out the door, not money owed.
 *
 * Absent entirely for an outlet caller — a venue may not read agency payroll.
 */
export interface PrPersonnelStats {
	attendancePct: number | null;
	completedShifts: number;
	missedShifts: number;
	excusedShifts: number;
	totalPaidRm: number;
}

export interface PrPersonnel {
	id: string;
	agencyId: string;
	userId: string | null;
	name: string;
	nickname: string | null;
	// tier/status are backend enums; kept as strings here since the roster read
	// path only displays them.
	tier: string | null;
	status: string;
	phone: string | null;
	email: string | null;
	icNo: string | null;
	// Present on the read paths (list / get-by-id); absent on create/update
	// responses, which return the bare `pr` row.
	profile?: PrPersonnelProfile | null;
	/** Present on the read paths only, same as `profile`. */
	roster?: PrPersonnelRoster | null;
	/** Present on the LIST path, for agency and admin callers only. */
	stats?: PrPersonnelStats;
	/**
	 * The PR's KPI score, a whole number 0–100, computed by the server — or null
	 * while there is nothing to score, which renders as an em-dash, never 0.
	 * LIST path, agency and admin callers only. The number is all the server
	 * sends; nothing here may recompute or explain it.
	 */
	kpiScore?: number | null;
	/**
	 * Whether the PR has SET A PASSWORD on their account (list and single read,
	 * agency and admin callers). Once they have, their sign-in email and phone
	 * are theirs to change — `PUT /pr/:id` refuses an agency's change with 403.
	 * Never the hash itself. Absent for an outlet caller (redacted) and on an
	 * older backend: treat absent as NOT set, i.e. editable, and let the server
	 * have the last word.
	 */
	hasPassword?: boolean;
	/**
	 * When this agency's membership became approved (`agency_pr.approved_at`,
	 * migration 0171) — the date the one-year tie rule counts from. Null for a
	 * membership never approved; absent on an older backend.
	 */
	approvedAt?: string | null;
	createdAt: string;
	updatedAt: string;
	createdBy: string;
	updatedBy: string;
}

export interface PrPersonnelQueryParams {
	status?: string;
	tier?: string;
	name?: string;
	// Admin-only; agency callers are pinned to their own agency server-side.
	agencyId?: string;
	/**
	 * Outlet callers only — narrow the pool to these agencies' rosters.
	 *
	 * A PREFERENCE, not a grant: the server intersects it with the venue's own
	 * approved links, so an id the outlet may not book is dropped rather than
	 * honoured. Omit for every agency the venue can book from.
	 */
	agencyIds?: string[];
	/**
	 * Agency callers only — order by join date (`agency_pr.created_at`) in the
	 * database. Omit for the default username order the shared roster relies on.
	 */
	sort?: PrPersonnelJoinSort;
	page?: number;
	pageSize?: number;
}

export type PrPersonnelJoinSort = "joined_at_desc" | "joined_at_asc";

export interface PrPersonnelApiResponse {
	success: boolean;
	message: string;
	pagination: PrPersonnelPagination;
	data: PrPersonnel[];
}

export interface CreatePrPersonnelInput {
	agencyId?: string;
	userId?: string;
	name: string;
	nickname?: string;
	tier?: string;
	phone?: string;
	email?: string;
	icNo?: string;
}

// All fields optional; `status` (active/inactive/pending/suspended) is settable
// on update but not on create. Agency callers cannot move a PR between agencies.
export interface UpdatePrPersonnelInput {
	name?: string;
	nickname?: string;
	tier?: string;
	status?: string;
	phone?: string;
	email?: string;
	icNo?: string;
	/**
	 * Why a sign-up was declined; sent with `status: "inactive"`. Max 500 chars.
	 * The backend clears it on acceptance, so callers never send it back.
	 */
	rejectReason?: string;

	// Written to the linked account's `user_profile` — the same row the PR edits
	// in their own portal. 409s if the PR has no linked user account.
	race?: string;
	languages?: string[];
	// No `dob`. Age follows the PR's IC, so it is derived on read and the server
	// has dropped the field from `UpdatePrSchema` — leaving it here would let a
	// caller believe a birth date can be sent and get a silent 200 (zod discards
	// unknown keys) with nothing changed. Third of three gates, and the one that
	// makes the other two visible in the type.
	comcardHeightCm?: number;
	comcardWeightKg?: number;

	// Written to `agency_pr` — this agency's own grading of the PR.
	place?: string;
	yearsExp?: number;
	/** 'A' | 'B' | 'C'. */
	kpiTier?: string;
	/** 'basic' | 'commission_only'. */
	payClass?: string;
}

export async function fetchPrPersonnel(
	params: PrPersonnelQueryParams = {},
	onRefreshFail: () => void,
): Promise<PrPersonnelApiResponse> {
	const client = getClient(onRefreshFail);
	const queryString = buildQueryParams({
		status: params.status,
		tier: params.tier,
		name: params.name,
		agencyId: params.agencyId,
		// Comma-joined: express reads one repeated key as an array and one joined
		// value as a string, and the server accepts both — this is the shape that
		// keeps the URL (and therefore the query cache key) short and stable.
		agencyIds: params.agencyIds?.length
			? params.agencyIds.join(",")
			: undefined,
		sort: params.sort,
		page: params.page,
		pageSize: params.pageSize,
	});
	const response = await client.get<PrPersonnelApiResponse>(
		`/pr${queryString}`,
	);
	return {
		success: response.data.success,
		message: response.data.message,
		data: response.data.data ?? [],
		pagination: response.data.pagination,
	};
}

export async function createPrPersonnel(
	input: CreatePrPersonnelInput,
	onRefreshFail: () => void,
): Promise<PrPersonnel> {
	const client = getClient(onRefreshFail);
	const response = await client.post<{
		success: boolean;
		message: string;
		data: PrPersonnel;
	}>("/pr", input);
	return response.data.data;
}

export async function updatePrPersonnel(
	id: string,
	input: UpdatePrPersonnelInput,
	onRefreshFail: () => void,
): Promise<PrPersonnel> {
	const client = getClient(onRefreshFail);
	const response = await client.put<{
		success: boolean;
		message: string;
		data: PrPersonnel;
	}>(`/pr/${id}`, input);
	return response.data.data;
}

export async function removePrPersonnel(
	id: string,
	onRefreshFail: () => void,
): Promise<void> {
	const client = getClient(onRefreshFail);
	await client.delete(`/pr/${id}`);
}

/** One of this agency's detach requests still waiting for the admin. */
export interface PrDetachRequest {
	id: string;
	status: "pending" | "contacted";
	/** The PR it is about — the same id as `PrPersonnel.id`. */
	subjectUserId: string | null;
	createdAt: string;
	createdBy: string;
}

/**
 * Ask the InnocenZ admin to detach a PR tied to this agency for less than a
 * year (owner, 20 Nov 2026). The server refuses in words — a request already
 * waiting, a PR tied a year (Detach works directly), a PR not on the roster —
 * and answers success with the sentence the screen shows.
 */
export async function requestPrDetach(
	id: string,
	onRefreshFail: () => void,
): Promise<{ success: boolean; message: string }> {
	const client = getClient(onRefreshFail);
	const response = await client.post<{ success: boolean; message: string }>(
		`/pr/${id}/detach-request`,
		{},
	);
	return response.data;
}

/** This agency's detach requests still waiting — "Detach requested" per PR. */
export async function fetchMyPrDetachRequests(
	onRefreshFail: () => void,
): Promise<PrDetachRequest[]> {
	const client = getClient(onRefreshFail);
	const response = await client.get<{ data: PrDetachRequest[] | null }>(
		"/pr/detach-requests",
	);
	return response.data.data ?? [];
}
