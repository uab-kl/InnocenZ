import {
	AlertCircle,
	Check,
	ChevronDown,
	ChevronsUpDown,
	Loader2,
	Megaphone,
	MoreHorizontal,
	RefreshCw,
	Search,
} from "lucide-react";
import { useState } from "react";
import { AdminFilters } from "@/components/admin/admin-filters";
import { EmailLine } from "@/components/admin/email-line";
import { StatusPill } from "@/components/admin/status-pill";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { orgMemberIdStem } from "@/lib/member-code";
import { usePortalLocale } from "@/lib/portal-i18n/context";
import { fill } from "@/lib/portal-i18n/fill";
import { recordStatusLabel } from "@/lib/portal-i18n/rbac-label";
import { formatDate, getErrorMessage } from "@/lib/utils";
import type { Agency } from "@/services/agency";
import {
	currentAgencyLinks,
	type PrPagination,
	type PrUser,
} from "@/services/pr";

export type PrStatusFilter = "all" | "active" | "inactive";

interface PrsTableProps {
	users: PrUser[];
	pagination: PrPagination | undefined;
	page: number;
	pageSize: number;
	isLoading: boolean;
	isFetching: boolean;
	isError: boolean;
	error: Error | null;
	search: string;
	statusFilter: PrStatusFilter;
	agencyFilter: string;
	agencies: Agency[];
	/** The row currently being written, so only its buttons go busy. */
	busyUserId?: string | null;
	onSetStatus?: (user: PrUser, next: "active" | "inactive") => void;
	/**
	 * Takes the PR role back. The account survives and keeps its history, but it
	 * stops being a PR — a bigger step than disabling, so the label and the
	 * confirm both name what is lost.
	 */
	onRevokeRole?: (user: PrUser) => void;
	onSearchChange: (value: string) => void;
	onStatusFilterChange: (value: PrStatusFilter) => void;
	onAgencyFilterChange: (value: string) => void;
	onPageChange: (page: number) => void;
	onRetry: () => void;
	onSelect: (user: PrUser) => void;
	/** Open her phone app to look. Absent = this admin may not look as others. */
	onViewAs?: (user: PrUser) => void;
}

export function PrsTable({
	users,
	pagination,
	page,
	pageSize,
	isLoading,
	isFetching,
	isError,
	error,
	search,
	statusFilter,
	agencyFilter,
	agencies,
	busyUserId,
	onSetStatus,
	onRevokeRole,
	onSearchChange,
	onStatusFilterChange,
	onAgencyFilterChange,
	onPageChange,
	onRetry,
	onSelect,
	onViewAs,
}: PrsTableProps) {
	const { t } = usePortalLocale();
	const showLoading = isLoading && users.length === 0;

	return (
		<Card className="iz-admin-management-card border-(--lavender-soft)/40 bg-card">
			<CardHeader>
				<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
					<div>
						<CardTitle className="flex items-center gap-2">
							{t.adminPr.title}
							{isFetching && !showLoading && (
								<Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
							)}
						</CardTitle>
						<CardDescription>{t.adminPr.subtitle}</CardDescription>
					</div>

					<AdminFilters>
						<div className="iz-admin-management-filters flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
							<div className="relative sm:w-56">
								<Search className="pointer-events-none absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
								<Input
									value={search}
									onChange={(e) => onSearchChange(e.target.value)}
									placeholder={t.adminPr.searchPlaceholder}
									className="pl-8"
									aria-label={t.adminPr.searchAria}
								/>
							</div>
							<AgencyFilterCombobox
								agencies={agencies}
								value={agencyFilter}
								onChange={onAgencyFilterChange}
							/>
							<Select
								value={statusFilter}
								onValueChange={(value) =>
									onStatusFilterChange(value as PrStatusFilter)
								}
							>
								<SelectTrigger
									className="sm:w-40"
									aria-label={t.admin.filterByStatus}
								>
									<SelectValue placeholder={t.admin.filterByStatus} />
								</SelectTrigger>
								<SelectContent position="popper" align="start">
									<SelectItem value="all">{t.admin.allStatus}</SelectItem>
									<SelectItem value="active">{t.admin.statusActive}</SelectItem>
									<SelectItem value="inactive">
										{t.admin.statusInactive}
									</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</AdminFilters>
				</div>
			</CardHeader>

			<CardContent>
				<div className="iz-admin-management-scroll overflow-x-auto rounded-lg border border-(--lavender-soft)/30">
					<Table className="iz-admin-management-table iz-admin-table--cards-below-xl">
						<TableHeader>
							{/*
							  `table-layout: fixed` split the width evenly, and an even
							  quarter was a few px short of a plain address, which then broke
							  mid-word ("…@innocenz.dem" over a lone "o"). From xl the other
							  columns take what their content needs (an ID number, the
							  agency chip, the date — each on one line) and Contact, left
							  without a width, takes the rest. Narrower, the even split
							  stands and a long address ends in "…" (EmailLine) instead.
							*/}
							<TableRow>
								{/* 22% from 90rem keeps "IC · 900101-14-5678" on one line;
								    below that it wraps anyway, so Contact gets the room. */}
								<TableHead className="lg:w-[19%] min-[90rem]:w-[22%]">
									{t.admin.colDisplayName} / {t.adminPr.legalName}
								</TableHead>
								<TableHead>{t.adminUsers.colContact}</TableHead>
								<TableHead className="lg:w-[18%]">
									{t.adminPr.agencies}
								</TableHead>
								<TableHead className="lg:w-[20%]">
									{t.admin.colStatus} / {t.admin.colCreated}
								</TableHead>
								<TableHead>{t.admin.colActions}</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{showLoading ? (
								<TableRow>
									<TableCell colSpan={5} className="h-32">
										<div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
											<Loader2 className="h-6 w-6 animate-spin" />
											<span>{t.adminPr.loadingPrs}</span>
										</div>
									</TableCell>
								</TableRow>
							) : isError ? (
								<TableRow>
									<TableCell colSpan={5} className="h-32">
										<div className="flex flex-col items-center justify-center gap-3">
											<AlertCircle className="h-8 w-8 text-destructive" />
											<p className="font-medium text-destructive">
												{t.adminPr.prsLoadFailed}
											</p>
											<p className="text-sm text-muted-foreground">
												{getErrorMessage(error)}
											</p>
											<Button variant="outline" size="sm" onClick={onRetry}>
												<RefreshCw className="mr-2 h-4 w-4" />
												{t.admin.tryAgain}
											</Button>
										</div>
									</TableCell>
								</TableRow>
							) : users.length === 0 ? (
								<TableRow>
									<TableCell colSpan={5} className="h-32">
										<div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
											<Megaphone className="h-6 w-6" />
											<span>{t.adminPr.noPrsFound}</span>
										</div>
									</TableCell>
								</TableRow>
							) : (
								users.map((user) => (
									<TableRow
										key={user.id}
										className="cursor-pointer"
										onClick={() => onSelect(user)}
									>
										<TableCell>
											<button
												type="button"
												className="iz-admin-record-name"
												onClick={(event) => {
													event.stopPropagation();
													onSelect(user);
												}}
											>
												{user.displayName}
											</button>
											<div className="iz-admin-record-secondary">
												{user.legalName ? (
													<div className="text-base font-medium">
														{user.legalName}
													</div>
												) : (
													<span className="text-base text-muted-foreground">
														—
													</span>
												)}
												{user.idNo && (
													<div className="font-mono text-sm text-muted-foreground">
														{user.idType ? `${user.idType} · ` : ""}
														{user.idNo}
													</div>
												)}
											</div>
										</TableCell>
										<TableCell
											data-label={t.adminUsers.colContact}
											className="max-md:col-span-full"
										>
											<EmailLine email={user.email} />
											<div className="iz-admin-record-secondary">
												{user.phoneNum || "—"}
											</div>
										</TableCell>
										<TableCell data-label={t.adminPr.agencies}>
											{/* The agencies she works for NOW — a departure is history,
											    shown on the detail sheet with its own badge. */}
											<PrAgenciesCell
												agencies={currentAgencyLinks(user.agencies)}
											/>
										</TableCell>
										<TableCell data-label={t.admin.colStatus}>
											<StatusPill
												status={user.status}
												label={recordStatusLabel(user.status, t)}
												className="text-sm"
											/>
											<div className="iz-admin-record-secondary">
												{formatDate(user.createdAt)}
											</div>
										</TableCell>
										<TableCell onClick={(event) => event.stopPropagation()}>
											<DropdownMenu>
												<DropdownMenuTrigger asChild>
													<Button
														variant="outline"
														size="icon"
														aria-label={`${t.admin.colActions} · ${user.displayName}`}
														disabled={busyUserId === user.id}
													>
														<MoreHorizontal aria-hidden className="h-4 w-4" />
													</Button>
												</DropdownMenuTrigger>
												<DropdownMenuContent align="end">
													<DropdownMenuItem onSelect={() => onSelect(user)}>
														{t.adminUsers.view}
													</DropdownMenuItem>
													{onViewAs && user.status === "active" && (
														<DropdownMenuItem onSelect={() => onViewAs(user)}>
															{t.admin.viewAs}
														</DropdownMenuItem>
													)}
													<DropdownMenuItem
														disabled={busyUserId === user.id}
														onSelect={() =>
															onSetStatus?.(
																user,
																user.status === "active"
																	? "inactive"
																	: "active",
															)
														}
													>
														{user.status === "active"
															? t.admin.disable
															: t.admin.enable}
													</DropdownMenuItem>
													<DropdownMenuItem
														className="text-destructive"
														disabled={busyUserId === user.id}
														onSelect={() => onRevokeRole?.(user)}
													>
														{t.adminPr.removePr}
													</DropdownMenuItem>
												</DropdownMenuContent>
											</DropdownMenu>
										</TableCell>
									</TableRow>
								))
							)}
						</TableBody>
					</Table>
				</div>

				{pagination && pagination.totalCount > 0 && (
					<div className="iz-admin-management-pagination text-muted-foreground">
						<div>
							{fill(t.adminPr.showingPrs, {
								from: (pagination.page - 1) * pageSize + 1,
								to: Math.min(pagination.page * pageSize, pagination.totalCount),
								total: pagination.totalCount,
							})}
						</div>
						<div className="flex items-center gap-2">
							<Button
								variant="outline"
								size="sm"
								disabled={!pagination.hasPrevPage || isFetching}
								onClick={() => onPageChange(page - 1)}
							>
								{t.admin.previous}
							</Button>
							<span>
								{fill(t.admin.pageOf, {
									page: pagination.page,
									total: pagination.totalPages,
								})}
							</span>
							<Button
								variant="outline"
								size="sm"
								disabled={!pagination.hasNextPage || isFetching}
								onClick={() => onPageChange(page + 1)}
							>
								{t.admin.next}
							</Button>
						</div>
					</div>
				)}
			</CardContent>
		</Card>
	);
}

// Searchable agency filter: many agencies are hard to scan in a plain Select,
// so this combobox lets the admin type to narrow the list before picking one.
function AgencyFilterCombobox({
	agencies,
	value,
	onChange,
}: {
	agencies: Agency[];
	value: string;
	onChange: (value: string) => void;
}) {
	const { t } = usePortalLocale();
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");

	const selected = agencies.find((agency) => agency.id === value);
	const label =
		value === "all"
			? t.adminPr.allAgencies
			: (selected?.name ?? t.adminPr.agencyFallback);

	const needle = query.trim().toLowerCase();
	const filtered = needle
		? agencies.filter(
				(agency) =>
					agency.name.toLowerCase().includes(needle) ||
					orgMemberIdStem("agency", agency.memberCodePrefix)
						?.toLowerCase()
						.includes(needle),
			)
		: agencies;

	const pick = (next: string) => {
		onChange(next);
		setOpen(false);
		setQuery("");
	};

	return (
		<Popover
			open={open}
			onOpenChange={(next) => {
				setOpen(next);
				if (!next) setQuery("");
			}}
		>
			<PopoverTrigger asChild>
				<Button
					variant="outline"
					role="combobox"
					aria-expanded={open}
					aria-label={t.adminPr.filterByAgency}
					className="justify-between font-normal sm:w-52"
				>
					<span className="truncate">{label}</span>
					<ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
				</Button>
			</PopoverTrigger>
			<PopoverContent align="start" className="w-56 p-0">
				<div className="border-b p-2">
					<div className="relative">
						<Search className="pointer-events-none absolute top-1/2 left-2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
						<Input
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder={t.adminPr.searchAgenciesPlaceholder}
							className="h-8 pl-7"
							aria-label={t.adminPr.searchAgenciesAria}
						/>
					</div>
				</div>
				<ul className="max-h-64 overflow-y-auto p-1">
					<li>
						<button
							type="button"
							onClick={() => pick("all")}
							className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
						>
							{t.adminPr.allAgencies}
							{value === "all" && <Check className="h-4 w-4 shrink-0" />}
						</button>
					</li>
					{filtered.map((agency) => (
						<li key={agency.id}>
							<button
								type="button"
								onClick={() => pick(agency.id)}
								className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
							>
								<span className="truncate">{agency.name}</span>
								<span className="flex shrink-0 items-center gap-1.5">
									<span className="font-mono text-xs text-muted-foreground">
										{orgMemberIdStem("agency", agency.memberCodePrefix) ?? "—"}
									</span>
									{value === agency.id && <Check className="h-4 w-4" />}
								</span>
							</button>
						</li>
					))}
					{filtered.length === 0 && (
						<li className="px-2 py-3 text-center text-sm text-muted-foreground">
							{t.adminPr.noAgenciesFound}
						</li>
					)}
				</ul>
			</PopoverContent>
		</Popover>
	);
}

// The Agencies column truncates long names, so every PR gets a dropdown button
// that reveals the full name + code of each agency it belongs to.
function PrAgenciesCell({ agencies }: { agencies: PrUser["agencies"] }) {
	const { t } = usePortalLocale();

	if (agencies.length === 0) {
		return <span className="text-sm text-muted-foreground">—</span>;
	}

	const [first] = agencies;
	const extra = agencies.length - 1;
	// Chinese has no plural, so the two English forms are two whole sentences
	// rather than one sentence with a noun swapped into it.
	const openLabel = fill(
		agencies.length === 1
			? t.adminPr.showAgencyForPr
			: t.adminPr.showAgenciesForPr,
		{ n: agencies.length },
	);

	return (
		<Popover>
			<PopoverTrigger asChild>
				<button
					type="button"
					aria-label={openLabel}
					className="inline-flex max-w-[260px] items-center gap-1.5 rounded-md border border-border bg-muted/30 px-2 py-1 text-sm transition-colors hover:bg-muted"
				>
					<span className="truncate">{first.name}</span>
					{extra > 0 && (
						<span className="shrink-0 rounded-full bg-(--lavender-soft)/30 px-1.5 text-xs font-medium text-muted-foreground">
							+{extra}
						</span>
					)}
					<ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
				</button>
			</PopoverTrigger>
			<PopoverContent align="start" className="w-72 p-2">
				<p className="mb-1.5 px-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
					{fill(t.adminPr.agenciesCount, { n: agencies.length })}
				</p>
				<ul className="flex max-h-64 flex-col gap-0.5 overflow-y-auto">
					{agencies.map((agency) => (
						<li
							key={agency.id}
							className="flex items-start justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
						>
							<span className="min-w-0 break-words">{agency.name}</span>
							<span className="shrink-0 font-mono text-xs text-muted-foreground">
								{agency.code ?? "—"}
							</span>
						</li>
					))}
				</ul>
			</PopoverContent>
		</Popover>
	);
}
