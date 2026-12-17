import type { ApiResponse } from "@/lib/auth/auth-api";
import { getClient } from "@/lib/axios-v1";

export interface ViewAsAnswer {
	accessToken: string;
	expiredAt: number;
	name: string;
}

/** Ask for a ten-minute, look-only pass to one person's screen. */
export async function requestViewAs(
	userId: string,
	onRefreshFail: () => void,
): Promise<ViewAsAnswer> {
	const response = await getClient(onRefreshFail).post<
		ApiResponse<ViewAsAnswer>
	>("/auth/view-as", { userId });
	const pass = response.data.data;
	if (!pass?.accessToken) throw new Error(response.data.message);
	return pass;
}
