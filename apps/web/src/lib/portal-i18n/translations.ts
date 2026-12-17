/**
 * Portal copy, English + Simplified Chinese.
 *
 * Shape rules, so this stays reviewable as it grows past the shell:
 *
 * - Group by SURFACE (`nav`, `shell`, `agencyHome`, …), not by page file. Two
 *   pages showing the same label must share the key, or the same word drifts
 *   into two translations.
 * - Every key present in `en` must be present in `zh`. `PortalTranslations` is
 *   derived from the English object, so a missing Chinese key is a TYPE ERROR
 *   rather than an `undefined` rendered into a portal.
 * - Money, dates and counts are NOT in here. They are formatted by
 *   `Intl.NumberFormat` / the existing date helpers against the active locale —
 *   a translated string that baked in "RM" would be a second source of truth
 *   for currency.
 * - "PR" stays "PR" in both. It is the product's term for the role, it appears
 *   on every screen and in the DB, and translating it on the UI only would make
 *   the portal and the data disagree.
 */

const en = {
	approvedDesign: {
		aboutFigures: "About these figures",
		clearFilters: "Clear filters",
		fromDate: "From date",
		toDate: "To date",
		templateHint:
			"Use a saved event or start from blank. Each shift keeps its own dates, people and pay.",
		choosePrs: "Choose PRs",
		staffedDemand: "Staffed / demand",
		todayShifts: "Today’s shifts",
		shiftSelectionHint:
			"Earliest to latest. Select a shift to update the figures and panels below. Expanding details does not change the selection.",
		viewComcard: "View comcard",
		viewVenue: "View venue",
		moreFilters: "More filters",
		completedShifts: "Completed shifts",
		prVoucher: "PR / voucher",
		drinksTips: "Drinks / tips",
		otherEarnings: "Overtime / other",
		deductions: "Deductions",
		reviewVoucher: "Review voucher",
		organizationProfile: "Organization profile",
		identityContact: "Your organization identity and contact details.",
		address: "Address",
		/** The title above the Subscription summary card, agency and outlet. */
		yourPlan: "Your plan",
		currentPlan: "Current plan",
		nextBilling: "Next billing date",
		shiftsThisMonth: "Shifts this month",
		staffedUpcoming: "Staffed upcoming",
		prPlaces: "PR places",
		unfilled: "Unfilled",
		staffingSuggestions: "Staffing suggestions",
		reviewAutoAssignment: "Review auto-assignment",
		venueShare: "Venue share",
		salesDescription: "Floor sales · drinks, tips and services",
		prSpendDescription: "Wages, commission and approved OT",
		venueShareDescription: "Before other venue costs",
		wages: "Wages",
		commission: "Commission",
		approvedOvertime: "Approved overtime",
		rank: "Rank",
		prAgency: "PR / agency",
		totalPayout: "Total payout",
		comparedWithTop: "Compared with top",
		viewBreakdown: "View breakdown",
		hideBreakdown: "Hide breakdown",
		tierIncludes: "Tier / includes",
		pvsPerWeek: "PVs per week",
		dailyCapacity: "Daily capacity",
		weeklyPrice: "Weekly price",
		monthlyPrice: "Monthly price",
		statusAction: "Status / action",
		approvalsDescription:
			"Review requests, check the details, and make a decision.",
		outletApprovalsDescription: "Review requests to join your outlet team.",
		personalInformation: "Personal information",
		race: "Race",
		floorName: "Floor nickname",
		languages: "Languages",
		age: "Age",
		height: "Height",
		weight: "Weight",
		email: "Email",
		mobile: "Mobile",
		documentCompleteness: "Document completeness",
		requests: "Requests",
	},
	lang: {
		/** The switcher's own trigger label. */
		language: "Language",
		english: "English",
		chinese: "简体中文",
	},
	common: {
		save: "Save",
		saving: "Saving…",
		cancel: "Cancel",
		close: "Close",
		back: "Return",
		edit: "Edit",
		/** The named control on a row that opens its detail sheet. */
		view: "View",
		delete: "Delete",
		confirm: "Confirm",
		approve: "Approve",
		reject: "Reject",
		decline: "Decline",
		/** "Reject Vicky" — the name is appended at the call site. */
		rejectNamed: "Reject",
		search: "Search",
		loading: "Loading…",
		retry: "Retry",
		yes: "Yes",
		no: "No",
		none: "None",
		all: "All",
		today: "Today",
		tapToExpand: "Tap to expand",
		tapToCollapse: "Tap to collapse",
		iconGuide: "Icon guide",
	},
	shell: {
		agencyPortal: "Agency portal",
		outletPortal: "Outlet portal",
		signOut: "Sign out",
		expandSidebar: "Expand sidebar",
		collapseSidebar: "Collapse sidebar",
		/**
		 * The phone tab bar's overflow tab, and the drawer it opens.
		 *
		 * Deliberately "Menu" and not "More": the drawer carries the whole rail
		 * — every nav destination, the language switcher and Sign out — so it is
		 * the menu, not a bin for leftovers.
		 */
		menu: "Menu",
		closeMenu: "Close menu",
		notifications: "Notifications",
		profile: "Profile",
		demoData: "Demo data",
		demoDataHint:
			"Fixture data. This session was never authenticated, so nothing here is real and nothing you do is saved.",
		/** Screen-reader only: "Payroll, 7 waiting". */
		navAlertWaiting: "waiting",
		goodMorning: "Good morning",
		goodAfternoon: "Good afternoon",
		goodEvening: "Good evening",
		/**
		 * The greeting with the signed-in person's own name — "Good morning, Vicky".
		 *
		 * ONE whole-sentence template rather than a ", " join, because the comma
		 * itself is language: Chinese sets a FULL-WIDTH "，" here, and a hard-coded
		 * ASCII comma between two translated halves would render as a Latin
		 * punctuation mark inside a Chinese line. The holes also let a language
		 * that needs the name first move it.
		 */
		greetingNamed: "{greeting}, {name}",
	},
	/**
	 * The notification bell, its sheet, and the SOS detail that sheet opens.
	 *
	 * The `kind*` keys mirror `OpsNotification["kind"]` one-for-one. They live
	 * here rather than beside the enum in `push-notifications.ts` because that
	 * module also builds the PUSH payload, which the server and the mobile app
	 * both read — those strings must stay English. Splitting the display label
	 * from the wire value is the whole point.
	 */
	notifications: {
		title: "Notifications",
		hint: "Shift updates, check-ins, PVs, disputes, ratings, SOS, and reports — tap to open.",
		empty:
			"You're all caught up — new shift updates, check-ins and SOS alerts will show here.",
		/** Screen-reader only: "Notifications, 3 unread". */
		unreadSuffix: "unread",
		isNew: "New",
		openLiveRoster: "Open Live Roster",
		openFloor: "Open Floor",
		sosIncident: "SOS incident",
		outletLabel: "Outlet",
		agencyLabel: "Agency",
		reported: "Reported",
		incidentNote: "Incident note",
		sosEvidence: "SOS evidence",
		kindSos: "SOS",
		kindShiftAssigned: "Assignment",
		kindShiftEdit: "Roster",
		kindSwapUpdate: "Swap",
		kindCheckIn: "Check-in",
		kindPvReady: "PV",
		kindPvSigned: "PV signed",
		kindPvPaid: "Paid",
		kindDisputeRaised: "Dispute",
		kindRatingPrompt: "Rating",
		kindReconciliationDue: "Reconciliation",
		kindReportReady: "Report",
		kindCollectionReminder: "Invoice due",
		kindSpecialService: "Job posting",
		kindReceiptSelfLog: "Self-log",
		kindDisputeResolved: "Dispute resolved",
		kindOvertimePending: "Overtime",
		kindAgencyJoinResolved: "Agency",
		kindPrRatingLow: "Rating drop",
		kindShiftCoverNeeded: "Cover needed",
		kindPvDayReviewPending: "Day review",
		/** The agency's weekly subscription statement — PVs issued and the resulting tier. */
		kindSubscription: "Subscription",
		kindLeave: "MC / leave",
		/** A venue's cutlost request, or the agency's answer to it — same word as Approvals' Cutlost tab. */
		kindCutlost: "Cutlost",
		kindUnknown: "Update",
		/** PR push title when a shift lands on them. */
		shiftAssignedTitle: "Shift assigned",
		/** Fallback body when the caller supplies no detail line of its own. */
		shiftAssignedPrBody: "{outlet} — confirm on Shifts home",
		assignmentTitle: "Assignment · {name}",
		assignmentAgencyBody: "Shift at {outlet} — awaiting PR confirm",
		shiftUpdatedTitle: "Shift updated",
		rosterEditTitle: "Roster edit · {name}",
		/** Swap titles are WHOLE per status — Chinese puts the state before the noun. */
		swapApprovedTitle: "Swap approved",
		swapDeclinedTitle: "Swap declined",
		swapPendingTitle: "Swap pending",
		/** Sent to the PR being asked to cover. */
		swapCoverageOfferTitle: "Swap coverage offer",
		/** Neutral PR title when the replacement declined — the body says which way it went. */
		swapUpdateTitle: "Swap update",
		swapOfferSentTitle: "Swap offer sent",
		swapReplacementDeclinedTitle: "Replacement declined swap",
		/** Stands in for a missing requesting-PR name inside swapOfferPrBody. */
		aPr: "A PR",
		swapOfferPrBody:
			"{name} needs cover at {outlet} — accept or decline on Shifts",
		swapApprovedPrBody: "{outlet} — coverage confirmed",
		/** The quoted reason, when present, is appended as punctuation at the call site. */
		swapReplacementDeclinedBody: "{name} declined cover for {other} · {outlet}",
		swapOfferAgencyBody: "{name} offered cover for {other} · {outlet}",
		checkedInBody: "{name} checked in",
		/** A whole sentence, not a "(late)" suffix — Chinese needs its own brackets. */
		checkedInLateBody: "{name} checked in (late)",
		checkInConfirmedTitle: "Check-in confirmed",
		prOnFloorTitle: "PR on floor",
		sosSentTitle: "SOS sent",
		/** Shared by the agency and outlet SOS pushes. */
		sosNamedTitle: "SOS · {name}",
		sosAgencyBody: "Agency-tied at {outlet} — {note}",
		sosOutletBody: "Duty manager alert — {note}",
		pvReadyForReviewTitle: "PV ready for review",
		pvGeneratedTitle: "Shift PV generated",
		/** {amount} arrives already formatted by the locale money helper. */
		pvPreSignedBody: "{id} · {amount} net — Finance Head pre-signed",
		pvRaisedTitle: "PV raised · {name}",
		pvPrSignedTitle: "PR signed · {name}",
		pvQueuedTransferBody: "{id} · {amount} — queued for Friday transfer",
		paymentReceivedTitle: "Payment received",
		paymentInBankBody: "{id} · {amount} in your bank",
		paidTitle: "Paid · {name}",
		paidTransferredBody: "{id} · {amount} transferred",
		disputeSubmittedTitle: "Dispute submitted",
		disputeHeldBody: "{id} held — agency verifying with {outlet}",
		disputeNamedTitle: "Dispute · {name}",
		disputeResolveWindowBody: "{id} at {outlet} — 7 days to resolve",
		disputePvNamedTitle: "PV dispute · {name}",
		disputeVerifyBody: "{id} — agency may contact you to verify",
		rateYourPrsTitle: "Rate your PRs",
		ratePostSealBody: "{name} · {outlet} — post-seal window",
		reconciliationDueTitle: "Reconciliation due",
		reconciliationAgencyBody: "Confirm today's figures vs {outlet} sales",
		reconciliationWeekTitle: "End-of-week reconciliation",
		reconciliationOutletBody: "Review sealed totals vs live sales",
		/** The agency name is a value — demo fixtures pass "Atlas Agency". */
		paymentReminderTitle: "Payment reminder · {agency}",
		collectionDueBody: "{outlet}: {amount} due {date} · {id}",
		reportReadyTitle: "Report ready",
		jobPostingRequestTitle: "Job posting request",
		agencyServiceBookingTitle: "Agency service booking",
		/** {service} is the ordered service's own name, supplied by the caller. */
		serviceForPrBody: "{service} for {name} — accept or decline",
		serviceOutletRequestedBody:
			"{outlet} requested {service} for you — accept or decline",
		serviceAgencyBookedBody:
			"Agency booked {service} at {outlet} — accept or decline",
		serviceAtOutletBody: "{service} at {outlet} — accept or decline",
		outletServiceRequestTitle: "Outlet service request",
		serviceConfirmedForBody: "{service} confirmed for {name}",
		serviceAcceptedBody: "{service} accepted",
		serviceDeclinedBody: "{service} declined",
		/** One title for all three audiences — the body says what changed. */
		jobPostingUpdateTitle: "Job posting update",
		selfLogNamedTitle: "Self-log · {name}",
		/** {category} is the stored receipt category and passes through untranslated. */
		selfLogVerifyBody:
			"{category} {amount} at {outlet} — verify manual entry ({ref})",
		selfLogVerifiedTitle: "Self-log verified",
		selfLogRejectedTitle: "Self-log rejected",
		selfLogApprovedBody: "Agency approved your manual receipt log · {amount}",
		selfLogRejectedBody:
			"Agency rejected your manual receipt log · {amount} — contact agency",
		/*
		 * STORED NOTIFICATION ROWS, re-worded at the render by
		 * `agency-portal/lib/notification-copy.ts`. The row stays English on the
		 * wire; these rebuild it from its kind and payload. Names, venues, plans,
		 * amounts and the PR's or gateway's own words arrive as VALUES, and a
		 * date arrives already formatted for the locale.
		 */
		srvAVenue: "A venue",
		srvTheVenue: "the venue",
		srvYourVenue: "Your venue",
		srvAPr: "a PR",
		srvUpcomingShift: "an upcoming shift",
		/** Joins the clauses of one sentence ("2 need review; 1 is unsigned"). */
		srvListSep: "; ",
		srvOvertimeTitle: "Overtime needs approval",
		srvOvertimeBody:
			"{name} worked {minutes} min past the scheduled end on {date}",
		srvOvertimeBodyNoDate: "{name} worked {minutes} min past the scheduled end",
		srvLeaveTitle: "MC / leave request — {name}",
		srvLeaveBody:
			'{name} asked to be excused from {when}: "{reason}". Review it on Approvals → MC/Leaves.',
		srvCoverTitle: "Cover needed — {name}",
		srvCoverBodyCancelled:
			"{name} is off {when} (cancelled). Find a replacement on the roster's backfill list.",
		srvCoverBodyLeave:
			"{name} is off {when} (approved leave). Find a replacement on the roster's backfill list.",
		srvNewShiftTitle: "New shift — {venue}",
		srvNewShiftBodyOne: "{venue} posted a shift on {when} and needs 1 PR.",
		srvNewShiftBodyMany: "{venue} posted a shift on {when} and needs {n} PRs.",
		srvWithdrawnTitle: "Shift withdrawn — {venue}",
		srvWithdrawnBodyNone:
			"{venue} withdrew the shift on {when}. Nobody was booked on it.",
		srvWithdrawnBodyOne:
			"{venue} withdrew the shift on {when}. 1 booked PR was released and notified.",
		srvWithdrawnBodyMany:
			"{venue} withdrew the shift on {when}. {n} booked PRs were released and notified.",
		srvWithdrawnPrTitle: "A shift was withdrawn",
		srvWithdrawnPrBody:
			"{venue} withdrew the shift on {when}. You are no longer booked for it.",
		srvCutRequestTitle: "Venue asked to cut a shift",
		srvCutRelease: "release {names}",
		srvCutSlotsOne: "cut 1 slot",
		srvCutSlotsMany: "cut {n} slots",
		srvCutApprovedTitle: "Cut-loss approved",
		srvCutDeclinedTitle: "Cut-loss declined",
		srvRatingLowTitle: "{name}'s rating has dropped",
		srvRatingLowBody:
			"Average now {avg} across {n} ratings, below the {line} warning line.",
		srvDayReviewTitleSignOne: "1 voucher waiting for your signature",
		srvDayReviewTitleSignMany: "{n} vouchers waiting for your signature",
		srvDayReviewTitleReviewOne: "1 voucher awaiting receipt review",
		srvDayReviewTitleReviewMany: "{n} vouchers awaiting receipt review",
		srvDayReviewTitleBoth: "{n} vouchers need review or signature",
		srvDayReviewPartReviewOne:
			"1 has receipts or overtime still undecided — approve them on Payroll › Receipts",
		srvDayReviewPartReviewMany:
			"{n} have receipts or overtime still undecided — approve them on Payroll › Receipts",
		srvDayReviewPartSignOne:
			"1 is reviewed but unsigned — finance has to sign before it can reach the PR",
		srvDayReviewPartSignMany:
			"{n} are reviewed but unsigned — finance has to sign before they can reach the PR",
		srvDayReviewBody:
			"Last week ({start} to {end}) did not go out: {parts}. Until then the PR sees nothing for that week.",
		srvTierTitleCustom: "{n} PV last week · Custom",
		srvTierTitleFrozen: "{n} PV last week · Custom price still pending",
		srvTierTitlePast: "{n} PV last week · past the rate card",
		srvTierTitleUnchanged: "{n} PV last week · staying on {plan}",
		srvTierTitleMoved: "{n} PV last week · now on {plan}",
		srvTierBodyCustom:
			"You issued {n} PV between {start} and {end}. You are on a negotiated Custom price, which volume does not change — the rate card bands do not apply to it.",
		srvTierBodyFrozen:
			"You issued {n} PV between {start} and {end}. Your tier is held at {plan} while your Custom price request is open, so the figure being negotiated does not move under it. It resumes following your weekly volume once InnocenZ admin answers.",
		srvTierBodyPast:
			"You issued {n} PV between {start} and {end} — beyond the highest published band, which has no list price. InnocenZ admin has been asked to agree a Custom price with you. You stay on {plan} until they answer.",
		srvTierBodyUnchanged:
			"You issued {n} PV between {start} and {end}. That is still within the {plan} band, so your weekly charge is unchanged.",
		srvTierBodyMoved:
			"You issued {n} PV between {start} and {end}. That volume falls in the {plan} band, so your weekly charge follows {plan} from this period on — you were on {previous}. Nothing to do: your tier follows the vouchers you issue, there is no plan to pick.",
		srvBillTitle: "New bill: {amount}",
		/**
		 * {proRata} and {credit} are srvBillProRata / srvBillCredit filled in, or
		 * empty — each carries its own trailing space. Same order as the producer.
		 */
		srvBillBody:
			"{start} to {end}. {proRata}{credit}Open Subscription to see everything still unpaid.",
		srvBillBodyLines:
			"{start} to {end}, across {n} lines. {proRata}{credit}Open Subscription to see everything still unpaid.",
		srvBillProRata:
			"Pro-rated: {billed} of {days} days from {from} (full period {full}). ",
		/** {credit} is what was taken off; {before} the bill before it — the payload's own figures. */
		srvBillCredit:
			"{credit} credit from a switch to a cheaper plan taken off ({before} before credit). ",
		srvAutopayTitle: "Automatic payment failed: {amount}",
		/** {why} is srvAutopayReason filled in, or empty. */
		srvAutopayBodyCard:
			"We could not charge your card for {start} to {end}{why}. The bill is still unpaid — pay it by FPX or e-wallet from Subscription, Payment history.",
		srvAutopayBodyWallet:
			"We could not charge your e-wallet for {start} to {end}{why}. The bill is still unpaid — pay it by FPX or e-wallet from Subscription, Payment history.",
		srvAutopayReason: " ({reason})",
		/*
		 * PR-ADDRESSED rows — a PR's own shift, leave, overtime, voucher and
		 * agency news. They reach a web bell when the signed-in person is also a
		 * PR. Each English value is its producer's sentence, so English reads as
		 * it was stored; a date arrives formatted for the locale.
		 */
		srvShiftAssignedTitle: "You have a new shift",
		srvShiftAssignedBody: "Your shift is on {date}.",
		srvShiftCancelledTitle: "A shift was cancelled",
		srvShiftRemovedTitle: "You were removed from a shift",
		srvShiftCancelledBody: "You are no longer booked for the shift on {date}.",
		srvPrDetachApprovedTitle: "Detach approved",
		srvPrDetachApprovedBody:
			"The InnocenZ admin approved your request — {pr} is off your roster.",
		srvPrDetachDeclinedTitle: "Detach declined",
		srvPrDetachDeclinedBody:
			"The InnocenZ admin declined your request — {pr} stays on your roster.",
		srvPrDetachThisPr: "the PR",
		srvLeaveApprovedTitle: "MC / leave approved",
		srvLeaveApprovedBody:
			"Your agency approved the request — you are excused from this shift with no penalty.",
		srvLeaveRejectedTitle: "MC / leave rejected",
		srvLeaveRejectedBody:
			"Your agency rejected the request — you are still on this shift.",
		srvOvertimeApprovedTitle: "Overtime approved",
		srvOvertimeApprovedBody:
			"Your {minutes} min of overtime on {date} was approved — {amount} is on that week's payment voucher.",
		srvOvertimeRejectedTitle: "Overtime not approved",
		srvOvertimeRejectedBody:
			"Your {minutes} min of overtime on {date} was not approved. Ask your agency if you think this is wrong.",
		srvDisputeAcceptedTitle: "Your dispute was accepted",
		srvDisputeRejectedTitle: "Your dispute was rejected",
		/** {part} is one of the four srvPart* labels; {note} is the agency's own words. */
		srvDisputeBody: "{part} on {date}",
		srvDisputeBodyNote: "{part} on {date} — {note}",
		srvPartWages: "Wages",
		srvPartDrinks: "Drinks",
		srvPartTips: "Tips",
		srvPartOthers: "Others",
		srvPvIssuedTitle: "Your payment voucher is ready",
		srvPvResentTitle: "Reminder: your payment voucher is waiting",
		srvPvIssuedBody:
			"Week {start} to {end}. Check the amounts and raise a dispute if anything is wrong.",
		srvPvIssuedBodyNoWeek:
			"Check the amounts and raise a dispute if anything is wrong.",
		srvPvPaidTitle: "You have been paid",
		/** {voucher} is the voucher number, or srvYourVoucher when it has none. */
		srvPvPaidBody: "{voucher} — {amount} has been transferred to your bank.",
		srvYourVoucher: "Your voucher",
		srvReleasedTitle: "You were released early",
		srvReleasedBody:
			"{venue} on {date} — wages sealed at {amount} for the hours you worked",
		/** Sentence-initial stand-in for a venue with no name. */
		srvTheVenueStart: "The venue",
		srvJoinAcceptedTitle: "You were accepted by the agency",
		srvJoinAcceptedBody: "You can now be scheduled for shifts.",
		srvJoinDeclinedTitle: "Your agency application was declined",
		srvDepartureApprovedTitle: "Your departure from the agency was approved",
		srvDepartureApprovedBody: "You are no longer under this agency.",
		srvDepartureDeclinedTitle: "Your departure request was declined",
		srvSwapTitle: "Outlet swap — your answer is needed",
		srvSwapBody:
			"Your agency asks to move your {date} shift ({slot}) to another venue. Accept or decline in the app BEFORE the shift starts — an unanswered request expires at start time.",
		srvSwapBodyAt:
			"Your agency asks to move your {date} shift ({slot}) to another venue at {to}. Accept or decline in the app BEFORE the shift starts — an unanswered request expires at start time.",
		/** The producer's stand-in for a shift with no time window. */
		srvTimeTbc: "time TBC",
	},
	/**
	 * THE SERVER'S OWN SENTENCES FOR THE OUTLET'S WRITES — Post Job, the shift
	 * sheet (confirm, seal, withdraw), Log Sales, cut-loss and ratings — in the
	 * reader's language. Rendered by `agency-portal/lib/outlet-write-refusal.ts`,
	 * which matches the server's ENGLISH; each English value here is that
	 * sentence word for word, so an English session reads what the server said.
	 * Plan names, dates, time windows, event names, module keys and role names
	 * arrive as VALUES and pass through.
	 */
	outletServer: {
		noApprovedAgency:
			"No approved agency to request PR from — link an agency in Settings first",
		selectedAgenciesNotApproved:
			"None of the selected agencies are approved for this outlet",
		ownOutletOnly: "You can only create shifts for your own outlet",
		onlyOutletPosts:
			"Only an outlet can post a shift. The outlet posts the job to its agency.",
		noOrganisation: "No organization associated with this account",
		unknownTemplate: "Unknown event template for this outlet",
		venuePending:
			"This venue is still awaiting InnocenZ approval, so it cannot post shifts yet. You will be notified as soon as it is approved.",
		/** {status} is venueSuspended / venueInactive, or the stored status as sent. */
		venueBlocked:
			"This venue is {status} and cannot post shifts. Contact InnocenZ to restore access.",
		venueSuspended: "suspended",
		venueInactive: "inactive",
		noPlan:
			"This venue has no active subscription plan, so it cannot post shifts. Choose a plan under Settings → Subscription, or contact InnocenZ.",
		planCapacityOne:
			"Your {plan} plan covers 1 PR a day. {used} already requested on {date}, so this shift can ask for at most {left} more — lower the headcount or upgrade the plan.",
		planCapacityMany:
			"Your {plan} plan covers {limit} PRs a day. {used} already requested on {date}, so this shift can ask for at most {left} more — lower the headcount or upgrade the plan.",
		tiersOverAskedOne:
			"The pay tiers ask for {asked} PRs but this shift only has 1 slot — lower a tier's count or raise the headcount.",
		tiersOverAskedMany:
			"The pay tiers ask for {asked} PRs but this shift only has {slots} slots — lower a tier's count or raise the headcount.",
		sameWindow:
			"You already have a shift at {slot} on {date}. Raise that shift's headcount instead of posting a second one for the same time.",
		sameWindowNamed:
			'You already have a shift at {slot} on {date} ("{event}"). Raise that shift\'s headcount instead of posting a second one for the same time.',
		overlap:
			"This clashes with your shift at {slot} on {date} — an outlet's shifts cannot overlap. Change this shift's time, or move the other one first.",
		overlapNamed:
			"This clashes with your shift at {slot} on {date} (\"{event}\") — an outlet's shifts cannot overlap. Change this shift's time, or move the other one first.",
		slotNeedsWindow:
			'Give the shift a time window such as "22:00 - 04:00" — a label on its own cannot be checked for clashes.',
		eventNameTooLong: "Event name is too long",
		specialNameTooLong: "The event name is too long",
		languagesTooLong: "Languages is too long",
		dressCodeTooLong: "Dress code is too long",
		noTimeCannotSeal:
			"This shift has no scheduled time, so it cannot be sealed",
		sealAfterFinish: "A shift can only be sealed after it has finished",
		cannotWithdrawToday:
			"This shift is today or has already passed — it can no longer be withdrawn. Contact the agency to stand the team down.",
		shiftNotFound: "Shift not found",
		prNotFound: "PR not found",
		prNotOnShift: "PR is not actively assigned to this shift",
		salesTotalTooLarge: "The sales total is too large",
		onlyVenueCutLoss: "Only the venue can raise a cut-loss request",
		assignmentsNotOnShift: "One or more assignments are not on this shift",
		prsNotOnShift: "One or more PRs are not on this shift",
		invalidRequest: "Invalid request",
		ratingShiftMismatch:
			"That shift does not belong to this PR at this outlet.",
		notOutletMember: "Forbidden — not a member of this outlet",
		/** {verb} and {module} are the stored permission code and module key. */
		forbiddenPermission: "Forbidden — requires {verb} on module {module}",
		forbiddenPermissionShort: "Forbidden — requires {module}:{verb}",
		/** {roles} are role names joined by forbiddenRoleJoin. */
		forbiddenRole: "Forbidden — requires role: {roles}",
		forbiddenRoleJoin: " or ",
		/** POST /shift/batch — Post Job sends its shifts together, all or nothing. */
		batchEmpty: "Add at least one shift to post.",
		/** {max} is the server's per-post limit. */
		batchTooMany:
			"You can post at most {max} shifts at once — split the rest into a second post.",
	},
	nav: {
		today: "Today",
		roster: "Roster",
		approvals: "Approvals",
		payroll: "Payroll",
		history: "History",
		managePr: "Manage PR",
		manageOutlet: "Manage Outlet",
		subscription: "Subscription",
		settings: "Settings",
		postJob: "Post Job",
		calendarPage: "Calendar page",
		ratings: "Ratings",
		reports: "Reports",
		workspace: "Workspace",
		dashboard: "Dashboard",
		/** Breadcrumb only — pages reached without a sidebar item of their own. */
		specialService: "Special service",
		profile: "Profile",
	},
	/** The Today page's To do panel (owner, 16 Nov 2026). Plain words: what is waiting, why it matters, one verb to act. */
	todo: {
		heading: "To do",
		subhead:
			"What needs you now, most urgent first. Each button takes you straight there.",
		allClearTitle: "All clear",
		allClearBody:
			"Nothing needs you right now. New work will show up here first.",
		checking: "Checking what needs you…",
		disputesTitle: "PR disputes to answer",
		disputesMeta:
			"A PR says a figure is wrong. Their voucher stays on hold until you decide.",
		disputesCta: "Answer disputes",
		vouchersTitle: "Payment vouchers to finish",
		vouchersMeta: "Review, sign and send them so your PRs can be paid.",
		vouchersCta: "Review vouchers",
		receiptsTitle: "Receipts to check",
		receiptsMeta:
			"Each one holds its PR's voucher until you approve or reject it.",
		receiptsCta: "Check receipts",
		overtimeTitle: "Overtime claims to decide",
		overtimeMeta: "Each claim holds its whole payroll week.",
		overtimeCta: "Decide overtime",
		approvalsTitle: "Requests waiting for your answer",
		approvalsMeta: "Each one waits for your yes or no.",
		approvalsCta: "Open approvals",
		shiftsTitle: "Shifts still short of PRs",
		shiftsMeta:
			"Upcoming shifts do not have enough PRs yet. Check them before the night.",
		shiftsCta: "See shifts",
		membersTitle: "People asking to join your team",
		membersMeta: "Approve or decline each request.",
		membersCta: "Review requests",
		/* Admin dashboard To do (AdminTodoPanel) — most urgent first. */
		adminAgenciesTitle: "Agencies waiting for approval",
		adminAgenciesCta: "Review agencies",
		adminOutletsTitle: "Venues waiting for approval",
		adminOutletsCta: "Review venues",
		adminOrgsMeta:
			"They can sign in, but cannot use the portal until you approve.",
		adminPlanChangesTitle: "Plan changes to decide",
		adminPlanChangesMeta:
			"A venue asked to switch plan. Nothing changes until you decide.",
		adminPlanChangesCta: "Decide plan changes",
		adminPlanRequestsTitle: "Plan requests to answer",
		adminPlanRequestsMeta: "Each one waits for your reply.",
		adminPlanRequestsCta: "Open plan requests",
		adminPrDetachTitle: "PR detach requests to decide",
		adminPrDetachMeta:
			"An agency asked to let go of a PR it has had under a year. The PR stays until you decide.",
		adminPrDetachCta: "Decide detach requests",
		adminJobsTitle: "Service jobs waiting",
		adminJobsMeta: "An agency submitted them and they wait for you.",
		adminJobsCta: "Open service jobs",
	},
	agencyHome: {
		totalPr: "Total PR",
		totalOutlets: "Total outlets",
		prNeeded: "PR needed today",
		prNeededReady: "{n} free to fill them",
		prNeededNobodyFree: "No free PR for these — check the roster",
		pendingPayout: "Pending payout",
		prOnDuty: "PR on duty",
		pendingApprovals: "Pending approvals",
		pendingAgencyReview: "Pending agency review",
		disputes: "Disputes",
		pendingReceipts: "Pending receipts",
		pendingOvertime: "Pending overtime",
		liveWorkforce: "Live workforce",
		fullRoster: "Full roster",
		noPrsOnFloor: "No PRs on floor right now.",
		aiSuggestion: "AI suggestion",
		assignAvailablePr: "Assign available PR",
		checkingRoster: "Checking today's roster",
		loadingShiftsAndPrs: "Loading shifts and available PRs",
		rosterUnavailable: "Roster unavailable",
		couldNotLoadShifts: "Could not load shifts — try again shortly",
		noOpenShiftsToday: "No open shifts today",
		everyShiftStaffed: "Every posted shift is fully staffed",
		noFreePrs: "No free PRs",
		freePrsWrongTier: "Free PRs today are not the tiers these shifts asked for",
		everyoneBookedOrInactive: "No free PRs — everyone is booked or inactive",
		/** Joined at the call site: "4 PRs ready for 5 open slots today". */
		/** Composed at the call site: "{n} PRs ready for {m} open slots today".
		    Chinese reorders around the same two numbers, so each language owns its
		    own connective rather than sharing an English sentence with slots. */
		prUnit: "PR",
		readyFor: "ready for",
		openSlotUnit: "open slot",
		todayWord: "today",
		openRosterPlanning: "Open roster planning",
		signInToAutoAssign: "Sign in to an agency to auto-assign",

		/** Prefixes on the pending-payout tile. Kept as separate words, not a
		    sentence with a slot: the date beside them is already locale-formatted. */
		overdue: "Overdue",
		payBy: "Pay by",
		/** Pluralised in English only ("2 PVs"); Chinese uses a measure word and
		    needs no plural form. */
		pvs: "PVs",
		// ⚠️ Roster is NO LONGER read-only for Finance (owner, 12 Sep 2026: "other
		// agency orgs member can assign member"). `AGENCY_FINANCE` gained
		// `['roster', RU]`, so the assign grid, the edit/no-show/remove sheet,
		// backfill and PR-swap approvals are all live for them and the server
		// admits the writes. History genuinely is read-only.
		financeScopeBanner:
			"Payroll & PV — you can review and sign vouchers, and assign PRs on the roster. History is read-only.",
	},
	outletHome: {
		liveShiftHint: "Live shift · tap card to expand details and actions",
		live: "Live",
		tonight: "Tonight",
		prTonight: "PR tonight",
		noPrsYet: "No PRs yet",
		laborCost: "Labor cost",
		actual: "actual",
		target: "target",
		reduceCutlost: "Reduce cutlost",
		underfillCutlost: "underfill cutlost",
		readOnlyOverview: "Read-only overview",
		/** Suffixes on the "PR tonight" count line — "3 on duty · 1 en route".
		    Words only, never the number: the count is joined at the call site so
		    neither language has to own a digit. */
		onDuty: "on duty",
		enRoute: "en route",
		checkedOut: "checked out",
		booked: "booked",
	},
	/** Outlet → Post Job. The screen an outlet uses most after Today. */
	postJob: {
		title: "Post Job",
		buildHint: "Build your shift, then post when ready",
		/** Shown instead of buildHint to a role that may read postings, not create them. */
		viewOnlyHint:
			"View only — your role can read shift postings but not create them",
		readOnlyNotice:
			// ⚠️ FINANCE POSTS JOBS TOO. `booking:create` is held by Owner,
			// Guarantor, Ops Head AND Finance — only the Director is read-only here,
			// and this sentence is the one they read. Naming three of the four told
			// them to ask the wrong people.
			"Read-only. You can see how shifts are posted at this venue, but only an Owner, Guarantor, Ops Head or Finance can post one.",
		agencyAddOns: "agency add-ons",
		prShift: "PR Shift",
		services: "Services",
		shiftList: "Shift list",
		shiftDetails: "Shift details",
		shiftSummaryActions: "Shift summary and post actions",
		selectPrs: "Select PRs",
		resetToWorkspaceRates: "Reset to workspace rates",
		loadingYourPrs: "Loading your PRs…",
		/** The pool's read FAILED — not the same as having nobody to name. */
		couldNotLoadPrs: "Could not load your PRs — refresh the page to try again.",
		noPrsToNameYet:
			"No PRs to name yet — you can only request PRs who have worked at your venue. Post without naming anyone and the agency will staff it.",
		notAvailableYet: "Not available yet",
		accessRestricted: "Access restricted",
		servicesComingLater:
			"Ordering agency services comes in a later release. Your role will have access then — nothing to change on your account.",
		roleCannotPost: "Your outlet role cannot post shifts or order services.",
		couldNotPost: "Could not post shifts — please try again",
		dailyLimitReached: "Daily PR limit reached for the selected date(s)",
		setPrCountPerTier: "Set PR count per tier before adding a shift",
		setPeopleNeeded: "Set people needed before adding a shift",
		nameEventType: "Name your special event type",
		nameDressCode: "Name your dress code",
		nameEventTypeBeforePosting: "Name your special event type before posting",
		nameDressCodeBeforePosting: "Name your dress code before posting",
		shiftNofM: "Shift {n} of {m}",
		shiftN: "Shift {n}",
		date: "Date",
		tonight: "Tonight",
		tomorrow: "Tomorrow",
		pickDates: "Pick dates",
		datesCount: "{n} dates",
		noneSelected: "None selected",
		eventType: "Event type",
		normalEvent: "Normal event",
		specialEvent: "Special event",
		nameYourEventType: "Name your event type",
		customSpecialEventType: "Custom special event type",
		prices: "Prices",
		followWorkspace: "Follow Workspace · RM {min}–{max}",
		locked: "Locked",
		editPricesInWorkspace: "Edit prices in Workspace",
		resetToWorkspacePrices: "Reset to workspace prices",
		eventName: "Event name",
		nameYourEvent: "Name your event",
		event: "Event",
		time: "Time",
		start: "Start",
		end: "End",
		startTime: "Start time",
		endTime: "End time",
		peopleNeeded: "People needed",
		prsUnit: "PRs",
		preferredLanguages: "Preferred languages",
		languages: "Languages",
		languagesHint:
			"Spoken by your PRs — a plus, not a requirement. Use Others for anything not listed.",
		noLanguagesOnProfiles:
			"No languages on your PRs' profiles yet — add one with Others.",
		plusOthers: "+ Others",
		noLanguagesToChoose: "No languages to choose from.",
		nameALanguage: "Name a language",
		otherPreferredLanguage: "Other preferred language",
		add: "Add",
		enter: "Enter",
		other: "Other",
		dressCode: "Dress code",
		nameDressCodeField: "Name dress code",
		customDressCode: "Custom dress code",
		payByPrTier: "Pay by PR tier",
		payByPrTierHint:
			"Tap a gold cell to set pay · tap + drinks & tips to set commission · set PR count per tier",
		allocatedAcrossTiers: "{used} of {total} PR allocated across tiers",
		allocatedAcrossTiersMany: "{used} of {total} PRs allocated across tiers",
		colWages: "Wages",
		colDrinks: "Drinks",
		colTips: "Tips",
		colTarget: "Target",
		colPrCount: "PR count",
		colCommission: "Commission",
		noWages: "No wages",
		optional: "Optional",
		/** A tier whose rates were edited while its headcount stayed at zero. */
		ratedNoneRequested: "Rate set · none requested",
		tapEditWages: "Tap to edit wages for this PR tier",
		tapEditDrinksTips: "Tap to edit drinks and tips commission",
		howToReadThisForm: "How to read this form",
		legendViolet: "Violet = editable · tap gold cells to set pay",
		legendGold: "Gold = payment / cost values",
		legendLocked: "Locked = pulled from Workspace · not editable here",
		selectedCount: "Selected",
		clearAll: "Clear all",
		edit: "Edit",
		done: "Done",
		noPrsAvailable: "No PRs available to select.",
		notRatedYet: "Not rated yet",
		tapToAdd: "Tap to add",
		selectedOfCap: "{n}/{cap} selected",
		searchPrPlaceholder: "Search by nickname",
		// "Scheduled", not "On duty": a drafted time is the future, and only a
		// check-in stamp may claim on-duty (owner's rule, 23 Aug 2026).
		searchPrLabel: "Search PRs by nickname",
		searchPrClear: "Clear search",
		noPrMatches: "No PR in your pool matches “{q}”.",
		removeNamed: "Remove {name}",
		dailyPrLimitOne: "Daily PR limit — {n} slot left today on your plan",
		dailyPrLimitMany: "Daily PR limit — {n} slots left today on your plan",
		planAllowsPerShiftOne:
			"Your plan allows {n} PR per shift — remove one to add another",
		planAllowsPerShiftMany:
			"Your plan allows {n} PRs per shift — remove one to add another",
		shiftNeedsOne: "This shift needs {n} PR — remove one to add another",
		shiftNeedsMany: "This shift needs {n} PRs — remove one to add another",
		planDailyLimitReached:
			"{plan} plan · daily limit of {max} named PRs reached for this date",
		planPickerRule: "{plan} plan · {rule} · {left} named PR slots left today",
		headcount: "Headcount",
		estCost: "Est. cost",
		summary: "Summary",
		totalHeadcount: "Total headcount",
		estimatedCost: "Estimated cost",
		addAnotherShift: "Add another shift",
		postShiftOne: "Post {n} shift",
		postShiftMany: "Post {n} shifts",
		greenWord: "Green",
		submitHint:
			"Posting creates the job and notifies your linked agencies instantly.",
		greenExplains:
			" creates the job and notifies your linked agencies instantly.",
		sendTo: "Send to",
		chooseWhoCanFill: "Choose who can fill this shift.",
		onlyAgency: "This shift goes to your only agency.",
		selectAll: "Select all",
		allAgencies: "All {n} agencies — any of them can fill these slots.",
		goingToSome: "Going to {n} of {total}.",
		waitingForAgency: "Waiting for an agency to accept you",
		linkAgencyBeforePosting: "Link an agency before posting",
		goToSettingsAgencies: "Go to Settings → Agencies",
		postedShiftOne: "Posted {n} shift",
		postedShiftMany: "Posted {n} shifts",
		/**
		 * A batch refused part-way posts NOTHING (`POST /shift/batch`). {date} is
		 * the refused shift's day; {reason} the server's refusal, already translated.
		 */
		batchRefusedOn:
			"Nothing was posted — the shift on {date} was refused: {reason}",
		sessionExpired:
			"Your outlet session has expired — sign out and sign in again before posting",
		shiftExceedsPlan:
			"Shift exceeds your plan — max {max} named PRs per shift ({date})",
		peopleExceedsPlan:
			"People needed exceeds your {plan} plan ({max}/day) for {date}",
		dailyNamedLimit:
			"Daily named-PR limit is {max} — {existing} already named on {date}, cannot add {total} more",
		dailyHeadcountLimit:
			"Daily PR headcount limit is {max} — {existing} already booked on {date}, cannot add {total} more",
		duplicateShift:
			"You already have a shift {other} — raise that shift's headcount instead of posting a second one for the same time",
		overlapShift:
			"This clashes with your shift {other} — your shifts cannot overlap, so change this time or move that one first",
		tapEditDrinksCommission: "Tap to edit drinks commission",
		noApprovedAgencyYet:
			"No approved agency yet. Add one in Settings and wait for them to accept.",
		atLeastOneAgency: "A shift has to go to at least one agency.",
		dontSendTo: "Don’t send to {name}",
		alsoSendTo: "Also send to {name}",
		dcBlackElegant: "Black elegant",
		dcCocktailAttire: "Cocktail attire",
		dcBrandUniform: "Brand uniform",
		dcSmartCasual: "Smart casual",
		dcFormalGown: "Formal gown",
		evNormal: "Normal event",
		evSpecial: "Special event",
		evVip: "VIP",
		evLaunch: "Product launch",
		evPrivateTable: "Private table buyout",
		evBrandActivation: "Brand activation",
		evCorporate: "Corporate",
		evOther: "Other",
		evSpecialWithSub: "{kind} · {sub}",
		pricesWorkspace: "Workspace · RM {min}–{max}",
		pricesEventSpecific: "Event-specific · RM {min}–{max}",
		pricesEventSpecificBare: "Event-specific",
		groupTheNight: "The night",
		groupWhoWorks: "Who works it",
		groupWhatItPays: "What it pays",
		followingWorkspacePrices: "Following your Workspace prices",
		fromWorkspace: "From Workspace",
		drinksWord: "Drinks",
		servicesWord: "Services",
		changeInWorkspace: "Change in Workspace",
		linkDrinksPrice: "Drinks Price",
		linkTierRates: "Rates by PR tier",
		specialPricesIntro:
			"This event's own price list — later events keep using your Workspace prices.",
		infoTipLabel: "How this works",
		helpDates:
			"Tap days to add or remove them. In the calendar, 3 days / 1 week picks a span; double-tap a day to select only it.",
		helpPeopleNeeded:
			"How many PRs this shift needs. The pay table splits this number across tiers, and Select PRs can name who you want.",
		helpSelectPrs:
			"Optional. Naming a PR is a request, not a guarantee — the agency decides who it sends. Unnamed slots they staff.",
		helpPrices:
			"Drink and service prices come from your Workspace and apply to every normal event. Use the links to change them there.",
		helpTierGrid:
			"Tap a gold cell to set the daily wage. Tap Commission for drinks & tips %. Target sales is optional. PR count splits People needed across tiers.",
		whatYouCanDoHere: "What you can do here",
		canDoPostJob1:
			"Post one shift, or several nights at once — 3 days / 1 week in the date picker",
		canDoPostJob2:
			"Set pay per PR tier, or keep following your Workspace rates",
		canDoPostJob3:
			"Request PRs from your agencies' rosters, or let the agency staff it",
		canDoPostJob4: "Give a special event its own price list",
		canDoPostJob5: "Add another shift and post them together",
		canDoPostJob6: "Pick which linked agencies receive the job",
		chooseAnEvent: "Choose an event",
		allEvents: "All",
		clickToPutEventName: "Click here to input",
		returnBack: "Return",
		specialEventTypeLabel: "Special event type",
		tapToZoom: "Tap the picture to zoom",
		otherTypeEditableHint:
			"Your own words — tap the field below and write any event type.",
		blankStartFresh: "Blank — start fresh",
		loadingTemplates: "Loading your event cards…",
		newTemplate: "New template",
		editTemplate: "Edit template",
		deleteTemplate: "Delete template",
		discard: "Discard",
		saveTemplate: "Save",
		templateName: "Template name",
		templateNamePlaceholder: "Ladies Night",
		coverPicture: "Cover picture",
		uploadPicture: "Upload picture",
		chosenEvent: "Event",
		changeEvent: "Change event",
	},
	/**
	 * Agency → Payroll & PV. The agency's money screen.
	 *
	 * Status NAMES (`SENT`, `TO_PAY`, …) are not here — they are the API's own
	 * enum and are rendered through `AGENCY_PV_STATUS_LABELS`. Translating them
	 * at the display layer only would leave the filter chips reading Chinese
	 * while the query string they set stayed English.
	 */
	payroll: {
		// Shown INSTEAD of the empty state when the voucher request failed. The
		// two are indistinguishable from the data alone, and "no vouchers" on a
		// payroll screen is a statement about who gets paid.
		couldNotLoadVouchers:
			"Could not load vouchers — this list may be incomplete. Refresh to try again.",
		/** The Drinks/Tips + day strip under both Payroll sub-tabs. */
		showMoney: "Show",
		allDays: "All days",
		nothingLoggedThatDay: "Nothing logged that day",
		clearSelection: "Clear",
		kindUnlabelled: "This feed carries no drinks/tips label yet.",
		nothingForKindDay:
			"Nothing here for that money or that night — clear the strip above to widen it.",
		title: "Payroll & PV",
		paymentVouchers: "Payment Vouchers",
		pendingPayout: "Pending Payout",
		// What the pending-payout CARD above the voucher list is made of. That card
		// is the twin of the header tile and follows the PR filter, so it has to
		// say whose money it is counting and over how many vouchers — otherwise the
		// two figures differ with nothing on screen explaining why.
		pendingPayoutCount: "{n} to pay",
		// Bulk selection on the voucher list. `bulkPartial` carries the SERVER'S
		// own refusal for the first voucher it turned down — a bare count of
		// failures tells the operator nothing they can act on.
		bulkSelectedCount: "{n} of {total} selected",
		bulkSelectAll: "Select all",
		bulkClear: "Clear",
		bulkMarkPaid: "Mark as paid",
		bulkConfirmPaid: "Confirm — mark {n} as paid",
		bulkSendToPr: "Send to PR",
		bulkWorking: "Working…",
		bulkPaidDone: "{n} marked as paid",
		bulkSentDone: "{n} sent to PR",
		bulkPartial: "{done} done · {refused} refused — {reason}",
		bulkSelectForPay: "Select {ref} to mark as paid",
		bulkSelectForSend: "Select {ref} to send to PR",
		pvList: "PV list",
		perItemCalc: "Per-item calc",
		thisWeek: "This Week",
		lastWeek: "Last Week",
		paymentWeek: "Payment Week",
		weekly: "Weekly",
		toPay: "To pay",
		pendingAgencyReview: "Pending Agency Review",
		signedPvsManualPayment: "Signed PVs · manual payment",
		noVouchersMatch: "No vouchers match these filters",
		noSignedVouchersThisWeek: "No signed vouchers to pay this week",
		filterAndSort: "Filter & sort",
		/** The Sort select in the payroll Filter & sort panel. */
		sortBy: "Sort",
		sortDefault: "Default order",
		sortIssuedNewest: "Issued — newest first",
		sortIssuedOldest: "Issued — oldest first",
		sortPrAz: "PR name A–Z",
		sortNetHigh: "Net — highest first",
		sortNetLow: "Net — lowest first",
		clearAll: "Clear all",
		clearFilters: "Clear filters",
		netPayable: "Net payable",
		/** The figure that goes to the bank — signed and payable now. */
		toPayNow: "To pay now",
		awaitingSignature: "Awaiting signature",
		heldDisputed: "Held — disputed",
		subtotal: "Subtotal",
		deductions: "Deductions",
		drinkCommissions: "Drink commissions",
		tipCommissions: "Tip commissions",
		overtimeCheckOut: "Overtime (check-out)",
		other: "Other",
		verify: "VERIFY",
		verified: "VERIFIED",
		rejected: "REJECTED",
		receiptScans: "Receipt scans",
		editLineItems: "Edit line items",
		disputeResolution: "Dispute resolution",
		saveDisputeEdit: "Save dispute edit",
		prDisputeResolveWithin: "PR dispute — resolve within 7 days",
		past7DaysFollowUp: "Past 7 days — follow up with PR directly",
		prReason: "PR REASON",
		agencyNote: "Agency note:",
		duplicatePaymentBlocked: "Duplicate payment blocked",
		dualSignPv: "Dual-sign PV",
		financeSign: "Finance sign",
		financeSignatureRequired: "Finance signature required",
		drawYourSignature: "Draw your signature",
		yourSignatureOnFile: "Your signature on file",
		signing: "Signing…",
		signWithMySignature: "Sign with my signature",
		voucherSignedCanSend: "Voucher signed — you can send it now",
		couldNotRecordSignature: "Could not record that signature",
		recordPayment: "Record payment",
		overrideSignedPv: "Override signed PV",
		reasonForOverride: "Reason for override…",
		bankReference: "Bank reference",
		bankReferenceOptional: "Bank reference (optional)",
		officialPvOpened: "Official PV opened",
		/** The PDF comes from the server, so a demo voucher has none to fetch. */
		officialPvDemoOnly:
			"This is a demo voucher — the official PDF is only available for a real one.",
		officialPvFailed: "Could not open the official PV — try again.",
		excelDownloaded: "Payment voucher Excel downloaded",
		receiptDownloaded: "Payment receipt downloaded",
		/**
		 * PV workflow states as the AGENCY sees them (the PR app words some of
		 * them differently). Keyed by the API's own enum value — that never
		 * changes; only the words a human reads do.
		 */
		statusPendingReview: "Pending Agency Review",
		/** PENDING_REVIEW + SENT together — everything still unsigned. */
		statusPendingAny: "Pending reviews",
		statusSent: "Pending PR Review",
		statusSigned: "To pay",
		statusDisputed: "Disputed",
		statusPaid: "Paid",
		// Header + sub-tabs
		signingChainHint: "PR portal signs · PR confirms weekly earnings",
		pendingPrReviewOrDispute: "pending PR review or dispute",
		overtime: "Overtime",
		// Uncharged penalties & fees panel
		unchargedPenaltiesFees: "Uncharged penalties & fees",
		nothingOutstanding: "nothing outstanding",
		/* "nothing outstanding" means nothing BILLED. Said alone it made a week
		   with unrecorded breaches read exactly like a clean one. */
		nothingBilledYet: "nothing billed yet",
		checkingPenalties: "checking penalties…",
		notYetRecorded: "Not yet recorded",
		notYetRecordedHint:
			"Breaches this week has already earned. Recording them turns each into a charge you can add to a voucher.",
		couldNotLoadPenalties: "Could not load this week’s penalties.",
		/** "Record penalties for last week" — the week is appended at the call site. */
		thisWeeksPenalties: "This week's penalties",
		addToVoucher: "Add to voucher",
		adding: "Adding…",
		/* VOIDING a recorded penalty (0151) — the half that makes automatic
		   sealing acceptable. Two labels because the button confirms itself:
		   there is no un-void, so the first click must not be able to do it. */
		voidPenalty: "Void",
		voidConfirm: "Void — confirm",
		voiding: "Voiding…",
		penaltiesVoided: "{n} penalty voided — it will not be billed.",
		couldNotVoid: "Could not void this penalty.",
		carriedOver: "Carried over",
		/* The three group headings on that panel. They were hardcoded English
		   inside the component while the headings around them came from here. */
		weeklyPenalties: "Weekly penalties",
		cancellationFees: "Cancellation fees",
		carriedOverFromOtherWeeks: "Carried over from other weeks",
		nothingWasAdded: "Nothing was added — these may already be on a voucher.",
		couldNotAddToVoucher: "Could not add to the voucher",
		paidPvs: "Paid PVs",
		fourPartBreakdown: "4-part earnings breakdown",
		netPaid: "Net paid",
		/** "3 on this PV" — the count is joined at the call site. */
		onThisPv: "on this PV",
		/** "RM 120.00 logged" — suffix, count joined at the call site. */
		loggedSuffix: "logged",
		downloadPaymentReceipt: "Download payment receipt",
		thisWeekSuffix: "this week",
		filters: "Filters",
		noReceiptsLoggedYet:
			"No receipts logged yet. PRs log these from their Payment screen as they work a shift.",
		nothingDisputedThisWeek:
			"Nothing disputed in this week. PRs raise these per day and per component from their Payment screen.",
		noOvertimeThisWeek:
			"No overtime awaiting a decision this week. A claim is recorded when a PR checks out after the scheduled end.",
		commissionLoggedKpi: "Commission logged",
		// Dispute queue
		theShiftBehindFigure: "The shift behind this figure",
		claimCoversWholeDay: "This claim covers the whole day — 1 shift worked",
		theReceipt: "The receipt",
		noOrderNo: "No order no",
		open: "Open",
		editReceipt: "Edit receipt",
		accepted: "Accepted",
		withdrawn: "Withdrawn",
		voucherSaysLabel: "Voucher says",
		prClaims: "PR claims",
		reasonLabel: "Reason:",
		// Overtime queue
		overtimeWorked: "Overtime worked",
		ontoTheWeekOf: "Onto the week of",
		confirmPayNothing: "Confirm · pay nothing",
		noMoneyAddedWarning:
			"No money is added and the PR is told. This cannot be undone.",
		saved: "Saved",
		outletFallback: "Outlet",
		inProgressNotClosed: "in progress · not yet closed",
		/** Payment Week holds every UNPAID voucher now, not a date range. */
		/**
		 * ⚠️ NOT "every voucher still outstanding" any more. The Payment Week tab
		 * stopped repeating what This Week and Last Week already show (owner, 7 Sep
		 * 2026), so a voucher being settled with the PR on a newer tab is
		 * deliberately absent from this list. The old wording described a list this
		 * had stopped being, which is the worse half of the same bug it was written
		 * to fix.
		 */
		outstandingVouchersPrefix: "Left to pay · not on the newer weeks",
		readyToPay: "ready to pay",
		notSignedYet: "not signed yet",
		useToRecordTransfer: "to record each bank transfer",
		paidInHistory: "paid in History",
		// Capital U: it opens the sentence on the card. It read "use To pay to
		// record each bank transfer" — a lowercase start under a bold title.
		use: "Use",
		contactAdminPricing: "contact admin for custom pricing",
		prProof: "PR proof",
		toldThePr: "Told the PR:",
		noteToPrRequired: "Note to the PR (required when rejecting)",
		loadingDisputes: "Loading disputes…",
		searchDisputesPlaceholder: "PR, day, reason…",
		searchDisputes: "Search disputes",
		wagesShort: "Wages",
		drinksCommission: "Drinks commission",
		tipsCommission: "Tips commission",
		overtimeShort: "Overtime",
		/** Ref column on a voucher's breakdown, for a penalty or cancellation-fee line. */
		refPenalty: "Penalty",
		/** Day-strip row on the Payment Week: days before the week that the list still holds. */
		earlierDays: "Earlier",
		unclassified: "Unclassified",
		thisWeekByComponent: "This week by component",
		noCommissionLinesToVerify:
			"This voucher has no commission lines to verify.",
	},
	/**
	 * Filter bars, table headers and status words shared across the portals.
	 *
	 * These repeat in dozens of components — "All outlets" alone appears in eight
	 * — so they live here once. A per-component copy is how the same word ends up
	 * translated two different ways.
	 */
	filters: {
		filters: "Filters",
		filterShifts: "Filter shifts",
		filterOutlets: "Filter outlets",
		source: "Source",
		search: "Search",
		name: "Name",
		allNames: "All names",
		outlet: "Outlet",
		status: "Status",
		date: "Date",
		allOutlets: "All outlets",
		allPrs: "All PRs",
		allDates: "All dates",
		anyStatus: "Any status",
		everyone: "Everyone",
		startFrom: "Start from",
		endBy: "End by",
		/* Short on purpose: these sit inside a group already labelled "Shift
		   time", separated by a dash, and "Start Time" clipped the picker's own
		   80px label. */
		startTime: "Start",
		endTime: "End",
		shiftStartFrom: "Shift start from",
		shiftEndBy: "Shift end by",
		minPayout: "Min payout (RM)",
		/* Labels for the two PAIRED range controls in the roster filter bars. */
		shiftTime: "Shift time",
		payoutRange: "Payout (RM)",
		maxPayout: "Max payout (RM)",
		optional: "Optional",
		prType: "PR type",
		showPrs: "Show PRs",
		shiftStatus: "Shift status",
		agencyTiedOnly: "Agency-tied only",
		withShifts: "With shifts",
		freeSomeDays: "Free some days",
		egAmount300: "e.g. 300",
		egAmount500: "e.g. 500",
		noShiftsMatch:
			"No shifts match your filters — try clearing or widening the search.",
	},
	/** Roster grid, filters and attendance panel. */
	rosterGrid: {
		awaitingPr: "Awaiting PR",
		/*
		 * What `assignment-pending` ACTUALLY means on a backend session: the only
		 * status mapping to it is `leave_pending`, an MC/leave request awaiting the
		 * AGENCY. "Awaiting PR" named the wrong party and the wrong decision — PRs
		 * never accept or decline a shift (see the pr-cannot-accept-decline rule).
		 */
		leaveAwaitingAgency: "Leave — awaiting you",
		outletRequest: "Outlet request",
		openDemandRow: "Open demand",
		openDemandCell: "{n} open · waiting to assign",
		openDemandCount: "{n} open",
		/**
		 * The two refusals the assign sheet can hit, kept APART.
		 *
		 * Saying "already staffed" over a tier refusal was false on a half-empty
		 * shift and sent the agency to raise a headcount, which adds unallocated
		 * seats and opens no tier seat at all.
		 */
		everyShiftStaffedFor:
			"Every shift this day is already staffed for {name} — raise a headcount, or pick another day.",
		everyShiftTierFull:
			"The {tier} seats are taken on every shift this day, so {name} cannot take one. The seats still open are for other tiers.",
		/** The band's own headline: how big the pile is, in one line. */
		openDemandSummary: "{shifts} shifts · {seats} seats to fill",
		openDemandOneShift: "1 shift · {seats} seats to fill",
		openDemandNone: "Nothing waiting to be assigned this week",
		openDemandEnded: "Ended",
		autoAssignWorkedHere: "Worked here",
		demandFilled: "{n}/{total} filled",
		demandCartHeading: "Requested by the venue",
		demandBookedHeading: "Booked",
		demandNoBooked: "Nobody booked yet",
		demandCoverZoom: "Open the shift picture full screen",
		demandFor: "for {names}",
		swapPending: "Swap pending",
		lateFlag: "Late flag",
		noShowFlag: "No-show flag",
		late: "Late",
		noShow: "No-show",
		releasedEarly: "Released early",
		checkIn: "Check-in",
		estPayout: "Est. payout",
		shift: "Shift",
		agency: "Agency",
		actions: "Actions",
		reassignToOpenShift: "Reassign to open shift",
		addAnotherShiftThisDay: "Add another shift this day (different time)",
		previousWeek: "Previous week",
		nextWeek: "Next week",
		liveBackendRoster: "Live backend roster · tap a free cell to assign a PR",
		/** The same line for a lane that cannot assign (every cell disabled). */
		liveBackendRosterViewOnly: "Live backend roster · view only",
		checkInLocations: "Check-in locations",
		nobodyRostered: "Nobody rostered",
		loading: "Loading",
		noPrsRosteredForDate:
			"No PRs are rostered for this date, so there are no attendance stamps to show.",
		aiAutoAssign: "AI auto-assign",
		aiAutoAssignNextFree: "AI auto-assign next free PR",
		forOpen: "for",
		openSlotUnit: "open slot",
		week: "Week",

		awaitingOutlet: "Awaiting outlet",
		swapArrow: "Swap",
		/** "Open Vicky in Manage PR" — the name is inserted at the call site. */
		openInManagePrPrefix: "Open",
		openInManagePrSuffix: "in Manage PR",

		/*
		 * Auto-assign banner. These are WHOLE-SENTENCE templates filled by
		 * `fill()`, not fragments glued at the call site — see fill.ts. The two
		 * counted nouns are separate keys because `{n}` and `{slots}` pluralise
		 * independently in English, so one combined template would need four
		 * variants; Chinese takes the same measure word either way.
		 */
		prCountOne: "{n} PR",
		prCountMany: "{n} PRs",
		slotCountOne: "{n} open slot",
		slotCountMany: "{n} open slots",
		autoAssignPlan: "AI auto-assign · {prs} for {slots} · {day}",
		autoAssignNextFreeDate: "AI auto-assign next free PR · {date}",
		autoAssignChecking: "Checking the roster for {day}…",
		autoAssignError: "Roster unavailable — could not load shifts",
		autoAssignNoOpenSlots:
			"No open slots on {day} — every shift is fully staffed",
		autoAssignNoFreePrs: "{slots} on {day} — no free PRs",
		autoAssignTitle: "Assign available PR",
		autoAssignIntro:
			"Ranked by tier, then fewest shifts this week. Nothing is assigned until you confirm.",
		autoAssignSelectedOf: "{n}/{total} selected",
		autoAssignSelectAll: "Select all {n}",
		autoAssignClear: "Clear",
		autoAssignPickSome: "Select at least one to continue",
		autoAssignConfirmOne: "Confirm {n} assignment",
		autoAssignConfirmMany: "Confirm {n} assignments",
		autoAssignAssigning: "Assigning…",
		autoAssignShiftsThisWeekOne: "{n} shift this week",
		autoAssignShiftsThisWeekMany: "{n} shifts this week",
		autoAssignDoneOne: "Assigned {n} PR to an open shift",
		autoAssignDoneMany: "Assigned {n} PRs to open shifts",
		autoAssignDroppedOne: "Skipped {n} PR — {reasons}",
		autoAssignDroppedMany: "Skipped {n} PRs — {reasons}",
		autoAssignFailedOne: "{n} assignment could not be made — {reasons}",
		autoAssignFailedMany: "{n} assignments could not be made — {reasons}",
		autoAssignFailedNoReason: "the server refused it",
		autoAssignErrorToast: "Could not assign — please try again",
		autoAssignTierBlockedOne:
			"{n} open slot is reserved for a tier no free PR holds {scope} — change the shift's tier mix to fill it.",
		autoAssignTierBlockedMany:
			"{n} open slots are reserved for tiers no free PR holds {scope} — change the shift's tier mix to fill them.",
		autoAssignTierBlockedRest: "The other {n} need more free PRs.",
		autoAssignShortOne:
			"{n} open slot cannot be filled — only {prs} free PRs {scope}.",
		autoAssignShortMany:
			"{n} open slots cannot be filled — only {prs} free PRs {scope}.",
		autoAssignScopeToday: "today",
		autoAssignScopeOn: "on {day}",
		/** Timetable header count, e.g. "41 PRs · 0 shifts". */
		prsAndShifts: "{prs} · {shifts}",
		shiftCountOne: "{n} shift",
		shiftCountMany: "{n} shifts",
		clearFilters: "Clear filters",
		readingAttendanceStamps: "Reading today's attendance stamps…",
		maps: "Maps",
		noLocation: "No location",
		notCheckedIn: "Not checked in",
		tapA: "Tap a",
		comcard: "comcard",
		tapComcardHint: "to change status, shift times, or request outlet swap.",
		declineSwap: "Decline swap",
		drinks: "drinks",
		tips: "tips",
		estimatedPayout: "estimated payout",
		clearWeek: "Clear week",

		/* Check-in locations panel. */
		stampCoverage:
			"{stamped}/{rostered} stamped · {inRange}/{withFix} within fence",
		positionsNote:
			"Recorded at check-in and check-out only, not live tracking. Each time below is when that fix was taken.",
		unpinnedVenueNote:
			" Venues with no saved pin accept every check-in without a location check.",
		/**
		 * "within fence", NOT "within {radius} m" — the pass test is radius plus
		 * up to 30 m of accuracy, so a fix can sit outside the bare radius and
		 * still legitimately pass. The pin distance is shown separately.
		 */
		withinFencePin: "{inRange}/{total} within fence · {radius} m pin",
		noMapPin: "No map pin — check-ins here are not location-checked",
		latestStamp: " · latest {time}",
		notFenced: "Not fenced",
		withinFence: "Within fence",
		outsideFence: "Outside",
		checkedInNoPosition: "Checked in {time} · no position recorded",
		rosteredSlot: "Rostered · {slot}",
		rostered: "Rostered",
		/**
		 * Replaces "Not checked in" while the slot has not started yet. Before the
		 * start there is nothing to report — the pill has to say when someone is
		 * expected, not read as absence from a shift that has not begun.
		 */
		dueAt: "Due {time}",
		/**
		 * Every stamped row leads with its own hour. The card header's "latest"
		 * is the group's newest stamp and says nothing about the row beneath it,
		 * so a row showing only a distance read as a position held right now.
		 */
		stampedIn: "In {time}",
		stampedOut: " · out {time}",
		/**
		 * The check-in here was never closed and the PR has since stamped in
		 * elsewhere. Says only that a later stamp exists — not that they left,
		 * which no record here can show.
		 */
		sinceCheckedInAt: " · since checked in at {outlet}",
		/**
		 * Why the same PR appears on a second venue's card: they are still clocked
		 * in somewhere else. Worded "still checked in at", not "is at" — a check-in
		 * with no check-out is a record, and the only position this panel holds.
		 */
		stillCheckedInElsewhere: " · still checked in at {outlet}",

		/* Planning week grid. */
		weekOf: "Week · {label}",
		loadingRoster: "Loading roster…",
		planningOn: "Planning · {date}",
		assignName: "Assign {name}",
		noPrsYet: "No PRs yet · add a PR to start assigning shifts",
		noOpenShiftsThisDay: "No open shifts this day",
		busyElsewhereAt: "{name} is not available {time}",
		unavailableAtTime: "Unavailable",
		/**
		 * The busy chip's time slot when the rival slot named NO clock time —
		 * the date is spoken for at an unknown hour. Advisory: the cell stays
		 * clickable, and nothing may fall back to a whole-day "Unavailable".
		 */
		busyTimeUnknown: "time not stated",
		/** Assign-sheet advice line for the same case — no card is greyed for it. */
		busyTimeUnknownAdvice:
			"Also not available at some point this day — no time was given, so no shift is greyed for it.",
		/** The PR already holds a seat on this very shift — the server 409s on it. */
		alreadyOnThisShift: "{name} is already on this shift",
		alreadyOnShiftShort: "Already on this shift",
		noShiftsPostedThisDay: "No shifts posted for this day.",
		openShiftsCount: "Open shifts · {n}",
		openCount: "{n} open",
		fullyStaffed: "Fully staffed",
		fullyStaffedOf: "Fully staffed ({staffed}/{quantity})",
		noSeatLeft: "No {bucket} seat left",
		noSeatLeftRequested: "No {bucket} seat left ({asked} requested)",
		notPublishedYet: "Not published yet",
		notPublishedYetWhy:
			"This shift is still a draft — the outlet has to publish it before anyone can be put on it.",
		sealedClosed: "Sealed · payroll closed",
		sealedClosedWhy:
			"This shift is sealed: its payroll is closed, so no one can be added to it now.",
		tierSplitUnavailable:
			"Another agency holds {n} of these seats and did not report their tier, so the per-tier check cannot run — the assign may still be refused.",
		tierNotOnShift: "{tier} not on this shift",
		commissionOnlyNoDayRate: "Commission only · no day rate",
		noRateSetFor: "No rate set for {tier}",
		thisTier: "this tier",
		perDay: "{amount}/day",
		assigning: "Assigning…",
		schedulePr: "Schedule PR",
		couldNotAssignPr: "Couldn't assign the PR.",
		noEventName: "No event name",
		specialEvent: "Special event",
		normalShift: "Normal shift",
		prAtOutletOn: "{name} at {outlet} on {date}",
		assignAnotherShift: "Assign {name} another shift on {date}",
		assignPrOn: "Assign {name} on {date}",
		markedUnavailableReason: '{name} marked {date} unavailable — "{reason}"',
		markedUnavailable: "{name} marked {date} unavailable on their schedule",
		ofTotals: " (of {prs} · {shifts})",
		dotsMarkRosterDays: "Dots mark days with roster shifts.",
		checkingRate: "checking rate…",
		rateUnavailable: "rate unavailable",
		lateDone: "Late ✓",
		noShowDone: "No-show ✓",
	},
	/** Agency → History, Settings/Profile, Subscription, Special service. */
	agencyMisc: {
		/** /agency/special-service while AGENCY_SERVICES_ENABLED is off. Says nothing about the reader's role — the feature, not the lane, is what is missing. */
		specialServiceComingLater:
			"Pricing venue service orders is coming in a later release. Nothing needs changing on your account.",
		// A VENUE'S OWN STATE, in words. `outlet.status` was printed raw with its
		// underscores swapped for spaces — "pending review" in lower case, in
		// English, on a screen the operator may be reading in Chinese. A machine
		// value with a regex run over it is not a translation.
		outletStatusPendingReview: "Pending platform review",
		outletStatusActive: "Active",
		outletStatusInactive: "Inactive",
		outletStatusSuspended: "Suspended",
		history: "History",
		byPr: "By PR",
		jobPosting: "Job posting",
		settings: "Settings",
		ownerInformation: "Owner information",
		organization: "Organization",
		agencyNamePlaceholder: "Agency name",
		ownerName: "Owner name",
		fullNamePlaceholder: "Full name",
		mobile: "Mobile",
		email: "Email",
		name: "Name",
		changeInLoginSecurity: "Change in Login & security",
		icForPv: "IC (for PV)",
		financeHeadDualSign: "Finance Head · dual-sign PV",
		inviteFinanceHead: "Invite Finance Head",
		loginAndSecurity: "Login & security",
		subscription: "Subscription",
		usageBasedWeekly: "Usage-based · weekly",
		negotiatedTier: "Negotiated tier",
		custom: "Custom",
		negotiated: "Negotiated",
		rateCard: "Rate card",
		yourTier: "Your tier",
		paymentHistory: "Payment history",
		collectionsOwedToYou: "Collections · owed to you by outlets",
		outstanding: "Outstanding",
		overdue: "Overdue",
		settled: "Settled",
		paymentMethod: "Payment method",
		/** Special Service page, shown to a role without `viewPv`. */
		noAccessJobPostings: "You do not have access to job postings.",
		/** Special Service header line under the title; {org} is the agency's own name. */
		bookServicesSubtitle: "{org} · book services for PRs & outlets",
		/** Manage Outlet result count. Upper-case on purpose — the stat line applies no text-transform. */
		outletCountOne: "{n} OUTLET",
		outletCountMany: "{n} OUTLETS",
		/** Manage Outlet multi-select action; {n} is how many venues are picked. */
		openRosterToAssign: "Open roster to assign ({n})",
		/** Tail of the next-charge line when the week's PV volume runs past the rate card. Leading ' · ' is part of the key, like subscription.atAgreedPrice. */
		contactAdminCustomPricing: " · contact InnocenZ admin for custom pricing",
		/** Collections drafts heading; {total} arrives already formatted by formatRM. */
		draftsNotShownYet: "Drafts · {total} · no outlet has been shown these yet",
		/** Optional tail after the saved card's brand + last 4. Only a real renewal date earns it. */
		nextChargeSuffix: " · next charge {date}",
		/** For a rail nothing can auto-charge: it renews, but nobody collects. */
		renewsOnSuffix: " · renews {date}",
		/** Bare IC field label on the demo Finance Head card — agencyMisc.icForPv is the longer 'IC (for PV)' variant. */
		ic: "IC",
	},
	/** Agency → Manage PR. PR records, grading, penalties and history. */
	managePr: {
		// OUTCOMES for the three writes on a PR's profile. All three were
		// fire-and-forget: Save closed the editor, Suspend closed its sheet, and
		// Detach closed AND navigated back to the list — so a refused detach looked
		// more successful than a silent one, because the screen behaved exactly as
		// it does when the PR really has been let go.
		profileSaved: "Profile saved.",
		prSuspended: "PR suspended.",
		prDetached: "PR removed from your roster.",
		couldNotSaveProfile: "Could not save this profile — try again",
		couldNotSuspend: "Could not suspend this PR — try again",
		couldNotDetach: "Could not remove this PR from your roster — try again",
		/**
		 * The request-detach path (owner, 20 Nov 2026) — a PR tied under a year
		 * is detached only by the InnocenZ admin. The first is the success line
		 * and equals the SERVER's sentence word for word in English; the three
		 * after it are the server's fixed refusals (pr-detach-rules.ts), mapped
		 * in `PR_WRITE_SENTENCES`.
		 */
		detachRequestSentNamed:
			"Detach request sent for {name} — the InnocenZ admin will review it.",
		couldNotRequestDetach: "Could not send the detach request — try again",
		detachAlreadyRequested:
			"A detach request for this PR is already waiting for the InnocenZ admin.",
		detachNoRequestNeeded:
			"This PR has been with your agency for a year or more — Detach removes them directly, no admin request needed.",
		detachNotOnRoster: "This PR is no longer on your agency roster.",
		/**
		 * Under the editable Mobile and Email. They are the PR's SIGN-IN contacts:
		 * once the PR has set a password the server refuses any change made here
		 * (403 "Only the PR can change their sign-in email or phone"), and only
		 * the PR can change them, with codes, from their own app.
		 */
		signInContactHint:
			"Mobile and email are how this PR signs in. Once the PR has set a password, only they can change these, from their own app.",
		/** Under the LOCKED Mobile and Email — GET /pr said `hasPassword: true`. */
		signInContactLockedHint:
			"This PR has set a password, so only they can change their mobile and email — from their own app.",
		/**
		 * Display side of POST /pr and PUT /pr/:id refusals the auth map does not
		 * carry (agency-portal/lib/pr-write-refusal.ts). The server's English is
		 * the map key there, never these values.
		 */
		onlyAdminAddsById: "Only an admin can add an existing account by its ID",
		noAgencyForAccount: "Your account is not linked to an agency",
		noLinkedAccount:
			"This PR has no linked account yet, so profile details cannot be saved",
		nameRequired: "Enter the PR's name",
		/** POST /pr refused a NEW PR with no usable mobile number (a stub is claimed only by it). */
		mobileRequired:
			"Enter the PR's mobile number — it is how they claim this account when they sign up.",
		title: "Manage PR",
		accessRestricted: "Access restricted",
		tapToMultiSelect: "Tap PR cards to multi-select",
		select: "Select",
		editing: "Editing",
		cancelEdit: "Cancel edit",
		active: "Active",
		inactive: "Inactive",
		floorNickname: "Floor nickname",
		legalIcName: "Legal IC name",
		mobile: "Mobile",
		email: "Email",
		contact: "Contact",
		profileDetails: "Profile details",
		race: "Race",
		place: "Place",
		experience: "Experience",
		yearsExperience: "Years experience",
		/**
		 * The agency's own A/B/C grade for a PR (`agency_pr.kpi_tier`). Never
		 * "KPI": that label belongs to the server's score (`metricKpi`), and two
		 * different facts must not share one name.
		 */
		agencyGrade: "Agency grade",
		trainingTier: "Training tier",
		payClass: "Pay class",
		notGraded: "Not graded",
		languages: "Languages",
		subtitle: "Filter roster · bulk broadcast · auto-flags",
		broadcast: "Broadcast",
		nSelected: "{n} selected",
		selectAll: "Select all",
		financeCannotManageRoster: "Finance role cannot manage PR roster.",
		penaltiesLoadFailed:
			"Could not load penalties — the proposals endpoint failed.",
		noActivePenaltiesThisWeek: "No active penalties this week.",
		pendingDeduction: "Pending deduction",
		broadcastMessage: "Broadcast message ({n})",
		recentPenalties: "Recent penalties",
		attendanceAndPenaltyRules: "Attendance and penalty rules",
		appliesToEveryPr: "· Applies to every PR on the roster",
		filterPrs: "Filter PRs",
		metricPaid: "Paid",
		metricAtt: "Att.",
		metricKpi: "KPI",
		joinDate: "Join date",
		joinedNewestFirst: "Newest first",
		joinedOldestFirst: "Oldest first",
		noConcludedShifts: "No completed or missed shifts yet",
		keptMissed: "{kept} kept · {missed} missed",
		age: "Age",
		ageLabel: "Age {n}",
		flagSuspended: "Suspended",
		flagWarn: "Warn",
		flagSuspend: "Suspend",
		flagTied: "Tied",
		suspend: "Suspend",
		editProfile: "Edit profile",
		syncedFromPrProfile: "Synced from PR profile · {name}",
		previewOnly: "Preview only · {payClass} · not yet deducted from payouts.",
		statHeight: "Height",
		statWeight: "Weight",
		statAge: "Age",
		payClassBasic: "Basic",
		payClassCommissionOnly: "Commission only",
		prList: "PR list",
		tapToSelectLanguages: "Tap to select languages shown to outlets.",
		managedPr: "Managed PR",
		notRatedYet: "not rated yet",
		yearsExp: "{n} yrs",
		noLanguages: "No languages",
		rating: "Rating",
		attendance: "Attendance",
		paid: "Paid",
		penalties: "Penalties",
		/**
		 * Manage PR's breach panel and the PR profile. Both read rule BREACHES (what
		 * the rules find this week); Payroll's "Uncharged penalties & fees" lists
		 * RECORDED charges and cancellation fees from any week not yet billed. "No
		 * active penalties" beside an RM 150 Payroll total read as a contradiction.
		 */
		noActivePenalties:
			"No new rule breaches. Recorded penalties and cancellation fees not yet billed are listed on Payroll.",
		loadingPenalties: "Loading penalties…",
		loadingPenaltyRules: "Loading penalty rules…",
		couldNotSavePenaltyRules: "Could not save penalty rules",
		warning: "Warning",
		photoComcard: "Photo comcard",
		portfolioGallery: "Portfolio gallery",
		heightCm: "Height (cm)",
		weightKg: "Weight (kg)",
		ageDimmed: "Age, dimmed",
		shiftHistory: "Shift history",
		noShiftsYet: "No shifts yet",
		payClassHistory: "Pay class history",
		auditTrail: "Audit trail",
		ratingsFeed: "Ratings feed",
		noRatingsYet: "No ratings yet",
		noNote: "No note",
		agencyActions: "Agency actions",
		discipline: "Discipline",
		requestDetach: "Request detach",
		/** The Detach button while this PR's request waits for the admin. */
		detachRequested: "Detach requested",
		detach: "Detach",
		changePayClass: "Change pay class?",
		allLanguages: "All languages",
		allRaces: "All races",
		allPlaces: "All places",
		minAge: "Min age",
		minRating: "Min rating",
		minYears: "Min years",
		enterFloorNickname: "Enter floor nickname",
		nicknameLength: "Floor nickname must be 2–20 characters",
		enterLegalIcName: "Enter legal IC name",
		enterMobile: "Enter mobile number",
		selectAtLeastOneLanguage: "Select at least one language",
		manageOutletTitle: "Manage Outlet",
		financeCannotManageOutlets: "Finance role cannot manage outlets.",
		tapOutletCardsToMultiSelect: "Tap outlet cards to multi-select",
	},
	/** Agency → Roster. Shifts, assignments, swaps and availability. */
	roster: {
		// OUTCOMES for the roster writes. These eight sentences were English string
		// literals sitting in `use-roster-mutations.ts` — the right behaviour on the
		// wrong side of the dictionary, so a zh operator read the refusal in a
		// language they had not chosen. The server's own sentence still wins where
		// it sends one; these are the fallbacks.
		leaveApproved: "Leave approved.",
		leaveRejected: "Leave rejected.",
		couldNotFlagNoShow: "Could not flag this PR as a no-show.",
		couldNotUnassign: "Could not remove this assignment.",
		couldNotApproveLeave: "Could not approve this leave request.",
		couldNotRejectLeave: "Could not reject this leave request.",
		couldNotAssign: "Could not assign this PR.",
		couldNotAddPr: "Could not add this PR.",
		pickWeek: "Pick week",
		weekHint: "Tap any day — selects that full week (Mon–Sun).",
		dateTodayLive: "Date: Today (live view)",
		plannedPrs: "Planned PRs",
		activePrs: "Active PRs",
		unavailablePrs: "Unavailable PRs",
		estPayout: "Est payout",
		prsRosteredThisWeek: "PRs rostered this week",
		/*
		 * The booking count beside it — the figure counts PEOPLE (owner default,
		 * 29 Sep 2026), so a PR on five nights is one PR and five shifts.
		 */
		weekShiftCountOne: "{n} shift",
		weekShiftCountMany: "{n} shifts",
		estLabourCost: "Est labour cost",
		liveGps: "Live GPS",
		prSwapRequests: "PR swap requests",
		replacement: "Replacement",
		shifts: "Shifts",
		shiftsHint: "Editable roster · synced with outlet floor",
		assignReplacement: "Assign replacement",
		selectPr: "Select PR…",
		/** Key name kept; the list is the slot's own date, which may be past. */
		availableShiftToday: "Available shift that day",
		selectOpenShift: "Select open shift…",
		assigning: "Assigning…",
		assign: "Assign",
		onDuty: "On duty",
		scheduled: "Scheduled",
		/* The shift has finished — derived from the clock, never stored. */
		ended: "Ended",
		unavailable: "Unavailable",
		newShift: "New shift",
		loadingShifts: "Loading shifts…",
		couldNotLoadShifts: "Could not load shifts",
		noOtherOutletShift: "No other outlet has a shift on this day",
		selectShift: "Select shift…",
		shiftTheyMoveTo: "Shift they move to",
		windowNotSet: "Window not set",
		noteToPrOptional: "Note to PR (optional)",
		relocationReasonPlaceholder: "Reason for relocation…",
		sending: "Sending…",
		sendSwapRequest: "Send swap request to PR",
		saveChanges: "Save changes",
		removeThisAssignment: "Remove this assignment?",
		live: "Live",
		planning: "Planning",
		releasedEarlyReassign: "Released early · available to reassign",
		/**
		 * The toolbar's flag for the same thing, where a count is the point and
		 * the names are not — the banner below still lists who. Kept short: this
		 * sits on one line beside the roster figures.
		 */
		releasedEarlyCount: "{n} released early · reassign",
		pickReplacement: "Pick replacement",
		replacementPr: "Replacement PR",
		sendOfferToReplacement: "Send offer to replacement",
		reassign: "Reassign",
		noOpenShiftsOtherOutlets: "No open shifts at other outlets that day.",
		editShift: "Edit shift",
		requestOutletSwap: "Request outlet swap",
		/** The shift is over — the PR stamped out. Not a status, a stamp. */
		checkedOut: "Checked out",
		removeAssignment: "Remove assignment",
		keepAssignment: "Keep assignment",
		/** Why the edit sheet offers nothing to change on a night already worked. */
		shiftAlreadyPassed:
			"This shift has already passed — the attendance and the pay hang off it, so the PR cannot be moved or removed. To correct it, mark the shift no-show.",
		prAlreadyCheckedIn:
			"This PR has already checked in — attendance and pay hang off this assignment, so they cannot be moved or removed. To correct it, mark the shift no-show.",
		remove: "Remove",
		/** "12 of 40" above the shift table. */
		countOf: "of",
	},
	/**
	 * Agency + Outlet → History (ShiftHistoryLog), and the date pickers it owns.
	 *
	 * venueOutlet / venueAgency are the mid-sentence noun the log swaps by portal
	 * — the agency sees its outlets, the outlet sees its agencies. They used to be
	 * a bare portal check glued into three sentences and a plural, which is why no
	 * sweep could see them.
	 */
	history: {
		txnLogAgencyTap:
			"Transaction log — one row per PR with totals across the filtered shifts. Tap for outlet breakdown.",
		txnLog:
			"Transaction log — one row per PR with totals across the filtered shifts.",
		agencyLedgerTap:
			"Agency ledger — one row per outlet with totals across PR shifts. Tap for PR breakdown.",
		colOutlet: "Outlet",
		colName: "Name",
		colPr: "PR",
		colPrAgency: "PR agency",
		venueOutlet: "outlet",
		venueAgency: "agency",
		outletCountOne: "{n} outlet",
		outletCountMany: "{n} outlets",
		agencyCountOne: "{n} agency",
		agencyCountMany: "{n} agencies",
		countPair: "{a} · {b}",
		agencyHome: "Agency home",
		portalAgency: "Agency",
		portalOutlet: "Outlet",
		allNames: "All names",
		allAgencies: "All agencies",
		shiftLogFor: "Shift log · {name}",
		earnedBreakdownBy: "Earned breakdown by {venue}",
		shiftsInFilteredLog: "{shifts} in filtered log",
		venueSuffix: " · {venue}",
		tapOutletToSeeShifts: "Tap an outlet to see every shift",
		readOnlyMirrored: "Read-only · mirrored to outlet portal",
		agencyViewHint: "Agency view · PR ↔ outlet shift history",
		nothingHere: "Nothing here",
		loadingShiftHistory: "Loading shift history…",
		noShiftHistoryForPrAt: "No shift history yet for {pr} at {outlet}",
		prCountShort: "{n} PRs",
		rangeFromTo: "{from} – {to}",
		rangeFrom: "From {from}",
		rangeUntil: "Until {to}",
		chooseDateRange: "Choose date range",
		clearDateRange: "Clear date range",
		chooseDate: "Choose date",
		clearDate: "Clear date",
		pickDate: "Pick date",
		from: "From",
		to: "To",
		pickFromThenTo:
			"Pick From, then To. Any date up to today works — days without shifts simply show no rows.",
		any: "Any",
		filterBy: "Filter by",
		noRecordsMatch: "No records match these filters",
		noShiftHistoryYet:
			"No shift history yet — completed shifts will appear here.",
		byOutlet: "By outlet",
		byOutletCount: "By outlet ({n})",
		paidPvsCount: "Paid PVs ({n})",
		transactionLog: "Transaction log",
		paidPvCountOne: "{n} paid payment voucher",
		paidPvCountMany: "{n} paid payment vouchers",
		prShifts: "PR shifts",
		prShiftsAcross: "PR shifts across {outlets}",
		paidPvIntro:
			"Completed payment vouchers — archived here after bank transfer. Tap a row for PDF, Excel, or receipt.",
		paidPvSectionTitle: "Paid payment vouchers",
		recordCountOne: "{n} record",
		recordCountMany: "{n} records",
		recordsAndTotal: "{records} · {total} total",
		// Caption under the archive's headline figure. Past tense on purpose —
		// this money has already left the agency, which is why the card is green.
		totalPaid: "Total paid",
		noPaidVouchersMatch: "No paid vouchers match this filter",
		/*
		 * The agency History header. It said "paid out", beside a Paid PVs tab
		 * whose real paid total is a different figure — none of this need yet
		 * have been paid.
		 *
		 * Owner default (29 Sep 2026): TAKE-HOME is the headline, the wage part
		 * beside it. {total} = sealed wages + approved overtime + commission on
		 * approved receipts − voucher deductions and penalty lines, all from
		 * stored rows (history-take-home.ts); {wages} = the sealed wages alone.
		 * Both arrive formatted, currency included.
		 */
		summaryLine:
			"{count} {label} · {range} · {total} take-home · {wages} in wages",
		/** The same header while the take-home's other half is loading or failed — never a half-sum. */
		summaryLineWagesOnly: "{count} {label} · {range} · {total} in wages",
		datePaid: "Date paid",
		paid: "Paid",
		cycleLabel: "Cycle",
		perWeekSuffix: "/Week",
		issued: "Issued",
		sales: "Sales",
		netPaid: "Net paid",
		colDate: "Date",
		paidPvs: "Paid PVs",
		prViewHint:
			"PR view — each PR's take-home, with the wage part beside it, and the floor sales they brought in. Take-home = sealed wages + approved overtime + commission on approved receipts, less voucher deductions and penalty lines; payment itself is on the vouchers (Paid PVs tab). Tap a PR, then an outlet for each night.",
		outletViewHint:
			"Outlet view — the same completed shifts, grouped by outlet. Tap a row for PR breakdown.",
		noShiftHistory: "No shift history yet — completed shifts will appear here.",
		/*
		 * The OUTLET History header. {total} is the sealed WAGE of the completed
		 * shifts listed — what the PRs were owed for the hours, NOT money that has
		 * left anybody's account. It said "paid out"; the agency twin above
		 * (`summaryLine`) was corrected on 29 Sep and this one was missed.
		 * {total} arrives formatted, currency included.
		 */
		summary: "{n} PR shifts · {range} · {total} in wages",
		latestOn: "Latest {day} · {date}",
		latestPlain: "Latest {date}",
		/*
		 * Shown INSTEAD of "{n}h shift" when check-in to check-out is over 16 h
		 * (MAX_PLAUSIBLE_SHIFT_HOURS) — a 119.13 h night is a wrong stamp, not a
		 * shift. {n} = the clocked hours. The pay shown beside it is unchanged.
		 */
		checkOutLooksWrong: "Check-out looks wrong · {n}h clocked",
		checkOutLooksWrongHint:
			"Over 16 hours between check-in and check-out, so a stamp is probably wrong. The pay shown is not affected.",
		topEarner: "Top earner",
		rating: "Rating",
		starsOutOf: "{filled} out of {total} stars",
		/*
		 * Both the plain and the "total" wording are spelled out. The code built
		 * the second as `Total ${label.toLowerCase()}` — English grammar baked
		 * into a template, which no other language follows.
		 */
		metricReceived: "Received",
		metricPayout: "Payout",
		metricTotalReceived: "Total received",
		metricTotalPayout: "Total payout",
		metricReceivedHint:
			"Full drink sales + tips the PR generated for the outlet (before commission %).",
		metricPayoutHint:
			"What the PR takes home — wages, OT, and commissions from Workspace rates.",
		whatTheseIconsMean: "What these icons mean",
		/*
		 * The agency History's per-PR figure: TAKE-HOME, the wage part beside it
		 * (owner default, 29 Sep 2026) — the same sum as the header's `summaryLine`,
		 * cut per PR. `metricWages` labels the figure while the take-home's other
		 * parts are loading or failed, so a wage is never called a payout.
		 * {amount} arrives formatted, currency included.
		 */
		metricTakeHome: "Take-home",
		metricWages: "Wages",
		wagesBeside: "{amount} in wages",
	},
	/**
	 * Spoken languages on a PR profile — DISPLAY ONLY.
	 *
	 * The stored value stays the English name (PR_LANGUAGE_OPTIONS), because it is
	 * what gets written to the profile and matched on read. Resolved through
	 * languageLabel(); see language-label.ts.
	 */
	languages: {
		english: "English",
		mandarin: "Mandarin",
		cantonese: "Cantonese",
		malay: "Malay",
		japanese: "Japanese",
		korean: "Korean",
		thai: "Thai",
		hindi: "Hindi",
		tagalog: "Tagalog",
		vietnamese: "Vietnamese",
		tamil: "Tamil",
		hokkien: "Hokkien",
		chinese: "Chinese",
		indonesian: "Indonesian",
	},
	/** Agency → Manage PR → Attendance and penalty rules (collapsible editor). */
	penalties: {
		minShiftsTitle: "Minimum shifts per week",
		minShiftsDesc:
			"Working fewer than this triggers a penalty — but only if you assigned at least this many.",
		minPerWeek: "Min / week",
		shiftsUnit: "shifts",
		fine: "Fine",
		mcCapTitle: "MC cap per month",
		mcCapDesc: "A fine applies for each MC taken over the monthly cap.",
		maxPerMonth: "Max / month",
		mcUnit: "MC",
		finePerExcess: "Fine / excess",
		latenessTitle: "Lateness per week",
		latenessDesc: "Being late this many times in a week is fined.",
		latePerWeek: "Late / week",
		timesUnit: "times",
		grace: "Grace",
		minUnit: "min",
		cancellationTitle: "Shift cancellation",
		cancellationDesc:
			"Cancelling a booked shift costs a share of that shift's daily wage.",
		freeCancel: "Free cancel",
		hBefore: "h before",
		shortNotice: "Short notice",
		shortNoticeCharge: "Short-notice charge",
		lateCharge: "Late charge",
		pctWages: "% wages",
		/* Spelled out so the two hour fields cannot be read as independent
		   numbers — they are boundaries of one scale. */
		cancellationBands:
			"Cancelling ≥ {free}h before is free · {short}–{free}h costs {shortPct}% · under {short}h costs {latePct}% of the shift's daily wage.",
		shortNoticeOrderWarning:
			"Short notice must be fewer hours than free cancel, or the {pct}% band never applies.",
		footer:
			"Enabled rules apply to all PRs. Fines apply per breach and deduct from the next voucher. RM 0 means a warning only.",
	},
	/**
	 * Ethnicity shown on a PR profile — DISPLAY ONLY, same rule as `languages`.
	 * `pr.race` is the stored value and Manage PR's filter compares against it,
	 * so translating the stored string would break the filter.
	 */
	races: {
		chinese: "Chinese",
		malay: "Malay",
		indian: "Indian",
		indonesian: "Indonesian",
		thai: "Thai",
		vietnamese: "Vietnamese",
		filipino: "Filipino",
		other: "Other",
	},
	/** Agency → Manage Outlet (grid, filters, explainer). */
	manageOutlet: {
		subtitle: "Browse venues · open shifts · assign from roster",
		explainerBefore:
			"Outlets post shifts and request PRs through your agency. Assignments stay",
		explainerAwaiting: "awaiting PR",
		explainerAfter: "until the PR approves on their portal.",
		anySource: "Any source",
		postedShift: "Posted shift",
		awaitingPr: "Awaiting PR",
		minOpenSlots: "Min open slots",
		egTwo: "e.g. 2",
		endedFinishing: "Partnership ended · finishing booked shifts",
		perShift: "RM {wage}/shift",
		eventCountOne: "{n} event",
		eventCountMany: "{n} events",
		today: "Today",
		future: "Future",
		drinksAndTips: "Drinks {pct}% · Tips {tips}%",
		demandSupplied: "Demand / Supplied",
		dotsMarkOpenShifts: "Dots mark days with open shifts.",
	},
	/**
	 * Agency → Manage Outlet → one outlet's detail view, and the shared PR-tier
	 * rates table it embeds (also used by the outlet's own Workspace).
	 *
	 * `tier*` / `servant` are DISPLAY ONLY. `OUTLET_PR_TIERS` values ("Tier I",
	 * "Servant") are the stored strings AND the keys of the `tierRates` record, so
	 * translating them would orphan every saved rate. Resolved via tierLabel().
	 */
	outletDetail: {
		returnLabel: "Return",
		headMeta: "Wage RM{wage}/shift · Drinks {drinks}% · Tips {tips}%",
		events: "Events",
		today: "Today",
		future: "Future",
		eventCountOne: "{n} event",
		eventCountMany: "{n} events",
		openSuffix: " · {n} open",
		ratesByPrTier: "Rates by PR tier",
		readOnlyOnAgency: "Read-only on agency",
		/** Not "Available" — the list keeps fully staffed shifts so the agency can
		 *  see a demand it has already met. */
		availableShifts: "Shifts & staffing",
		fullyStaffed: "Fully staffed",
		listingCountOne: "{n} listing",
		listingCountMany: "{n} listings",
		todayAndFuture: "{listings} · today and future",
		noOpenShiftsMatch: "No shifts match your filters.",
		demandSupplied: "Demand / supplied",
		agencyOffer: "Agency offer",
		estPayout: "Est. payout",
		eventType: "Event type",
		colTier: "Tier",
		colDailyWages: "Daily wages",
		colRmHr: "RM/HR",
		colTargetSales: "Target sales",
		colHhDrinks: "HH Drinks",
		colNhDrinks: "NH Drinks",
		colTips: "Tips",
		colOtHr: "OT/HR",
		commissionOnly: "Commission only",
		commissionOnlyRm0: "Commission only — RM 0 shift pay",
		otHourlyRate: "OT hourly rate (1.5× RM/HR)",
		loadingRates: "Loading rates…",
		derivedFromDailyWages:
			"Derived from daily wages ÷ {hours}h shift (default 6h)",
		notApplicable: "Not applicable",
		noWorkspaceRates: "This outlet has not saved its workspace rates yet.",
		couldNotLoadRates:
			"Could not load this outlet’s rates — the workspace request failed. Reload to try again.",
		outletNotLinked:
			"This venue is not one of your approved outlets, so its rates cannot be read here.",
		syncedFromWorkspace: "{range} · synced from outlet workspace",
		tier1: "Tier 1",
		tier2: "Tier 2",
		tier3: "Tier 3",
		tier4: "Tier 4",
		tier5: "Tier 5",
		servant: "Servant",
	},
	/**
	 * Agency → Subscription: the rate card, billing history, collections, and the
	 * saved-card sheet.
	 *
	 * Plan NAMES (Starter/Plus/Growth/Enterprise/Scale/Custom) are deliberately
	 * absent — they stay English in both languages, because `plan.label` is
	 * compared against `currentPlanName` and against the literal "Custom".
	 * `cap*` / `desc*` are the display-only copy beside each plan name.
	 */
	subscription: {
		// A COLLECTION INVOICE'S STATE, in words. `inv.status` reached the pill raw,
		// so a venue's invoice read "issued" or "void" — the database's vocabulary,
		// untranslated, beside pills that were properly worded.
		invoiceStatusDraft: "Draft",
		invoiceStatusIssued: "Issued",
		invoiceStatusSettled: "Settled",
		invoiceStatusVoid: "Cancelled",
		// Shown when the unpaid-invoice request FAILS. Without it the banner and
		// the sidebar badge both hide themselves at zero, so a failed check looks
		// exactly like a settled account and the debt disappears from the screen.
		couldNotCheckBilling:
			"Could not check your billing — this may not be up to date",
		/* Aging buckets on an issued collection invoice — rendered by
		   COLLECTION_AGING_PILL on BOTH the agency and outlet screens. */
		agingCurrent: "Current",
		agingDueSoon: "Due soon",
		agingOverdue: "Overdue",
		/** Due date on a billing period row. {date} is already formatted. */
		dueOn: "Due {date}",
		/** How late a period is. {n} whole days past its due date. */
		overdueByDays: "{n} days overdue",
		/** Singular twin of `overdueByDays`. A whole sentence, not an "s". */
		overdueByOneDay: "1 day overdue",
		/** How long is left. {n} whole days until the due date. */
		dueInDays: "Due in {n} days",
		/** Singular twin of `dueInDays` — "Due in 1 days" shipped without it. */
		dueInOneDay: "Due tomorrow",
		/** The period being used right now — payable early, never late. */
		currentPeriodNotDue: "Current period",
		/**
		 * The red warning above the payable list. Deliberately reports what is
		 * LATE, not what is unpaid: the unpaid total includes the period running
		 * now, and a warning that is always on is a warning nobody reads.
		 */
		overdueWarning:
			"{amount} is past its due date across {n} billing period(s). The oldest was due {date} — {days} days ago.",
		/**
		 * Under "Next billing date" on the Subscription hero when past periods are
		 * unpaid. {amount} carries RM. Short on purpose (owner, 20 Nov 2026): the
		 * red banner over the payment history already says how many weeks.
		 */
		heroOverdue: "{amount} overdue",
		noAccess: "You do not have access to subscription billing.",
		financeReadOnly: "Finance view — read-only · contact owner to update card",
		/** Every other non-owner lane — Ops Head, Director, anything added later. */
		memberReadOnly:
			"Read-only · only the owner can change the plan, pay, or update the card",
		lastPayrollWeek: "Last payroll week · {cycle}",
		pvIssuedOne: "{n} PV issued",
		pvIssuedMany: "{n} PVs issued",
		customPricedByAdmin:
			"Custom is priced by InnocenZ admin — PV volume does not change it",
		tierAutoSelected: "Set by your weekly PV count",
		nextWeeklyCharge: "Next weekly charge {date}",
		atAgreedPrice: " · at the price agreed with InnocenZ admin",
		basedOnPvOne: " · {price} based on {n} PV",
		basedOnPvMany: " · {price} based on {n} PVs",
		pricedPerAgency: "Priced per agency",
		awaitingPrice: "Awaiting price",
		pricedForYourAgency:
			"Priced for your agency by InnocenZ admin — it replaces the rate card, so PV volume does not change what you pay.",
		resetPending:
			"InnocenZ admin has your reset request — you stay on Custom at this price until they resolve or cancel it.",
		pricePending:
			"InnocenZ admin is negotiating your Custom price — nothing changes until they answer.",
		askForDifferentFigure:
			"Ask InnocenZ admin for a different figure. Your current price stands until they answer.",
		asksToLeaveCustom:
			"Asks to leave Custom for the tier your weekly PVs fall into. InnocenZ admin resolves it in Plan Request — you stay on Custom until then.",
		tierChosenByPv:
			"Your tier follows the PVs you issue each payroll week — there is nothing to pick. Past 150 PV, InnocenZ admin is notified to negotiate a Custom price.",
		referenceTiers:
			"Reference tiers — your charge each week follows PVs issued in that payroll week",
		perWeek: "/Week",
		requestedWithAdmin: "Requested · with InnocenZ admin",
		preparingYourPrice:
			"They are preparing your price — your current tier is unchanged until then.",
		askAdminForPrice: "Ask admin for a price",
		sending: "Sending…",
		renegotiatePrice: "Renegotiate price",
		renegotiating: "Renegotiating…",
		resetToNormal: "Reset to normal subscription",
		resetRequesting: "Reset requested…",
		resetPendingAdmin: "Reset · pending admin",
		pricePendingAdmin: "Price · pending admin",
		oneRowPerPeriod:
			"One row per billing period — agencies are billed weekly, Sunday to Saturday. A period stays Unpaid until InnocenZ marks the payment received.",
		moneyComingIn:
			"Money coming in, not the subscription above — one statement per outlet per week from completed shifts. You and the outlet settle it yourselves.",
		overduePartOfOutstanding:
			"Overdue is part of outstanding, not on top of it",
		loadingCollections: "Loading collections…",
		noCollections:
			"Nothing here. Outlet billing is settled with the venue directly, so this list keeps past statements only.",
		markSettled: "Mark settled",
		markedSettled: "{outlet} marked settled",
		couldNotUpdateInvoice:
			"Could not update {outlet}'s invoice — status unchanged",
		pvThisWeekNegotiate:
			"{n} PV this week — InnocenZ admin notified to negotiate your Custom price",
		couldNotNotifyAdmin: "Could not notify InnocenZ admin — try again",
		pvThisWeekTierNow: "{n} PV this week — your tier is now {plan}",
		adminNotifiedWillQuote:
			"InnocenZ admin notified — they will quote your Custom price",
		resetRequestedToast:
			"Reset requested — InnocenZ admin will move you to {plan} or cancel it. You stay on Custom until then.",
		couldNotSendRequest: "Could not send the request — try again",

		loadingPaymentHistory: "Loading payment history…",
		noBillingPeriods:
			"No billing periods yet — the first one opens when your plan's period starts.",
		nothingOutstanding:
			"Nothing outstanding — every billing period so far is marked paid.",
		paidPeriods: "Paid periods",
		billedWeekly: "Weekly",
		billedMonthly: "Monthly",
		billedAnnually: "Annually",
		/** Cycle line under a subscription record: "Monthly billing". */
		statusActive: "Active",
		statusPastDue: "Past due",
		statusCancelled: "Cancelled",
		statusEnded: "Ended",
		settledPeriodsOne: "{n} settled period · {total} paid to InnocenZ",
		settledPeriodsMany: "{n} settled periods · {total} paid to InnocenZ",
		paidOn: " · paid {date}",
		statusPaid: "Paid",
		statusUnpaid: "Unpaid",
		/**
		 * A bill InnocenZ voided — raised in error, not owed (owner, 29 Sep 2026:
		 * "Add Void"). A neutral pill: neither settled green nor waiting amber.
		 */
		statusVoid: "Void",
		voidedPeriods: "Voided bills",
		voidedPeriodsSummary: "{n} voided by InnocenZ — not owed",

		cardNumber: "Card number",
		expiry: "Expiry (MM/YY)",
		nameOnCard: "Name on card",
		billingEmailOptional: "Billing email (optional)",
		cardPrivacyNote:
			"Only the brand and the last four digits are saved — the number stays in this browser and no CVV is kept.",
		cardNumberInvalid:
			"That card number does not look right — check the digits",
		expiryFormat: "Expiry must be MM/YY",
		expiryMonthRange: "Expiry month must be 01–12",
		cardExpired: "That card has already expired",
		noCardSaved: "No payment method saved",
		noCardSavedYet: "No payment method saved yet",
		loadingCard: "Loading card…",
		editCard: "Edit card",
		addCard: "Add card",
		asPrinted: "As printed",
		savingCard: "Saving…",
		saveCard: "Save card",
		cardExpires: "{billed} · expires {mm}/{yy}",
		/**
		 * The header line when nothing is saved. A saved method is OPTIONAL
		 * (owner, 2 Sep 2026) and means auto-debit; with none, the org pays each
		 * period by one-off FPX from Payment history — so this states that plan
		 * rather than nagging for a card.
		 */
		noMethodPaysByFpx:
			"{billed} · no auto-debit — pay each period by FPX or e-wallet from Payment history",
		autoPayEnabled: "{billed} · auto-pay enabled",
		visaNextCharge: "Visa ···· {last4} · next charge {date}",

		/**
		 * The payment rails a Malaysian venue actually uses. A card is one of
		 * them and, for business accounts, not the common one — which is why
		 * this screen no longer says "card" where it means "how you pay".
		 */
		payHow: "How you pay",
		methodCard: "Card",
		methodFpx: "Bank direct debit",
		methodTransfer: "Bank transfer",
		methodCardNote:
			"A Visa or Mastercard, debit or credit, from any bank. Each period is charged automatically. A declined charge leaves that period to pay by FPX or e-wallet.",
		methodFpxNote:
			"Authorise once at your bank and each period is taken automatically. A bounced debit leaves that period to pay by FPX.",
		methodTransferNote:
			"You transfer each period yourself and InnocenZ marks it received. Nothing is ever charged automatically.",
		/**
		 * Which lane a billed period belongs to. A venue on a plan PLUS the POS
		 * add-on is billed on both every month, so Payment history shows two rows
		 * for one month — unlabelled, that reads as a double charge.
		 */
		lanePlan: "Plan",
		lanePosAddon: "POS add-on",
		/** Under each Paid / Unpaid total on the org's own Payment history. */
		periodsCount: "{n} periods",
		methodEwallet: "E-wallet",
		/**
		 * Says plainly that this rail is a PUSH. A wallet cannot be debited
		 * unattended — the payer approves inside their own app — so promising
		 * "charged automatically" here, the way the card note does, would be a
		 * promise neither this app nor Touch 'n Go can keep.
		 */
		methodEwalletNote:
			"Link your e-wallet once and each period is taken automatically. A failed charge leaves that period to pay by FPX or e-wallet.",
		/** Card tab on the AUTOMATIC picker — the payer's own card decides debit or credit. */
		methodCardAuto: "Debit / credit card",
		/** Footer when nothing will be charged: a date for the bill, not a charge. */
		nextBillOpens: "Next bill opens {date} — pay it from Payment history",
		/**
		 * AUTOMATIC PAYMENT — what the payer actually does, one line per tab
		 * (owner, 15 Sep 2026). Nothing is typed into InnocenZ.
		 */
		setupAutoPay: "Set up automatic payment",
		autoCardHow:
			"Enter your card on the payment gateway's secure page and confirm with your bank's OTP. Your first bill is paid and every next bill is charged to that card.",
		autoWalletHow:
			"Approve automatic payments in your Touch 'n Go eWallet app. Every next bill is charged to that wallet.",
		addCardSecure: "Add card",
		linkWallet: "Link Touch 'n Go eWallet",
		autoNotConnected:
			"Opens once the payment gateway is connected. Until then, pay each bill by FPX or e-wallet from Payment history.",
		needMobile:
			"Add your mobile number to your profile first — the payment page needs a real one.",
		walletSaved: "Touch 'n Go eWallet saved for automatic payment",
		yourWallet: "Your e-wallet",
		chooseWalletPlaceholder: "Choose your e-wallet…",
		chooseWallet: "Choose the e-wallet you will pay from.",
		walletPushNote:
			"InnocenZ records which wallet you use. Payment requests need a payment gateway, which is not connected yet.",
		mandatePending:
			"Waiting for your bank to approve this direct debit. Nothing is debited until it does.",
		addPaymentMethod: "Add payment method",
		editPaymentMethod: "Edit payment method",
		savePaymentMethod: "Save payment method",
		savedTransfer: "Bank transfer",
		savedFpx: "Bank direct debit",
		/** Optional-ness, said before the picker; and the way back to "none". */
		methodOptional:
			"Optional. Save a card or Touch 'n Go eWallet and each period is taken automatically. With nothing saved — or after a failed charge — pay by FPX or e-wallet from Payment history.",
		removePaymentMethod: "Remove payment method",
		removeMethodNote:
			"Removing it turns auto-debit off — you will pay each period by FPX or e-wallet from Payment history instead.",
		confirmRemoveMethod: "Yes, remove it",
		removingMethod: "Removing…",
		methodRemoved:
			"Payment method removed — you now pay each period by FPX or e-wallet",
		couldNotRemoveMethod: "Could not remove the payment method — try again",

		/**
		 * One-off FPX — chosen 28 Aug 2026 as the SAVED rail, then WITHDRAWN from
		 * the picker on 2 Sep 2026 when the owner made the saved method optional
		 * and auto-debit only (card / bank direct debit). It is still how every
		 * manual pay-now is made and recorded, so these keys stay: the admin panel
		 * and receipts name the rail, and rows saved on it must keep reading true.
		 */
		methodFpxLink: "FPX (online banking)",
		/** Tick-to-pay on the payer's history, and the receipt behind a paid period. */
		selectToPay: "Tick the periods to pay by FPX or e-wallet",
		paySelected: "Pay {amount} by FPX or e-wallet",
		paySelectedCount: "{n} selected",
		/** Under the pay bar: what the next page offers. */
		payWaysNote:
			"On the next page, choose online banking (FPX) from a personal or company account, or an e-wallet — Touch 'n Go, GrabPay, ShopeePay or Boost.",
		payOpening: "Opening payment…",
		payNotConnected:
			"Online payment is not connected yet — InnocenZ will mark this period paid once your transfer arrives.",
		receiptTitle: "Receipt",
		receiptInvoiceNo: "Invoice no.",
		receiptPeriod: "Billing period",
		receiptPaidOn: "Paid on",
		receiptPaidBy: "Paid by",
		receiptReference: "Reference",
		receiptFrom: "From",
		receiptTo: "To",
		receiptTotal: "Total paid",
		receiptPrint: "Print",
		receiptNoPayment:
			"Marked paid by InnocenZ — no payment record was attached to this period.",
		receiptTap: "Tap a paid period for its receipt",
		/** Plan-switch proration — shown on the row and on the receipt. */
		laneUpgrade: "Upgrade",
		upgradeTo: "→ {plan}",
		planTotalWith: "Plan total · {plan}",
		priceBeforeDeduction: "Plan price {amount}",
		creditDeducted: "Deduction from previous plan −{amount}",
		receiptBase: "Plan price",
		receiptCredit: "Deduction (credit from previous plan)",
		receiptUpgrade: "Upgrade charge",
		/**
		 * A first period billed by the day (owner, 29 Sep 2026: a first partial
		 * week is not billed in full). {n} days billed of the period's {of}, from
		 * {date}; {amount} is what the whole period costs on the plan.
		 */
		receiptProRated: "Pro-rated",
		proRatedShare: "{n} of {of} days from {date} · full period {amount}",
		proRatedShort: "Pro-rated {n}/{of} days",
		/**
		 * On a link-and-pay rail the email is not a "billing email" — it is
		 * where the payment link goes. Optional only because the link also
		 * reaches the org in the app and by WhatsApp; the note says so.
		 */
		sendLinksTo: "Send payment links to",
		linksAlsoReachYou:
			"Optional — the link also reaches your owner and finance accounts in-app and by WhatsApp, and Today has a Pay now button.",
		methodFpxLinkNote:
			"We send you a payment link each period and you pay at your own bank — every Malaysian bank, nothing to set up.",
		savedFpxLink: "FPX",
		fpxLinkNote:
			"InnocenZ records that you pay by FPX. The payment link each period needs Fiuu to be connected, which is not yet.",

		/**
		 * The Today-page billing banner, both portals.
		 *
		 * Says what is OWED and nothing about how to pay it: no gateway is
		 * connected, so a "Pay now" here would be a button that cannot work. The
		 * link goes to Subscription, where the periods are listed one by one.
		 */
		billingDueTitle: "Subscription due",
		/**
		 * The line UNDER the amount, which the banner now prints large on its
		 * own — so these say what the amount is FOR and nothing else. They used
		 * to carry the figure inside a sentence ("{amount} outstanding for 1
		 * billing period."), which is how the one fact anybody reads ended up
		 * mid-paragraph at the size of the words around it.
		 */
		billingDueOne: "1 unpaid period",
		billingDueMany: "{n} unpaid periods",
		/** Twins of the pair above for when the oldest period start is known. */
		billingDueOneSince: "1 unpaid period, from {date}",
		billingDueManySince: "{n} unpaid periods, oldest from {date}",
		billingDueCta: "Open Subscription",
		/**
		 * THE SERIOUS VARIANT. Shown only once something is genuinely past its due
		 * date — the ordinary `billingDue*` wording covers money merely unpaid.
		 *
		 * It states facts and stops. It does NOT threaten suspension or service
		 * interruption: nothing in this platform suspends an organisation for an
		 * unpaid subscription, and a warning implying a consequence the code will
		 * never deliver is a bluff that gets called the first time it is ignored.
		 */
		billingOverdueTitle: "Subscription overdue",
		/** {late} is the already-localized "N days overdue" fragment. */
		billingOverdueOne: "Was due {date} · {late}",
		billingOverdueMany: "{n} periods · oldest was due {date} · {late}",
		/**
		 * The agency's one gated ask. Leaving Custom is never gated — dropping
		 * cost must not be blocked by debt — and the Sunday auto-tier moves on
		 * its own; only the manual "Ask admin for a price" pops this.
		 */
		settleBeforeCustomAsk:
			"{amount} unpaid across {n} billing period(s) — settle with InnocenZ before asking for a Custom price. Resetting to the rate card stays available.",

		/**
		 * The bank picker. NOTE there is no account-number string here and there
		 * must never be one — the payer authorises at their own bank, which is
		 * the only party that needs the number.
		 */
		yourBank: "Your bank",
		chooseBankPlaceholder: "Choose your bank…",
		chooseBank: "Choose the bank you will authorise the direct debit at.",
		bankRedirectNote:
			"You will be sent to your bank to authorise this. InnocenZ never sees or stores your account number.",
		mandateNotLiveYet:
			"InnocenZ records which bank you chose. Authorising there needs a payment gateway, which is not connected yet.",
		transferRecordedNote:
			"You transfer each period yourself; InnocenZ records it once an admin confirms the money arrived.",

		capStarter: "5 PV/Week",
		capPlus: "6–10 PV/Week",
		capGrowth: "11–25 PV/Week",
		capEnterprise: "26–75 PV/Week",
		capScale: "76–150 PV/Week",
		capRenego: "151+ PV/Week",
		descStarter: "InnocenZ Agency · core portal access",
		descPlus: "Growing roster · payroll & history",
		descGrowth: "Expanded roster · payroll & reporting",
		descEnterprise: "Large roster · priority support",
		descScale: "High volume · dedicated success",
		descRenego: "Enterprise volume · custom terms with InnocenZ admin",
		priceRenegotiate: "Renegotiate Price",
		perWeekPrice: "RM {amount}/Week",
		pricePerCycle: "RM {amount} / {cycle}",
		settledOn: " · settled {date}",
		issuedOn: " · issued {date}",
		cardBrandLast4: "{brand} ···· {last4}",
		billedWeeklyFromUsage:
			"Billed weekly from PV usage · current tier {tier} · {price}",
		cardSaved: "Card saved for subscription billing",
		couldNotSaveCard: "Could not save the card — try again",
		nothingToCharge: "No active subscription — nothing to charge",
	},
	/** Agency → Settings: org profile, address, team, signature, avatar. */
	profile: {
		noAccess: "You do not have access to agency settings.",
		financeReadOnly: "Finance view — read-only · cannot edit owner settings",
		/** Every other non-owner lane — Director today, and anything added later. */
		memberReadOnly:
			"Read-only. Only the agency owner can edit owner information — you can still change your own login and security below.",
		icAutoStamps: "IC + e-signature auto-stamps every PV (1st of 2 sigs)",
		eSignatureOnFile: "E-signature on file ✓",
		subRoleInviteHint:
			"Sub-role invite · requires IC + e-signature for dual-sign PV",
		/*
		 * Owner, 21 Sep 2026: every lane here sends a code now, the password
		 * included — so this hint may no longer say "anytime". It used to read
		 * "Update your password anytime", which described a one-step change
		 * that no longer exists.
		 */
		passwordOtpHint:
			"A password change needs your current password, then a code sent to your phone and email. Email and mobile changes need your current password, then a code sent to the new email or number.",
		securitySettings: "Security settings",
		chooseImageFile: "Please choose an image file",
		imageUnder5Mb: "Image must be under 5 MB",
		onlyJpgPngWebp: "Only JPG, PNG, and WebP images are allowed",
		logoSelected: "Logo selected — tap Save to upload",
		enterOrgName: "Enter organization name",
		enterOwnerName: "Enter owner name (at least 2 characters)",
		enterAddressLine1: "Enter address line 1",
		enterMobile: "Enter mobile number",
		onlyOwnerCanEdit: "Only the agency owner can edit this profile",
		couldNotSave: "Could not save — the server refused the change",
		profileSaved: "Agency profile saved",
		settingsSaved: "Settings saved",
		financeInviteNotSent:
			"Finance Head invite for {email} is not sent — no invite is delivered yet",
		suspendedProfileOnly: "Suspended · profile only",
		verifiedUsageBased: "Verified · {price} · usage-based weekly",
		pendingAdminApproval: "Pending admin approval",
		pendingOtpActivation: "Pending OTP activation",

		addressLine1: "Address line 1",
		addressLine1Hint: "Street address, building, unit",
		addressLine2: "Address line 2",
		addressLine2Hint: "Floor, suite, landmark",
		city: "City",
		selectCity: "Select city",
		selectStateFirst: "Select state first",
		postcode: "Postcode",
		state: "State",
		selectState: "Select state",
		country: "Country",
		malaysia: "Malaysia",
		malaysiaOnly: "We currently support Malaysia only.",
		noResultsFound: "No results found.",
		searchEllipsis: "Search…",
		search: "Search",

		teamCount: "Team · {n} member(s)",
		loadingTeam: "Loading team…",
		noTeamMembers: "No team members yet.",
		you: "(you)",
		inviteTeamMember: "Invite a team member",
		enterPersonEmail: "Enter the person's email",
		pickRoleForInvite: "Pick a role for this invite",
		emailOfPersonToInvite: "Email of the person to invite",
		roleForNewMember: "Role for the new member",
		invitationSent:
			"Invitation sent to {email} — they must accept the email to join",
		couldNotInvite: "Could not invite that person",
		roleChangedTo: "Role changed to {role}",
		couldNotChangeRole: "Could not change that role",
		memberRemoved: "Member removed",
		couldNotRemoveMember: "Could not remove that member",
		roleForMember: "Role for {name}",
		removeMemberAria: "Remove {name}",
		removeTeamMemberTitle: "Remove team member?",
		removeFromTeamConfirm:
			"Remove {name} from the team? They lose access immediately.",
		removeThisMemberConfirm: "Remove this member from the team?",
		removing: "Removing…",
		remove: "Remove",
		sending: "Sending…",
		invite: "Invite",
		securitySettingsTitle: "Security settings",
		chooseWhatToUpdate: "Choose what you want to update.",
		/* Your own name — the one row here that is not a credential. */
		changeName: "Change name",
		currentName: "Current name",
		yourName: "Your name",
		enterYourName: "Enter your name",
		nameShownHint:
			"This is the name your team, your approvals and your payment vouchers show.",
		saveName: "Save name",
		savingName: "Saving…",
		nameUpdated: "Name updated",
		nameUpdateFailed: "Could not update your name",
		/**
		 * Display side of the name lane's refusals (PATCH /user/:id,
		 * lib/auth/name-change-copy.ts). The server's 403 says only
		 * "Unauthorized", which would read like a signed-out session.
		 */
		nameUpdateNotYours: "You can only change your own name",
		/** {min} / {max} are read out of the server's own sentence. */
		nameLengthRange: "Your name must be between {min} and {max} characters",
		legalNameLengthRange:
			"Your full name must be between {min} and {max} characters",
		changePassword: "Change password",
		changePhone: "Change phone",
		changeEmail: "Change email",
		back: "Return",
		close: "Close",
		currentPassword: "Current password",
		enterCurrentPassword: "Enter your current password",
		newPassword: "New password",
		enterNewPassword: "Enter your new password",
		confirmNewPassword: "Confirm new password",
		confirmYourNewPassword: "Confirm your new password",
		savePassword: "Save password",
		enterANewPassword: "Enter a new password",
		PasswordMinLength: "New password must be at least 6 characters",
		passwordsDoNotMatch: "New passwords do not match",
		passwordMustDiffer:
			"New password must be different from your current password",
		passwordUpdated: "Password updated successfully",
		savingPassword: "Saving…",
		passwordUpdateFailed: "Could not update password",
		currentEmail: "Current email",
		newEmailAddress: "New email address",
		enterValidEmail: "Enter a valid email address",
		emailMustDiffer: "New email must be different from your current email",
		currentMobile: "Current mobile",
		newMobileNumber: "New mobile number",
		enterMobileNumber: "Enter a mobile number",
		mobileMustDiffer: "New mobile must be different from your current number",
		sendOtpAndUpdate: "Send OTP & update",
		readOnlyForRole: "Read-only for your role.",
		/*
		 * `otpSentTo`, `otpResentTo`, `invalidOtp`, `otpSendFailed`,
		 * `mobileUpdated` and `mobileUpdateFailed` were removed on 17 Sep 2026:
		 * their only readers were the one-code phone change, replaced by the
		 * two-code flow whose copy lives in `authCodes`.
		 */
		/** DEMO sessions send no message — 123456 is the code. */
		invalidOtpDemo: "Invalid OTP — try 123456 for demo",
		otpDemoNoMessage: "Demo mode — no message is sent. Enter 123456.",
		/**
		 * Shown BEFORE sending, so a missing country code is caught by eye. The
		 * NEW number is the ONLY place a code goes — nothing reaches the number
		 * already on the account (owner, 21 Sep 2026).
		 */
		otpWillSendTo:
			"The code goes to the new number {target} by WhatsApp and SMS",
		mobileTooShort:
			"That looks too short for a mobile number — check the digits.",
		mobileTooLong:
			"That looks too long for a mobile number — check the digits.",
		/** Shown while the box is empty — both formats are accepted. */
		phoneFormatHint:
			"Type it however you write it — 0123456789 or +60 12-345 6789 both work.",
		verifyNewEmail: "Verify new email",
		verifyNewMobile: "Verify new mobile",
		enterSixDigitCode: "Enter the 6-digit code sent to",
		verifyAndSave: "Verify & save",
		/*
		 * ONE ROLE, ONE NAME — these must stay word-for-word identical to the
		 * `roles` section above (owner's call, 7 Sep 2026).
		 *
		 * The two lists label the same five roles from different sources: `roles`
		 * is keyed by the client's sub-role, these by the server's stored
		 * `role_name` through `portalRoleLabel`. While one read "Agency Finance"
		 * and the other "Finance" the gap read as two registers; once both were
		 * short, "Financial Head" in the header beside "Finance" in the member
		 * dropdown reads as a bug. Change a role's wording in BOTH places or in
		 * neither.
		 *
		 * Display only, and matching is unaffected: `portalRoleLabel` tests the
		 * stored English name (`owner`, `finance`, `ops head`…) and
		 * `SUB_ROLE_TITLE_ICONS` is keyed by it too — never by these strings.
		 */
		roleOwner: "Owner",
		roleFinance: "Financial Head",
		roleOps: "Ops Head",
		roleDirector: "Director",
		roleGuarantor: "Guarantor",
		memberFallback: "member",
		thisMemberFallback: "this member",

		signatureOnFile: "Signature on file",
		signatureHint:
			"Draw it once here, then sign a voucher with a single tap. You still open and review each voucher.",
		yourSignatureOnFile: "Your signature on file",
		drawSignature: "Draw the signature you want kept on file",
		signAs: "Sign as",
		drawHere: "Draw your signature here",
		signaturePadAria: "Signature pad — draw with finger or mouse",
		timestampAuto: "Timestamp is recorded automatically when you confirm.",
		clear: "Clear",
		confirmSignature: "Confirm signature",
		recordMySignature: "Record my signature",
		signatureSaved: "Signature saved — vouchers can now be signed with one tap",
		couldNotSaveSignature: "Could not save that signature",
		signatureRemoved: "Signature removed",
		couldNotRemoveSignature: "Could not remove that signature",
		replace: "Replace",

		yourPhoto: "Your photo",
		personalAvatarHint:
			"Personal account avatar — not the organisation logo above.",
		photoUploaded: "Photo uploaded successfully",
		couldNotUploadPhoto: "Could not upload profile photo",
		change: "Change",
		upload: "Upload",

		notEditableHere: "Not editable here",
		highlightedFieldsHint:
			"Highlighted fields can be changed. Use Save below when you are done.",
		saveProfile: "Save profile",
		saving: "Saving…",
		saveChanges: "Save changes",
		editProfile: "Edit profile",
		changePhoto: "Change photo",
		addPhoto: "Add photo",
		cropTitle: "Position your photo",
		cropHint: "Drag the image to choose what shows",
		/**
		 * Shown ONLY when no original was stored — every photo uploaded before the
		 * original was kept. It names what can and cannot be done here, because
		 * the obvious reason to open this sheet, "let me undo my crop", is the one
		 * thing it cannot do in this state.
		 */
		cropFallbackWarning:
			"Working from the saved photo — the original wasn't kept, so this can only crop tighter, and quality drops a little each time.",
		cropZoom: "Zoom",
		cropReset: "Reset",
		cropPreview: "How it will look",
		cropUse: "Use this photo",
		cropAdjust: "Adjust crop",
		cropFrameLabel:
			"Photo crop area — drag to move, arrow keys to nudge, + and − to zoom",
		cropFailed: "Could not prepare that image — try another file",
	},
	/** Outlet → Settings. The venue's own profile, staff and notifications. */
	outletSettings: {
		accessRestricted: "Access restricted",
		noAccess: "You do not have access to outlet settings.",
		loadingProfile: "Loading your outlet profile…",
		financeReadOnly:
			"Finance view — read-only. Only the outlet owner can edit owner information.",
		opsReadOnly:
			"Ops view — read-only. Only the outlet owner can edit owner information.",
		/** Every other non-owner lane — Director today, and anything added later. */
		memberReadOnly:
			"Read-only. Only the outlet owner can edit owner information — you can still change your own login and security below.",
		ownerInformation: "Owner information",
		outletName: "Outlet name",
		venueOutletName: "Venue / outlet name",
		ownerName: "Owner name",
		displayName: "Display name",
		mobile: "Mobile",
		changeInLoginSecurity: "Change in Login & security",
		email: "Email",
		icForPv: "IC (for PV)",
		ic: "IC",
		name: "Name",
		financeHead: "Finance Head",
		financeHeadHint: "Weekly reconciliation · due Sundays · billing sign-off",
		opsHead: "Ops Head",
		opsHeadHint: "Floor operations · shift staffing · sales logging",
		notifications: "Notifications",
		shiftUpdates: "Shift updates",
		shiftUpdatesHint: "PR accept/decline · roster changes",
		loginSecurity: "Login & security",
		enterOutletName: "Enter outlet name",
		onlyOwnerCanEdit: "Only the outlet owner can edit this profile",
		ownerInfoSaved: "Owner information saved",
		verifiedOutletActive: "Verified · outlet active",
	},
	/** Outlet → Settings → Attendance. The check-in geo-fence pin. */
	geofence: {
		attendance: "Attendance",
		demoSession:
			"Demo session — sign in with a real outlet account to pin the venue and switch on the check-in fence.",
		checkInLocation: "Check-in location",
		withinMetres:
			"PRs must be within {radius} m of this pin to check in — anywhere further is refused.",
		noPinYet:
			"No pin yet — check-ins here are accepted from anywhere, unmeasured.",
		loading: "Loading",
		fenced: "Fenced",
		notSet: "Not set",
		onlyOwnerCanChange: "Only the outlet owner can change the check-in pin.",
		radius: "Radius",
		metres: "metres",
		radiusAria: "Check-in radius in metres",
		updateRadius: "Update radius",
		radiusRange: "Must be a whole number between {min} and {max} metres.",
		radiusMustBe: "Radius must be {min}–{max} metres",
		movePin: "Move the pin by looking the address up again.",
		findFrontDoor:
			"Find the venue's front door. Saving switches enforcement on immediately.",
		lookingUp: "Looking up…",
		findFromVenueAddress: "Find from venue address",
		or: "or",
		searchAnotherAddress: "Search another address",
		searched: "Searched: {address}",
		useThisLocation: "Use this location",
		useThisLocationAndAddress: "Use this location and address",
		alsoUpdateVenueAddress:
			"Also update the venue address to match this location",
		addressBecomes: "Venue address becomes: {address}",
		addressStays: "Venue address stays: {address}",
		noAddressOnFile: "none on file",
		addressWillDiffer:
			"The pin and the venue address will then describe different places — the fence measures from the pin.",
		partialMatch:
			"Google matched only part of what you typed — check the pin before you save it.",
		keepsOwnAddress:
			"Google's address for this place is less detailed than yours, so the venue keeps its own address — only the pin moves.",
		pinAndAddressSaved: "Check-in pin and venue address saved",
		couldNotSaveLocation: "Could not save the location",
		removeConfirm:
			"Remove the pin? Attendance verification switches off — every check-in here is accepted again, from anywhere.",
		keepThePin: "Keep the pin",
		removing: "Removing…",
		yesRemoveIt: "Yes, remove it",
		removePin: "Remove pin",
		pinSaved: "Check-in pin saved",
		couldNotSavePin: "Could not save the pin",
		pinRemoved: "Check-in pin removed — this venue is no longer fenced",
		couldNotRemovePin: "Could not remove the pin",
		precisionRooftop: "Rooftop",
		precisionInterpolated: "Interpolated",
		precisionBlockCentre: "Block centre",
		precisionApproximate: "Approximate — may be a whole area",
		precisionPlace: "Google Maps place",
		precisionPlacePin: "Google's pin for this place",
		typedAddressTitle: "Use the address you entered",
		typedAddressPin: "The check-in pin goes on the first match: {place}",
		useTypedAddress: "Use my address",
	},
	/** Outlet → Settings → Agencies. Which agencies may staff this venue. */
	agencyLinks: {
		/**
		 * The venue's end of the same relationship the agency portal calls
		 * "Outlet Partnership" (owner, 10 Sep 2026) — so the two sides mirror
		 * each other: 门店合作 there, 经纪公司合作 here.
		 *
		 * "Agency Partnerships", not "Agencies": a bare plural noun names a LIST
		 * of companies, when what the panel actually manages is a standing
		 * relationship the venue asks for and the agency accepts. The block was
		 * already half-saying so — `endNamed` reads "End partnership with
		 * {name}" — which left the heading the odd one out.
		 *
		 * ⚠️ The code identity still says links: the block key `agencyLinks`, the
		 * `agency_outlet` table and `use-agency-outlet-links`.
		 */
		agencies: "Agency Partnerships",
		blurb:
			"The agencies allowed to staff this outlet. Add one to send a request — they choose whether to accept.",
		loading: "Loading agencies…",
		noneYet:
			"No agencies yet. Add one below — until an agency approves you, Post Job has nobody to send work to.",
		noApprovedYet:
			"No approved agency yet — Post Job stays unavailable until one accepts.",
		statusApproved: "Approved",
		statusPending: "Awaiting approval",
		statusRejected: "Declined",
		statusEnded: "Ended",
		couldNotSave: "Could not save. Check your connection and try again.",
		removeNamed: "Remove {name}",
		confirmRemove: "Remove agency",
		endNamed: "End partnership with {name}",
		withdrawNamed: "Withdraw request to {name}",
		endApprovedTitle: "End your partnership with {name}?",
		withdrawPendingTitle: "Withdraw your request to {name}?",
		confirmEnd: "End partnership",
		confirmWithdraw: "Withdraw request",
		endedByYou: "You ended this on {date}.",
		endedByThem: "{name} ended this on {date}.",
		requestAgain: "Request again",
		requestAgainHint:
			"Asking again needs their approval, the same as the first time.",
		removeApprovedWarning:
			"You cannot post new jobs to them. Shifts already posted stand and they keep access until the last one passes. Working together again means asking again.",
		removePendingWarning:
			"Your request will be withdrawn. You can send it again at any time.",
		allAdded: "All agencies already added",
		chooseAgency: "Choose an agency…",
		request: "Request",
	},
	/**
	 * Plan catalogue copy for BOTH portals, keyed by plan id.
	 *
	 * Plan NAMES (Starter, Plus, Pro, Custom …) stay English by the owner's
	 * instruction and are not in here — only the capacity band and the one-line
	 * description under it, which are prose and were being rendered raw off
	 * `AGENCY_SUBSCRIPTION_PLANS` / `OUTLET_SUBSCRIPTION_PLANS`.
	 */
	plans: {
		agencyStarterCapacity: "5 PV/Week",
		agencyStarterDesc: "InnocenZ Agency · core portal access",
		agencyPlusCapacity: "6–10 PV/Week",
		agencyPlusDesc: "Growing roster · payroll & history",
		agencyGrowthCapacity: "11–25 PV/Week",
		agencyGrowthDesc: "Expanded roster · payroll & reporting",
		agencyEnterpriseCapacity: "26–75 PV/Week",
		agencyEnterpriseDesc: "Large roster · priority support",
		agencyScaleCapacity: "76–150 PV/Week",
		agencyScaleDesc: "High volume · dedicated success",
		agencyRenegoCapacity: "151+ PV/Week",
		agencyRenegoDesc: "Enterprise volume · custom terms with InnocenZ admin",
		outletStarterCapacity: "5 PRs / day",
		outletStarterDesc: "Full InnocenZ service · choose 5 from 10 PRs per shift",
		outletPlusCapacity: "6–10 PRs / day",
		outletPlusDesc: "Growing venue · choose 10 from 20 PRs per shift",
		outletProCapacity: "11–25 PRs / day",
		outletProDesc: "Multi-event nights · choose 25 from 50 PRs per shift",
		outletEnterpriseCapacity: "26–50 PRs / day",
		outletEnterpriseDesc: "Large venues · choose 50 from 100 PRs per shift",
		outletScaleCapacity: "51–100 PRs / day",
		outletScaleDesc: "High-volume nights · choose 100 from 200 PRs per shift",
		outletPremierCapacity: "101+ PRs / day",
		outletPremierDesc: "Flagship venues · choose more than 100 PRs per shift",
		posAddon: "Integrate with POS",
		posAddonPrice: "Call to get price",
		posAddonCapacity: "POS sync",
		posAddonDesc:
			"Sync floor sales with your POS — InnocenZ admin will quote for your venue",
	},
	/** Outlet → Subscription. Plan cards, the POS add-on, billing and the card. */
	outletSubscription: {
		noAccessBilling: "You do not have access to subscription billing.",
		financeReadOnly:
			"Finance view — read-only · contact owner to change plan or card",
		memberReadOnly:
			"Read-only · only the owner can change the plan, pay, or update the card",
		/** The guarantor may change the plan, but subscription pay is the owner's alone. */
		guarantorReadOnly:
			"Guarantor view · only the owner can pay or update the card — you see what is paid and unpaid",
		plansMonthly: "Plans · monthly",
		prLimitHint:
			"PR limit = max specific PRs you name per day (agency fill does not count) · {today} requested today · peak day {peak}",
		current: "Current",
		awaitingAdmin: "Awaiting admin",
		atDailyLimit: "At daily limit",
		perMonth: "/ month",
		renewalPrefix: "Renewal {date} · ",
		/** The lane's current billing window beside its renewal (owner, 2 Sep 2026). */
		windowRenewalPrefix: "{window} · Renewal {date} · ",
		windowRenewal: "{window} · renewal {date}",
		requestedTodayPool: "{today} / {max} requested PRs today · pool of {pool}",
		sentToAdmin:
			"Sent to InnocenZ admin — you stay on {plan} until it is approved.",
		yourCurrentPlan: "your current plan",
		switchTo: "Switch to {plan}",
		pickerRule: "Choose {select} from {pool} PRs",
		pickerRulePremier: "Choose more than 100 PRs",
		addOn: "Add-on",
		active: "Active",
		cancelPendingAdmin: "Cancel · pending admin",
		newPricePendingAdmin: "New price · pending admin",
		requestSentPendingAdmin: "Request sent · pending admin",
		addonActiveSubtitle:
			"{capacity} · {price} / month · agreed with InnocenZ admin",
		addonOfferSubtitle: "{capacity} · {price}",
		posFeatureRealtime: "Real-time drink & table sales from your POS",
		posFeatureSetup: "Custom setup for your venue layout",
		posFeatureQuoted: "Pricing quoted by InnocenZ admin",
		posActive: "POS integration active",
		posActiveBody:
			"InnocenZ admin agreed {price} / month for your venue. This is billed on top of your plan.",
		cancelPendingBody:
			"Your request to cancel POS is with InnocenZ admin — the charge stands until they answer.",
		requotePendingBody:
			"Your request for a new price is with InnocenZ admin — the current price applies until they answer.",
		newPriceRequested: "New price · requested",
		askForNewPrice: "Ask for a new price",
		cancelPosRequested: "Cancel POS · requested",
		cancelPosPlanOnly: "Cancel POS · plan only",
		adminNotified: "Admin notified",
		adminNotifiedBody:
			"InnocenZ admin received your request and will contact {contact} to negotiate pricing.",
		cancelRequest: "Cancel request",
		requestAdminQuote: "Request admin quote",
		paymentHistory: "Payment history",
		oneRowPerPeriod:
			"One row per billing period — venues are billed monthly from the day you subscribed. A period stays Unpaid until InnocenZ marks it received.",
		prWorkOwed: "PR work · owed to your agency",
		prWorkOwedBody:
			"Not the InnocenZ subscription above — one statement per week from shifts your venue completed. You settle it with your agency directly.",
		owedNow: "Owed now",
		overdue: "Overdue",
		paid: "Paid",
		overduePartOfOwed: "Overdue is part of what you owe, not on top of it",
		multipleAgencies:
			"More than one agency bills this venue. A statement does not record the agency's name, so the rows below cannot say who each is from.",
		loadingStatements: "Loading statements…",
		noStatements:
			"No statements. Your agency settles this venue's billing with you directly, not through the app — past statements stay listed.",
		prWorkWeek: "PR work · {week}",
		completedShiftOne: "{n} completed shift",
		completedShiftMany: "{n} completed shifts",
		markedReceived: " · marked received {date}",
		issuedOn: " · issued {date}",
		received: "Received",
		cardHint: "{brand} ···· {last4}",
		cardHintRenewal: "{brand} ···· {last4} · renewal {date}",
		demoCardHint: "Visa ···· {last4} · renewal {date}",
		billedMonthly: "Billed monthly · {price}",
		/** A venue on the POS add-on is billed for BOTH lanes each month — the plan-only figure under-stated the charge. Amounts arrive formatted. */
		billedMonthlyWithPos: "Billed monthly · {total} ({plan} plan + {pos} POS)",
		nextRenewal: "Next renewal {date}",
		/**
		 * Popped the moment Switch is pressed while periods are unpaid — the
		 * same rule the server enforces, said before the venue composes a
		 * request that cannot succeed. POS asks and cancels are never gated.
		 */
		settleBeforeSwitch:
			"{amount} unpaid across {n} billing period(s) — settle with InnocenZ before switching plans. POS requests and cancellation stay available.",
		/** POS actions proceed — this only states the debt beside them. */
		unpaidReminderPos:
			"Reminder: {amount} across {n} unpaid billing period(s) is outstanding. This request still goes through.",
		settleBeforeRequote:
			"{amount} unpaid across {n} billing period(s) — settle with InnocenZ before asking for a new POS price. Cancelling POS stays available.",
		nothingToRenew: "No active subscription — nothing to renew",
		cardSaved: "Card saved for subscription billing",
		couldNotSaveCard: "Could not save the card — try again",
		newPriceRequestedToast:
			"New price requested — InnocenZ admin will re-quote your POS integration",
		posRequestSent: "POS integration request sent to admin",
		couldNotSendRequest: "Could not send request — try again",
		posRemovalSent: "Request to remove POS integration sent to InnocenZ admin",
		couldNotSendTheRequest: "Could not send the request — try again",
		posRequestWithdrawn: "POS integration request withdrawn",
		/**
		 * The refusal half. Withdrawing can genuinely fail — the admin may have
		 * answered a second earlier — and staying silent would leave the venue
		 * believing it had cancelled something still in the queue, which is the
		 * exact fault this endpoint was added to fix.
		 */
		couldNotWithdrawRequest:
			"Couldn't withdraw the request — the admin may have already answered it. Reload to see where it stands.",
		peakDayReduce:
			"Peak day has {peak} requested PRs — reduce to {max}/day before downgrading to {plan}",
		planListLoading: "Plan list still loading — try again in a moment",
		couldNotSendSwitch: "Could not send the switch — try again",
		switchSentToAdmin: "Switch to {plan} sent to InnocenZ admin for approval",
		switchedTo: "Switched to {plan} · {price}/mo · {capacity} · {rule}",
	},
	/** Outlet → Workspace. Rates for new shifts: tiers, drinks, services, happy hour. */
	workspace: {
		ratesForNewShifts: "Rates for new shifts · {outlet}",
		// ⚠️ NOT Finance. This renders in Workspace's `!canEdit` branch, and
		// `manageWorkspace` = `workspace:update` is held by owner, guarantor,
		// finance AND ops — the only outlet lane that ever sees this notice is the
		// DIRECTOR, who holds `workspace:read` alone. Naming Finance told the one
		// lane that can edit the page that it could not, and told the lane that
		// genuinely cannot that the restriction belonged to somebody else.
		readOnlyFinance: "Read-only (Director)",
		saveWorkspace: "Save workspace",
		ratesByPrTier: "Rates by PR tier",
		drinksPrice: "Drinks Price",
		drinksSummary: "{n} drinks · RM {min}–{max}",
		/** n === 1 — English needs the singular; "1 drinks" read as a typo. */
		drinksSummaryOne: "{n} drink · RM {min}–{max}",
		addDrinksBelow: "Add drinks below",
		drink: "Drink",
		moveToServices: "Move to Services",
		serviceEntitlement: "Service Entitlement",
		servicesSummary: "{n} services · RM {min}–{max}",
		servicesSummaryOne: "{n} service · RM {min}–{max}",
		addServicesBelow: "Add services below",
		service: "Service",
		moveToDrinks: "Move to Drinks",
		happyHour: "Happy hour",
		happyHourSummary: "{start}–{end} · {pct}% off drinks",
		start: "Start",
		end: "End",
		drinkDiscount: "Drink discount",
		workspaceSaved: "Workspace saved",
		couldNotSaveWorkspace: "Could not save workspace — try again",
		price: "Price",
		addMore: "Add More",
		moveNamed: "Move {name}",
		moveNamedTo: "{hint}: {name}",
		removeNamed: "Remove {name}",
		// Shown on the Tips row's lock and on its fixed name field. It has to say
		// what the venue CAN do, or the lock reads as a fault.
		tipsRowLocked:
			"Tips is always on this list — set its price; it cannot be removed",
		decrease: "Decrease",
		increase: "Increase",
		optional: "Optional",
		/*
		 * The two table footnotes are split at their STYLED spans rather than held
		 * as one sentence, because the highlighted terms carry the meaning ("these
		 * cells, not those"). The fragment order is the same in both languages, so
		 * the pieces concatenate without reordering.
		 */
		highlightedCells: "Highlighted cells",
		areEditableTapToChange: " are editable · tap to change · ",
		dimmedCells: "dimmed cells",
		areReadOnly: " are read-only",
		derivedAnd: " and ",
		workedOutFromDailyWage: " are worked out from the daily wage",
		overStandardShift: " over a {n}-hour standard shift",
		overEachTierShift: " over each tier's standard shift",
		otRuleTail:
			" — OT is 1.5× the hourly rate. Both follow the shift you book: a shorter shift makes every hour worth more.",
		tapEditDailyPay: "Tap to edit daily / shift pay",
		tapSetTargetSales: "Tap to set target sales (optional)",
		tapEditHappyHourCommission: "Tap to edit happy-hour drink commission",
		tapEditNormalHoursCommission: "Tap to edit normal-hours drink commission",
		tapEditTipsCommission: "Tap to edit tips commission",
		tapEditPayPerShift: "Tap to edit pay per shift",
		tapEditDrinksTipsCommission: "Tap to edit drinks and tips commission",
		tapEditOtThreshold: "Tap to edit OT threshold",
		legacyDrinksTips: "Drinks & tips",
		legacyRequested: "Requested",
		legacySupplied: "Supplied",
		legacyOtAfter: "OT after",
		legacyDr: "Dr",
		legacyTip: "Tip",
		legacyHrs: "hrs",
	},
	/** Outlet → Reports. Weekly P&L, the nightly chart and the top-PR board. */
	reports: {
		title: "Reports",
		subtitle: "Weekly earnings, P&L split & top PRs",
		noAccess: "You do not have access to outlet reports.",
		thisWeek: "This week",
		lastWeek: "Last week",
		customRange: "Custom range",
		netSalesSoFar: "Net sales so far",
		netSalesThisPeriod: "Net sales this period",
		formula: "{sales} floor sales − {cost} PR wages & commission",
		noPriorData: "No prior data",
		vsPrior: "{pct}% vs prior",
		marginPct: "{pct}% margin",
		outletEarned: "Outlet earned",
		floorSales: "Floor sales",
		prSpend: "PR spend",
		avgPerNight: "Avg / night",
		fullBreakdownBelow: "Full breakdown below",
		pnlSplit: "P&L split",
		youKeep: "You keep {pct}%",
		prSpendPct: "PR spend {pct}%",
		netEarnedByNight: "Net earned by night",
		barHeightHint: "Bar height = net you keep · ",
		nightsSealedOne: "{n} night sealed this week",
		nightsSealedMany: "{n} nights sealed this week",
		daysInPeriodOne: "{n} day in period",
		daysInPeriodMany: "{n} days in period",
		dailyBreakdown: "Daily breakdown",
		daysSummaryOne: "{n} day · {week}",
		daysSummaryMany: "{n} days · {week}",
		colDay: "Day",
		colDate: "Date",
		colSales: "Sales",
		colPrSpend: "PR spend",
		colNet: "Net",
		colDrinks: "Drinks",
		colTips: "Tips",
		colServices: "Services",
		colTotal: "Total",
		rowMobileSummary: "{sales} sales · −{cost} PR · {pct}% margin",
		/** A night with no floor sales has no margin to print. */
		rowMobileSummaryNoSales: "{sales} sales · −{cost} PR",
		drinkSales: "Drink sales",
		tipsSales: "Tips sales",
		serviceSales: "Service sales",
		floorFormulaHint:
			"Drink sales = logged units × RM {perDrink} · Tips = floor tips logged per shift · Services = entitlements on approved receipts",
		noDrinkOrTips: "No drink or tips sales logged for this period.",
		prSpendByPerson: "PR spend by person",
		viewInTopPrs: "View in Top performing PRs",
		noPrSpend: "No PR spend recorded for this period.",
		topPerformingPrs: "Top performing PRs",
		rankedCount: "{n} ranked",
		noPrShifts: "No PR shifts in this period.",
		totalPayouts: "{week} · {total} total payouts",
		noPrAttributed:
			"No PR-attributed earnings for this period — try another week or date range.",
		onlyNightsHint:
			"Only nights with floor sales & PR shifts · tap to add or remove · double-tap one day to select only that date",
		showingDates: "Showing {dates} · synced chart, breakdown & top PRs",
		noSealedNights:
			"No sealed nights with sales yet — pick dates once shifts are logged.",
		daysCount: "{n} days",
		pctOfTopEarner: "{pct}% of top earner",
		rankLabel: "Rank {rank}",
	},
	/** The shared calendar popover — single date, a range, or a set of days. */
	datePicker: {
		start: "Start",
		end: "End",
		singleDay: "Single day",
		selected: "Selected",
		dates: "Dates",
		tapADay: "Tap a day",
		dateRange: "Date range",
		chooseDateRange: "Choose date range",
		step1: "Step 1 · tap your start date",
		step2: "Step 2 · tap end date (same day = single shift)",
		noDatesYet: "No dates yet",
		datesCountOne: "{n} date",
		datesCountMany: "{n} dates",
		previousMonth: "Previous month",
		nextMonth: "Next month",
		chooseDates: "Choose dates",
		chooseNamedDate: "Choose {label} date",
		tapToAddRemove:
			"Tap to add or remove · double-tap one day to select only that date",
	},
	/** Outlet → Calendar. The month grid, its legend and the shift sheet. */
	calendar: {
		title: "Calendar",
		subtitle: "Every shift at this venue — click one to open it.",
		pageTitle: "Calendar page",
		noAccess: "Your role cannot access upcoming shifts.",
		today: "Today",
		previousMonth: "Previous month",
		nextMonth: "Next month",
		statusLegend: "Shift status legend",
		legendLive: "Live",
		/**
		 * A confirmed shift whose slot has already ENDED (owner, 3 Sep 2026:
		 * "if time is exceed then the live will show expired"). The stored status
		 * stays `confirmed` — this is the clock talking, not the record.
		 */
		legendExpired: "Expired",
		legendConfirmed: "Confirmed",
		legendOpen: "Open",
		legendDraft: "Draft",
		legendPast: "Past",
		legendSealed: "Sealed",
		sealThisShift: "Close this shift?",
		sealExplains:
			"This tells your agency the night is done and nobody else can be added to it. Wages already earned are not affected.",
		keepOpenShift: "Not yet",
		sealShift: "Close shift",
		sealing: "Closing…",
		couldNotSeal: "Couldn't close this shift.",
		alreadySealed: "Closed — no one can be added to this shift.",
		/** Toast after Close shift succeeds — the server's sentence, translated. */
		closedToast: "Shift closed — no one else can be added to it.",
		/** Toast after Withdraw succeeds. */
		withdrawnToast: "Shift withdrawn.",
		/** Toast when a status change lands on a shift already in that state (e.g. closed in another tab). */
		updatedToast: "Shift updated.",
		/*
		 * Weekday column heads. Spelled out rather than derived from a date
		 * formatter so the three-letter English abbreviations do not leak into a
		 * Chinese grid — and so the column order stays Sunday-first regardless of
		 * what the runtime locale would choose.
		 */
		wdSun: "SUN",
		wdMon: "MON",
		wdTue: "TUE",
		wdWed: "WED",
		wdThu: "THU",
		wdFri: "FRI",
		wdSat: "SAT",
		noUpcomingShifts: "No upcoming shifts — use Post Job to create one.",
		/* Month summary strip, above the weekday heads. */
		summaryShiftsOne: "1 shift",
		summaryShiftsMany: "{n} shifts",
		summarySlots: "{filled} of {total} upcoming slots filled",
		summaryUnfilled: "{n} unfilled",
		summaryAllStaffed: "All staffed",
		summaryNoShifts: "No shifts in {month}",
		moreShifts: "+{n} more",
		staffedAria: "{supplied} of {demand} staffed",
		demandSupplied: "Demand / supplied",
		demandSuppliedAria: "{demand} demand, {supplied} supplied",
		noPrsBooked: "No PRs booked",
		cannotWithdraw:
			"This shift is today or has already passed — it can no longer be withdrawn. Contact the agency to stand the team down.",
		withdrawThisShift: "Withdraw this shift?",
		withdrawLosesOne: " {n} booked PR will lose their booking.",
		withdrawLosesMany: " {n} booked PRs will lose their booking.",
		withdrawNobodyBooked: " Nobody is booked on it yet.",
		withdrawCannotUndo: "This cannot be undone.",
		keepShift: "Keep shift",
		withdrawShift: "Withdraw shift",
		withdrawing: "Withdrawing…",
		couldNotWithdraw: "Couldn't withdraw this shift.",
		/** The shift sheet's supplier line; {name} is the agency's own name. */
		agencyLine: "Agency · {name}",
		/** How many PRs the venue posted the shift for, before any cut. */
		postedQuantity: "Posted {n}",
		/** Requests or applicants still waiting on someone. */
		nWaiting: "{n} waiting",
	},
	/** Outlet → Today. The live shift card and everything that hangs off it. */
	today: {
		noAgencyYet: "You have no agency yet",
		requestWithAgency:
			"Your request is with the agency. As soon as one accepts, you can post shifts and they will staff them.",
		agenciesFillShifts:
			"PR agencies fill your shifts, so this venue needs at least one before it can post a job.",
		/** Prices reminder — a venue cannot record what it sold without these. */
		pricesNotSetTitle: "Set your prices",
		/**
		 * The missing lists are CHIPS beside this line now, not words inside it,
		 * so the sentence no longer names them — it says why they matter. The
		 * version that spelled them out ran to three clauses and buried the one
		 * thing to do.
		 */
		pricesNotSetBody:
			"Shifts and the receipts your PRs sign are priced from these lists.",
		pricesGoToWorkspace: "Set prices in Workspace",
		pricesDrinks: "Drinks",
		pricesTips: "Tips",
		pricesServices: "Services",
		eventTypePrefix: "Event type ·",
		serviceEntitlement: "Service Entitlement",
		dressCodeLabel: "Dress Code:",
		languagesLabel: "Languages:",
		statusSealed: "Sealed",
		sales: "Sales",
		laborCost: "Labor cost",
		cutlost: "Cutlost",
		target: "Target",
		actual: "Actual",
		onTarget: "On target",
		amountUnder: "{amount} under",
		amountOver: "+{amount} over",
		amountAbove: "+{amount} above",
		amountBelow: "{amount} below",
		onTrack: "On track",
		watch: "Watch",
		attention: "Attention",
		savedAmount: " · Saved {amount}",
		applicants: "Applicants",
		requestedPrs: "Requested PRs",
		pendingAgency: "Pending agency",
		agencyApproves: "Your agency approves or declines each request.",
		salesLocked: "Sales locked after seal.",
		payrollSent: "Payroll sent · shift sealed",
		logSales: "Log sales",
		/*
		 * LOG SALES on a real session — one RM figure per PR, written through
		 * `POST /shift-sale` (owner default, 29 Sep 2026). The hint says the one
		 * thing an operator must know: a receipt the agency approves for the
		 * same PR recomputes the row from the receipts and replaces this figure.
		 */
		logSalesHint:
			"Drink sales per PR for this shift — what the Today figures and Reports read. A receipt the agency approves for the same PR replaces the figure with the receipts' total.",
		logSalesAmountLabel: "Drink sales for {name} (RM)",
		logSalesRecorded: "Recorded {amount}",
		logSalesNothingRecorded: "Nothing recorded yet",
		logSalesInvalid: "Enter an amount like 1250 or 1,250.50.",
		logSalesTooLarge:
			"That is more than one PR sells in a night — check the figure.",
		/**
		 * The recorded total is drinks + tips + services (owner, 29 Sep 2026:
		 * "Count services too"); this box edits the drinks, and the rest travels
		 * back as recorded. {amount} is the tips and services together.
		 */
		logSalesKeptNote:
			"Includes {amount} in tips and services — saving changes the drink sales only; those stay as recorded.",
		logSalesNoPrs: "Nobody is booked on this shift.",
		/** The server's "Sale logged", in the reader's words. */
		saleLoggedServer: "Sale logged.",
		couldNotLogSale: "Could not log this sale.",
		// Shown when tonight could not be LOADED — distinct from a genuinely
		// quiet night, which every other empty state on this screen already says.
		couldNotLoadTonight: "Could not load tonight",
		couldNotLoadTonightHint:
			"Shifts, staff or both failed to load — what you see below may be incomplete. Refresh to try again.",
		confirmStaffing: "Confirm staffing",
		confirmStaffingHint: "Lock in PRs and mark this shift live",
		// Both halves of the confirm. The server refuses a shift that is sealed,
		// withdrawn or not fully staffed, and its sentence replaces this one —
		// this is only the fallback when it sends none.
		staffingConfirmed: "Staffing confirmed — the agency can see it",
		couldNotConfirmStaffing: "Could not confirm staffing — try again",
		sealShift: "Seal shift",
		sealShiftHint: "Finalize sales and send payroll to agencies",
		noPrsTonight: "No PRs assigned for tonight yet.",
		prTonight: "PR tonight",
		liveSales: "Live sales",
		shiftHistory: "Shift history",
		rate: "Rate",
		submit: "Submit",
		/** Said only once the server has stored it — the old toast fired before the request, and on a real session the request was never sent at all. */
		ratingSaved: "Rating saved for {name}",
		couldNotSaveRating: "Could not save the rating — the agency was not told",
		dismiss: "Dismiss",
		/**
		 * Post-seal prompt, shown beside the Dismiss button above. Chinese has no
		 * plural — the two keys carry the same string on purpose. The 24h is the
		 * product rule, not a layout hint: rating closes a day after the seal, and
		 * the store's own seal toast states the same window.
		 */
		ratePrsPromptOne: "Rate {n} PR · 24h",
		ratePrsPromptMany: "Rate {n} PRs · 24h",
		outAt: "Out {time}",
		drinksCount: "{n} drinks",
		viewComcardFor: "View comcard for {name}",
		enlargeComcard: "Enlarge comcard",
		comcardTitle: "{name} · comcard",
		laborCostReport: "Labor cost report",
		actualVsTarget: "{actual} actual · {target} target",
		colItem: "Item",
		colActual: "Actual",
		colBudget: "Budget",
		colBudgetVariance: "Budget variance",
		reduceCutlost: "Reduce cutlost",
		cutOrRelease: "Cut open slots or release PRs early (best effort)",
		underfillCutlost:
			"{amount} underfill cutlost · {open} open of {demand} requested",
		noUnderfill:
			"No underfill · {amount} best-effort save ({pct}% of {unused})",
		cutlostExplainer:
			"Cutlost is planned wages for unfilled seats only. Early releases pay hours worked, commissions separate. Best effort saves {pct}% of unused wages. Reductions need agency approval.",
		cutOneSlot: "Cut 1 open slot",
		cutNSlots: "Cut {n} open slots",
		cutSlotsHint:
			"~{amount} off planned labor · {open} unfilled of {demand} requested",
		clearsCutlost: "Clears cutlost",
		bestEffortCutLost: "Best Effort Cut-Lost",
		bestEffortShort:
			"Release PRs early — pay hours worked; outlet keeps {pct}% of unused wages.",
		whyThisMix: "Why this mix",
		requestAgencyApproval: "Request agency approval",
		noSavingsPlan:
			"No early-release savings plan could be calculated for this shift right now.",
		tonightFloorSummary: "Tonight floor summary",
		todayColon: "Today:",
		totalsFromTonight: "Totals from tonight's PR floor sales",
		breakdownByPr: "Breakdown by PR below",
		avgPerDrink: "~{amount} avg",
		totalSalesReport: "Total Sales Report",
		totalDrinks: "Total Drinks",
		totalTips: "Total Tips",
		noUnderfillLong:
			"No underfill · {amount} best-effort save ({pct}% of {unused} unused)",
		bestEffortLong:
			"Release PRs early — pay hours worked; outlet keeps {pct}% of unused wages ({supplied} on shift).",
		tapToRespond: "Tap to respond",
		lockedRow: "Locked",
		acceptNamed: "Accept {name}",
		acceptHint: "Accept — add to shift",
		declineNamed: "Decline {name}",
		declineHint: "Decline — remove application",
		salesLockedAfterSeal: "Sales locked after seal.",
		drinks: "Drinks",
		addDrinkPricesInWorkspace: "Add drink prices in Workspace.",
		scan: "Scan",
		scanBarcode: "Scan barcode",
		barcodeLogged: "Barcode scan · sale logged",
		removeNamedItem: "Remove {name}",
		noFloorSalesTonight: "No PR floor sales logged tonight yet.",
		noFloorSalesForPr: "No floor sales logged for this PR yet tonight.",
		colPrName: "PR Name",
		colPrId: "PR ID",
		colDailyWages: "Daily wages",
		colNormal: "Normal",
		colTotalEarn: "Total earn",
		tonightTotal: "Tonight total",
		/** Foot-meta row under the floor earnings table. Both amounts arrive formatted by formatRM. */
		floorDrinksAndTips: "Floor drinks {drinks} · tips {tips}",
		weeklyReconciliation: "Weekly reconciliation",
		reconciliationHint:
			"A statement counts completed shifts only. This total also counts shifts that ran but were never marked completed, so a gap is worth checking.",
		statement: "Statement",
		reports: "Reports",
		confirm: "Confirm",
		billedAbove: "Billed {amount} above your shift records",
		recordsShowMore: "Your records show {amount} more than billed",
		/** Header when several agencies billed the same week and more than one disagrees. */
		agenciesDiffer: "{count} agency statements differ from your records",
		/** One agency's row when its statement agrees with its own shifts. */
		statementMatches: "Matches your shift records",
		/** The banner's detail line; {week} is the statement's own Mon–Sun label. */
		billedVsRecords:
			"{week} · Agency billed {billed} vs your shift records {own}",
		varianceActionNeeded: "Variance {amount} · action needed",
		awaitingAgencyConfirm: "Awaiting agency confirm",
		confirmWeek: "Confirm week · {date}",
		varianceReason: "Variance reason",
		sealPerPrReview: "Seal shift · per-PR review",
		totalPayroll: "Total payroll",
		sealAndGeneratePvs: "Seal & generate PVs",
		back: "Return",
		agency: "Agency",
		applicantsHint:
			"PRs who applied for this event — review before confirming shift.",
		statusBooked: "Booked",
		statusApplied: "Applied",
		statusAccepted: "Accepted",
		statusDeclined: "Declined",
		appliedSuffix: " · {n} applied",
		waitingReview: "{n} waiting review",
		requestedHeading: "Requested by you · {n}",
		requestedHint:
			"Named on your job post — the agency confirms who actually works it.",
		requestedPill: "Requested",
		bookedPill: "Booked",
		addItemsBelow: "Add {noun}s below",
		salesTarget: "Sales target",
		payPerShift: "Pay / shift",
		targetPayAndSales: "Target pay & sales by tier",
		payPerShiftByTier: "Pay per shift by tier",
		drinkSales: "Drink sales",
		unitCountOne: "{n} unit",
		unitCountMany: "{n} units",
		/**
		 * How many rows a money breakdown card holds, shown under its own title.
		 * Chinese has no plural — the two keys carry the same string on purpose,
		 * and it reads "{n} 项" rather than agencyPvReview's "{n} 项明细" because
		 * the heading directly above it already ends in 明细.
		 */
		lineCountOne: "{n} line",
		lineCountMany: "{n} lines",
		wages: "Wages",
		drinkCommission: "Drink commission",
		tipCommission: "Tip commission",
		payout: "Payout",
		receivedBreakdown: "Received breakdown",
		payoutBreakdown: "Payout breakdown",
		total: "Total",
		outletSettingsTitle: "Outlet settings",
		innocenzOutlet: "InnocenZ · Outlet",
		manager: "Manager",
		venue: "Venue",
		location: "Location",
		/** The reconciliation week, rebuilt at the RENDER from the period’s ISO bounds. The stored `dateLabel` beside it keeps its English — it is persisted through the store’s partialize, and a language switch must not leave half the saved weeks in the other language. */
		weekRange: "Week {range}",
		/** {sales} and {pv} arrive already formatted by formatRM — no currency lives in the dictionary. */
		salesVsPv: "Sales {sales} vs PV {pv}",
	},
	/** InnocenZ Admin. Its own portal: nav, org tables and review queues. */
	admin: {
		navOverview: "Overview",
		navOperation: "Operation",
		navService: "Service",
		navSubscription: "Subscription",
		navSecurity: "Security",
		navDashboard: "Dashboard",
		navSettings: "Settings",
		navRbac: "RBAC",
		navModules: "Modules",
		navAdmin: "Admin",
		navPrAgency: "Agency Organisations",
		navOutlet: "Outlet Organisations",
		navPr: "PR",
		navLegacyMember: "Legacy Member",
		navAgencyTeam: "Agency Members",
		navOutletTeam: "Outlet Members",
		navPlanRequest: "Plan Request",
		navPlanChange: "Plan Change",
		navPlanPayment: "Plan Payment",
		navPrDetach: "PR Detach",
		navPaymentVouchers: "Payment Vouchers",
		navPlan: "Plan",
		navCurrentPlan: "Current Plan",
		navAuditLog: "Audit Log",
		navUser: "User",
		navBusiness: "Business",
		navProfile: "Profile",
		adminNavigation: "Admin navigation",
		expandSidebar: "Expand sidebar",
		collapseSidebar: "Collapse sidebar",
		breadcrumb: "Breadcrumb",
		logOut: "Log out",
		notificationsOne: "Notifications: {n} pending request",
		notificationsMany: "Notifications: {n} pending requests",
		outletTitle: "Outlet",
		outletSubtitle:
			"Approve and manage Outlet organizations and their members.",
		outletOrganizations: "Outlet organizations",
		outletOrganizationsHint:
			"Click a row to open venue details. Review signup applications, approve active outlets, or suspend venues.",
		outletPageTitle: "Outlet Organizations — Innocenz Admin",
		outletApproved: "Outlet approved",
		outletApproveFailed: "Failed to approve outlet",
		outletDeactivated:
			"Outlet set inactive — its accounts can no longer sign in",
		outletDeactivateFailed: "Failed to set the outlet inactive",
		allStatus: "All Status",
		filterByStatus: "Filter by status",
		colName: "Name",
		colLocation: "Location",
		colSsmLicense: "SSM / License",
		colStatus: "Status",
		colCreated: "Created",
		colActions: "Actions",
		loadingOutlets: "Loading outlets…",
		failedToLoadOutlets: "Failed to load outlets",
		tryAgain: "Try Again",
		queueWaitingOne: "1 waiting for your decision",
		queueWaitingMany: "{count} waiting for your decision",
		queueShowWaiting: "Show only these",
		queueShowAll: "Show all",
		sourceAll: "All",
		sourceFilter: "Show requests from",
		noOutletsFound: "No outlets found",
		viewOutletDetails: "View outlet details",
		previous: "Previous",
		next: "Next",
		/* --- Dashboard --- */
		dashSystemOperational: "System operational",
		dashCheckingServices: "Checking services",
		dashWelcomeNamed:
			"Welcome back, {name} — here's what needs your attention today.",
		dashWelcome: "Welcome back — here's what needs your attention today.",
		dashLoading: "Loading…",

		dashPlatformBreakdown: "Platform breakdown",
		dashPlatformBreakdownHint: "Live status distribution across the platform.",
		dashAgenciesByStatus: "PR Agencies by status",
		dashOutletsByStatus: "Outlets by status",
		dashJobsByStatus: "Jobs by status",
		dashCenterAgencies: "agencies",
		dashCenterOutlets: "outlets",
		dashCenterJobs: "jobs",

		dashActionItems: "Today's action items",
		dashActionItemsHint:
			"Items awaiting your review — select a row to handle it.",
		dashNeedAttention: "{n} need attention",
		dashAllClear: "All clear",
		dashLoadingReminders: "Loading today's reminders…",
		dashNothingUrgent: "Nothing urgent right now",
		dashNothingUrgentHint:
			"New signup approvals, negotiate-price requests, and agency job posts will show up here.",
		dashOpen: "Open",

		dashPlatformSnapshot: "Platform snapshot",
		dashLiveTotals: "Live totals",
		dashAgenciesPending: "Agencies pending",
		dashOutletsPending: "Outlets pending",
		dashActiveAgencies: "Active agencies",
		dashActiveOutlets: "Active outlets",

		dashRecentActivity: "Recent activity",
		dashViewAll: "View all",
		dashLoadingActivity: "Loading activity…",
		dashActivityUnavailable: "Activity feed unavailable right now.",
		dashNoActivity: "No recent activity yet.",
		dashSystem: "System",
		dashVerbCreated: "created",
		dashVerbUpdated: "updated",
		dashVerbDeleted: "deleted",
		dashVerbApproved: "approved",
		dashVerbRejected: "rejected",
		dashVerbSuspended: "suspended",
		dashVerbSignedIn: "signed in",
		dashVerbSignedOut: "signed out",
		dashVerbChanged: "changed",
		dashJustNow: "just now",
		dashMinAgo: "{n} min ago",
		dashHrAgo: "{n} hr ago",
		dashHrsAgo: "{n} hrs ago",
		dashDayAgo: "{n} day ago",
		dashDaysAgo: "{n} days ago",

		dashLatestRegistrations: "Latest registrations",
		/** The list holds every recent sign-up, active ones included — the status
		    column says which still await review. */
		dashLatestRegistrationsHint:
			"The newest organizations to sign up, and where each one stands.",
		dashFilterAll: "All",
		dashLoadingRegistrations: "Loading registrations…",
		dashNoRegistrations: "No registrations to show.",
		dashReview: "Review",
		colOrganization: "Organization",
		colType: "Type",
		colSubmitted: "Submitted",
		colAction: "Action",

		statusPending: "Pending",
		statusActive: "Active",
		statusInactive: "Inactive",
		statusSuspended: "Suspended",
		jobOpen: "Open",
		jobAssigned: "Assigned",
		jobInProgress: "In progress",
		jobCompleted: "Completed",
		jobCancelled: "Cancelled",
		reqPosQuote: "POS quote",
		reqCustom: "Custom",
		reqPlanChange: "Plan change",
		reqContact: "Contact",
		reqOther: "Other",
		reqPrDetach: "PR detach",

		kpiPendingAgencies: "Pending PR Agencies",
		kpiPendingAgenciesHint: "Signups awaiting approval",
		kpiPendingOutlets: "Pending Outlets",
		kpiPendingOutletsHint: "Venues awaiting approval",
		kpiPlanRequests: "Plan requests",
		kpiPlanRequestsHint: "POS quotes & plan changes",
		kpiJobPostings: "Job postings",
		kpiJobPostingsHint: "Agency jobs to review",
		kpiNeedsApproval: "Needs approval",
		kpiNeedsQuote: "Needs quote",
		kpiNeedsReview: "Needs review",

		todoApproveAgency: "Approve PR Agency: {name}",
		todoApproveAgencyDetail: "Code {code} · submitted {date}",
		todoApproveOutlet: "Approve Outlet: {name}",
		todoApproveOutletDetail: "Submitted {date}",
		todoQuoteFor: "Quote for {name}",
		todoQuoteDetail: "{type} · pending · {date}",
		todoFinishQuote: "Finish quote: {name}",
		todoFinishQuoteDetail: "{type} · contacted — set negotiated price",
		todoReviewJob: "Review job: {title}",
		/** A waiting PR detach request (0171): who, and the agency asking. */
		todoDecidePrDetach: "Decide detach: {pr}",
		todoDecidePrDetachDetail: "{agency} · pending · {date}",
		badgePrDetach: "PR detach",
		todoAgencyFallback: "Agency",
		badgeOrgApproval: "Org approval",
		badgePlanRequest: "Plan request",
		badgeReminder: "Reminder",
		badgeJobPosting: "Job posting",
		/* --- Settings --- */
		setSubtitle: "Configure application preferences and master data.",
		setSystemConfig: "System configuration",
		setSystemConfigHint:
			"Platform-wide defaults used across payments, geofencing, and subscriptions.",
		setLoadingConfig: "Loading configuration…",
		setLoadFailed: "Could not load platform configuration.",
		setPlatformFee: "Platform fee (%)",
		setGeofenceRadius: "Geofence radius (m)",
		setSubscriptionFee: "Subscription fee / month",
		setDuplicateWindow: "Duplicate-payment window (h)",
		setCurrency: "Currency",
		setSaveChanges: "Save changes",
		setUpdated: "Platform configuration updated",
		setUpdateFailed: "Failed to update platform configuration",
		setRequired: "Required",
		setEnterNumber: "Enter a number",
		setEnvironment: "Environment",
		setEnvironmentHint: "API configuration loaded from environment variables.",
		setApiUrl: "API URL",
		/* --- User management: the userTypes page blurbs --- */
		descAdmin: "Manage platform administrators and system operators.",
		descAgency: "Approve and manage PR Agency organizations and their members.",
		descOutlet: "Approve and manage Outlet organizations and their members.",
		descPr: "View PR accounts registered on the platform.",
		descLegacyMember:
			"Suspended organizations, deactivated accounts and removed members.",

		/* --- User management → Admin --- */
		adminUsers: "Admin Users",
		adminUsersHint: "Manage administrators in the admin table",
		createAdmin: "Create Admin",
		colDisplayName: "Display Name",
		colEmail: "Email",
		loadingAdmins: "Loading admin users...",
		adminsLoadFailed: "Failed to load admin users",
		noAdminsFound: "No admin users found",
		thisIsYou: "This is you",
		removeAdmin: "Remove admin",
		disable: "Disable",
		enable: "Enable",
		showingAdmins: "Showing {from} - {to} of {total} admins",
		pageOf: "Page {page} of {total}",

		createAdminUser: "Create Admin User",
		createAdminHint: "Add a new administrator to the admin table.",
		enterDisplayName: "Enter display name",
		displayNameRequired: "Display name is required",
		invalidEmail: "Please enter a valid email address",
		password: "Password",
		minSixChars: "Minimum 6 characters",
		passwordMinSix: "Password must be at least 6 characters",
		activeStatus: "Active Status",
		toggleAdminActive: "Toggle admin active status",
		viewOnly: "View only",
		viewOnlyHint: "Can see everything. Cannot change anything.",
		viewAs: "View as",
		viewAsOwner: "View as owner",
		viewAsTitle: "View as {name}?",
		viewAsBody:
			"You see the same screen as {name}. You can only look: nothing can be changed. It ends after 10 minutes and is written in the audit log.",
		viewAsOpen: "Open in a new tab",
		viewAsBlocked:
			"Your browser blocked the new tab. Allow pop-ups for this site, then try again.",
		viewAsNoOwner: "No active owner here. Open a member from the Members page.",
		viewAsFailed: "This screen could not open. Try again.",
		cancel: "Cancel",
		creating: "Creating...",
		adminCreated: "Admin user created successfully",
		adminCreateFailed: "Failed to create admin user",

		/* --- Shared account actions (disable / revoke role) --- */
		accountUpdated: "Account updated",
		accountChangeFailed: "Could not change that account",
		roleRemoved: "Role removed",
		roleRemoveFailed: "Could not remove that role",
		removeRoleTitle: "Remove {role}?",
		disableAccountTitle: "Disable this account?",
		enableAccountTitle: "Re-enable this account?",
		revokeRoleBody:
			"{name} keeps their account but loses {role}. Roles can be granted again afterwards.",
		disableAccountBody:
			"{name} will be signed out on their next request and cannot sign in again until this is undone. Nothing is deleted.",
		enableAccountBody: "{name} will be able to sign in again.",
		removeAccess: "Remove access",
		confirm: "Confirm",
		roleAdminAccess: "admin access",
		rolePrAccess: "PR access",
		/** Stands in for the audit row's entity when it carries none. A UI fallback, not a recorded value — the entity itself is the stored table name and renders verbatim. Same distinction as adminAudit.systemActor. */
		dashEntityFallback: "record",
	},
	/** Admin → RBAC: the Roles grid, the Modules table and Pending Approvals. */
	rbac: {
		sectionRbacTitle: "RBAC",
		sectionRbacHint: "Portal-scoped roles and module C/R/U matrix.",
		sectionModulesTitle: "Modules",
		sectionModulesHint:
			"Portal-scoped feature modules (each creates C/R/U automatically).",
		tabPending: "Pending",

		roleCreated: "Role created",
		roleMatrixSaved: "Role matrix saved",
		roleUpdateFailed: "Failed to update role",
		roleCreateFailed: "Failed to create role",
		deleteRole: "Delete role",
		deleteRoleSeededHint:
			"Built into the platform — recreated on every restart, so it cannot be deleted.",
		deleteRoleConfirmTitle: "Delete this role?",
		deleteRoleConfirmBody:
			"{name} will be removed permanently. This cannot be undone, and it is refused if anyone still holds the role.",
		roleDeleted: "Role deleted",
		roleDeleteFailed: "Failed to delete role",

		allStatus: "All status",
		allStatusCaps: "All Status",
		statusActive: "Active",
		statusInactive: "Inactive",
		statusPlaceholder: "Status",
		filterByStatus: "Filter by status",
		createRole: "Create Role",
		loadingRoles: "Loading roles…",
		rolesLoadFailed: "Failed to load roles",
		tryAgain: "Try again",
		tryAgainCaps: "Try Again",
		noRolesYet: "No roles yet",
		noRolesInPortal: "No roles in this portal",
		filterByPortal: "Filter by portal",
		allPortals: "All Portals",
		portalAdmin: "Admin",
		portalAdminHint: "Platform control",
		portalAgency: "Agency",
		portalAgencyHint: "Agency portal access",
		portalOutlet: "Outlet",
		portalOutletHint: "Outlet portal access",
		portalNone: "Unassigned",
		portalNoneHint: "No portal",
		showingRoles: "Showing {from} – {to} of {total} roles",
		showingModules: "Showing {from} - {to} of {total} modules",
		previous: "Previous",
		next: "Next",
		pageOf: "Page {page} of {total}",

		modulesSubtitle:
			"Portal-scoped feature areas with stable keys for C/R/U checks",
		modulesCardHint:
			"Portal-scoped modules with stable keys. Creating a module also creates its C · R · U permissions for the role matrix.",
		searchModules: "Search modules…",
		searchModulesAria: "Search modules by name",
		createModule: "Create Module",
		colModule: "Module",
		colKey: "Key",
		colPortal: "Portal",
		colStatus: "Status",
		colCreated: "Created",
		loadingModules: "Loading modules...",
		modulesLoadFailed: "Failed to load modules",
		noModulesFound: "No modules found",
		edit: "Edit",
		deactivate: "Deactivate",
		actionsFor: "Actions for {name}",

		moduleCreated: "Module created successfully",
		moduleUpdated: "Module updated successfully",
		moduleDeactivated: "Module deactivated successfully",
		moduleUpdateFailed: "Failed to update module",
		// The fallback when the server sends no sentence of its own. Deactivating a
		// module withdraws a permission from every role holding it.
		moduleDeactivateFailed: "Failed to deactivate module",
		moduleCreateFailed: "Failed to create module",
		deactivateModule: "Deactivate module",
		deactivateConfirm: 'Are you sure you want to deactivate "{name}"?',

		editModule: "Edit Module",
		editModuleHint: "Update module details, key, portal, and status.",
		createModuleHint:
			"Add a portal-scoped module for C/R/U permission grouping.",
		moduleName: "Module Name",
		moduleKey: "Module Key",
		enterModuleName: "Enter module name",
		selectPortal: "Select portal",
		activeStatus: "Active Status",
		toggleModuleActive: "Toggle module active status",
		cancel: "Cancel",
		saving: "Saving...",
		creating: "Creating...",
		saveChanges: "Save Changes",
		confirm: "Confirm",
		processing: "Processing...",

		manageRole: "Manage Role",
		manageRoleHint: "Bind this role to one portal and set module C / R / U.",
		createRoleHint: "Each role belongs to exactly one master portal.",
		roleName: "Role Name",
		enterRoleName: "Enter role name",
		inactiveNoAccess: "Inactive roles grant no access.",
		modulePermissions: "Module permissions",
		cCreate: "C create",
		rRead: "R read",
		uUpdate: "U update",
		loadingMatrix: "Loading matrix…",
		selectPortalToSeeModules: "Select a portal to see its modules.",
		noModulesForPortal: "No modules for this portal. Create modules first.",
		all: "All",
		allFor: "All for {name}",
		close: "Close",
		savingEllipsis: "Saving…",
		save: "Save",
		create: "Create",

		pendingTitle: "Pending Approvals",
		pendingSubtitle: "Agency and outlet registrations waiting for review.",
		pendingIncomplete:
			"Some pending items could not be loaded — this list is incomplete.",
		colItem: "Item",
		colType: "Type",
		colSubmitted: "Submitted",
		colAction: "Action",
		loadingPending: "Loading pending items…",
		nothingPending: "Nothing pending",
		nothingPendingHint:
			"New agency and outlet registrations will appear here for review.",
		review: "Review",
		typePrAgency: "PR Agency",
		typeOutlet: "Outlet",
		typePlanRequest: "Plan request",
		typePlanChange: "Plan change",
		typeJobPosting: "Job posting",
		codePrefix: "Code {code}",
		venueSignup: "Venue signup",
		agencyFallback: "Agency",
		pendingTruncated:
			"Showing the {shown} most recent of {total} pending items ({perCategory} per category). Open the category pages for the rest.",
	},
	/** Sub-role names, shown under the page title and in the account menu. */
	/**
	 * THE ROLE ONLY — never the organisation it is held at.
	 *
	 * Every one of these renders somewhere that has already said which portal you
	 * are in: the header prints `Organisation (Role)` so the org name carries it
	 * ("Atlas Agency (Owner)"), and the other three sites are gated on an
	 * `/agency` or `/outlet` path. "Agency Owner" inside Atlas Agency's own header
	 * said "agency" twice and the role once (owner's call, 7 Sep 2026).
	 *
	 * Agency and outlet therefore share wording — two keys, one string — which is
	 * right rather than duplication: it is the same role at two kinds of
	 * organisation, and no screen shows both at once. Put the prefix back only if
	 * some surface ever lists roles ACROSS portals, where "Owner" alone would not
	 * say whose.
	 */
	roles: {
		agencyOwner: "Owner",
		agencyFinance: "Financial Head",
		agencyDirector: "Director",
		agencyGuarantor: "Guarantor",
		outletOwner: "Owner",
		outletFinance: "Financial Head",
		outletOps: "Ops Head",
		outletDirector: "Director",
		outletGuarantor: "Guarantor",
	},
	/** Agency → Payroll → Receipts sub-tab. */
	receipts: {
		receipts: "Receipts",
		loadingReceipts: "Loading receipts…",
		commissionLogged: "Commission logged",
		waitingOnYou: "Waiting on you",
		approveAll: "Approve all",
		approveAllFailed: "Could not approve the receipts",
		pending: "Pending",
		approved: "Approved",
		verified: "Verified",
		/**
		 * NOT a review state — it is what the PR says about one, and it can sit on
		 * a receipt in any of the three above. Red, per the platform colour code.
		 */
		disputed: "Disputed",
		reviewed: "Reviewed",
		/** "Reviewed by Sarah" — the name is appended at the call site. */
		reviewedBy: "Reviewed by",
		scanned: "Scanned",
		selfLogged: "Self-logged",
		checkIn: "Check-in",
		allPrs: "All PRs",
		allOutlets: "All outlets",
		allEntryMethods: "All entry methods",
		searchReceipts: "Search receipts",
		searchPlaceholder: "Receipt no, order no, PR, outlet or item",
		noReceiptsMatch: "No receipts match these filters.",
		noReceiptsThisWeek: "No receipts logged in this payroll week.",
		noProofAttached: "No proof attached",
		prsNote: "PR's note:",
		closeEditor: "Close editor",
		unknownPr: "Unknown PR",
		couldNotRecordDecision: "Could not record that decision",
	},
	/** Agency → Approvals (sign-ups, link requests, cutlost, MC/leave). */
	approvals: {
		title: "Approvals",
		pendingApprovals: "Pending approvals",
		selectSignupToReview: "Select a sign-up to review",
		selectOutletToReview: "Select an outlet to review",
		address: "Address",
		companyRegistration: "Company registration",
		requestedOn: "Requested on",
		ownerInitiatedOnboarding: "Owner-initiated onboarding",
		// Sign-up review
		personalInfo: "Personal info",
		contact: "Contact",
		documents: "Documents",
		documentTypes: "Document types",
		icPhotos: "IC photos",
		icFront: "IC front",
		icBack: "IC back",
		icFrontLabel: "IC · Front",
		icBackLabel: "IC · Back",
		front: "Front",
		back: "Return",
		profilePicture: "Profile picture",
		comcard: "Comcard",
		photoComcard: "Photo comcard",
		portfolioGallery: "Portfolio gallery",
		gallery: "Gallery",
		viewComcard: "View comcard",
		enlargeComcard: "Enlarge comcard",
		openFullSize: "Open full size",
		empty: "Empty",
		/**
		 * The agency's venue relationships tab.
		 *
		 * "Outlet Partnership", not "Outlet-Linking" (owner, 10 Sep 2026):
		 * linking describes the DATABASE operation, not the thing the agency
		 * thinks it is doing, which is taking on a venue as a client. The keys
		 * just below already spoke that way — an accepted link reads "Working
		 * with you" / 合作中 — so the tab was the odd one out.
		 *
		 * ⚠️ The CODE identity is unchanged and still says linking: the key
		 * `outletLinking`, the tab id `"outlet-linking"`, `use-agency-outlet-links`
		 * and `services/agency-outlet`. Comments elsewhere still say "the
		 * Outlet-Linking tab" — they mean this one.
		 */
		outletLinking: "Outlet Partnership",
		linkPending: "Awaiting your decision",
		linkApproved: "Working with you",
		linkRejected: "Declined",
		linkEnded: "Ended",
		loadingOutlets: "Loading outlets…",
		noOutletsPending: "No outlets are waiting for a decision.",
		noOutletsApproved: "No outlets are working with you yet.",
		noOutletsRejected: "You have not declined any outlets.",
		noOutletsEnded: "No partnerships have ended.",
		returningWorkedWith: "Worked with you {from} – {to}",
		returningAskedBefore: "Asked before, withdrawn {date}",
		returningEndedByYou: "you ended it",
		returningEndedByOutlet: "they ended it",
		historyTitle: "History",
		historyEmpty: "No transitions recorded.",
		evCarriedOver: "Carried over from onboarding",
		evRequested: "Requested",
		evAskedAgain: "Asked again",
		evApproved: "Approved",
		evDeclined: "Declined",
		evEnded: "Partnership ended",
		evWithdrawn: "Request withdrawn",
		bySideOutlet: "by the outlet",
		bySideAgency: "by you",
		declineReasonHint: "Why are you declining? The outlet sees this.",
		decline: "Decline",
		approve: "Approve",
		detailVenueTitle: "Venue",
		detailPartnershipTitle: "This partnership",
		partnerSince: "Partner since",
		endedOn: "Ended on",
		// Outcomes for the three partnership writes. Deliberately NOT reusing
		// `linkApproved` ("Working with you") - that is a STATUS label on a row,
		// and printing it as a confirmation sentence is the same class of bug as
		// rendering a dictionary key.
		decisionApproved: "Venue approved — you are now working together",
		decisionDeclined: "Request declined",
		couldNotDecideLink: "Could not record that decision — try again",
		partnershipEnded: "Partnership ended",
		couldNotEndPartnership: "Could not end the partnership — try again",
		endSectionTitle: "End this partnership",
		endPartnership: "End partnership",
		endPartnershipWarning:
			"They cannot post new jobs to you. Shifts already posted stand and you keep access until the last one passes.",
		// NOT "the outlet sees this" — the reason is kept on the event log for
		// your own records. The venue is told the partnership ended and by whom,
		// not why, so promising otherwise here would be a lie in a text box.
		endReasonHint: "Add a note for your records (optional).",
		confirmEndPartnership: "End partnership",
		appliedOn: " · Applied {date}",
		photoCount: "{n} photos",
		missing: "Missing",
		verified: "Verified",
		// Reject / decline
		reasonSentToPr: "Reason is sent to PR (mandatory)",
		rejectReasonPlaceholder: "e.g. Incomplete IC verification…",
		confirmReject: "Confirm reject",
		declineCutlostRequest: "Decline cutlost request",
		declineReasonPlaceholder: "Reason for declining…",
		confirmDecline: "Confirm decline",
		// Cutlost
		bestEffort: "Best effort",
		prsAffected: "PRs affected",
		rationale: "Rationale",
		// Link + leave
		linkRequest: "Link request",
		mcSupportingDocument: "MC / supporting document",
		reasonGiven: "Reason given",
		noReasonGiven: "No reason given.",
		shift: "Shift",
		shiftTimeNotRecorded: "Shift time not recorded",
		stillLoading: "still loading",
		approved: "Approved",
		rejected: "Rejected",
		awaitingDecision: "Awaiting decision",
		onlyPendingLeaveCanBe: "Only a pending leave request can be…",
		noLeaveRequestsWaiting: "No MC / leave requests waiting",
		noLeaveRecordsHere: "No MC / leave records here",
		specialEvent: "Special event",
		normalShift: "Normal shift",
		/* The two sides an agency approves: people, and venues. */
		groupPr: "PR",
		groupOutlet: "Outlet",
		agencyTied: "Agency-Tied",
		/* The last sub-filter chip. It reads "History" on the tabs whose record is
		   CLOSED business — a decided MC, an approved or refused departure — and
		   "All" only on Agency-Tied, where the same list still holds live members
		   the agency acts on. Owner's call, 26 Aug 2026. */
		history: "History",
		cutlost: "Cutlost",
		mcLeaves: "MC/Leaves",
		addPr: "Add PR",
		adding: "Adding…",
		current: "Current",
		/* Departures — a PR asking OUT of the agency. Kept apart from the join
		   wording on purpose: approving a join takes someone under the agency and
		   approving a leave lets them go, so the two must never read alike. */
		cancelAgency: "Cancel Agency",
		joinRequest: "Join request",
		joinRejected: "Join rejected",
		/* An approved JOIN, named as what the PR now IS. Deliberately NOT
		   "Member": a PR is under an agency — an `agency_pr` row carrying a
		   tier — while a member of the organisation is staff on `user_role`,
		   invited through Settings. Two different relationships that both read
		   "Member" in this portal until the owner caught it, 10 Sep 2026: "pr is
		   pr who under which agency organisation, not the membership of the
		   organisation". Keep the two vocabularies apart on screen. */
		agencyPr: "Agency PR",
		leaveRequest: "Leave request",
		departureApproved: "Departure approved",
		departureRejected: "Departure rejected",
		approveDeparture: "Approve departure",
		rejectDepartureNamed: "Reject {name}'s departure",
		departureReasonSentToPr:
			"Reason is sent to PR — required to reject a departure. The PR stays under this agency.",
		selectDepartureToReview: "Select a departure request to review",
		noDepartureRequests: "No departure requests waiting",
		noPendingSignups: "No pending sign-ups",
		noRecordsHere: "No records here",
		wantsToLink: "Wants to link",
	},
	/**
	 * Column headings shared by every portal table. Deliberately its own section
	 * rather than one per screen: "Outlet" heads a column on the hub, on payroll
	 * and on the roster, and three copies of the word would drift into three
	 * translations the first time one of them was revised.
	 */
	table: {
		/** Said as what the CLICK will do, not the column's current state. */
		sortAscending: "sort ascending",
		sortDescending: "sort descending",
		pr: "PR",
		outlet: "Outlet",
		outletOrPr: "Outlet / PR",
		status: "Status",
		type: "Type",
		details: "Details",
		day: "Day",
		net: "Net",
		component: "Component",
		voucherSays: "Voucher says",
		receipt: "Receipt",
		shiftDay: "Shift day",
		logged: "Logged",
		pays: "Pays",
	},
	/** The agency home page's six tab panels — headings, links, empty states. */
	agencyHub: {
		pendingApprovalsTitle: "Pending approvals",
		openApprovals: "Open approvals",
		openPayroll: "Open payroll",
		loadingApprovals: "Loading approvals…",
		nothingAwaitingApproval: "Nothing awaiting approval.",
		pvPendingReviewTitle: "PV pending review",
		noPvsAwaitingReview: "No PVs awaiting review.",
		openDisputesTitle: "Open disputes",
		loadingDisputes: "Loading disputes…",
		noOpenDisputes: "No open disputes.",
		receiptsWaitingTitle: "Receipts waiting on you",
		loadingReceipts: "Loading receipts…",
		noReceiptsAwaiting: "No receipts awaiting approval.",
		overtimeAwaitingTitle: "Overtime awaiting a decision",
		loadingOvertime: "Loading overtime claims…",
		noOvertimeAwaiting: "No overtime awaiting a decision.",
		newSignup: "New signup",
		linkRequest: "Link request",
		wantsToLink: "Wants to link",
		mcLeave: "MC / leave",
		cutlostRequest: "Cutlost request",
		outletLinkRequest: "Outlet link request",
		selfLog: "Self-log",
		scanned: "Scanned",
	},
	/**
	 * The four buckets a PR's pay splits into. Shared with the PR app's own
	 * wording so a dispute reads the same on both sides of the argument.
	 */
	money: {
		dailyWages: "Daily wages",
		drinks: "Drinks",
		tips: "Tips",
		others: "Others",
	},
	/**
	 * The icon legend. Only the SIX labels that have no `nav` / `shell` / `money`
	 * equivalent live here — the rest are looked up in those sections, so a word
	 * like "Roster" cannot end up translated one way in the sidebar and another
	 * way in the legend that explains the sidebar.
	 */
	iconGuide: {
		hint: "What each icon means — same icon, same meaning everywhere.",
		shifts: "Shifts",
		checkIn: "Check-In",
		payment: "Payment",
		earned: "Earned",
		owner: "Owner",
		finance: "Finance",
		todayMeaning: "Home — tonight's live shift and overview",
		postJobMeaning: "Create a new job / special-service posting",
		rosterMeaning: "Schedule & calendar of shifts",
		shiftsMeaning: "Your booked shifts",
		checkInMeaning: "GPS check-in at the venue",
		paymentMeaning: "Wallet, payouts & vouchers",
		reportsMeaning: "Sales dashboard & analytics",
		historyMeaning: "Past shifts & activity log",
		managePrMeaning: "Staff & manage PR personnel",
		manageOutletMeaning: "Manage linked outlets",
		subscriptionMeaning: "Billing plan & subscription",
		workspaceMeaning: "Operations controls",
		settingsMeaning: "Preferences & account settings",
		profileMeaning: "Your account & persona",
		notificationsMeaning: "Alerts & updates",
		earnedMeaning: "Shift payout — wages + drink commission",
		drinksMeaning: "Drinks sold & logged on the shift",
		tipsMeaning: "Guest tips collected on the shift",
		ownerMeaning: "Owner role",
		financeMeaning: "Finance role",
		signOutMeaning: "Log out of the app",
	},
	outletRoutes: {
		/** Post Job banner — the venue has a PENDING agency link and cannot post yet. */
		awaitingAgencyDecision:
			"You have asked to work with an agency and they have not decided yet. Once one accepts, you can post shifts to them.",
		/** Post Job banner — the venue has NO agency link at all; the next action is to add one. */
		noAgencyAddInSettings:
			"Shifts are filled by PR agencies, so this venue needs at least one. Add one in Settings.",
		/** Heading over the composer's draft-shift cart. {date} is already locale-formatted by formatJobDates(). */
		shiftsForDate: "Shifts for {date}",
		/** Count of DRAFT SHIFTS in the cart — a time slot, not a PR headcount slot (that is 名额). */
		slotCountOne: "1 slot",
		/** Plural of slotCountOne; Chinese has no plural, so the two are spelled out separately. */
		slotCountMany: "{n} slots",
		/** /outlet/special-service while OUTLET_SERVICES_ENABLED is off. Shorter than postJob.servicesComingLater — this page says nothing about the reader's role. */
		specialServiceComingLater:
			"Ordering agency services is coming in a later release. Nothing needs changing on your account.",
		/** /outlet/special-service role refusal — about READING postings, not posting them (postJob.roleCannotPost). */
		roleCannotAccessPostings: "Your outlet role cannot access job postings.",
	},
	adminProfile: {
		/** Admin → Profile page subtitle. */
		subtitle: "Your signed-in admin account details.",
		/** Header action linking to /admin/settings. */
		platformSettings: "Platform settings",
		account: "Account",
		accountHint:
			"Update your display name and profile picture. Changes are saved to your account.",
		loadingProfile: "Loading profile…",
		/** aria-label on the camera button over the avatar. */
		uploadPictureAria: "Upload profile picture",
		/** Caption under the avatar. The formats mirror ACCEPTED_TYPES, which is a wire value and stays English. */
		fileHint: "JPG, PNG or WebP · max 5 MB",
		/** Form label. Kept apart from admin.colDisplayName ("Display Name"), which is a table column header. */
		displayName: "Display name",
		/** Placeholder for the display-name input. */
		yourDisplayName: "Your display name",
		/** Field label. The value beside it is `roleAdmin` below, never the stored lowercase `admin`. */
		role: "Role",
		/** The admin console's role, as the sidebar and this page name it (`adminConsoleRoleLabel`). */
		roleAdmin: "Admin",
		userId: "User ID",
		/** Discards unsaved name/photo edits. */
		reset: "Reset",
		saveChanges: "Save changes",
		/** Same wording as profile.onlyJpgPngWebp; that section belongs to the agency portal, so the admin page keys its own copy. */
		onlyJpgPngWebp: "Only JPG, PNG, and WebP images are allowed",
		/** MAX_BYTES is an inclusive 5 MB — deliberately not profile.imageUnder5Mb ("under 5 MB"), which states the bound wrongly. */
		imageMax5Mb: "Image must be 5 MB or smaller",
		profileSaved: "Profile saved",
		/** Card title over the admin's own password / phone / email. */
		loginSecurity: "Login & security",
		loginSecurityHint:
			"Your own sign-in details. Email and phone changes need your current password, then a code sent to the new email or number.",
		phone: "Phone",
		/** Shown in place of an email or phone the account does not have. */
		notSet: "Not set",
		/** Button beside each sign-in detail. */
		change: "Change",
	},
	adminUsers: {
		/** Last-resort name in the PR account confirm when a row carries no legal name, display name or email. */
		thisAccount: "This account",
		agencyApproved: "Agency approved",
		agencyApproveFailed: "Failed to approve agency",
		agencyDeactivated:
			"Agency set inactive — its accounts can no longer sign in",
		agencyDeactivateFailed: "Failed to set the agency inactive",
		aboutLegacyMember: "About Legacy Member",
		/**
		 * Five kinds, three meanings, and the copy has to keep them apart.
		 *
		 * It says "currently", not "history of": every row here is a live state,
		 * so re-inviting a removed member or reactivating an org takes the row off
		 * this list rather than annotating it. Describing the page as a log would
		 * promise a record it does not keep.
		 */
		aboutLegacyMemberBody:
			"Everything currently switched off: suspended organizations, deactivated accounts, and removed members. A removed member may still be active elsewhere — the row names the organization they were removed from. Reactivate organizations and accounts here; restore removed members from that organization's Members page.",
		searchFilters: "Search Filters",
		searchFiltersHint:
			"Find suspended records by name, code, contact, and role.",
		placeholderName: "Full name / org name",
		colCodeId: "Code / ID",
		placeholderCode: "Agency code, SSM, ID no.",
		colContact: "Contact",
		placeholderContact: "Email, phone, place",
		/** The Role column and the Role filter's own label — not a role NAME, which stays as stored. */
		role: "Role",
		filterByRole: "Filter by role",
		allRoles: "All Roles",
		/** Legacy-row role badge. The stored value stays "agency"; only this label moves. */
		roleAgency: "Agency",
		roleOutlet: "Outlet",
		/** Stays "PR" in both locales — the product's own term for the role, and what the DB stores. */
		rolePr: "PR",
		/**
		 * The two kinds added 10 Sep 2026. They describe PEOPLE, where the three
		 * above describe organisations and accounts — hence the wording: one names
		 * what was done TO a membership, the other what was done to an ACCOUNT.
		 */
		/*
		 * ⚠️ THE ROLE BADGE SAYS WHAT KIND OF RECORD THIS IS; THE STATUS BADGE
		 * SAYS WHAT HAPPENED TO IT.
		 *
		 * This used to read "Removed Member" for every non-active membership, so
		 * somebody still WAITING for an owner to answer, and somebody who had been
		 * DECLINED, both appeared to have been removed from a team they had never
		 * been on. Owner, 11 Sep 2026: the screen must show "decline by who which
		 * orgs, deactivate by who which orgs, removed member by who which orgs,
		 * pending waiting for who which orgs".
		 */
		roleRemovedMember: "Team member",
		/** Asked to join and nobody has answered — the org's Approvals queue. */
		statusAwaitingOrg: "Waiting · {org}",
		/** Asked and was turned down. NEVER a member of that organisation. */
		statusDeclinedByOrg: "Declined",
		roleDisabledAccount: "Deactivated Account",
		/** Removed, and working nowhere else on the platform. */
		statusRemoved: "Removed",
		/**
		 * Removed HERE and still active somewhere else — the distinction this
		 * screen exists to make. Without it the row reads as though the person had
		 * been shut out of the platform, which for a two-organisation operator is
		 * simply false.
		 */
		statusRemovedStillActive: "Removed · active elsewhere",
		/** `user.status` has three values; printing "Inactive" for a blocked account is a lie the column can avoid. */
		statusBlockedAccount: "Blocked",
		/** Goes to the organisation's own Members page, where a lane can be chosen. */
		openTeam: "Open team",
		sortBy: "Sort By",
		sortOrder: "Sort Order",
		colUpdated: "Updated",
		/**
		 * WHO switched the record off — the column beside "Updated", which only
		 * ever said WHEN. Deliberately not "Removed by": this one screen lists
		 * five kinds of record and only one of them was *removed* —
		 * organisations are suspended, accounts are deactivated — so the header
		 * has to be true of all five at once.
		 */
		colDeactivatedBy: "Deactivated by",
		/** The same slot on a DECLINED request — the applicant was never on the team, so nothing was deactivated. */
		declinedBy: "Declined by",
		/** Shown when `updated_by` names an account that no longer exists. */
		actorUnknown: "Unknown",
		/** A scheduler or an unauthenticated path, not a person. */
		actorSystem: "System",
		ascending: "Ascending",
		descending: "Descending",
		suspendedInactiveRecords: "Suspended & inactive records",
		suspendedInactiveHint:
			"Segmented by role. Click a row or View to open details.",
		refresh: "Refresh",
		legacyLoadFailed: "Failed to load legacy members",
		noSuspendedRecords: "No suspended records found.",
		reactivate: "Reactivate",
		view: "View",
		/** aria-label on a legacy row's view button. */
		viewNamed: "View {name}",
		showingRecords: "Showing {from} - {to} of {total} records",
		agencyReactivated: "Agency reactivated",
		agencyReactivateFailed: "Failed to reactivate agency",
		outletReactivated: "Outlet reactivated",
		outletReactivateFailed: "Failed to reactivate outlet",
	},
	adminBusiness: {
		/** Admin → Business → Current Plan: the PageHeader subtitle. */
		currentPlanSubtitle:
			"The plan each outlet and agency is on now — updated when a switch is approved.",
		currentViewHint:
			"The plan each outlet and agency is on now — one row per subscriber, updated when a switch is approved",
		historyViewHint:
			"Every subscription ever held — each row is one plan a subscriber was on, newest first",
		/** aria-label on the ledger search box. */
		searchOutletOrAgency: "Search outlet or agency",
		searchOutletOrAgencyPlaceholder: "Search outlet or agency...",
		/** View switch OPTION LABEL only — the stored value stays "current". */
		viewCurrentPlan: "Current plan",
		/** View switch OPTION LABEL only — the stored value stays "history". */
		viewFullHistory: "Full history",
		/** aria-label on the Current plan / Full history switch. */
		viewSwitchLabel: "Show current plans or full history",
		filterBySubscribedDate: "Filter by subscribed date",
		colSubscriber: "Subscriber",
		colRole: "Role",
		colPlan: "Plan",
		/** formatPrice emits no symbol, so this header is the only place the currency is named. */
		colAmount: "Amount (RM)",
		colBillingCycle: "Billing Cycle",
		colSubscribed: "Subscribed",
		loadingHistory: "Loading history...",
		historyLoadFailed: "Failed to load history",
		noSubscriptionsFound: "No subscriptions found",
		/** The one MemberSubscriptionStatus label with no counterpart in `subscription` — the other three reuse subscription.statusActive / statusCancelled / statusPastDue. */
		statusExpired: "Expired",
		showingSubscriptions: "Showing {from} - {to} of {total} subscriptions",
		noSubscriptionOnRecord: "No subscription on record",
		/** Spelled out rather than pluralised in a template — Chinese has no plural. */
		neverChargedOne:
			"{n} registered organisation has never been charged, so they have no row in the ledger above. They can still sign in — give them a plan to start billing.",
		neverChargedMany:
			"{n} registered organisations have never been charged, so they have no row in the ledger above. They can still sign in — give them a plan to start billing.",
		notSubscribed: "Not subscribed",
		/** Admin → Business → Plan: the PageHeader subtitle. */
		planSubtitle: "Manage agency and outlet plans and billing cycles.",
		planCreated: "Plan created successfully",
		planUpdated: "Plan updated successfully",
		planCreateFailed: "Failed to create plan",
		planUpdateFailed: "Failed to update plan",
		/** Current Plan row action + its confirm button. The server's own sentence is shown on success or refusal; these are fallbacks. */
		cancelSubscription: "Cancel subscription",
		/** aria-label on the row action — names the subscriber so a screen reader knows which row. Starts with the visible label, so voice control ("click Cancel subscription") still finds it. */
		cancelSubscriptionFor: "Cancel subscription — {name}",
		cancelSubscriptionTitle: "Cancel this subscription?",
		cancelSubscriptionConfirm:
			"{name} stops being on {plan} from today. The row stays in the history as Cancelled. An organisation's only plan cannot be ended — move it onto another plan instead.",
		/** The dismiss button — never plain "Cancel" beside "Cancel subscription". */
		keepSubscription: "Keep subscription",
		subscriptionCancelled: "Subscription cancelled",
		cancelSubscriptionFailed: "Could not cancel the subscription",
	},
	adminService: {
		// Outcomes for resolving a PR money dispute. It used to run its side
		// effects through onSettled, so a FAILED resolve still cleared the
		// resolution note that had just been typed, and said nothing.
		disputeAccepted: "Dispute accepted",
		disputeRejected: "Dispute rejected",
		couldNotResolveDispute: "Could not resolve this dispute — try again",
		/** Shared: the Role column / field on Jobs and Plan Payment. */
		role: "Role",
		/** Rendered role label for a stored `agency` initiator / subscriber. "PR" and "Outlet" come from `table`. */
		agency: "Agency",
		/** Column head; the "(RM)" unit is composed at the call site, never baked in. */
		colAmount: "Amount",
		/** Shared by the Jobs pending-review view and the PV / receipt pending state. */
		pendingReview: "Pending review",
		jobsTitle: "Jobs & Special Services",
		jobsSubtitle:
			"Browse orders and agency jobs. Click a row to open the editor and update details or status. Use the filters to narrow by source, category, or status.",
		agencyJobPostings: "Agency job postings",
		agencyJobPostingsHint:
			"Agency-submitted posts awaiting admin approve or decline",
		allOrders: "All orders",
		allOrdersHint: "Outlet orders and agency jobs — status and assignment",
		viewMode: "View mode",
		searchServiceId: "Search special service ID",
		searchServiceIdPlaceholder: "Search special service ID…",
		allCategories: "All Categories",
		filterByCategory: "Filter by category",
		filterByScheduledDate: "Filter by scheduled date",
		filterByRequestedDate: "Filter by requested date",
		/** Column head, date-picker empty label and form label — one word for one fact. */
		scheduledFor: "Scheduled for",
		selectDate: "Select date",
		requestedTime: "Requested time",
		colServiceId: "Special Service ID",
		colTitle: "Title",
		colCategory: "Category",
		colDescription: "Description",
		colBudget: "Budget",
		colThirdParty: "Third Party",
		sortedNewestFirst:
			"Sorted by requested time, newest first — click for oldest first",
		sortedOldestFirst:
			"Sorted by requested time, oldest first — click for newest first",
		failedToLoad: "Failed to load",
		noPendingJobs: "No job postings pending review",
		noServicesFound: "No special services found",
		/** aria-label on the per-row edit button. */
		editNamed: "Edit {title}",
		showingJobs: "Showing {from} - {to} of {total} jobs",
		showingOrders: "Showing {from} - {to} of {total} orders",
		editOrder: "Edit order",
		editOrderHint:
			"Update the order details or status, then save your changes.",
		/** The role arrives already translated — it lands mid-label. */
		sourceNameLabel: "{role} name",
		roleNameLocked:
			"Role and requester name are set by whoever submitted the order and cannot be changed.",
		/** A whole label, not "Description" plus a glued suffix. */
		descriptionRequiredForOthers: "Description (required for “Others”)",
		descriptionPlaceholder: "PR / outlet note for this order…",
		thirdPartyOptional: "Third party (optional)",
		thirdPartyPlaceholder: "Who's supporting this — vendor or partner name…",
		thirdPartyHint:
			"Who you found to support this category. Leave blank if none yet.",
		titleRequired: "Title is required",
		budgetInvalid: "Enter a valid non-negative budget",
		statusUpdated: "Status updated",
		statusUpdateFailed: "Failed to update status",
		jobApproved: "Job posting approved",
		jobApproveFailed: "Failed to approve job",
		jobDeclined: "Job posting declined",
		jobDeclineFailed: "Failed to decline job",
		orderUpdated: "Order updated",
		orderUpdateFailed: "Failed to update order",
		/** Label for the stored `transportation` category; the record key never changes. */
		catTransportation: "Transportation",
		catDelivery: "Deliveries",
		catWardrobe: "Wardrobe & styling",
		catMakeup: "Makeup & grooming",
		catVipEscort: "VIP escort",
		catUniform: "Uniform & documents",
		catEmergencyCover: "Emergency cover",
		catTraining: "Training top-up",
		/** The service CATEGORY "others" — a different fact from `money.others`, same word. */
		catOthers: "Others",
		pvSubtitle:
			"Weekly payment vouchers issued by agencies to their PRs. Click a row to view the voucher and its line items.",
		vouchers: "Vouchers",
		pvReadOnlyHint:
			"Read-only view of every voucher persisted on the platform.",
		searchPrName: "Search PR name",
		searchPrNamePlaceholder: "e.g. Ali",
		/** One box: the voucher number OR the PR name. */
		searchVoucherOrPr: "Search PV no. or PR name",
		searchVoucherOrPrPlaceholder: "e.g. PV-000004 or Ali",
		issuedFrom: "Issued from",
		issuedTo: "Issued to",
		/** Admin's own wording for the stored `sent` PV state; the agency portal words it "Pending PR Review". */
		pvSent: "Sent",
		/** Admin's own wording for the stored `signed` PV state; the agency portal words it "To pay". */
		pvSigned: "Signed",
		colPrName: "PR name",
		/** Column head over the voucher number with its agency under it — numbering is per agency. */
		colVoucher: "Voucher",
		/** Column head over the agency's and the PR's signing times. */
		colSigned: "Signed",
		colCycle: "Cycle",
		issued: "Issued",
		pvLoadFailed: "Failed to load vouchers. Try again.",
		noVouchersFound: "No vouchers found.",
		/** Chinese has no plural — two keys rather than an appended "s". */
		voucherCountOne: "{n} voucher",
		voucherCountMany: "{n} vouchers",
		pvDetailLoadFailed: "Failed to load voucher.",
		/** Fallback subtitle when a voucher has no cycle. */
		paymentVoucher: "Payment voucher",
		due: "Due",
		weekStart: "Week start",
		weekEnd: "Week end",
		prIc: "PR IC",
		financeHead: "Finance head",
		bankRef: "Bank ref",
		paidAt: "Paid at",
		lineItems: "Line items",
		colQty: "Qty",
		noLineItems: "No line items.",
		/** Singular on this page; same Chinese as `payroll.deductions`. */
		deduction: "Deduction",
		legacyDisputeNote: "Dispute note on the voucher record",
		noteLabel: "Note:",
		/** Receipt source `checkin` — sealed by check-out, not entered by anyone. */
		autoSealed: "Auto-sealed",
		receiptEvidence: "Receipt evidence",
		noReceiptEvidence:
			"No receipts are attached to this voucher — any commission lines here are not backed by a scanned or self-logged receipt.",
		reviewedAt: "Reviewed: {when}",
		reviewedAtBy: "Reviewed: {when} by {name}",
		openFullSize: "Open full size",
		proofForReceipt: "Proof for receipt {no}",
		disputes: "Disputes",
		disputeEscalationHint:
			"Resolving here is an escalation path for when the agency has not acted. It records the decision and tells the PR; it does not change the voucher's amounts.",
		/** Badge for the stored outcome `accepted`; the value itself is untouched. */
		resolvedAccepted: "Resolved · accepted",
		resolvedRejected: "Resolved · rejected",
		resolvedWithdrawn: "Resolved · withdrawn",
		proofForDispute: "Proof for the {component} dispute on {date}",
		disputeNotePlaceholder: "Why this was accepted or rejected…",
		tellPrWhyRejected: "Tell the PR why this was rejected.",
		accept: "Accept",
		planPaymentSubtitle:
			"What each outlet and agency owes InnocenZ for its plan, period by period. Agencies are billed weekly (Sun–Sat), outlets monthly. Every period opens Unpaid until you mark it paid.",
		billingPeriods: "Billing periods",
		/** First half of a sentence broken by an inline link to Plan Change; the link text is `admin.navPlanChange`. */
		billingPeriodsHintBefore:
			"One row per period each subscriber is charged for — agencies weekly (Sun–Sat), outlets monthly from the day they subscribed. Generated from the subscription itself, so this is what was BILLED, not what was asked for; the switches behind it live on ",
		/** Second half, after the Plan Change link. */
		billingPeriodsHintAfter:
			". Every period opens Unpaid until you mark it paid.",
		searchOutletOrAgency: "Search outlet or agency",
		searchOutletOrAgencyPlaceholder: "Search outlet or agency...",
		refreshPeriods: "Refresh periods",
		paymentStatusUpdated: "Payment status updated",
		paymentStatusUpdateFailed: "Failed to update payment status",
		ledgerUpToDate: "Ledger up to date",
		ledgerRefreshFailed: "Failed to refresh the ledger",
		colWho: "Who",
		colPlan: "Billed under",
		colBillingPeriod: "Billing period",
		colPaidOn: "Paid on",
		noBillingPeriods: "No billing periods match this filter.",
		markPaid: "Mark paid",
		markUnpaid: "Mark unpaid",
		/**
		 * The subscription side had no equivalent of `payment_voucher.bank_ref`,
		 * so a period was marked paid and the reference lived in someone's
		 * memory. Asked for at the moment the admin actually knows it.
		 */
		paymentReference: "Bank reference",
		paymentReferenceHint:
			"Optional — so this period can be matched to a statement",
		paymentReferencePlaceholder: "e.g. MBB-20260827-0001",
		confirmPayment: "Confirm payment",
		/*
		 * VOID — take back an UNPAID bill raised in error (owner, 29 Sep 2026:
		 * "Add Void"). The confirmation is the server's own sentence; these are
		 * the button, the form and the fallbacks.
		 */
		voidInvoice: "Void",
		voidInvoiceConfirm: "Void invoice",
		voidReason: "Reason for voiding",
		voidReasonPlaceholder: "Why is this bill being voided?",
		voidReasonHint:
			"Only an unpaid bill with no payment in progress can be voided. It stops counting as owed, and the bill and this reason stay on record.",
		voidFailed: "Could not void this bill",
		/** A voided row's reason, read back off its note. */
		voidedReason: "Voided: {reason}",
		/*
		 * REFUNDS DUE — the red card at the top of Plan Payment. Money that landed
		 * on a voided or already-paid bill settles nothing and is owed back; the
		 * server records it and this is where an admin finally sees it.
		 */
		refundsDueTitleOne: "1 payment needs a refund",
		refundsDueTitleMany: "{n} payments need a refund",
		refundsDueHint:
			"Money arrived for a bill that was voided or already paid, so it settled nothing and is owed back to the organisation. Open a line to see the payment.",
		refundReasonVoided: "Paid for a voided bill",
		refundReasonPaidTwice: "Paid twice",
		/** A failed READ — never shown as "nothing owed". */
		refundsDueLoadFailed: "Could not check for payments owed back",
		/** The line's button, and the dialog it opens. */
		markRefunded: "Mark refunded",
		/** Dialog title, and the line button's accessible name. */
		markRefundedTitle: "Mark {invoice} refunded",
		markRefundedIntro:
			"Record that {amount} went back to {org}. The payment stays on record as Refunded, beside why it was owed; the bill itself does not change.",
		refundReference: "Refund reference",
		refundReferenceHint:
			"The bank or gateway reference of the money sent back — up to {max} characters. It is kept beside the payment's own reference.",
		refundReferencePlaceholder: "e.g. MBB-20260930-0001",
		/** Shown instead of truncating a pasted reference the server would refuse. */
		refundReferenceTooLong: "Too long — {n} of {max} characters",
		confirmRefunded: "Confirm refund",
		/** Only when the server gave no sentence of its own. */
		markRefundedFailed: "Could not mark this payment refunded",
		markedRefunded: "Marked refunded",
		/**
		 * The line button's accessible name. It STARTS with the visible
		 * "Mark refunded" so a voice user saying what they see finds it
		 * (WCAG 2.5.3), then names which bill.
		 */
		markRefundedFor: "Mark refunded — {invoice}",
		/*
		 * The server's own sentences (refund-message.ts), word for word — English
		 * reads exactly as sent; `localiseRefundMessage` maps each to its key.
		 */
		serverRefunded:
			"{invoice}: {amount} marked refunded — reference {reference}",
		serverRefundAlreadyDone: "This payment is already marked refunded",
		serverRefundNotOwed:
			"Only a payment owed back can be marked refunded — this one did not land on a voided or already-paid bill",
		serverRefundReferenceMissing:
			"Enter the refund reference — the bank or gateway reference of the money sent back",
		serverRefundReferenceTooLong:
			"The refund reference is too long — {max} characters at most",
		serverRefundNoRoom:
			"That refund reference is too long to keep beside this payment's own reference — use a shorter one",
		/** The server's plain "Not Found" on this action — the payment is gone. */
		serverRefundPaymentGone: "This payment no longer exists",

		/** The detail panel behind a Plan Payment row. */
		paymentPanelIntro:
			"What this period costs, how the subscriber pays, and every attempt made against it.",
		subscriptionDetails: "Subscription details",
		/**
		 * "Plan" was wrong here: an add-on invoice printed "Plan: POS Integration"
		 * and read as though the venue had no plan at all.
		 */
		thisInvoiceFor: "This invoice is for",
		allBillingLanes: "Currently subscribed to",
		allBillingLanesHint:
			"What this organisation is on TODAY. A plan and each add-on are billed separately, so each opens its own invoice — and a period in Billing history below may have been billed under a plan they have since left.",
		thisPeriodBadge: "This invoice",
		/**
		 * The drawer's own history block. "Subscription details" above it describes
		 * ONE period; a venue on a plan plus the POS add-on opens two invoices for
		 * the same month, so without this the panel looks like one has gone missing.
		 */
		billingHistory: "Billing history",
		/**
		 * Shown only while the history list is filtered. Without it a filtered list
		 * is indistinguishable from a short one, and a reader concludes periods are
		 * missing from the ledger.
		 */
		showingFilteredPeriods: "Showing {n} of {total} periods · show all",
		/**
		 * The sibling invoice for the same window. A venue on a plan plus the POS
		 * add-on is billed on two lanes for one month, and a panel describing only
		 * the row that was clicked reads as though the other does not exist.
		 */
		alsoThisPeriod: "Also this period",
		totalThisPeriod: "Total this period",
		totalPerCycle: "Total per cycle",
		planLabel: "Plan",
		billingCycleLabel: "Billing cycle",
		billingPeriodLabel: "Billing period",
		amountLabel: "Amount",
		statusLabel: "Status",
		paidOnLabel: "Paid on",
		openFullRecord: "Open full record",
		noMethodOnFile:
			"No payment method on file — this subscriber has never saved one.",
		defaultMethod: "Default",
		mandatePendingShort: "Bank approval pending",
		paymentAttempts: "Payment attempts",
		noAttemptsYet:
			"No attempt recorded yet. Marking this period paid records the first one.",
		recordedBy: "Recorded by",
		/** A READ failure. Distinct from paymentStatusUpdateFailed, which is a WRITE. */
		paymentDetailLoadFailed: "Could not load this payment record",
		actorSystem: "System",
		attemptInitiated: "Started",
		attemptPending: "Awaiting the bank",
		attemptSucceeded: "Settled",
		attemptFailed: "Declined",
		attemptRefunded: "Refunded",
		/** A pending attempt whose money arrived on a voided or already-paid bill. */
		attemptRefundDue: "Refund due",
		attemptVoided: "Withdrawn",
		showingBillingPeriods: "Showing {from} - {to} of {total} billing periods",
		/**
		 * The Plan Payment list counts ORGS now, not periods — it shows one row per
		 * outlet/agency with its periods nested under it, so the old wording would
		 * report a smaller number than the page holds.
		 */
		showingSubscribers: "Showing {from} - {to} of {total} outlets & agencies",
		/** The chevron on an org's row. The row itself opens the detail panel. */
		expandPeriods: "Show billing periods",
		collapsePeriods: "Hide billing periods",
		/** Summary cells on an org's row, standing in for one period's detail. */
		periodsCount: "{n} periods",
		unpaidOfTotal: "{unpaid} of {total} unpaid",
		paidCount: "{n} paid",
	},
	agencyPending: {
		// CUT-LOSS OUTCOMES. Approve and Reject were `void liveCutlost.decide(...)`
		// over a `mutateAsync`, so a refusal became an unhandled promise rejection
		// and the queue did not refetch — indistinguishable from the click not
		// registering, on a decision that SEALS a pro-rated wage on every named PR.
		// The server's own sentence still wins; these are the fallbacks.
		cutlostApproved: "Cut-loss approved.",
		cutlostRejected: "Cut-loss rejected.",
		couldNotDecideCutlost: "Could not record that decision — try again",
		couldNotRaiseCutlost: "Could not send this cut-loss request — try again",
		cutlostRaised: "Cut-loss request sent to the agency.",
		/**
		 * The half-applied case, and why it needs a sentence of its own: the API
		 * REPORTS a stale assignment rather than throwing, precisely so one bad row
		 * cannot leave an approved plan half-applied — but nothing rendered that
		 * report, so the plan was half-applied silently anyway.
		 */
		cutlostPartlyApplied:
			"{n} of the named PRs could not be released — their shift row was already closed. Check the roster.",
		/**
		 * Prefix before the applicant's IC name, beside their floor nickname.
		 *
		 * Says "IC Name", not "Legal": the owner read the old label and could not
		 * tell what it was claiming — "Legal" reads as a STATUS (is this person
		 * legal?) rather than as the label of the name after it. This is the name
		 * on the IC, the thing an approver checks the document against, and the
		 * key just below already renders the number itself as "IC". The row is
		 * hidden entirely when the IC name matches the working name, so it only
		 * ever appears when the two genuinely differ.
		 */
		legal: "IC Name",
		/** Label in front of an IC number — and the owner-invite sheet's IC field. */
		icNumber: "IC",
		/** Pill on a sign-up the agency owner started, rather than the PR. */
		ownerInvite: "Owner invite",
		/** Comcard tab sub-label when there is no photo comcard, only the 3D silhouette. */
		comcard3dPreview: "3D preview",
		/** History line on a decided JOIN request. Names the RELATIONSHIP, not a
		 * membership: an approved PR is under this agency, never on its team. */
		joinApprovedDetail: "Approved — now a PR under this agency",
		/** History line on a decided LEAVE request. Longer than approvals.departureApproved, which is the list badge. */
		departureApprovedDetail: "Departure approved — no longer under this agency",
		/** History line on a refused LEAVE request. */
		departureRejectedDetail: "Departure rejected — still under this agency",
		/** Accessible name on the zoom button wrapping a document photo. */
		enlargeNamed: "Enlarge {name}",
		/** Alt text and accessible name for one portfolio photo cell. */
		portfolioSlot: "Portfolio {n}",
		/** When the outlet raised a cutlost request. The date itself is formatted upstream. */
		requestedAt: "Requested {date}",
		/** Word in front of a cutlost request's estimated saving. The RM and the number stay in code. */
		saves: "Saves",
		/** What approving a cutlost request does to the PRs it names. */
		releaseOnApprove:
			"On approve: paid for hours worked plus commissions. Sent home unless you reassign them to another outlet.",
		/** Sub-line on an agency-link request. The requested-at date is appended after a separator. */
		wantsToLinkTo: "Wants to link to {agency}",
		/** Pill naming what kind of request the detail pane is showing. */
		agencyLinkRequest: "Agency-link request",
		/** Primary action on an agency-link request — not a plain Approve, because it ties a PR to the agency. */
		approveLink: "Approve link",
		askingToJoin: "{name} is asking to join {agency}.",
		approveToAddRoster:
			"Approve to add them to your roster — they can then be scheduled like any tied PR.",
		/** Pill on the MC / leave detail pane. */
		mcLeaveRequest: "MC / leave request",
		/** Says WHAT approving an MC does, so it cannot be read as approving the shift. */
		approveExcuseShift: "Approve · excuse shift",
		noMcPhotoAttached:
			"No photo attached — this request predates the MC-photo rule.",
		/** Alt text for one MC photo in the strip. */
		mcDocumentNumbered: "MC document {n} from {name}",
		/** Alt text for the MC photo opened in the lightbox. */
		mcDocumentFrom: "MC document from {name}",
		leaveDecisionNote:
			"Approving excuses the PR with no penalty and leaves the shift short — it goes to the roster's backfill worklist. Rejecting puts the PR back on the shift.",
		/*
		 * ⚠️ NOT Finance — and deliberately names no role at all now.
		 *
		 * This renders when `approvePrSignups` (= `approvals:update`) is missing.
		 * Finance holds NO `approvals` grant, so the nav item is filtered out and
		 * they never reach this page; the only lane that does is the DIRECTOR,
		 * who holds `approvals:read`. The message named the one role that cannot
		 * see it and mislabelled the one that can.
		 *
		 * Role-neutral so it stays true if the grants move again — the sentence
		 * describes what the reader may do, which is the thing they need.
		 */
		financeCannotApprove:
			"You can view sign-up requests, but only an owner or guarantor can approve them.",
		loadingLeaveRequests: "Loading MC / leave requests…",
		noCutlostRequests: "No cutlost requests",
		selectLeaveToReview: "Select an MC / leave request to review",
		selectCutlostToReview: "Select a cutlost request to review",
		/*
		 * ⚠️ NOTHING IS SENT. `POST /pr` adds the PR to the roster as an account
		 * with no password and messages nobody; the PR claims it by signing up in
		 * the PR app with the SAME mobile number (a verified WhatsApp code on that
		 * number claims the stub). This used to promise "invite sent to complete
		 * profile" — an invite no code path has ever sent.
		 */
		addPrHint:
			"Adds them to your roster now. Nothing is sent to the PR — they get their own login by signing up in the PR app with this mobile number.",
		addToRoster: "Add to roster",
		/** The button while POST /pr is in flight. */
		addingToRoster: "Adding…",
		/** POST /pr accepted — the sheet closes on this, and only on this. */
		prInvited: "PR added to your roster.",
		/** POST /pr refused with no sentence of its own. */
		couldNotInvitePr: "Could not add this PR — try again",
		/** A join/departure decision refused with no sentence of its own. */
		couldNotSaveDecision: "Could not save the decision — try again",
		/*
		 * The SERVER's own join / departure decision sentences (backend
		 * agency/join-decision.ts), re-worded at the render by
		 * pr-decision-copy.ts. English matches the server word for word.
		 */
		srvJoinApproved: "Request approved — they are on your roster now.",
		srvJoinDeclined: "Request declined — they were not added to your roster.",
		srvDepartureApproved:
			"Departure approved — they are no longer on your roster.",
		srvDepartureDeclined:
			"Departure declined — they stay on your roster, and your reason was sent to them.",
		srvAlreadyApproved:
			"Already approved — they are on your roster. Nothing changed.",
		srvDepartureAlreadyDeclined:
			"Their departure was already declined — they stay on your roster. Nothing changed.",
		srvApprovedCannotDecline:
			"This request was already approved and they are on your roster, so it can no longer be declined. Nothing changed.",
		srvAlreadyDeclined: "Already declined. Nothing changed.",
		srvDeclinedCannotApprove:
			"This request was already declined, so it can no longer be approved — they can apply again, and the new request will appear here. Nothing changed.",
		srvDepartureAlreadyApproved:
			"Their departure was already approved — they are no longer on your roster. Nothing changed.",
		srvDepartureApprovedCannotDecline:
			"Their departure was already approved, so it can no longer be declined. Nothing changed.",
		srvDecisionChanged:
			"This request changed while you were deciding it — reload the page to see it now. Nothing changed.",
		srvDepartureReasonRequired:
			"A reason is required to reject a departure — it is sent to the PR.",
	},
	/**
	 * Flow 2 — the agency's payout runs (agency pays PR). Not to be confused with
	 * `payroll`, which is the voucher itself, or with the subscription strings,
	 * which are flow 1 (an org pays InnocenZ).
	 */
	payouts: {
		// OUTCOMES. Cancel, Mark-submitted, Settle and Export used to say nothing
		// at all — not on success, not on refusal. The server's OWN sentence is
		// what gets shown, because these endpoints answer with COUNTS ("Run
		// cancelled — 12 voucher(s) released", "Settled 57 line(s); 57 voucher(s)
		// marked paid") and that number is the fact the agency needs: a settle
		// that matched 3 lines of 59 reads exactly like a complete one once the
		// sentence is dropped. These are the fallbacks for when it sends none.
		runCancelled: "Run cancelled.",
		runSubmitted: "Run marked as submitted to the bank.",
		settlementRecorded: "Settlement recorded.",
		responseImported: "Bank response imported.",
		/** The export is a blob download, so there is no server sentence to show. */
		fileDownloaded:
			"Bank file downloaded — this run is now marked as sent to the bank.",
		couldNotCancelRun: "Could not cancel this run — try again",
		couldNotMarkSubmitted: "Could not mark this run as submitted — try again",
		couldNotSettle: "Could not record that settlement — try again",
		couldNotDownloadFile: "Could not download the bank file — try again",
		couldNotReadFile: "Could not read that file.",
		chooseWeek: "Pay a week",
		loading: "Loading…",
		noneSigned:
			"Nothing signed for this week yet — a PR must counter-sign before they can be paid.",
		ready: "ready",
		blocked: "blocked",
		alreadyInRun: "already in a run",
		inRun: "In a run",
		noBankDetails: "No bank details",
		blockedHint:
			"Signed off but no bank details, so they cannot be included. Ask them to add their bank in the app.",
		createRun: "Create payout run",
		creating: "Creating…",
		cannotCreate: "Cannot create this run",
		runs: "Payout runs",
		noRuns: "No payout runs yet.",
		downloadFile: "Download bank file",
		downloadHint:
			"Downloading marks this run as sent. Upload the file in your own bank, then record what the bank reported.",
		markSubmitted: "Mark as submitted to bank",
		cancelRun: "Cancel run",
		pasteResponse: "Paste the bank's response file here",
		importResponse: "Import response",
		markPaid: "Paid",
		markFailed: "Failed",
		bankRefPlaceholder: "Bank reference (optional)",
		statusDraft: "Draft",
		statusExported: "Sent to bank",
		statusSubmitted: "Submitted",
		statusSettled: "Settled",
		statusCancelled: "Cancelled",
		itemPending: "Pending",
		itemSent: "Sent",
		itemPaid: "Paid",
		itemFailed: "Failed",
		itemReturned: "Returned",
		itemCancelled: "Cancelled",
	},
	agencyPv: {
		/**
		 * Split into title / what is wrong / what to do, to match the notice
		 * standing beside it. Still THREE WHOLE STRINGS, never a template the code
		 * splices "s"/"is"/"are" into — Chinese has no plural and no verb
		 * agreement, so a sentence stitched out of English inflections cannot be
		 * translated at all.
		 */
		overdueTitle: "Overdue",
		overdueUnsignedHint: "A PR cannot sign a voucher that was never sent.",
		overdueUnsignedAction:
			"Review each day, then send it to their Payment screen to e-sign.",
		/** The week a BACKEND voucher itself covers, printed beside the tab's own week. */
		weekWorked: "Week worked",
		/** Chip on the most recently issued voucher in the list. */
		latest: "Latest",
		/**
		 * The voucher date on a card NOT yet sent to the PR. It is the day the
		 * voucher was raised, and "Issued" before the send read as if the PR had it.
		 */
		raisedOn: "Raised",
		prIdLabel: "PR ID",
		/** Short form on a receipt row where the full "Commission logged" will not fit. */
		commissionShort: "Comm",
		verifySelfLog: "Verify self-log",
		/** PV workflow rail steps. Keyed by PV_WORKFLOW_STEPS' own step key; "finance" reuses payroll.financeSign. */
		stepRaisePv: "Raise PV",
		stepSentToPr: "Sent to PR",
		stepPrSigned: "PR signed",
		stepPaid: "Paid (Fri cron)",
		/** Dual-sign order markers — "1st · Finance Head:" / "2nd · PR (…):". */
		signerFirst: "1st",
		signerSecond: "2nd",
		/** Mid-line, after the signer's name: a signature not yet given. NOT the receipts.pending review state. */
		pendingSignature: "pending",
		/** The ✓ stays in the JSX. */
		eSignOnFile: "e-sign on file",
		awaitingManualSign: "awaiting manual sign",
		/** The 1st-signer line, signed. {name} is the signer (or their capacity), {when} the stamp. */
		agencySignedBy: "Agency — signed by {name} · {when}",
		/** The 1st-signer line on an unsigned voucher still on the rail. */
		agencyWaitingToSign: "Agency — waiting for the owner or finance to sign",
		/** The 1st-signer line on a signed/paid voucher that carries no agency signature (sent before that was required). */
		agencyNoSignatureOnRecord: "Agency — no agency signature on record",
		/** Stands in for a signer's name when the record holds only an email or a key and no capacity. */
		agencySignatory: "Agency signatory",
		/** The single row a voucher shows before its line items arrive. */
		weekTotalLinesLoading: "Week total — loading the line items…",
		weekTotalLinesFailed: "Week total — the line items could not be loaded",
		/** In place of the earnings split while the lines load / after they fail. */
		breakdownLinesLoading: "Loading this voucher's line items…",
		breakdownLinesFailed:
			"This voucher's line items could not be loaded, so its earnings cannot be split. The net paid below is the amount on record.",
		/** Under the PDF / Excel buttons while they wait for the lines. */
		downloadsWaitForLines:
			"PDF and Excel open once the line items have loaded.",
		/** Alt/label text on a rendered signature mark. */
		signatureOf: "{name} signature",
		/** When the PR raised the dispute — the date follows. */
		raised: "Raised",
		daysLeftToAdjust: "{n} day(s) left to adjust + re-send",
		/** The date follows. */
		prUpdated: "PR updated",
		loadingLetterhead: "Loading your agency's letterhead…",
		letterheadUnavailable:
			"Your agency's details could not be loaded, so this voucher cannot be printed yet. Reload or check your connection.",
		printLayoutNote:
			"PDF and Excel match the official voucher layout · duplicate payment blocked on send.",
		signingOpensWhenWeekCloses: "Signing opens when the week closes",
		/** Half one of a sentence that wraps a bold <b>{payroll.lastWeek}</b>; the tail follows it. */
		weekStillOpenBody:
			"This voucher is on the week still in progress ({cycle}), so its figures can still move. There is no final total to attest to yet. It appears under",
		weekStillOpenTail: "once the cycle closes, and signs from there.",
		signToAttest:
			"Sign to attest these figures. The PR counter-signs what you sign here, so it comes before the voucher is sent.",
		drawDifferentSignature: "Draw a different signature",
		signThisVoucher: "Sign this voucher",
		saveSignatureHint:
			"Save a signature in Settings to sign with one tap next time.",
		sendToPrForESign: "Send to PR for e-sign",
		signAboveFirst: "Sign above first — the PR counter-signs your signature.",
		/** Follows the send-gate reason and an em dash, which stay in the JSX. */
		approveInPayrollReceipts: "approve them in Payroll › Receipts.",
		/** Same position as the line above, for the overtime half of the gate. */
		decideInPayrollOvertime: "decide them in Payroll › Overtime.",
		/**
		 * Only shown when a failed voucher write carried NO message of its own — a
		 * dropped connection, a 502. Every real refusal from this endpoint names
		 * its own reason and that is what the toast says instead.
		 */
		voucherUpdateRefused:
			"That change did not go through — check your connection and try again.",
		resendToPr: "Re-send to PR",
		resolveDisputeAndReassign: "Resolve dispute & reassign",
		markPaidHint:
			"Marks this voucher paid and moves it to History. The paid date is stamped once and cannot be re-dated.",
		markAsPaid: "Mark as paid",
		/** {amount} arrives already formatted by formatRM — no currency is baked into the key. */
		recordedAsPaid: "{amount} recorded as paid",
		overriddenByAt: "Overridden by {by} · {at}",
		/** The button. payroll.overrideSignedPv is the sheet's own title and stays the shorter form. */
		overrideSignedPvAuditLogged: "Override signed PV (audit logged)",
		overrideExplainer:
			"Finance may override with a mandatory audit reason — PV re-opens for PR review. Both signatures come off: you sign the corrected voucher again before re-sending, and the PR counter-signs it again.",
		confirmOverride: "Confirm override",
		/**
		 * A PR-signed voucher the agency never signed (sent before the finance
		 * gate existed). Payment needs both signatures, so the pad comes first.
		 */
		signBeforePaying:
			"The agency never signed this voucher. Sign it to attest the figures the PR counter-signed, then record the payment.",
		/** Toast after an override — the server has just taken both signatures off. */
		voucherReopened: "Voucher re-opened — both signatures removed",
		/** Toast after the late agency signature on a PR-signed voucher. */
		voucherSignedCanPay: "Voucher signed — you can record the payment now",
		/** Screen-reader label on the Payroll voucher list's free-text search. */
		searchVouchers: "Search vouchers",
		/** Placeholder: what the search matches. "PV no." is the printed voucher number. */
		searchVouchersPlaceholder: "PV no., PR name, IC or outlet",
		/** Payroll header when the agency holds no active plan row — never a demo plan in its place. */
		noActivePlan: "No active plan",
	},
	agencyPrs: {
		/** Recent-penalties band summary, backend evaluation. `amount` arrives as "RM 120" from the call site — currency never lives in the dictionary. */
		penaltyBreachOne: "{n} breach · {amount} total",
		penaltyBreachMany: "{n} breaches · {amount} total",
		/** Same band on a DEMO session, which counts PRs rather than breaches. */
		penaltyPrOne: "{n} PR · {amount} total",
		penaltyPrMany: "{n} PRs · {amount} total",
		penaltyRecorded: "recorded as owed — see Payroll & PV",
		penaltyNotRecorded: "not recorded yet · record it on Payroll & PV",
		penaltyRulesLoadFailed:
			"Could not load penalty rules — the agency penalty-rules endpoint failed.",
		starsAvg: "{stars} ★ avg",
		/** Section heading only. The comcard ARTWORK stays English in every locale. */
		comcard3d: "3D Comcard",
		editable: "Editable",
		ageFollowsIc:
			"Age follows the PR's IC — it updates from their identity, not here.",
		suspendedShiftsPaused: "Suspended — shifts paused",
		warnBelowAverage:
			"Warn · average {stars}★ is below {threshold}★ — monitor performance",
		autoFlagConsiderSuspend:
			"Auto-flag · {n} consecutive shifts below {stars}★ — consider suspend",
		tiedDetachNeedsAdmin:
			"Tied {duration} · detach requires InnocenZ admin approval",
		detachRequestWaiting:
			"Detach request sent {date} — waiting for the InnocenZ admin",
		tiedMonths: "{n} mo",
		tiedYears: "{n} yr",
		lastNofM: "Last {n} of {total}",
		/** Outcome pill on a past shift. The RECORD KEY is the stored assignment status; only this word changes. */
		outcomeCancelled: "Cancelled",
		outcomeLeave: "Leave",
		outcomeLeavePending: "Leave pending",
		fromDate: "From {date}",
		ratingCountOne: "{n} rating",
		ratingCountMany: "{n} ratings",
		saveProfile: "Save profile",
		suspendNamed: "Suspend {name}?",
		suspendBody:
			"Pauses all shift offers and check-ins for this PR until you lift it. Pending roster slots may need reassigning.",
		confirmSuspend: "Confirm suspend",
		detachNamed: "Detach {name}?",
		requestDetachNamed: "Request detach for {name}?",
		detachTiedBody:
			"Tied for {duration} (under 1 year), so direct detach is blocked — submit a request for InnocenZ admin to review.",
		detachBody:
			"Detach removes this PR from your agency roster. They will no longer receive tied shifts or payroll from your agency.",
		submitAdminRequest: "Submit admin request",
		confirmDetach: "Confirm detach",
		/** One whole sentence: the two pay classes sit in a different order in Chinese, which the old <b>-glued fragments could not express. */
		payClassChangeBody:
			"{name} moves from {from} to {to} on {date}. Worked and booked shifts keep their original pay; new shifts use the new class.",
		payClassConflictOne:
			"{n} upcoming booked shift is not commission-only. Commission-only PRs cannot work it — review or reassign.",
		payClassConflictMany:
			"{n} upcoming booked shifts are not commission-only. Commission-only PRs cannot work them — review or reassign.",
		confirmChange: "Confirm change",
		outletRequestOne: "{n} outlet request",
		outletRequestMany: "{n} outlet requests",
		swapCountOne: "{n} swap",
		swapCountMany: "{n} swaps",
		releasedFrom: "{name} (from {outlet})",
		releasedFromAt: "{name} (from {outlet} @ {time})",
		releasedEarlyAssignHint:
			"{names}. Assign them to another outlet on the roster, or leave them sent home.",
		prAssignedSaved: "PR assigned — saved to the roster",
		pendingCount: "{n} pending",
		awaitingCoverageAccept: "Awaiting {name} to accept coverage offer",
		replacementDeclined: "{name} declined: “{reason}”",
		swapWantsToLeave:
			"{name} wants to leave {from} for {to} · {date} · {shift}. Pick a replacement for their current slot.",
		/**
		 * The reassign sheet lists open shifts on the SLOT's own date, and opens on
		 * past nights too — so "today" was wrong for every shift but tonight's.
		 * The date pill above it names the day.
		 */
		pickOpenShiftHoursPaid:
			"Pick an open shift that day at another outlet. Hours already worked at {outlet} stay paid.",
		/** `amount` is already formatted by formatRM at the call site. */
		suppliedEstimate: "{supplied}/{demand} supplied · est. {amount}",
		mustApproveBeforeChange: "{name} must approve before the outlet changes.",
		/** Suffix on a swap-target <option>. Leads with the dash because it is appended to the venue name and window. */
		swapTargetFull: "— full",
		swapTargetTierBlocked:
			"— no seat for this PR's tier ({staffed}/{quantity})",
		staffedOf: "{staffed} of {quantity} staffed",
		unassignExplain:
			"Unassign {name} — the assignment is deleted and the slot reopens. This undoes an assignment, it does not cancel the shift.",
		unassignConfirmBody:
			"{name} at {outlet} · {date} · {shift}. The assignment row is deleted and the slot reopens. This cannot be undone.",
		/** Demo penalty-breach heading, keyed on the stored PenaltyRuleId `minShiftsPerWeek`. Same wording evaluatePrPenalties hard-codes; only the display moves. */
		breachBelowMinShifts: "Below minimum shifts",
		/** Demo penalty-breach heading for the stored rule id `maxMcPerMonth`. */
		breachMcCapExceeded: "MC cap exceeded",
		/** Demo penalty-breach heading for the stored rule id `latePerWeek`. */
		breachLateTooOften: "Late too often",
	},
	/**
	 * Admin → Service → PR Detach (owner, 20 Nov 2026). An agency asks here to
	 * detach a PR it has had for less than a year; only the admin's Approve
	 * ends that membership. Every sentence the server answers with is shown as
	 * it was sent — these are the page's own words and fallbacks.
	 */
	prDetachAdmin: {
		pageDescription:
			"Agencies ask here to detach a PR they have had for less than a year. Approve takes the PR off that agency's roster; Decline keeps them on it. Either way the agency is told.",
		cardTitle: "Detach requests",
		cardHint: "Open a request to approve or decline it.",
		colPr: "PR",
		colAgency: "Agency",
		colNote: "Note",
		colStatus: "Status",
		colRequested: "Requested",
		colAction: "Action",
		empty: "No detach requests",
		failedToLoad: "Could not load the detach requests",
		sheetTitle: "Detach request",
		noNote: "No note from the agency",
		approveDetach: "Approve detach",
		decline: "Decline",
		approveConsequence:
			"Approve — {pr} leaves {agency}'s roster. Money already owed between them is not affected, and the agency can add the PR again later.",
		declineConsequence: "Decline — {pr} stays on {agency}'s roster.",
		answered: "This request has been answered.",
		toastApproved: "Detach approved.",
		toastDeclined: "Detach request declined.",
		toastFailed: "Could not answer this request — try again",
		filterWaiting: "Waiting",
		filterAll: "All",
		unknownPr: "PR",
	},
	adminRequests: {
		/** Admin → Service → Plan Request: the page header blurb. */
		pageDescription:
			"Two request kinds land here: outlets asking for an Integrate-with-POS quote, and agencies renegotiating the Custom (151+ PV) tier. Negotiate or change the estimate before Resolve — once resolved the price is final.",
		cardTitle: "Requests",
		cardHint:
			"Click a row to open the editor — who asked, for which plan, and the price you settled on",
		summaryOutletQuotes: "Outlet quotes",
		summaryAgencyQuotes: "Agency quotes",
		summaryTotalNegotiated: "Total negotiated",
		summaryResolvedWithPrice: "{n} resolved with a price",
		searchPlaceholder: "Search outlet or agency...",
		searchAria: "Search outlet or agency",
		filterByRequestedDate: "Filter by requested date",
		requestedDate: "Requested date",
		colWho: "Who",
		colRole: "Role",
		colRemarks: "Remarks",
		colFromPlan: "From plan",
		colToPlan: "To plan",
		colQuoted: "Quoted (RM)",
		/** Column head / detail row: the DATE the request was filed. */
		colRequestedAt: "Requested",
		colContact: "Contact",
		loadingRequests: "Loading requests…",
		failedToLoadRequests: "Failed to load requests",
		noRequestsFound: "No requests found",
		/** Sub-label under the to-plan: this plan is asked for, not yet in force. */
		requestedPill: "Requested",
		estimatePill: "Estimate",
		setBeforeResolve: "Set before resolve",
		showingRequests: "Showing {from} - {to} of {total} requests",
		statusContacted: "Contacted",
		statusResolved: "Resolved",
		statusDeclined: "Declined",
		/**
		 * An agency plan switch applied automatically by PV count.
		 *
		 * PV, not PR — `agency-tier.job` bands on
		 * `count(*) from payment_voucher where week_start = <previous complete
		 * week>`.
		 *
		 * The difference is narrower than it looks, and worth stating exactly:
		 * `payment_voucher_one_per_agency_pr_week` makes that ONE voucher per PR
		 * per week, so the count is the number of PRs who actually WORKED that
		 * week — never the roster. An agency holding 40 PRs of whom 8 worked
		 * bands at 8, and "PR count" invites precisely the opposite reading.
		 *
		 * These strings said "PR count" until 27 Aug 2026, which also put the
		 * admin portal at odds with the agency's own Subscription page ("chosen
		 * by the PVs you issue each payroll week") and with the rate card beside
		 * it, which is labelled in PV/week.
		 */
		statusDirect: "Direct",
		statusApproved: "Approved",
		/** The SUBSCRIBER took the request back before anyone answered — not the admin's "Declined". */
		statusWithdrawn: "Withdrawn",
		roleOutlet: "Outlet",
		roleAgency: "Agency",
		editRequest: "Edit request",
		editRequestHint:
			"Annotate remarks, set the quote where negotiable, and move the request forward.",
		/** {name} is the add-on / tier name and stays English. */
		arrangementEnds: "{name} (ends)",
		planStays: "Plan (stays)",
		planContinues: "Plan (continues)",
		tierReturnsTo: "Tier (returns to)",
		addOn: "Add-on",
		tier: "Tier",
		addonCancelling: "Add-on · cancelling",
		tierResetting: "Negotiated tier · resetting to the rate card",
		addonBilledOnTop: "Add-on · billed on top",
		tierReplacesPrice: "Negotiated tier · replaces the tier price",
		chargeStopsOnResolve: "Charge stops on resolve",
		previousPriceEnds: "Previous price RM {price} — ends",
		previousPriceRenegotiating: "Previous price RM {price} — negotiating again",
		beforeFromPlan: "Before · From plan",
		afterToPlan: "After · To plan",
		/** Shown where a tier has no list price because it was negotiated. */
		negotiated: "Negotiated",
		noPriceHint:
			"This request type carries no price — only outlet POS quotes and agency Custom renegotiations are negotiable.",
		addRemarks: "Add remarks…",
		neededToResolve: "Needed to resolve",
		quoteMissingWarn:
			"Resolve with this empty and the agency lands on a negotiated tier costing nothing.",
		/** {plan} is a plan name and stays English; {cycle} comes from t.subscription.billed*. */
		quoteAnchor: "{plan} is RM {price} {cycle} — Custom replaces it.",
		noQuoteNeeded:
			"No quote needed — the negotiated price ends on Resolve and the rate card takes over.",
		estimateHint: "Estimate — negotiate or change it before Resolve.",
		/** Second sentence of the quote hint; the space before it is added at the call site. */
		leaveEmptyUsesPlanPrice:
			"Leave empty to use the current plan price (RM {price}) on Resolve.",
		/**
		 * ⚠️ AGENCY CUSTOM ONLY. Custom IS the agency's tier, so the quote really
		 * does become its tier price. The outlet's POS add-on is billed BESIDE the
		 * plan and never replaces it — this line was shown for both, telling a
		 * venue on Enterprise that RM 99,999 was about to become "the agency's tier
		 * price": wrong on the role, and wrong on what the figure is.
		 */
		quoteBecomesTierPrice:
			"RM {price} becomes the agency's tier price when you Resolve.",
		/** The outlet's POS add-on: billed on top, so the plan is untouched. */
		quoteBecomesAddonPrice:
			"RM {price} becomes the POS add-on price when you Resolve — billed on top of the plan, which does not change.",
		resolvedPriceFinal: "Resolved — the price is final.",
		markContacted: "Mark contacted",
		cancelRequest: "Cancel request",
		resolve: "Resolve",
		/**
		 * NOT the same button as Resolve, and it read like it — same primary fill,
		 * in the bottom-right slot that means "main action". This one stores the
		 * remarks and the quote and leaves the request PENDING; Resolve applies the
		 * figure and settles it. The label now says which it is, so the difference
		 * survives being skimmed.
		 */
		saveChanges: "Save without resolving",
		/**
		 * The same footer button on a request that is ALREADY settled — applied,
		 * approved, declined or withdrawn. It only stores the remarks; "without
		 * resolving" there promised a choice that no longer exists.
		 */
		saveRemarks: "Save remarks",
		/** {plan} is a plan name and stays English. */
		toPlanReset: "Reset · {plan}",
		/**
		 * A venue dropping its add-on. Sits under a column headed "To plan", where
		 * "Cancel · Enterprise only" read as CANCEL ENTERPRISE — the opposite of
		 * what happens. The plan is the half that survives, so the label names the
		 * half that ends and says the plan continues.
		 */
		toPlanCancelOnly: "POS ends · stays on {plan}",
		/** Stands in for a plan name the lookup could not resolve, mid-sentence. */
		fallbackItsTier: "its tier",
		fallbackItsPlan: "its plan",
		fallbackTierNamed: "the tier it named",
		noteDeclinedExitAddon:
			"Cancelled — the venue keeps the POS add-on at the price already agreed.",
		noteDeclinedExitTier:
			"Cancelled — the agency stays on Custom at the price already agreed.",
		noteDeclinedJoinAddon:
			"Cancelled — no add-on was started. The venue pays its plan only.",
		noteDeclinedJoinTier:
			"Cancelled — no price was agreed. The agency stays on the tier it is on.",
		noteResolvedExitAddon:
			"Resolved — the POS add-on has ended. The venue pays its plan only.",
		noteResolvedExitTier:
			"Resolved — the Custom price has ended. The agency is on {plan} at the list price.",
		noteExitPendingAddon:
			"Cancellation requested — waiting for you. The venue keeps {plan} and the add-on charge stands until you resolve this.",
		noteExitPendingTier:
			"Cancellation requested — waiting for you. The agency stays on Custom at the agreed price until you resolve this, then moves to {plan}.",
		noteResolvedJoinAddon:
			"Resolved — billed on top of the venue's plan, which is unchanged.",
		noteResolvedJoinTier:
			"Resolved — this is the agency's tier price from now on.",
		notePendingJoinAddon:
			"Set the price, then Resolve. It is billed on top of the venue's plan — the plan does not change.",
		notePendingJoinTier:
			"Set the price, then Resolve. It becomes the agency's tier price — Custom has no list price to fall back on.",
		toastMarkedContacted: "Marked as contacted",
		toastMarkContactedFailed: "Failed to mark as contacted",
		toastResolved: "Request resolved",
		toastResolveFailed: "Failed to resolve request",
		toastCancelled: "Request cancelled",
		toastCancelFailed: "Failed to cancel request",
		toastUpdated: "Request updated",
		toastUpdateFailed: "Failed to update request",
		toastInvalidAmount: "Enter a valid non-negative amount",
		toastSetCustomPrice: "Set a Custom price before resolving",
		/** Admin → Service → Plan Change: the page header blurb. */
		planChangeDescription:
			"Plan-switch activity from outlets and agencies. Agency switches are applied automatically by PV count (Direct). Outlet switches wait as Pending — open a row to approve or decline; the price rides the from-plan until you approve, then follows the to-plan.",
		activityTitle: "Plan change activity",
		activityHintLatest:
			"One row per subscriber — the switch that still needs answering. Choose Full history for every previous change.",
		activityHintAll:
			"Every plan change ever filed — a subscriber appears once per switch, so the same outlet or agency repeats down the list. POS and Custom moves live on Plan Request.",
		/** Ends where the Current Plan link begins; the link closes the sentence. */
		billedRecordHint:
			"This is the log of switches ASKED FOR. For what each subscriber has actually been billed — the same record it sees on its own Subscription page — open",
		currentPlanFullHistoryLink: "Current Plan → Full history",
		viewLatestOnly: "Latest only",
		viewFullHistory: "Full history",
		filterBySwitchedDate: "Filter by switched date",
		switchedDate: "Switched date",
		colPrice: "Price (RM)",
		colSwitchedAt: "Switched at",
		/** What the org is on TODAY — the present, beside the switch the row records. */
		currentlyOn: "Currently on",
		/**
		 * Shown when today's plan is not the one this switch moved to. Either a
		 * later move superseded it (and landed on Plan Request, because it touched
		 * Custom), or this switch never reached the ledger at all.
		 */
		livePlanDiffers:
			"This is not the plan above — a later change superseded it, or this switch never reached the billing ledger. Plan Payment shows what is actually billed.",
		loadingPlanChanges: "Loading plan changes…",
		failedToLoadPlanChanges: "Failed to load plan changes",
		noPlanChangesFound: "No plan changes found",
		showingPlanChanges: "Showing {from} - {to} of {total} plan changes",
		priceNoteNegotiatedCustom: "Negotiated · Custom",
		priceNoteFromPlanStays: "From plan · stays",
		priceNoteFromPlanUntilApproved: "From plan · until approved",
		sheetHintDirect: "Agency switch — applied automatically by PV count.",
		sheetHintPending:
			"Outlet switch — review the before/after plans, then approve or decline.",
		sheetHintActioned: "Outlet switch — already actioned.",
		noteDirect:
			"Switched automatically by PV count — the price follows the to-plan.",
		notePendingApproval:
			"Reminder: the outlet keeps paying the from-plan price until you approve. After approval the price follows the to-plan.",
		noteApproved: "Approved — the price now follows the to-plan.",
		noteDeclinedPlanChange:
			"Declined — the outlet stays on the from-plan price.",
		/** The venue took the request back itself — nobody declined it. */
		noteWithdrawnPlanChange:
			"Withdrawn by the outlet — it stays on the from-plan price.",
		toastPlanChangeApproved: "Plan change approved",
		toastPlanChangeApproveFailed: "Failed to approve plan change",
		toastPlanChangeDeclined: "Plan change declined",
		toastPlanChangeDeclineFailed: "Failed to decline plan change",
		toastRemarksUpdated: "Remarks updated",
		toastRemarksUpdateFailed: "Failed to update remarks",
	},
	agencySpecial: {
		/** Header of the special-service filter card (hidden in the inline job-posting layout). */
		filterBookings: "Filter bookings",
		/** Result count pill: matched rows out of all rows. */
		countOfTotal: "{n} of {total}",
		/** Hint under the date picker; mirrors agencyMisc.dotsMarkRosterDays. */
		dotsMarkBookingDays: "Dots mark days with bookings.",
		/** Short form of the service-type filter label, used in the compact (phone) layout. */
		service: "Service",
		serviceType: "Service type",
		/** The empty service-type filter; the stored value stays "". */
		allServices: "All services",
		/** The "all" status option; the stored value stays "all". */
		allStatuses: "All statuses",
		/** Label for the stored status `pending_admin`; the record key never changes. */
		statusPendingAdmin: "Pending review",
		/** Label for the stored status `accepted`. */
		statusAccepted: "Accepted",
		/** Label for the stored status `rejected` — admin's refusal, distinct from a PR/outlet `declined`. */
		statusRejected: "Rejected",
		/** Label for the stored status `pending_agency`. */
		statusPendingAgency: "Pending agency",
		/** Label for the stored status `pending_pr`. */
		statusPendingPr: "Awaiting PR",
		/** Label for the stored status `pending_outlet`. */
		statusPendingOutlet: "Awaiting outlet",
		/** Label for the stored status `pending_both`. */
		statusPendingBoth: "Awaiting PR & outlet",
		/** Label for the stored status `confirmed`. */
		statusConfirmed: "Confirmed",
		/** Label for the stored status `declined`. */
		statusDeclined: "Declined",
		/** Label for the stored status `paid`. */
		statusPaid: "Paid",
		/** Micro-label above the job-posting composer. */
		newJob: "New job",
		/** Micro-label above the queue of jobs not yet posted. */
		queuedJobs: "Queued jobs",
		/** Queue count pill. Chinese has no plural — two keys rather than an appended "s". */
		jobCountOne: "{n} job",
		jobCountMany: "{n} jobs",
		addJob: "Add job",
		addAnotherJob: "Add another job",
		/** Composer heading while editing the nth queued job (1-based). */
		editJobN: "Edit job {n}",
		/** Submit button with an empty queue — no count to show. */
		postJobsForReview: "Post jobs for admin review",
		/** Submit button; {n} counts job × date, so it can exceed the queue length. */
		postJobCountOneForReview: "Post {n} job for admin review",
		postJobCountManyForReview: "Post {n} jobs for admin review",
		/** Micro-label above the agency's own posted jobs. */
		yourJobPostings: "Your job postings",
		/** Warn toast: a queued job has no outletId, so the server would file it against no venue. */
		chooseVenueForEveryJob: "Choose a venue for every job before submitting",
		jobPostingSubmitted: "Job posting submitted for admin review",
		jobPostingSubmitFailed: "Could not submit job posting — try again",
	},
	agencyGps: {
		/** Live GPS section hint when nobody is on duty. */
		noActivePrs: "No active PRs to track",
		locationsWhenOnDuty: "PR locations appear when someone is on duty today.",
		/** Live GPS header, one outlet. Chinese has no plural — same string as the Many form. */
		outletsWithinFenceOne: "{n} outlet · {inRange}/{total} within fence",
		outletsWithinFenceMany: "{n} outlets · {inRange}/{total} within fence",
		/** The row is estimated — no device fix sits behind it, so no distance may be printed. */
		noGpsRecorded: "No GPS recorded",
		estimated: "Estimated",
		/** The fix came from a coarse fallback source, not a real GPS reading — it can never count as in-fence. */
		fallback: "Fallback",
		zoomIn: "Zoom in",
		zoomOut: "Zoom out",
		resetZoom: "Reset zoom",
		/** Proof-photo thumbnail tooltip. */
		clickToZoom: "Click to zoom",
		/** The road-map's layer chip. A visible label, not the tile-layer id. */
		layerMap: "Map",
		dragMapHint: "Drag map · tap a pin or row",
		/** Tile attribution — provider names stay verbatim in both locales. */
		mapAttribution: "Map © OpenStreetMap · CARTO",
	},
	agencyBroadcast: {
		/** Sheet title, exactly one recipient. */
		titleOne: "Broadcast to 1 PR",
		/** Sheet title for 0 or 2+ recipients — Chinese has no plural, so this is a separate key rather than a trailing "s". */
		titleMany: "Broadcast to {n} PRs",
		hint: "Sends a free-text notice to their InnocenZ inbox. There is nothing to accept — post a shift if you need an answer.",
		/** Heading over the recipient chips. English is upper-case in the copy itself (no CSS uppercase on that element). */
		recipientsHeading: "RECIPIENTS",
		/** Collapses recipients past the sixth chip. */
		plusNMore: "+{n} more",
		/** The * marks the field required; kept inside the string so the label is one literal. */
		subjectLabel: "Subject *",
		messageLabel: "Message *",
		subjectPlaceholder: "e.g. Roster reminder",
		/** Placeholder only — the body the agency types is content and is never translated. */
		bodyPlaceholder: "Your message to selected PRs…",
		sendMessage: "Send message",
		/** Field error under Subject. */
		enterSubject: "Enter a subject",
		/** Field error under Message. */
		enterMessage: "Enter your message",
		/** Form-level alert when validation fails. */
		completeBeforeSending: "Complete subject and message before sending.",
		/** Fallback when the broadcast request fails with no server message. */
		couldNotSend: "Could not send — please retry",
		/** Thrown before the request when no agency is active; surfaced on the sheet, not the console. */
		noActiveAgency: "No active agency — sign in again and retry",
		/** Success toast, exactly one recipient. */
		sentToOne: "Message sent to 1 PR",
		/** Success toast for any count other than 1. `n` is the server's `sent`, not the selection size. */
		sentToMany: "Message sent to {n} PRs",
		/** Roster section heading over the backfill worklist. */
		backfillNeeded: "Backfill needed",
		backfillOpenSlotOne: "1 open slot",
		backfillOpenSlotMany: "{n} open slots",
		/** One backfill row's detail line. `reason` arrives already translated; `slot` and `name` are data. */
		backfillSlotLine:
			"{slot} · staffed {staffed}/{quantity} · {reason} — {name}",
		/** Rendered label for the stored status `leave_approved` — mid-sentence, hence lower case in English. */
		backfillReasonLeaveApproved: "leave approved",
		/** Rendered label for a released slot that was cancelled rather than excused. */
		backfillReasonCancelled: "cancelled",
		/** Eyebrow over the replacement sheet. Rendered through CSS uppercase, so no case is baked in. */
		backfillEyebrow: "Backfill · {date}",
		backfillMatching: "Matching free PRs…",
		backfillNoneFree:
			"No free PR available that night — every active PR already has a booking on {date}.",
		/** Heading over the ranked replacement candidates. */
		backfillFreeThatNight: "Free that night · {n}",
		/** Candidate subtitle. `tier` is the stored grade and passes through untranslated. */
		backfillTierWorkedHere: "{tier} · worked here {n}×",
		backfillTierNewToOutlet: "{tier} · new to this outlet",
	},
	agencyPvReview: {
		/** Section heading on the PV day-review panel. Same wording as `notifications.kindPvDayReviewPending`, which announces the same thing. */
		dayReview: "Day review",
		/** A day the agency has refused for now. The pill and the stamp line both use it; `holdAction` is the verb on the button. */
		held: "Held",
		/** Stamp line on a day nobody has decided yet. */
		notReviewed: "Not reviewed",
		/** Suffix on a day's stamp when the decision came from the bulk button rather than the day's own chip. */
		viaApproveAll: "approve-all",
		/** Pill on an undecided day. NOT `payroll.open`, which means a dispute still unresolved. */
		statusOpen: "Open",
		/** Pill on a day whose total moved after it was reviewed. */
		statusChanged: "Changed",
		/** {approved} and {now} arrive already formatted by the caller — no currency lives in this key. */
		staleWithApproved:
			"This day changed after review — signed off at {approved}, now {now}. The earlier decision no longer counts.",
		/** Same as staleWithApproved when no signed-off total was recorded. {now} arrives formatted. */
		staleWithoutApproved:
			"This day changed after it was reviewed — now {now}. The earlier decision no longer counts; review it again.",
		/** In front of the reason stored on a held day. */
		noteLabel: "Note:",
		holdNotePlaceholder:
			"Why is this day on hold? (optional, but the PR chases what it cannot see)",
		/** The button. `held` is the resulting state. */
		holdAction: "Hold",
		confirmHold: "Confirm hold",
		/** Clears this day's decision back to undecided. */
		clearDecision: "Clear",
		loadingDays: "Loading this week's days…",
		noDatedLines:
			"No dated lines on this voucher, so there is no day to review. It can be sent as it stands.",
		/** Per-day, deliberately: the gate reads each day's own status, never an aggregate. */
		approveEachDayHint:
			"Approve each day before this voucher goes to the PR. A held day blocks the send, including the Monday payout run.",
		approvingDayApprovesReceipts:
			"Approving a day also approves the receipts on that day. A receipt spanning two days waits until both are approved.",
		everyDayDecided: "Every day is decided — this voucher can be sent.",
		/** {reason} is built by use-agency-pv-day-review.ts and is still English — see the report's notes. */
		notReadyToSend: "Not ready to send: {reason}.",
		/** "day(s)" kept as one form, matching `agencyPv.daysLeftToAdjust`. */
		staleDaysNeedAnotherLook:
			"{n} day(s) changed since they were reviewed and need another look.",
		approveRemainingDays: "Approve the {n} remaining day(s)",
		readOnlyDays:
			"Your agency role can see these decisions but not make them — owner and finance approve days.",
		toastDayApproved: "Day approved",
		toastDayHeld: "Day held — this voucher cannot be sent until it is cleared",
		toastDecisionCleared: "Decision cleared",
		couldNotApproveRemaining: "Could not approve the remaining days",
		/** Mid-line on a receipt's meta row. The order number itself is data. */
		orderNoValue: "order {no}",
		/** Chinese has no plural — the two keys carry the same string on purpose. */
		lineCountOne: "{n} line",
		lineCountMany: "{n} lines",
		proofPhotoCountOne: "{n} proof photo",
		proofPhotoCountMany: "{n} proof photos",
		/** Stands where a reviewed-at date would be, on rows older than the review lane. */
		beforeReviewExisted: "before this review existed",
		/** Accessible label on a receipt's proof photos. {no} is the receipt number. */
		receiptScanLabel: "{no} scan",
		prSignedLocked:
			"The PR has signed this voucher — receipts on it can no longer be approved or corrected.",
		withdrawApproval: "Withdraw approval",
		unbackedCommissionOne: "{n} commission line has no receipt",
		unbackedCommissionMany: "{n} commission lines have no receipt",
		/** {amount} arrives already formatted — no currency in the key. */
		selfDeclaredWarning:
			"{amount} was self-declared with nothing to check it against. Confirm with the outlet before issuing.",
		everyCommissionBacked:
			"Every commission line on this voucher is backed by a receipt.",
		unclassifiedExplainer:
			"Unclassified lines predate component tracking — they are counted in the totals but cannot be disputed per component.",
		/** Count form of `receipts.waitingOnYou`; Chinese needs the measure word, so it cannot be built by gluing the count in front. */
		pendingWaitingOnYou: "{n} waiting on you",
		pendingReceiptsBlockSend:
			"This voucher cannot be sent until each of these is approved, and the PR cannot dispute one until then.",
		/** AgencyReceiptsPanel.tsx carries the same English sentence — see the report's notes if that owner files it too. */
		readOnlyReceipts:
			"Your agency role can see these receipts but not approve them — owner and finance review receipts.",
	},
	agencyPanels: {
		/** NOT "checked out" — the stored stamp is clamped to the scheduled end, so calling it a check-out would assert a time that never happened. */
		shiftEnd: "Shift end",
		/** Derived from the two attendance stamps only — never a second guess at overtime. */
		duration: "Duration",
		/** Stands in for a missing check-out stamp. A DIFFERENT fact from "not checked in", and neither is a dash — the reviewer is about to approve or reject money. */
		stillOnDuty: "Still on duty",
		/** Appended to the shift-end stamp. {n} is the server's overtime_minutes. */
		otSuffix: " · +{n}m OT",
		dateTimeRange: "Date & time range",
		fromDate: "From date",
		toDate: "To date",
		fromTime: "From time",
		toTime: "To time",
		clearRange: "Clear range",
		/** Default footnote of the payroll range filter card. Resolved in the component BODY — a default parameter value is evaluated before any hook runs. */
		rangeHint:
			"Filters by issue date on PVs & invoices · receipt scans use scan time when set.",
		/** {hint} is outletDetail.syncedFromWorkspace, already filled — the agency mirrors the outlet's own rate card and cannot edit it. */
		syncedReadOnly: "{hint} · read-only",
		outletTierRatesReadOnly: "Outlet tier rates · read-only on agency",
		/** Heading only. The prices themselves are the outlet's, and drinks vs services are split by a category column — this card shows the drinks half. */
		drinkPricesSynced: "Drink prices · synced from outlet",
		/** Heads the per-shift tier table. A pay-tier row asking for zero is a PRICE, not a quota, so the heading names pay and tier — never a count. */
		payAndTiers: "Pay & tiers",
		/** {langs} is the venue's own stored list on the shift — only the label is translated. */
		languagesLine: "Languages · {langs}",
	},
	agencyReceipts: {
		/** "Tips RM 175.00 of RM 320.00" — the selected bucket against the paper. */
		kindSubtotalOf: "{kind} {sub} of {total}",
		/** A line the server put in no bucket. NOT "Others", which is a real one. */
		unlabelledBucket: "Not labelled",
		/** Editor header. {receiptNo} is the stored receipt number and is never translated. */
		correctingReceipt: "Correcting {receiptNo}",
		/** Count of LINES on a receipt. Chinese has no plural, so the two forms are spelled out. */
		itemCountOne: "{n} item",
		itemCountMany: "{n} items",
		savingReopensHint:
			"Saving re-opens this receipt, and any change to the money makes that day's approval stale.",
		/** The <summary> of the collapsed explainer under savingReopensHint. */
		whatThatMeans: "What that means",
		editCostExplainer:
			"Editing a quantity, commission, line or date re-opens the day for approval before the voucher can be sent. Correcting only the order number does not.",
		/** Heading over the editable line list. */
		items: "Items",
		unsavedCount: "{n} unsaved",
		noLinesYet:
			"Nothing is logged against this receipt yet — add the drinks or tips the paper shows below.",
		/** Line-table column header. */
		colItem: "Item",
		/** Line-table column header; also the add-form's Qty placeholder. */
		colQty: "Qty",
		/** Line-table column header. The PR's cut for the WHOLE line — `amount` is never multiplied by the quantity — not the outlet's selling price. */
		colCommission: "Commission · line total",
		/** Discards an unsaved line draft. Nothing is written. */
		undo: "Undo",
		commissionIsPrCut:
			"Commission is the PR's cut for the whole line — every unit together, not one — and it is not the price printed on the paper. Changing the quantity does not recalculate it.",
		/** The link that opens the collapsed add-a-line form. */
		paperShowsMissingItem: "The paper shows an item this list is missing",
		addMissingLine: "Add a missing line",
		/** aria-label on the drinks/tips picker. Its VALUES stay the API's own kinds. */
		category: "Category",
		/** The add-a-line button. */
		add: "Add",
		/** aria-label on the item picker. {outlet} is the venue name, or theOutlet when unknown. */
		itemFromOutletList: "Item from {outlet}'s list",
		/** Mid-sentence fallback when the catalogue has not named the venue yet. */
		theOutlet: "the outlet",
		/** Sentence-INITIAL form of the same fallback — English needs both, Chinese does not change. */
		thisOutlet: "This outlet",
		loadingOutletList: "Loading the outlet's list…",
		nothingToPick: "Nothing to pick",
		pickItemOffPaper: "Pick the item off the paper…",
		/** Introduces the venue's SELLING price beside each option — a different figure from the commission the reviewer types. The RM and the number stay in the JSX. */
		outletPriceLabel: "outlet",
		/** aria-label on the add-form's qty box (colQty is the short visible form). */
		quantity: "Quantity",
		/** aria-label. RM names the FIELD's unit here, not a formatted value. */
		commissionInRm: "Commission for the whole line, in RM",
		noListConfigured:
			"{outlet} has no {list} configured, so a line cannot be verified — ask the outlet to set it up first.",
		/** Fills {list} in noListConfigured for a drinks receipt. */
		drinksList: "drinks list",
		/** Fills {list} for a tips receipt. Keeps workspace.serviceEntitlement's 服务项目. */
		serviceEntitlementList: "Service Entitlement list",
		/** Last-resort fallback; the server's own message is preferred when it has one. */
		outletListUnavailable:
			"The outlet's list is not available, so a line cannot be verified.",
		outletPriceVsCommission:
			"The RM beside each item is {outlet}'s selling price for ONE unit, for matching against the paper. The box you fill in is the PR's commission for the whole line — all the units together, a different figure.",
		/** {kind} arrives already translated (money.drinks / money.tips). */
		lockedKindHint:
			"This is a {kind} receipt, so a line added here is {kind} — one paper is one kind.",
		drinksAndTipsOnly:
			"Drinks and tips only — wages and overtime are fixed by the check-in and check-out stamps.",
		/** Heading over the order-no / date / time fields. */
		theReceiptItself: "The receipt itself",
		orderNoOnPaper: "Order no on the paper",
		/** Placeholder only — never a value that is stored. */
		egOrderNo: "e.g. ORD1111",
		/** Label on the date box. The browser renders the date in its own locale, so the label is the only thing saying which date it is. */
		receiptDate: "Receipt date",
		/** The clock printed on the paper. Unlike the date this moves no money. */
		timePrinted: "Time printed",
		saveReceipt: "Save receipt",
		orderDateSaveHint:
			"Clearing the order number removes it. Changing the date moves the money — both days need approving again, and the date must be inside this voucher's week.",
		/** Client-side refusal, matching the server's own rule. */
		quantityRange: "Quantity has to be a whole number from 1 to 999.",
		/** Blank is NOT zero: a cleared field would post a real instruction to pay nothing. No currency in the key. */
		commissionMinLeaveFilled:
			"Commission has to be 0.00 or more — leave it filled in.",
		/** Same rule on the add form, where nothing is being cleared. */
		commissionMin: "Commission has to be 0.00 or more.",
		/** {item} is the line description as stored by the outlet. */
		nothingChangedOn: 'Nothing changed on "{item}".',
		orderDateTimeUnchanged:
			"The order number, the date and the time are all unchanged.",
		/** Appended after the server's own message when a date change moved lines. */
		linesMovedOne: "{n} line moved to {date}",
		linesMovedMany: "{n} lines moved to {date}",
		pickFromOutletList:
			"Pick the item from the outlet's list — a line has to name something that outlet sells.",
		/** Screen-reader label on a per-line qty box. */
		quantityForItem: "Quantity for {item}",
		/** Screen-reader label on a per-line commission box. */
		commissionRmForItem: "Whole-line commission in RM for {item}",
		/** Mid-line on the receipt row, after the PR and the outlet. */
		orderNoInline: "order {no}",
		/** {when} is already formatted by the row's own date helper. NOT table.logged, which is a column header meaning entry METHOD. */
		loggedAt: "Logged {when}",
		/** The clock printed on the paper, mid-line after loggedAt. */
		printedAt: "printed {time}",
		photoCountOne: "{n} photo",
		photoCountMany: "{n} photos",
		/** Mid-line form. receipts.noProofAttached is the standalone sentence beside the ImageOff icon. */
		noPhoto: "no photo",
		disputingOne: "The PR is disputing this receipt",
		disputingMany: "The PR has {n} open claims on this receipt",
		correctThenSettleHint:
			"Correct the figures here if the PR is right, then accept or reject under Disputes — an edit alone does not settle it.",
		noLineItemsOnReceipt:
			"No line items on this receipt — it adds nothing to the voucher.",
		/** Passed INTO the shared proof-photo viewer, so it must arrive translated. */
		receiptScanLabel: "{receiptNo} scan",
		/** Stands in for a review date on rows decided before the review lane shipped. */
		beforeThisReviewExisted: "before this review existed",
		/** Sends an approved receipt back to pending. Refused once VERIFIED. */
		withdrawApproval: "Withdraw approval",
		/** Jumps to the payment voucher this receipt sits on. */
		openPv: "Open PV",
		/** Says which rule removed the Edit button. */
		prSignedNoCorrections:
			"The PR has signed this voucher — its figures can no longer be corrected.",
		toastApproved: "{receiptNo} approved",
		toastBackToPending: "{receiptNo} back to pending",
		couldNotLoadReceipts:
			"Could not load receipts. Check the backend is running, then reload.",
		/** Counts what the Approve-all sweep TOUCHES, which can exceed the Waiting-on-you chip. */
		awaitingApprovalOne: "{n} receipt awaiting your approval",
		awaitingApprovalMany: "{n} receipts awaiting your approval",
		/** Explains why the banner count can exceed the chip count. */
		ofThemDisputed: "{n} of them disputed",
		voucherBlockedHint:
			"A voucher cannot be sent while one of its receipts is pending, and the PR cannot dispute it until you decide.",
		/** Per-day subtotal beside the day's money. */
		receiptCountOne: "{n} receipt",
		receiptCountMany: "{n} receipts",
		/** The week tab is a FILTER, so what it hides is stated rather than left to look like absence. */
		offWeekOne:
			"{n} more receipt sits in other payroll weeks — switch the week tab above to review them.",
		offWeekMany:
			"{n} more receipts sit in other payroll weeks — switch the week tab above to review them.",
		roleCannotApprove:
			"Your agency role can see these receipts but not approve them — owner and finance review receipts.",
	},
	agencyRoster: {
		/** Accessible name on a tappable roster amount. {label} arrives ALREADY translated from the call site — it lands mid-sentence, so it cannot be a key. */
		viewBreakdownAria: "View {label} breakdown",
		/** Shift-table hint, clause 1 — follows rosterGrid.tapA + rosterGrid.comcard. */
		hintIdentifyPrs: "to identify PRs",
		/** The three tappable money columns named in one run. A template, not three glued words: Chinese joins with 、and needs no "or". */
		hintAmounts: "{drinks}, {tips}, or {payout}",
		/** Shift-table hint, clause 2 — follows agencyRoster.hintAmounts. */
		hintForBreakdown: "for shift breakdown",
		/** Check-in stamp on the mobile roster card. {time} is formatted by formatAttendanceStamp. */
		checkedInAtTime: "In {time}",
		/** Outlet-swap note on the mobile roster card. Reader is the agency, hence 待你审批 — same voice as rosterGrid.leaveAwaitingAgency. */
		prSwapAwaitingAgency: "PR swap to {outlet} — awaiting agency",
		/** Add-PR field label. Same fact (and same zh) as managePr.floorNickname, which is the longer Manage-PR spelling. */
		nickname: "Nickname",
		/** Add-PR field label for the IC number. */
		icNo: "IC no.",
		/** Add-PR field label. Same zh as managePr.mobile — one Chinese term for the number, two English spellings already in the product. */
		phone: "Phone",
		/** Accessible name for the Add-PR legal-name input, whose visible label is just "Name". */
		prNameField: "PR name",
		/** Add-PR dialog write failure. */
		couldNotAddPr: "Couldn't add the PR. Please try again.",
		/** Under the Add-PR mobile field: why it is required. */
		phoneRequiredHint:
			"Required — the PR claims this account by signing up with this number.",
		/** Title of the roster earnings sheet opened from the Drinks amount. */
		drinksBreakdown: "Drinks breakdown",
		/** Title of the roster earnings sheet opened from the Tips amount. */
		tipsBreakdown: "Tips breakdown",
		/** Title of the roster earnings sheet opened from the Est. payout amount. */
		estPayoutBreakdown: "Est. payout breakdown",
		/**
		 * The same sheet on a real session, which breaks the figure down by the
		 * server's own wage per booking — the number the column shows.
		 */
		estPayoutServerHint:
			"Each booking's wage at the PR's tier, as the server priced it — the Est. payout column's own figure. Commission is added on the PR's voucher once their receipts are approved.",
		shiftTotal: "Shift total",
		noBookingsThisShift: "No PRs are booked on this shift.",
		/** Empty state of the drinks breakdown table. */
		noDrinkSalesThisShift: "No drink sales logged for this shift yet.",
		/** Empty state of the tips breakdown table. */
		noTipsThisShift: "No tips logged for this shift yet.",
		/** Foot-meta row under the drinks breakdown. {amount} arrives already formatted by formatRM. */
		floorDrinksTotal: "Floor drinks {amount}",
		/**
		 * The Drinks / Tips sheets on a REAL session, which list each PR's floor
		 * sales as the server recorded them (`shift_sale`) — the column's own
		 * figures, not the demo rate card's happy-hour split.
		 */
		recordedSalesHint:
			"Each PR's floor sales from their approved receipts, as the server recorded them — the column's own figures. Commission is added on the PR's voucher.",
		/** Accessible name of the planning date trigger in weekly mode. Same zh as roster.pickWeek, which is the trigger's visible placeholder. */
		chooseWeek: "Choose week",
	},
	agencyQueues: {
		/**
		 * A wages or overtime claim can never be shown by a Drinks/Tips chip, so
		 * its absence has to be stated. Silently scoping one away is how a week
		 * that refuses to send looks like a week with nothing left to decide.
		 */
		claimsHiddenByKindOne:
			"1 claim about wages or other pay is hidden by the Drinks/Tips filter.",
		claimsHiddenByKindMany:
			"{n} claims about wages or other pay are hidden by the Drinks/Tips filter.",
		/** Section label above the agency dispute queue when nothing is open. */
		disputesTitle: "Disputes",
		/** Same label carrying the undecided count. */
		disputesTitleOpen: "Disputes ({n} open)",
		shiftNotLinked:
			"Which shift · not linked — this claim names no receipt, or the receipt has no shift record.",
		/** Plural of payroll.claimCoversWholeDay, which stays the 1-shift wording. */
		claimCoversWholeDayMany:
			"This claim covers the whole day — {n} shifts worked",
		noReceiptBehindWagesOt:
			"No receipt behind this — wages and OT come from the check-in and check-out stamps, so correct the shift record.",
		noReceiptForDayBucket:
			"No receipt found for this day and bucket. It may have been removed since the dispute was raised.",
		receiptBehindFigureOne:
			"The receipt behind this figure — correct it here if the PR is right.",
		receiptBehindFigureMany:
			"The {n} receipts behind this figure — correct them here if the PR is right.",
		theScannedReceipt: "The scanned receipt",
		/** {time} is the printed time off the paper, formatted upstream. */
		theScannedReceiptPrinted: "The scanned receipt · printed {time}",
		/** Alt/accessible name for one scanned-receipt thumbnail. */
		receiptScanAlt: "{no} scan",
		noPhotoSelfLogged:
			"No photo on this receipt — it was self-logged without one.",
		signedCannotCorrect:
			"The PR has signed this voucher — its figures can no longer be corrected.",
		roleCannotCorrectReceipt:
			"Your agency role can see this receipt but not correct it — owner and finance edit receipts.",
		/** The two dates arrive as yyyy-MM-dd. Used on the dispute header line and as the hover title on an uncharged penalty's week cell. */
		weekFromTo: "week {from} – {to}",
		/** Outcome pill for the stored dispute outcome 'rejected'; the stored value is untouched. */
		rejected: "Rejected",
		prAttachedOne: "What the PR attached · {n} image",
		prAttachedMany: "What the PR attached · {n} images",
		/** Dispute scope chip. The chip's stored scope value stays 'resolved'. */
		scopeResolved: "Resolved",
		openDisputesElsewhereOne:
			"{n} open dispute in another week — switch weeks above to decide it.",
		openDisputesElsewhereMany:
			"{n} open disputes in another week — switch weeks above to decide them.",
		nothingMatchesAny: "Nothing matches “{q}” in any dispute.",
		nothingMatchesOpen: "Nothing matches “{q}” in open disputes.",
		nothingMatchesResolved: "Nothing matches “{q}” in resolved disputes.",
		nothingWaitingOne:
			"Nothing waiting on you — {n} already settled. Switch to Resolved to see it.",
		nothingWaitingMany:
			"Nothing waiting on you — {n} already settled. Switch to Resolved to see them.",
		noneSettledYet: "None settled yet.",
		acceptingRecordsDecision:
			"Accepting records the decision and tells the PR. It does not change the money — correct the receipt below first if the PR is right.",
		/** Toast. */
		disputeAccepted: "Dispute accepted",
		/** Toast. */
		disputeRejected: "Dispute rejected",
		/** Section label with a count; the bare word reuses payroll.overtime. */
		overtimeTitleCount: "Overtime ({n})",
		/** Pill on an undecided overtime claim — it blocks its week from being sent. */
		holdingPayroll: "Holding payroll",
		overtimeHoldsWeek:
			"Overtime is paid on the week it was worked, so this claim holds w/c {week} from being sent until decided.",
		overtimeHoldsItsWeek:
			"Overtime is paid on the week it was worked, so this claim holds that week from being sent until decided.",
		/** Recorded overtime minutes, formatted for display only — never a step toward pricing. */
		durationHoursMinutes: "{h}h {m}m",
		durationHours: "{h}h",
		durationMinutes: "{m}m",
		/** Second click on Approve. {amount} arrives already carrying RM. */
		confirmPayAmount: "Confirm · pay {amount}",
		approveAddsToVoucher:
			"{amount} is added to {name}'s voucher. This cannot be undone.",
		/** Mid-sentence fallback when an overtime claim carries no PR name. */
		thePr: "the PR",
		onlyOwnerFinanceDecideOvertime:
			"Only the agency owner or finance can decide overtime.",
		/** Shown on an open dispute in place of Accept / Reject for a lane that may only read the queue. */
		onlyOwnerFinanceDecideDisputes:
			"Only the agency owner or finance can accept or reject a dispute.",
		overtimeElsewhereOne:
			"{n} claim in another week still undecided — switch weeks above to decide it.",
		overtimeElsewhereMany:
			"{n} claims in another week still undecided — switch weeks above to decide them.",
		/** The four "elsewhere" lines for a lane that may only READ the queue — no "decide". */
		openDisputesElsewhereViewOne:
			"{n} open dispute in another week — switch weeks above to see it.",
		openDisputesElsewhereViewMany:
			"{n} open disputes in another week — switch weeks above to see them.",
		overtimeElsewhereViewOne:
			"{n} claim in another week still undecided — switch weeks above to see it.",
		overtimeElsewhereViewMany:
			"{n} claims in another week still undecided — switch weeks above to see them.",
		/** In place of acceptingRecordsDecision for a lane that may only read the queue. */
		disputesViewOnlyIntro:
			"View only — the agency owner or finance accepts or rejects these claims.",
		overtimeQueueHint:
			"Each claim holds its payroll week until decided. The amount shown is what approval writes onto the voucher.",
		cancellationFeeOnVoucherOne: "Cancellation fee on this voucher",
		cancellationFeeOnVoucherMany: "Cancellation fees on this voucher",
		waiveBeforeSendHint:
			"Charged automatically when the PR cancelled. Waive one to take it off this voucher before you send it.",
		voucherSentCannotWaive:
			"This voucher has been sent, so these can no longer be taken off it. Credit the PR on next week's voucher instead.",
		waiveThisCharge: "Waive this charge",
		whyWaiving: "Why are you waiving this? (optional)",
		/** Written in the agency's own voice — 'we', not 'the agency'. */
		waiveReasonPlaceholder:
			"e.g. hospital admission, or we stood them down ourselves",
		keepTheCharge: "Keep the charge",
		waive: "Waive",
		waiving: "Waiving…",
		couldNotWaive: "Could not waive this charge. Try again in a moment.",
		couldNotLoadUncharged:
			"Could not load uncharged fees — the agency uncharged endpoint failed.",
		/** Fallback detail when a cancellation carries neither slot nor outlet name. */
		cancelledShift: "cancelled shift",
		/** How a cancellation fee was priced. {wage} arrives already carrying RM. */
		feePctOfWage: "{pct}% of {wage}",
		/** Notice band when the PR cancelled after the shift had begun. */
		cancelledAfterStart: "after start",
		noticeHours: "{n}h notice",
		/** {amount} arrives already carrying RM. */
		notYetBilledOutstanding: "{n} not yet billed · {amount} outstanding",
		/** The count now rides on the header badge, so this half stands alone. */
		outstandingAmount: "{amount} outstanding",
		/** Both amounts arrive already carrying RM. */
		weeklyPlusCancellations:
			"({weekly} weekly + {cancellations} cancellations)",
		/** The ⚠ glyph stays in the JSX. */
		addBeforeSendingPv: "Add these before sending the PV",
		/** {amount} arrives already carrying RM. */
		selectedTotal: "{n} selected · {amount}",
	},
	izUi: {
		/** IzTimeInput placeholder when no time is set yet. */
		tapToChooseTime: "Tap to choose",
		/** IzTimeInput placeholder while the control is disabled pending a date. */
		pickDateFirst: "Pick date first",
		/** Screen-reader label on the IzTimeInput trigger button. */
		chooseTime: "Choose time",
		/** Screen-reader label on the IzTimeInput clear (x) button. */
		clearTime: "Clear time",
		/** ProfileLanguagePicker free-text input placeholder for a language not in the preset list. */
		otherLanguage: "Other language",
		/** ProfileLanguagePicker button that commits the typed language. */
		add: "Add",
		/** Second sentence of the payment-method note, after subscription.cardPrivacyNote. */
		cardNotChargedYet:
			"InnocenZ records the card; charging it needs a payment gateway, which is not connected yet.",
	},
	prMedia: {
		/** Banner over the capture box when the PR keyed the receipt in by hand. */
		manualEntryBanner: "— MANUAL ENTRY —",
		/** Banner over the capture box when the figures came from the scan. */
		ocrExtractedBanner: "— OCR EXTRACTED —",
		/** Colon baked in; the reference itself follows in code. */
		receiptIdLabel: "Receipt ID:",
		/** Colon form of table.outlet — the slip renders label + value on one line. */
		outletLabel: "Outlet:",
		/** "PR" stays PR; only the word ID is translated. */
		prIdLabel: "PR ID:",
		/** Foot of the captured slip. The RM amount is formatted in code. */
		totalLoggedLabel: "Total logged:",
		/** Heading over the commission table on a receipt slip. */
		commissionPvCalc: "Commission (PV calc)",
		/** Commission table column: which rule paid this line. */
		colRule: "Rule",
		/** Commission table column: how the line was worked out. */
		colCalc: "Calc",
		/** Drinks commission working. {rate} arrives already carrying RM, so the currency is not a second source of truth here. */
		drinkUnitsCalc: "{n} units × {rate}",
		/** Tips commission working — the whole logged tip goes to the PR. */
		tipRuleCalc: "100% of tip logged",
		/** Commission table footer label. */
		totalCommission: "Total commission",
		/** Sub-line under the outlet name on the drink self-log sheet. */
		menuHint: "{n} drinks on menu · tap +/− for each item sold",
		/** Unit price under a drink name. {price} is formatted in code. */
		eachPrice: "{price} each",
		/** Accessible name on the − button. {name} is the outlet's own menu item and stays untranslated. */
		decreaseNamed: "Decrease {name}",
		/** Accessible name on the + button. */
		increaseNamed: "Increase {name}",
		/** Spelled out per number rather than spliced with an "s" — Chinese has no plural. */
		drinkCountOne: "{n} drink",
		/** Plural counterpart of drinkCountOne; identical in Chinese by design. */
		drinkCountMany: "{n} drinks",
		/** Label before the estimated commission on a self-log. Not yet money. */
		commissionPreview: "Commission preview:",
		/** Empty state on the self-log sheet before anything is counted. */
		pickAtLeastOneDrink: "Set quantity for at least one drink to submit",
		/** Label over the self-log free-text note. */
		noteForAgency: "Note for agency (optional)",
		/** Example reason shown as placeholder text, never submitted. */
		notePlaceholder: "Receipt water-damaged / OCR unreadable",
		/** Warning when the picked portfolio file is not an image. */
		chooseImageFile: "Please choose an image file",
		/** Warning when a portfolio photo exceeds the upload cap. */
		imageTooLarge: "Image must be under 5 MB",
		/** Accessible name on a FILLED portfolio slot. */
		photoNamed: "Portfolio photo {n}",
		/** Accessible name on an EMPTY portfolio slot. */
		addPhotoNamed: "Add portfolio photo {n}",
		/** Accessible name on the × over a filled portfolio slot. */
		removePhoto: "Remove photo",
		/** Alt text on a saved comcard image. Not copy ON the card — a screen reader announces it to THIS viewer, so it follows their language. */
		prComcardAlt: "PR comcard",
		/** Picker empty state when a PR has neither a saved comcard nor 3 portfolio photos to build one from. */
		noComcardYet: "No comcard yet",
	},
	izPv: {
		/** PV summary grid — who the voucher pays. */
		payee: "Payee",
		/** The payee's own code on the voucher. Short on purpose: the grid label column is narrow. */
		payeeCode: "Code",
		/** Same 身份证 wording as adminService.prIc. */
		icPassport: "IC / Passport",
		phone: "Phone",
		/** Label over pv.cycle — the week the voucher covers. */
		week: "Week",
		dueSignBy: "Due (sign-by)",
		weekTotal: "Week total",
		/** Both the summary-grid row and the line-items table heading — one key so they cannot drift apart. */
		breakdown: "Breakdown",
		/** One whole line: the amounts sit MID-line and Chinese orders label and figure differently, so this cannot be glued from payroll.wagesShort + agencyPv.commissionShort. Amounts arrive already formatted by formatRM. */
		breakdownWagesComm: "Wages {wages} · Comm {comm}",
		shift: "Shift",
		timeIn: "Time-In",
		timeOut: "Time-Out",
		/** Value beside payroll.receiptScans on a WEEKLY voucher. */
		receiptsThisWeek: "{n} this week",
		/** Same row on a single-shift voucher. */
		receiptsOnThisShift: "{n} on this shift",
		/** Same term as outletSettings.financeHead / adminService.financeHead. */
		financeHead: "Finance Head",
		/** Grid row label; same wording as agencyPv.stepPrSigned, which is the workflow-rail step. */
		prSigned: "PR signed",
		/** Grid row label for the agency's half of the dual signature — whoever signed, whatever their title. The name and capacity follow it. */
		agencySigned: "Agency signed",
		/** Shown under the voucher's IC when the copy taken at issue no longer matches the PR's profile. */
		prIcDiffersFromProfile:
			"This IC differs from the PR's profile — check which one is right.",
		/** Short form of payroll.bankReference, for the narrow summary grid. */
		bankRef: "Bank ref",
		/** Heading over the issuer method + payee bank details, which stay as stored. */
		paymentTo: "Payment to",
		/** Line-items column head. Same 描述 as adminService.colDescription. */
		description: "Description",
		/** Line-items column head. Prints the stored ref verbatim — the money component is DERIVED from it in the repository, never here. */
		ref: "Ref",
		/** Line-items column head. No currency in the key — formatRM supplies it. */
		amount: "Amount",
		/** Whole sentence: {total} is formatted by formatRM, {days} by verifiedDayOne/Many, {day} is the already-formatted issue day. */
		weeklyNote: "Week total {total} · {days} · PV on {day} (Sun)",
		/** Chinese has no plural — the two forms are spelled out rather than appending an s. */
		verifiedDayOne: "{n} verified day",
		verifiedDayMany: "{n} verified days",
		/** History calendar's month/year header. */
		month: "Month",
		year: "Year",
		/** aria-label on the month <select>. */
		chooseMonth: "Choose month",
		chooseYear: "Choose year",
		/** Compact date-picker placeholder — no date chosen, so nothing is filtered. */
		anyDate: "Any date",
		/** Full-size placeholder on the same picker. */
		tapToChooseDate: "Tap to choose a date",
		/** Label AND aria-label on the PV time filter's first clock. */
		fromTime: "From time",
		toTime: "To time",
		pickDateFirstHint:
			"Pick a date first to narrow by time within that shift day.",
		selectDateAboveHint:
			"Select a date above — then tap From/To time to open the clock.",
		/** {date} is a display label; the ISO key behind it is what actually filters. */
		matchedByTimeInOrReceipt:
			"Matched by shift Time-In or receipt scan on {date}.",
		/** One sentence rather than fragments glued around two <b> tags. */
		tapFromOrToTimeHint: "Tap From time or To time to open the clock picker.",
		/** Duration under a shift-history card's payout. */
		hoursShift: "{n}h shift",
		/** Venue sheet eyebrow when no agency could be named from the rows beneath it. */
		prBreakdown: "PR breakdown",
		/** Same eyebrow, naming the agencies present in exactly those rows. */
		prBreakdownBy: "PR breakdown · {agency}",
		/** {shifts} arrives from rosterGrid.shiftCountOne/Many; Chinese needs the name first, which glued fragments could not express. */
		shiftsAtVenueForPr: "{shifts} at {venue} · {name}",
	},
	portalUi: {
		/**
		 * The "New Member" queue — people who asked to JOIN, from the member
		 * sign-up. Distinct from an invite, which the organisation started.
		 */
		noPendingMembers: "No one is waiting to join right now.",
		/** Each filter's OWN empty state — the Deactivated tab used to say nobody was waiting to join. */
		noDeclinedMembers: "No join request has been declined.",
		noDeactivatedMembers: "No team member has been deactivated.",
		noMemberRecords: "No members to show yet.",
		/** The queue's own name — on the agency Approvals tabs and above the
		    outlet's team list. "New member" not "Requests": the reader is being
		    told WHO is waiting, not what kind of paperwork it is. */
		newMembers: "Team members",
		/** The queue's filter. "Waiting" is the work; the other two are the
		    record — the same split every other approvals queue here uses. */
		membersWaiting: "Waiting",
		membersActive: "On the team",
		membersAll: "All",
		/** What they ASKED for — a suggestion, not the decision. */
		requestedRole: "Asked to join as",
		/** The decision, which is the owner's and may differ from the request. */
		roleToGrant: "Role to grant",
		approveJoin: "Approve",
		declineJoin: "Decline",
		approveFailed: "Could not approve this request",
		declineFailed: "Could not decline this request",
		/*
		 * THE REVIEW PANE — the right half of the Approvals screen, which the
		 * member queue used to leave blank because it approved inline. An owner is
		 * deciding whether to let a STRANGER into their payroll, and a name plus an
		 * email is not enough to decide on; this is where the rest goes.
		 */
		selectMember: "Select someone to review their request",
		selectMemberHint: "Their details, and the decision, appear here.",
		memberRequestHeading: "What they asked for",
		memberContactHeading: "How to reach them",
		memberAccountHeading: "Their account",
		appliedOn: "Applied",
		accountId: "Member ID",
		noPhoto: "No photo",
		memberEmail: "Email",
		memberPhone: "Mobile",
		memberNoPhone: "Not given",
		/** The decision block's own heading, above the picker and the buttons. */
		decideHeading: "Your decision",
		decideHint:
			"They asked for one title; the one you pick here is the one they get.",
		alreadyOnTeam: "Already on the team",
		/*
		 * DECLINED — its own state, not a kind of "waiting".
		 *
		 * Declining writes `status: 'inactive'`, and the queue counted anything
		 * that was not active as still waiting — so a declined person stayed in
		 * the Waiting list with Approve and Decline offered again, and the
		 * decision read as though it had not registered.
		 */
		membersRejected: "Declined",
		/*
		 * DEACTIVATED — a former member, which is NOT a declined applicant.
		 * Owner, 11 Sep 2026: "deactivate trigger when there is already a orgs
		 * member, but remove by the owner". They have real history with the
		 * organisation, so the roster keeps them; this list is where an owner
		 * sees who was removed and who did it.
		 */
		membersDeactivated: "Deactivated",
		deactivatedRole: "Deactivated",
		/* Bringing back somebody who WAS on the team. Deliberately not offered to
		   a declined applicant (owner, 14 Sep 2026: "deactivated only, not
		   declined") — they were never a member, so re-admitting them is an
		   approval rather than a restoration. */
		reactivateHeading: "Bring them back",
		/* Says WHY a title has to be picked: deactivating revoked their portal
		   role and the old lane went with it, so the server refuses a
		   reactivation that does not name one. */
		reactivateHint:
			"Their portal role was revoked when they were switched off, so choose the title they are coming back as.",
		reactivateButton: "Reactivate member",
		reactivateFailed: "Could not reactivate this member",
		/** The lane the row still remembers (0160), shown above the picker. */
		reactivatePreviousRole: "Role before removal: {role}",
		/** The picker's prompt while that lane is Owner/Guarantor — not grantable here. */
		reactivatePickRole: "Choose a role…",
		/* Fallbacks only — each decision shows the server's own sentence first. */
		memberReactivated: "Member reactivated",
		memberDeactivated: "Member deactivated",
		memberApproved: "Request approved",
		memberDeclined: "Request declined",
		/*
		 * The SERVER's own member-change sentences (backend
		 * rbac/member-change-message.ts), re-worded at the render by
		 * member-change-copy.ts. {role} arrives already translated.
		 */
		serverMemberReactivatedAs: "Member reactivated as {role}.",
		serverRequestApprovedAs: "Request approved — they join as {role}.",
		serverMemberDeactivated: "Member deactivated — they no longer have access.",
		serverRoleChangedTo: "Role changed to {role}.",
		serverMemberUpdated: "Member updated.",
		serverRequestDeclined:
			"Request declined — they were not added to the team.",
		deactivatedBy: "Deactivated by",
		declinedRole: "Declined",
		declinedBy: "Declined by",
		/*
		 * ⚠️ READ FROM `updated_by`, which is LAST WRITER — not a dedicated
		 * `approved_by` column, because there isn't one. For somebody admitted
		 * through this queue it IS the person who approved them, and it stays
		 * true until someone edits that membership afterwards (a role change on
		 * the Team screen would move it). Naming a real approver column would be
		 * a migration; this is honest about what it can see today.
		 */
		acceptedBy: "Accepted by",
		/*
		 * THE INVITE BOX'S REMINDER (owner, 11 Sep 2026).
		 *
		 * An invite can only reach an address that ALREADY has an InnocenZ login —
		 * `refuseUninvitableAccount` turns away an unknown address, an inactive
		 * account and an admin's. That rule is right (inviting a stranger's
		 * address and setting a password on it was an account-takeover hole we
		 * closed), but the box gave no hint of it, so the failure arrived only
		 * after typing an address and pressing Invite.
		 */
		inviteNeedsAccount:
			"They must already have an InnocenZ account. Ask them to sign up as a team member first, then invite the address they used.",
		/*
		 * ⚠️ ONE LABEL PER OUTCOME. "Declined on" was being printed over every
		 * decided row, including accepted ones — so the owner's own card read
		 * "Already on the team · Owner" and "DECLINED ON" at the same time. The
		 * date is the same column either way; the WORD is the whole meaning.
		 */
		declinedOn: "Declined on",
		acceptedOn: "Accepted on",
		deactivatedOn: "Deactivated on",
		/*
		 * Taking an ACTIVE member off the team, from the review pane — the same
		 * act as the Team screen's bin icon, and the same write, so the two
		 * cannot diverge (owner, 11 Sep 2026).
		 */
		deactivateMember: "Deactivate",
		/*
		 * Changing an existing member's title from the review pane — the same
		 * control the Team screen carries, and the same write, so the two cannot
		 * disagree (owner, 11 Sep 2026: "make switch row can be in the approval
		 * page all section").
		 */
		changeRole: "Change their role",
		/** An Owner / Guarantor row — the title is shown, not offered as a picker. */
		currentRole: "Their role",
		roleFixedHere: "This title is not changed from the approvals queue.",
		/**
		 * Under a greyed role picker / Approve for a lane without `settings:update`
		 * (owner and guarantor on both portals) — a dead control needs its reason.
		 */
		onlyOwnerDecides:
			"You can view members here, but only an owner or guarantor can make these changes.",
		/** Mirrors the server's 409 on removing the last active owner. */
		lastOwnerStays:
			"The only active owner cannot be deactivated — appoint another owner first.",
		saveRole: "Save role",
		roleSaved: "Role updated",
		roleSaveFailed: "Could not change this role",
		deactivateConfirm:
			"Remove {name} from the team? They lose access immediately, and their record stays under Deactivated.",
		deactivateFailed: "Could not deactivate this member",
		cancel: "Cancel",
		decisionHeading: "The decision",
		/** The actor column's two honest fallbacks — never an invented name. */
		actorSystemShort: "InnocenZ (automatic)",
		actorUnknownShort: "an account since removed",
		/** SidebarTrigger's sr-only label and SidebarRail's aria-label + title. Distinct from shell.expandSidebar / shell.collapseSidebar: this control flips, it does not name a direction. */
		toggleSidebar: "Toggle Sidebar",
		/** Screen-reader-only title of the mobile sidebar Sheet. */
		sidebar: "Sidebar",
		/** Screen-reader-only description of the mobile sidebar Sheet. */
		sidebarSrHint: "Displays the mobile sidebar.",
		/** Accessible name of the <nav> landmark in the Pagination primitive. */
		pagination: "Pagination",
		/** Visible label on PaginationPrevious. */
		previous: "Previous",
		/** Visible label on PaginationNext. */
		next: "Next",
		/** aria-label on PaginationPrevious — longer than the visible word on purpose. */
		goToPreviousPage: "Go to previous page",
		/** aria-label on PaginationNext. */
		goToNextPage: "Go to next page",
		/** Screen-reader-only text behind the pagination ellipsis. */
		morePages: "More pages",
		/** Default aria-label on the carousel region; a consumer can still override it. */
		carousel: "Carousel",
		/** aria-roledescription on the carousel region. Announced aloud, so it is localised; lower-case in English by ARIA convention. */
		carouselRole: "carousel",
		/** aria-roledescription on one carousel item. */
		slideRole: "slide",
		/** Screen-reader-only label on the carousel's previous button. */
		previousSlide: "Previous slide",
		/** Screen-reader-only label on the carousel's next button. */
		nextSlide: "Next slide",
		/** PasswordField's eye toggle while the value is masked. */
		showPassword: "Show password",
		/** PasswordField's eye toggle while the value is visible. */
		hidePassword: "Hide password",
		/** aria-label on the 6-digit OTP input. The code itself is data and never translated. */
		oneTimePassword: "One-time password",
		/** OtpVerifySheet's default confirm label, read in the body because a default parameter cannot see the dictionary. Callers that pass verifyLabel still win. */
		verifyOtp: "Verify OTP",
		/** OtpVerifySheet's secondary button. Channel-neutral on purpose — this sheet serves the email lane (agency/outlet) and the WhatsApp lane alike. */
		resendOtp: "Resend OTP",
		resendOtpIn: "Resend in {seconds}s",
		/** Placeholder under a member's name when the membership row carries no email. */
		noEmail: "no email",
		/** OrgMembersPanel, kind === "agency": the invite dropdown fell back to FALLBACK_SUB_ROLES. */
		rolesLoadFailedAgency:
			"Could not load agency portal roles — using defaults.",
		/** OrgMembersPanel, kind === "outlet". Two whole sentences rather than one with {kind} filled in — `kind` is the stored value. */
		rolesLoadFailedOutlet:
			"Could not load outlet portal roles — using defaults.",
		/** OrgMembersPanel: the server saved the invite but the mailer did not fire. The accept URL is rendered after this sentence, outside the template. */
		inviteSavedNoEmail:
			"The invitation for {email} was saved but no email went out. Send them this link — it expires in 7 days:",
		/** The outlet portal's own name on the sign-in hero. Mirrors PORTAL_SIGNIN_LABELS.outlet, which is module-scope and cannot read the dictionary. */
		portalNameOutlet: "Outlet",
		/** The agency portal's own name on the sign-in hero. "PR" stays English — it is the product's term for the role and it is in the DB. */
		portalNameAgency: "PR Agency",
		/** The small line above the sign-in headline: portal name plus the word for portal. */
		portalSuffixed: "{portal} portal",
		/** Prefix of the sign-in headline. Split from the portal name because the name is its own inline element carrying the portal icon. */
		signInTo: "Sign in to",
		/** Outlet sign-in tagline. Mirrors PORTAL_AUTH_TAGLINES.outlet. */
		portalTaglineOutlet:
			"Staff tonight, log sales, and seal shifts from one desktop portal.",
		/** Agency sign-in tagline. Mirrors PORTAL_AUTH_TAGLINES.agency. */
		portalTaglineAgency:
			"Roster PRs, fill outlet demand, and sync payroll from one desktop portal.",
	},
	portalShell: {
		/** Live-workforce row pill for the `out` status — the PR is not on the floor. Sentence case; `pillOut` is the same fact shouted. */
		statusOut: "Out",
		/** Compact status pill on the outlet roster list. Shouted in English, terse in Chinese — the stored status stays "on-duty". */
		pillOnDuty: "ON-DUTY",
		pillEnRoute: "EN-ROUTE",
		pillBooked: "BOOKED",
		/** The `checked-out` status seen from the floor: the PR stamped out and went home. */
		pillReleased: "RELEASED",
		pillOut: "OUT",
		/** Whole sentence, not fragments: the component splits it on its own two placeholders so Drinks/Tips keep their gold emphasis while the translator keeps the word order. */
		tapDrinksOrTipsHint: "Tap {drinks} or {tips} for shift breakdown.",
		/** Heading of the outlet portal's compact roster card. */
		prRosterTonight: "PR roster — tonight",
		/** Count line under that heading. Chinese takes the measure word after the number, matching outletHome.onDuty / booked. */
		onFloorAndBooked: "{onFloor} on floor · {booked} booked",
		noPrsBookedYet: "No PRs booked yet.",
		/** The admin bell's tooltip, its aria-label stem, and its sheet title. */
		adminNotifications: "Admin notifications",
		adminNotificationsHint: "Outlet requests and ops alerts for InnocenZ admin",
		/** Rendered label for the stored kind `pos_integration_quote`. The enum value itself never moves. */
		adminKindPosIntegration: "POS integration",
		/** Fallback label for any admin notification kind the map does not know — a kind added server-side still renders. */
		adminKindAlert: "Admin alert",
		/** Red banner on profile/settings while the org is suspended. */
		suspendedTitle: "Suspended.",
		/** {kind} is portalShell.outletNoun / agencyNoun — the RENDERED noun, never the "outlet"/"agency" discriminator the caller passes. */
		suspendedBody:
			"Your {kind} access is limited to this profile. Contact InnocenZ to restore full portal features.",
		/** Amber banner on profile/settings while the org awaits admin approval. */
		pendingReviewTitle: "Pending review.",
		pendingReviewBody:
			"Your {kind} is awaiting InnocenZ admin approval. You can update your profile here; other features unlock after approval.",
		/** Lowercase mid-sentence noun for the two banners above. Not the stored value "outlet". */
		outletNoun: "outlet",
		/** Mid-sentence counterpart of outletNoun. Same term as notifications.agencyLabel. */
		agencyNoun: "agency",
		/** Profile edit banner. {what} lands mid-sentence and must arrive already translated from the caller. */
		editingWhat: "Editing {what}",
		/** Postcode field placeholder. The digits are a Malaysian example, not data. */
		postcodeExample: "e.g. 50450",
		/** Topbar fallback identity NAME when nobody is signed in — describes the ROLE, never a company. Same term as agencyNoun / portalNameAgency. */
		roleNameAgency: "Agency",
		/** Topbar role line for a PR tied to an agency. "PR" stays English in every locale; zh reuses the established 签约 PR from the Agency-Tied filter. */
		rolePrAgencyTied: "PR · Agency-Tied",
	},
	ssPortal: {
		/** Rendered name for the stored offer id `leave_agency`. The other nine offer ids reuse `adminService.cat*`. */
		offerLeaveAgency: "Leave agency",
		/** The `others` offer once the requester has named their own service; the name is their content. */
		othersNamed: "Others - {name}",
		/** Blurb under the offer picker. The offer's own `summary` is POSTED as the description and stays English at the source. */
		offerTransportationSummary:
			"Shift pickup, late-night return, and outlet transfers",
		offerDeliverySummary: "Outfits, heels, props, and supplies sent to venue",
		offerWardrobeSummary:
			"Gown rental, dress code sourcing, and styling coordination",
		offerMakeupSummary: "Professional makeup before VIP or launch events",
		offerVipEscortSummary:
			"Premium table hosting and high-value guest coverage",
		offerUniformSummary:
			"Uniform handling, badge printing, and compliance docs",
		offerEmergencyCoverSummary:
			"Last-minute replacement PR sourcing and dispatch",
		offerTrainingSummary:
			"Tier upgrades, coaching sessions, and certification fees",
		offerOthersSummary: "Name your own service — describe what you need below",
		offerLeaveAgencySummary:
			"Before 1 year you must raise a support ticket for early leave",
		/** Remark placeholder for the stored offer id `transportation`. */
		hintTransportation: "Pickup location and destination",
		hintDelivery: "What to deliver and delivery address",
		hintWardrobe: "Outfit or item needed, size, and occasion",
		hintMakeup: "Event, start time, and look required",
		hintVipEscort: "Guest or table, venue, and coverage hours",
		hintUniform: "Uniform or document type and quantity",
		hintEmergencyCover: "Outlet, shift time, and PRs needed",
		hintTraining: "PR name and training topic or tier goal",
		hintOthers: "Details for your custom service",
		hintLeaveAgency: "Reason and intended last working date",
		/** Label for the stored order status `pending_admin`; the value itself is untouched. */
		statusPendingAdmin: "Pending Admin Review",
		statusAccepted: "Accepted",
		statusRejected: "Rejected",
		statusPendingAgency: "Pending agency",
		statusAwaitingPr: "Awaiting PR",
		statusAwaitingOutlet: "Awaiting outlet",
		statusAwaitingBoth: "Awaiting PR & outlet",
		statusConfirmed: "Confirmed",
		statusDeclined: "Declined",
		statusPaid: "Paid",
		/** Admin/PR/outlet acceptance of a service order — a different action from `common.approve`, which the agency uses. */
		accept: "Accept",
		/** Money the agency pays out on the order. The figure beside it is formatted by formatRM. */
		out: "Out",
		inAmount: "In {amount}",
		/** Whole line, not glued fragments — Chinese reorders the parts around the same three holes. */
		orderMoneyLine: "In {inAmt} · Out {outAmt} · Raised by {who}",
		/** Same line when no cost has been set yet — a separate sentence rather than a substituted amount. */
		orderMoneyPendingLine: "In {inAmt} · Cost pending admin · Raised by {who}",
		supportTicketRaisedBy: "Support ticket · Raised by {who}",
		acceptedAt: "Accepted {when}",
		agencyApprovedAt: "Agency approved {when}",
		/** Stands in for the cost figure before admin sets one. */
		tbc: "TBC",
		/** Pill on a leave-agency record, which is a support ticket rather than a billable service. */
		support: "Support",
		serviceRequestTitle: "Service request",
		bookAgencyService: "Book agency service",
		orderAgencyService: "Order agency service",
		leaveHint:
			"Before 1 year with your agency you must raise a support ticket to leave early.",
		agencyBookHint:
			"Book on behalf of a PR or outlet — they will be notified to accept or decline.",
		outletOrderHint:
			"Request an add-on from your agency — transportation, delivery, wardrobe, and more.",
		prOrderHint: "Request an add-on service — admin will review and confirm.",
		/** Field label over the offer picker. */
		service: "Service",
		amountOutRm: "Amount out (RM)",
		/** Beside the amount field — the offer's default rate, formatted by formatRM at the call site. */
		defaultAmount: "default {amount}",
		amountInRm: "Amount in (RM) · outlet recovery",
		amountInPlaceholder: "0 if agency absorbs",
		serviceTime: "Service time",
		reason: "Reason",
		notes: "Notes",
		reasonPlaceholder: "Reason for early leave…",
		notesPlaceholder: "Pickup address, delivery items, outlet contact…",
		/** Toast when a leave-agency request is submitted with an empty reason. */
		enterReasonForEarlyLeave: "Enter a reason for early leave",
		/** Chinese has no plural — two keys rather than an appended "s". */
		bookingsNeedResponseOne: "{n} booking needs your response",
		bookingsNeedResponseMany: "{n} bookings need your response",
		outletBanner:
			"Order agency add-ons for your venue — delivery, emergency cover, styling, and more.",
		prBannerWithLeave:
			"Request transportation, makeup, wardrobe, and other services — or raise Leave agency under Service.",
		prBanner:
			"Request transportation, makeup, wardrobe, and other services for your shifts.",
		/** Whole sentence: the stored `leave` / `transfer` discriminant picks the key, it is never spliced mid-line. */
		leaveTicketSubmitted: "Leave ticket submitted {when}",
		transferRequestSubmitted: "Transfer request submitted {when}",
		orderService: "Order service",
		yourServiceOrders: "Your service orders",
		recordCountOne: "{n} record",
		recordCountMany: "{n} records",
		noServiceOrders: "No service orders yet",
		raiseSupportTicket: "Raise support ticket",
		submitToAdmin: "Submit to admin",
		/** Column head and the budget input's accessible name. */
		budget: "Budget",
		/** The composer's field caption, which declares the unit the poster types in. */
		budgetRm: "Budget (RM)",
		/** Job-posting column head and field caption. Same Chinese as `ssPortal.notes`, which is the order sheet's word for the same kind of free text. */
		remark: "Remark",
		/** Column head — what the service costs the agency, as opposed to the budget the outlet set. */
		cost: "Cost",
		/** aria-label on the composer's and the queue row's remove button. */
		removeJob: "Remove job",
		editJob: "Edit job",
		enterAmount: "Enter amount",
		/** The outlet picker's empty option. Its VALUE stays "". */
		selectVenue: "Select a venue…",
		loadingVenues: "Loading your venues…",
		venuesLoadFailed:
			"Could not load your venues — reload the page and try again.",
		noLinkedVenues:
			"No linked venues yet — link an outlet before posting a job.",
		serviceType: "Service type",
		nameYourService: "Name your service",
		customServiceName: "Custom service name",
		/** Badge on a job still in the local queue, not yet posted. */
		queued: "Queued",
		noJobPostingsMatch: "No job postings match this filter",
	},
	outletPanels: {
		/** Hours worked on one seal-review row. */
		hoursCount: "{n}h",
		tipsAmount: "{amount} tips",
		/** Estimated payment-voucher total for one PR, before the shift is sealed. */
		pvEstimate: "{amount} PV est.",
		/** Marks the tier the other tiers' multipliers are measured against. */
		baseTier: "base",
		weekRangeTargets: "Week range · {range}",
		noLiveShiftTonight:
			"No live shift tonight — check Calendar page for upcoming events.",
		noShiftsYet: "No shifts yet — use Post Job to create one.",
		/**
		 * Says HOW to point the panels below at a shift (owner, 3 Sep 2026:
		 * "replace this with a hint to let user know"). It used to name the
		 * chosen shift, which stated where the panels already were and never
		 * hinted that it could be changed — the ticked card shows the state now,
		 * so this only has to teach the control.
		 */
		pickShiftForPanels:
			"Tick a shift above to see its PR, labour cost and cutlost below.",
		/** Screen-reader name for that tick — a bare radio says nothing. */
		showShiftDetails: "Show details for {event}",
		suppliedOfDemandPrs: "{supplied}/{demand} PRs",
		/** The amount arrives already formatted with its currency — never bake RM into the key. */
		salesAmount: "{amount} sales",
		savedPill: "Saved {amount}",
		awaitingAgencyRequest: "Awaiting agency · {title} · ~{amount} savings",
		alreadyApplied: "Already applied · {detail}",
		bestEffortIntro:
			"Optimized for {event} — release PRs at {clock}. Paid for hours worked plus commissions; {pct}% of unused wages is estimated savings. Sent home unless the agency reassigns them.",
		bestEffortSaveLine: "~{amount} save ({pct}% of {unused} unused wages)",
		releaseNamesEarly: "Release {names} early",
		demandPrNeeded: "Demand · {n} PR needed",
		suppliedOfDemand: "{supplied}/{demand} supplied",
		slotsPosted: "{n} slots posted",
		prsOnShiftBooked: "PRs on shift · {n} booked",
		noPrsBookedYet: "No PRs booked yet — {detail}",
		/** Lands mid-sentence inside noPrsBookedYet — keep it lower-case in English. */
		openForApplications: "open for applications",
		/** A shift that has ENDED with nobody booked — it is no longer open to anyone. */
		noPrsBookedEnded: "No PRs were booked — this shift has ended.",
		applicantsCount: "Applicants · {n}",
		/** Commission a pay-tier row carries. The % is common to the tier, never per item. */
		commissionDrinksAndTips: "+ drinks & tips",
		commissionDrinksOnly: "+ drinks",
		commissionTipsOnly: "+ tips",
		editNamed: "Edit {name}",
		couldNotSaveTemplate: "Could not save",
		couldNotDeleteTemplate: "Could not delete",
		hoursShift: "{n}h shift",
		shiftsAtVenueOne: "{n} shift at {outlet} · {pr}",
		shiftsAtVenueMany: "{n} shifts at {outlet} · {pr}",
		/** Quick-span pill in the date pickers. The span id ("3d") is what drives selection. */
		span3Days: "3 days",
		span1Week: "1 week",
		bookingsNeedResponseOne: "{n} booking needs your response",
		bookingsNeedResponseMany: "{n} bookings need your response",
		newJob: "New job",
		editJobN: "Edit job {n}",
		addJob: "Add job",
		addAnotherJob: "Add another job",
		queuedJobs: "Queued jobs",
		jobCountOne: "{n} job",
		jobCountMany: "{n} jobs",
		/** Submit button before anything is queued — no count to show yet. */
		postJobsForReviewEmpty: "Post jobs for admin review",
		postJobsForReviewOne: "Post {n} job for admin review",
		postJobsForReviewMany: "Post {n} jobs for admin review",
		yourJobPostings: "Your job postings",
		countOfTotal: "{n} of {total}",
		noServiceOrdersMatch: "No service orders match this filter",
		serviceOrderSubmitted: "Service order submitted for admin review",
		couldNotSubmitServiceOrder: "Could not submit service order — try again",
	},
	prPortal: {
		/** Heading over the three notice bands. Shown on the schedule panel and inside the cancel sheet. */
		cancellationRules: "Cancellation rules",
		/** Schedule calendar legend — the PR's own day state, not a shift status. */
		legendAvailable: "Available",
		legendScheduled: "Scheduled",
		legendPending: "Pending",
		legendNotAvailable: "Not available",
		tapDayToBlockHint:
			"Tap an available day to block it · tap a blocked day to reopen",
		/** {week} arrives already formatted by formatUpcomingWeekLabel(). */
		timetableForWeek: "Timetable · {week}",
		noShiftsThisWeek: "No shifts this week",
		/** {amount} arrives already carrying its currency — no RM lives in the dictionary. */
		deductionLoggedAt: "−{amount} logged · {at}",
		/** A PR can only CANCEL a shift — never accept or decline one. */
		cancelShift: "Cancel shift",
		cancelAndAcceptDeduction: "Cancel & accept −{amount}",
		/** Replaces copy that named the DEMO agency "Atlas" and told PRs they could decline. */
		assignedByAgencyNote:
			"Shifts are assigned by your agency only — outlets may request you, but your agency confirms every assignment. Cancelling notifies your agency.",
		reasonRequired: "Reason (required)",
		cancelReasonPlaceholder: "Describe why you cannot work this shift",
		/** The single band shown when the agency's cancellation rule is DISABLED. */
		bandAnyTimeLabel: "Any time before shift",
		bandAnyTimeOutcome: "Free cancel — your agency charges no cancellation fee",
		/** Every hour and percentage in the band rows is a hole filled from the agency's own rule — never baked into the copy. */
		bandFreeLabel: "{free}h+ before shift",
		bandFreeOutcome: "Cancel or mark unavailable — no deduction",
		bandShortLabel: "{short}h – {free}h before",
		bandLateLabel: "<{short}h before OR {min}+ min late",
		/** Shared by the short-notice and late bands — they differ only in {pct}. */
		bandWagePctOutcome: "−{pct}% daily wages on next PV",
		cancelOnTimeHeadline: "On time notice — no pay deduction",
		cancelOnTimeDetail:
			"{hours}h+ before shift · your agency will reassign coverage.",
		/** A DISABLED rule is not "0% everywhere" — it is no cancellation charge at all. */
		cancelNoChargeDetail: "Your agency does not charge for cancellations.",
		cancelShortNoticeHeadline: "Short notice — −{amount} from next PV",
		cancelShortNoticeDetail:
			"Less than {free}h but more than {short}h before start.",
		cancelLateHeadline: "Late cancel — −{amount} from next PV",
		cancelLateDetailBefore:
			"Less than {short}h before start · same rule as arriving {min}+ min late.",
		cancelLateDetailStarted:
			"Shift already started or passed · same rule as arriving {min}+ min late.",
		/** Weekly grid day status. receipts.pending is a receipt review state and is deliberately not reused here. */
		pendingVerification: "Pending verification",
		verifiedDayCount: "{n} verified",
		pvIssuedEverySunday: "PV issued every Sunday",
		withdrawDisputeOnDay: "Withdraw dispute on {day}",
		/** One dispute per day PER COMPONENT — {component} is the income row, already translated at the call site. */
		disputeAmountOnDay: "Dispute {component} on {day}",
		tapAmountToDisputeHint:
			"Tap any amount to dispute · tap a red amount to withdraw a mistaken dispute.",
		weekCollapsedHint: "{week} · {total} · {verified}/7 verified",
		verifiedDays: "Verified days",
		pvWillBeSentOn: "PV will be sent on {day} after this week ends",
		/** {total} arrives already formatted by formatRM. */
		runningTotal: "Running total {total}",
		weekTotal: "Total {total}",
		reviewAndSignTotal: "Review & sign · {total}",
		/** PV workflow states as the PR reads them — keyed by the API enum. Deliberately NOT payroll.status*, which is the agency's wording for the same states. */
		pvStatusPendingReview: "Pending review",
		pvStatusSent: "Awaiting your review",
		pvStatusSigned: "Signed",
		pvStatusPaid: "Paid",
		pvStatusDisputed: "Disputed",
		/** Proof is mandatory on a dispute. */
		attachImages: "Attach files (images)",
		removeImage: "Remove image",
		quickReason: "Quick reason",
		/** Chip CAPTION only. PV_DISPUTE_PRESETS[].label stays English — the code matches on it — and .reason stays English because it is the text sent to the agency. */
		presetUnmatchCommission: "Unmatch commission",
		presetMissingRecord: "Missing record",
		presetUnmatchWages: "Unmatch wages",
		presetRepeatedRecord: "Repeated record",
		presetOthers: "Others",
		disputeDetailPlaceholder: "Add detail for your agency…",
		disputeReason: "Dispute reason",
		withdrawDisputeTitle: "Withdraw dispute?",
		disputeThisAmount: "Dispute this amount",
		raiseDispute: "Raise dispute",
		withdrawExplainer:
			"Flagged this amount by mistake? Withdraw the dispute and it returns to verified.",
		withdrawDispute: "Withdraw dispute",
		submitDispute: "Submit dispute",
		vipNight: "VIP night",
		addressDistanceAway: "{address} · {distance} away",
		/** The PR's own take-home. NOT rosterGrid.estPayout, whose zh is 预计支出 — the agency's spend on the same shift. */
		estPayout: "Est. payout",
		outletRating: "{rating} outlet",
		outletContact: "Outlet contact",
		openDirectionsInMaps: "Open directions in Maps",
		/** Badge on the payroll week the PR is inside now. approvals.current is NOT reusable — its zh reads 待处理. */
		currentWeek: "Current",
	},
	adminAudit: {
		/** Audit Log role picker — the page head under the shared "Audit Log" title. */
		pickerSubtitle: "Select a user type to view its activity log.",
		chooseRole: "Choose Role",
		chooseRoleHint:
			"Open the audit log for admin, PR, outlet, agency, or others.",
		/** The five role TABS. The stored key (admin/pr/outlet/agency/others) and the route slug are untouched — only the card label is resolved. */
		roleAdmin: "Admin",
		roleAdminHint: "View activity from platform administrators.",
		/** "PR" is the product's term for the role and is in the DB — English in every locale. */
		rolePr: "PR",
		rolePrHint: "View activity from PR representatives.",
		roleOutlet: "Outlet",
		roleOutletHint: "View activity from outlet users.",
		roleAgency: "Agency",
		roleAgencyHint: "View activity from agency users.",
		roleOthers: "Others",
		roleOthersHint: "View activity from other user types.",
		/** {role} arrives already translated via auditLogRoleLabel(). */
		roleAuditLogTitle: "{role} Audit Log",
		roleActivity: "{role} Activity",
		auditedActionsBy: "Audited actions performed by {role} users",
		/** The two date-range filter labels. */
		dateFrom: "From",
		dateTo: "To",
		/** The unfiltered option's LABEL. Its value stays "all", and each recorded action code (CREATE, UPDATE, …) renders verbatim. */
		allActions: "All Actions",
		allTables: "All Tables",
		/** Log table column headers, reused as the detail dialog's card captions. */
		colTimestamp: "Timestamp",
		colUser: "User",
		colAction: "Action",
		colTable: "Table",
		colIpAddress: "IP Address",
		colDetail: "Detail",
		colUserAgent: "User Agent",
		/** aria-label on the row's eye button. */
		viewDetail: "View audit log detail",
		/** Shown in place of a user when the log row has no userId. A UI fallback, not a recorded value. */
		systemActor: "System",
		loadingLogs: "Loading audit logs…",
		loadFailed: "Failed to load audit logs",
		noLogsFound: "No audit logs found.",
		showingEntries: "Showing {from} - {to} of {total} entries",
		/** aria-labels on the pager arrows. */
		previousPage: "Previous page",
		nextPage: "Next page",
		detailTitle: "Audit Log Detail",
		/** Heading over the before/after diff table. */
		changes: "Changes",
		/** Diff table captions only — the column name and both values below them are recorded data and stay verbatim. */
		colField: "Field",
		colOldValue: "Old Value",
		colNewValue: "New Value",
		deletedEntityData: "Deleted entity data",
		createdEntityData: "Created entity data",
		noChangesData: "No changes data available",
	},
	webUi: {
		/** PasswordInput's reveal toggle — aria-label only, no visible text. */
		showPassword: "Show password",
		/** PasswordInput's toggle once the value is revealed. */
		hidePassword: "Hide password",
		/** SidebarTrigger / SidebarRail. Distinct from shell.expandSidebar / shell.collapseSidebar, which are direction-aware labels on the portal shell's own button; these two controls only toggle. */
		toggleSidebar: "Toggle sidebar",
		/** Screen-reader-only SheetTitle on the mobile sidebar sheet (Radix requires a title). */
		sidebar: "Sidebar",
		/** Screen-reader-only SheetDescription paired with webUi.sidebar. */
		sidebarMobileHint: "Displays the mobile sidebar.",
		/** DonutChart's aria-label when every slice is zero. */
		chartNoData: "No data yet",
	},
	adminSubscription: {
		/** Card title over the plan catalogue table. */
		plansTitle: "Plans",
		/** Card description under plansTitle. */
		plansHint: "Manage plans and billing cycles",
		/** Billing-cycle filter: the "all" OPTION LABEL and its placeholder. The stored value stays "all". */
		allCycles: "All Cycles",
		/** aria-label on the billing-cycle filter trigger. */
		filterByBillingCycle: "Filter by billing cycle",
		/** Toolbar button, sheet title on create, and the create submit button — one label for one action. */
		createPlan: "Create Plan",
		/** Column head and the matching field label in the plan editor. */
		colAudience: "Audience",
		/** Column head and field label. formatPrice emits no symbol, so this is the only place the currency is named. */
		colPrice: "Price (RM)",
		/** Column head and field label for the plan's volume tier. */
		colCoverage: "Coverage",
		/** Column head over the plan's updatedAt. */
		colLastEdited: "Last edited",
		loadingPlans: "Loading plans…",
		plansLoadFailed: "Failed to load plans",
		noPlansFound: "No plans found",
		/** aria-label on the per-row edit button; {name} is the plan name, which stays English. */
		editPlanNamed: "Edit {name}",
		/** Coverage cell on the POS add-on row — longer than plans.posAddonCapacity, which the plan cards use. */
		posSyncAddon: "POS sync add-on",
		/** Pagination summary; mirrors adminBusiness.showingSubscriptions. */
		showingPlans: "Showing {from} - {to} of {total} plans",
		/** Rendered label for a stored subscriptionType of "agency" — resolved by planAudienceLabel. The stored value never changes. */
		audienceAgency: "Agency",
		/** Rendered label for a stored subscriptionType of "outlet" — resolved by planAudienceLabel. */
		audienceOutlet: "Outlet",
		/** Plan editor sheet title when editing. */
		editPlan: "Edit Plan",
		editPlanHint: "Update the plan details.",
		/** Create-sheet line while the Audience field reads Agency. */
		createPlanHint: "Add a new plan for agencies.",
		/** The same line while the Audience field reads Outlet (its default). */
		createPlanHintOutlet: "Add a new plan for outlets.",
		/** Field label. The NAME itself is data the admin types here and stays English. */
		planName: "Plan Name",
		/** The examples are plan names, so they stay English inside the translated hint. */
		planNamePlaceholder: "e.g. Basic, Pro, Enterprise",
		planNameRequired: "Plan name is required",
		priceMinimum: "Price must be 0 or more",
		selectAudience: "Select audience",
		selectBillingCycle: "Select billing cycle",
		/** aria-label on the coverage number input. */
		coverageAmount: "Coverage amount",
		/** aria-label on the PRs / PV picker. The units themselves are stored and stay English. */
		coverageUnit: "Coverage unit",
		/** aria-label on the day / week / month / year picker. */
		coveragePeriod: "Coverage period",
		/** Coverage-period OPTION LABEL for the stored value "day". The other three periods reuse subscription.billedWeekly / billedMonthly / billedAnnually. */
		periodDaily: "Daily",
		/** {value} is the composed coverage string (e.g. "5 PRs/day") and is never translated. */
		shownOnPlanAs: "Shown on the plan as {value}.",
		coverageHint: "Volume tier shown on the plan. Optional.",
		activeStatus: "Active Status",
		activeStatusHint: "Set plan as active or inactive.",
		/** aria-label on the status Switch. */
		toggleActiveStatus: "Toggle subscription active status",
		/** Submit button when editing; matches rbac.saveChanges word-for-word in both locales. */
		saveChanges: "Save Changes",
	},
	adminBits: {
		/** Multi-day filter's empty label when the caller passes none. Chinese has no plural, so it matches adminService.selectDate. */
		selectDates: "Select date(s)",
		/** Only rendered for three dates or more — one and two are spelled out as the dates themselves. */
		datesSelected: "{n} dates selected",
		clearDates: "Clear dates",
		clearDate: "Clear date",
		/** aria-label on a filter's clear button; {label} arrives already translated from the calling page. */
		clearNamed: "Clear {label}",
		setAccountActiveHint: "Set account as active or inactive.",
		setModuleActiveHint: "Set module as active or inactive.",
		/** The example key stays English — moduleKey is a stored value the admin types verbatim. */
		moduleKeyPlaceholder: "e.g. payment_voucher",
		/** Spoken form of the stored permissionType `create`, for the C/R/U matrix aria-labels. Matches rbac.cCreate's wording. */
		permCreate: "Create",
		permRead: "Read",
		permUpdate: "Update",
		/** aria-label on one C/R/U checkbox; mirrors rbac.allFor. {name} is a moduleName and stays as stored. */
		permFor: "{perm} for {name}",
		/** Placeholder body on the not-yet-built RBAC and Business section pages. */
		connectApiHint: "Connect your {name} API to populate this section.",
		connectUserApiHint:
			"Connect your {name} user API to populate this section.",
		/** Card title on the generic user-type placeholder page. */
		namedUsers: "{name} users",
		setNegotiatedQuote: "Set negotiated quote",
		setNegotiatedQuoteHint:
			"Users who click “negotiate price” land here as a Plan Request. Enter the settled price, then resolve.",
		/** {name} is a plan name and stays English — standing owner decision. */
		planNamed: "Plan: {name}",
		noCurrentPlan: "No current plan",
		quotedPriceRm: "Quoted price (RM)",
		quotePlaceholder: "e.g. 4500",
		leaveBlankNoPrice: "Leave blank to resolve without recording a price.",
		enterValidAmountRm: "Enter a valid non-negative amount in RM",
		saveQuoteAndResolve: "Save quote & resolve",
	},
	adminPr: {
		/** Admin → User management → PR. Card title over the PR accounts table. */
		title: "PR accounts",
		/** Card blurb. Says the Agencies column is a LIST, because a PR can hold a different tier at each agency. */
		subtitle:
			"Platform users with the PR role. Agencies column shows every agency a PR belongs to.",
		searchPlaceholder: "Search PRs…",
		/** Accessible name for the PR search box. */
		searchAria: "Search PRs by name, email, or agency",
		/** Table column AND detail field for user.legalName. Same zh as managePr.legalIcName — one Chinese term for the name on the IC. */
		legalName: "Legal name",
		/** Table column AND detail field for user.phoneNum. Same zh as managePr.mobile. */
		phone: "Phone",
		/** The Agencies table column and the Agencies tab of the detail sheet. */
		agencies: "Agencies",
		loadingPrs: "Loading PR users…",
		prsLoadFailed: "Failed to load PR users",
		noPrsFound: "No PR users found",
		/** Takes the PR role back; the account survives. Not a delete. */
		removePr: "Remove PR",
		/** Pagination summary. Mirrors admin.showingAdmins. */
		showingPrs: "Showing {from} - {to} of {total} PRs",
		/** The agency combobox's unfiltered option. The stored filter value stays "all". */
		allAgencies: "All agencies",
		/** Combobox trigger label when the selected agency id is not in the loaded list. */
		agencyFallback: "Agency",
		filterByAgency: "Filter by agency",
		searchAgenciesPlaceholder: "Search agencies…",
		searchAgenciesAria: "Search agencies",
		noAgenciesFound: "No agencies found",
		/** Heading over the agency list — the row popover and the Agencies tab. */
		agenciesCount: "Agencies ({n})",
		/** Accessible name for the Agencies-cell popover, singular. Chinese has no plural, so this and showAgenciesForPr share one zh. */
		showAgencyForPr: "Show {n} agency for this PR",
		/** Plural half of showAgencyForPr — two whole sentences, not one with a noun swapped in. */
		showAgenciesForPr: "Show {n} agencies for this PR",
		/** Title of the admin PR detail sheet. */
		detailsTitle: "PR Details",
		detailsSubtitle: "PR account profile and the agencies this PR is tied to.",
		/** Hero meta line. {names} is the joined list of agency names — a stored fact, never translated. */
		agencyTiedNames: "Agency-Tied · {names}",
		notTiedToAnyAgency: "Not tied to any agency",
		tabPersonal: "Personal Info",
		tabContact: "Contact",
		tabShowcase: "Showcase",
		sectionIdentity: "Identity",
		/** Detail-field label. Kept apart from admin.colDisplayName ("Display Name"), which is the table column header. */
		fieldDisplayName: "Display name",
		/** Label only. The value (user.idType) is a stored code and renders as saved. */
		idType: "ID type",
		idNumber: "ID number",
		/** Label only. user.gender is a stored value with no resolver, so it renders as saved. */
		gender: "Gender",
		/** Label only. The value goes through raceLabel(), which falls through on free-text entries. */
		race: "Race",
		dateOfBirth: "Date of birth",
		/** Label only. The value is free text and renders as saved. */
		nationality: "Nationality",
		/** Languages the PR picked at sign-up. Values go through languageListLabel(). */
		languages: "Languages",
		/** When the PR account was created. */
		joined: "Joined",
		/**
		 * The two ID scans from sign-up Step 4. "Identity documents" rather than
		 * "IC photos": a foreign PR signs up with a passport, and calling that an
		 * IC would be wrong on the one screen an admin uses to check it.
		 */
		sectionIdDocuments: "Identity documents",
		idDocumentsHint: "Captured at sign-up. Click a scan to open it full size.",
		idFront: "Front",
		/** A passport is captured as one page, so this slot is empty by design for one. */
		idBack: "Back",
		idPhotoMissing: "Not uploaded",
		/** Accessible name for the scan tile — it opens the zooming viewer. */
		openScan: "Open scan to zoom",
		zoomIn: "Zoom in",
		zoomOut: "Zoom out",
		zoomReset: "Reset zoom",
		sectionVerification: "Verification",
		/** Label only — the value is a stored enum resolved by verificationLabel(). */
		verificationStatus: "Status",
		verifyDraft: "Draft",
		verifyPending: "Pending review",
		verifyVerified: "Verified",
		verifyRejected: "Rejected",
		/** Yes/no — the signature itself is never rendered here. */
		signatureOnFile: "Signature on file",
		sectionContact: "Contact information",
		/** Home address, sign-up Step 2. Same zh as the settings block — one term per field. */
		sectionAddress: "Home address",
		addressHint: "The address the PR gave when signing up",
		addressLine1: "Address line 1",
		addressLine2: "Address line 2",
		city: "City",
		postcode: "Postcode",
		state: "State",
		country: "Country",
		sectionPayout: "Payout details",
		payoutHint: "Bank account wages are paid into",
		bankName: "Bank",
		bankAccountNo: "Account number",
		/** Admin chrome ABOUT the comcard — the card itself is not rendered here, so this follows the viewer's language. Same zh as approvals.comcard. */
		sectionComcard: "Comcard",
		comcardHint: "Measurements shown on the PR's comcard",
		/** Same zh as managePr.statHeight. The unit (cm) rides on the value. */
		height: "Height",
		/** Same zh as managePr.statWeight. The unit (kg) rides on the value. */
		weight: "Weight",
		/** The three comcard measurements. Units (cm) ride on the values. */
		bust: "Bust",
		waist: "Waist",
		hip: "Hip",
		age: "Age",
		/** Age formatted at the call site — ageFromDob() runs outside React and returns the number only. */
		ageYears: "{n} years",
		/** Same noun as managePr.portfolioGallery, with the count. */
		portfolioGalleryCount: "Portfolio gallery ({n})",
		noPortfolioPhotos: "No portfolio photos uploaded yet.",
		/** alt text on a portfolio thumbnail — read aloud, so it follows the viewer's language. */
		portfolioPhotoAlt: "Portfolio {n}",
		notLinkedToAnyAgency: "This PR is not linked to any agency.",
		/** Badge on an agency row in the detail sheet. Display only — nothing is stored under this word. */
		linked: "Linked",
	},
	webShell: {
		/** Brand splash shown while client-side portal auth resolves. */
		gettingReady: "Getting things ready…",
		/** aria-label on the splash's live region. No ellipsis — a screen reader announces this, it does not read it. */
		loadingLabel: "Loading",
		/** Stands in for the admin header's displayName when the profile has no name yet. */
		userFallback: "User",
		notFoundTitle: "Page not found",
		notFoundBody:
			"Sorry, we couldn't find the page you're looking for. The page might have been removed or the URL might be incorrect.",
		/** Same 仪表板 as admin.navDashboard — one word for the same destination. */
		backToDashboard: "Back to dashboard",
		/** Back link on the two public legal pages. */
		backToHome: "Back to home",
		/** Eyebrow above the title on /policy and /delete-account. */
		legalEyebrow: "Legal",
		/** The /policy heading AND the link to it from /delete-account — one key so they cannot drift. */
		privacyPolicyTitle: "Privacy Policy",
		deleteAccountTitle: "Delete your account",
		/** Whole sentence: both dates arrive as stored English constants from lib/legal, and Chinese orders label and date differently. */
		effectiveUpdated: "Effective {effective} · Last updated {updated}",
		/** Colon baked in; the WhatsApp link follows in code. */
		privacyContact: "Privacy contact:",
		/** Colon baked in; the WhatsApp link follows in code. */
		supportContact: "Support:",
		/** Footer of /policy. {year} is computed in code; InnocenZ is the brand and stays. 版权所有 matches the landing dictionary's wording. */
		rightsReserved: "© {year} InnocenZ. All rights reserved.",
		/** Eyebrow above the /about title — the landing footer's "Company" column, which links here. */
		companyEyebrow: "Company",
		aboutTitle: "About InnocenZ",
		/** The /legal heading AND the footer's Terms/Legal destination. */
		legalTitle: "Terms & legal",
		legalIntro:
			"These are the terms and declarations you accept when you create an InnocenZ account, shown exactly as they appear at sign-up. How we handle personal data is set out separately in the Privacy Policy.",
		/** /legal group heading — what the web sign-up for an outlet or agency asks you to accept. */
		legalOutletAgencyHeading: "Outlet and PR Agency accounts",
		/** /legal group heading — what the PR app's sign-up asks you to accept. */
		legalPrHeading: "PR accounts",
		relatedDocuments: "Related documents",
		/** Colon baked in; the WhatsApp link follows in code. */
		contactUs: "Contact us:",
	},
	adminOrg: {
		/** Admin → User management → PR Agency: the table card's own title. */
		agencyOrganizations: "PR Agency organizations",
		agencyOrganizationsHint:
			"Click a row to open agency details and linked PRs. Search agencies or filter by status.",
		searchAgenciesPlaceholder: "Search agencies…",
		/** aria-label on the agency search box. */
		searchAgenciesAria: "Search agencies by name",
		/** Badge beside a LINKED organisation an admin has switched off. */
		orgDeactivatedBadge: "Deactivated",
		orgDeactivatedHint:
			"An admin switched this organisation off — nobody there can sign in until it is activated again.",
		searchOutletsPlaceholder: "Search outlets…",
		/** aria-label on the venue search box. */
		searchOutletsAria: "Search outlets by name",
		/** Agency-table column head over agency_code. The VALUE stays as stored. */
		colCode: "Code",
		failedToLoadAgencies: "Failed to load agencies",
		noAgenciesFound: "No agencies found",
		/** aria-label on an agency row's eye button. */
		viewAgencyDetails: "View agency details",
		/** Sub-label under an agency's name. SSM is the Malaysian registrar's own acronym and is identical in both locales — the template exists only so the row is not half raw English. */
		ssmValue: "SSM {no}",
		/** Pagination footer. Same shape as admin.showingAdmins so Chinese can reorder the figures. */
		showingAgencies: "Showing {from} - {to} of {total} agencies",
		showingOutlets: "Showing {from} - {to} of {total} outlets",
		/** Row / card action. 暂停 (not 停用) so it pairs with admin.statusSuspended 已暂停 — 停用 is already 'inactive'. */
		suspend: "Suspend",
		agencyDetailsTitle: "PR Agency Details",
		agencyDetailsHint: "Agency profile and the PRs managed under it.",
		/** Hero subtitle. {code} is the stored agency_code and is never translated. */
		agencyCodeValue: "Agency code {code}",
		/** Tab LABEL only — the Tabs value stays "basic". */
		tabBasicInfo: "Basic Info",
		/** Tab LABEL only (value stays "prs"). "PR" stays "PR"; Chinese has no plural, so the s is dropped rather than transliterated. */
		tabPrs: "PRs",
		/** Field label over agency.contactName. */
		ownerContact: "Owner / contact",
		/** Field label over an organisation's contact number — 电话 rather than 手机号, because an org line may not be a mobile. */
		phone: "Phone",
		/** Section heading on the agency sheet. Not agencyMisc.organization, whose zh is 公司名称 (the NAME field, a different fact). */
		organization: "Organization",
		/** Field LABEL. The name itself is a record the admin edits and stays as typed. */
		agencyName: "Agency name",
		agencyCode: "Agency code",
		ssmOrgNo: "SSM / Org No.",
		outletDetailsTitle: "Outlet Details",
		outletDetailsHint:
			"Venue profile, location, and team — as submitted by the outlet.",
		/** Tab LABEL only — the Tabs value stays "business". */
		tabBusiness: "Business",
		/** Tab LABEL only — the Tabs value stays "location". */
		tabLocation: "Location",
		/** Tab LABEL only — the Tabs value stays "team". */
		tabTeam: "Team",
		businessInformation: "Business information",
		/** Field label over outlet.name. */
		venue: "Venue",
		ssmNo: "SSM No.",
		businessLicense: "Business license",
		venueLocation: "Venue location",
		/** Label over the raw lat, lng pair — the figures themselves are never localised. */
		coordinates: "Coordinates",
		/** Read-only admin label. geofence.radius is the outlet's own editable field; this is the longer admin spelling of the same fact. */
		geoFenceRadius: "Geo-fence radius",
		linkedAgencies: "Linked agencies",
		linkedAgenciesHint:
			"The agencies this venue works with. The outlet requests a link in its Settings and each agency accepts or declines — an admin does not set this.",
		noAgenciesLinked:
			"No agencies linked. This venue cannot post a shift until it links one in Settings and that agency approves it.",
		noAgencyApprovedYet:
			"No agency has approved yet — every Post Job attempt from this venue is refused until one does.",
		/** Rendered label for a stored agency_outlet.approve_status of "approved". */
		linkWorkingWithVenue: "Working with this venue",
		/** approve_status "pending". */
		linkAwaitingAgency: "Awaiting the agency's decision",
		/** approve_status "rejected" — never accepted in the first place. */
		linkDeclinedByAgency: "Declined by the agency",
		/** approve_status "ended". Kept distinct from "declined": these two DID work together, which is a different support conversation. */
		linkPartnershipEnded: "Worked together — partnership ended",
		/** {date} arrives already formatted by formatDate against the active locale. */
		joinedOn: "Joined {date}",
		/** Catch-all section for sub-roles TEAM_GROUPS does not name. */
		otherMembers: "Other members",
		teamOwnerHint: "Venue owner · signs up the outlet and manages settings",
		/** The agency's own owner lane — the venue wording above says "outlet", which is wrong on the agency sheet. */
		teamAgencyOwnerHint:
			"Agency owner · signs up the agency and manages settings",
		/* ── The member page (admin), reached from either Team tab ───────────── */
		memberPageTitle: "Team member",
		/* ── The cross-organisation "Team members" screens ─────────────────── */
		teamMembersTitle: "Team members",
		/* The human-readable account id (INNATAGY0001). Called an ID on screen, never a code — agency_code already owns that word. */
		memberAge: "Age",
		memberCodeLabel: "Member ID",
		memberCodePrefix: "Member ID prefix",
		/* Deactivating a membership REVOKES the portal role behind it, so the two directions are not symmetric and neither is silent. */
		memberDeactivateTitle: "Switch this membership off?",
		memberDeactivateBody:
			"They lose their portal role for this organisation as well, so switching them back on will ask you which lane to restore. Their login and any other organisation they belong to are untouched.",
		memberActivateTitle: "Switch this membership back on",
		memberActivateBody:
			"Their old lane went with the role that was revoked, so choose the one they are coming back as.",
		/* Marks Owner and Guarantor in the restore list. Guarantor reads like a
		   junior lane and is not one — the model calls it "stands in for the
		   owner, at owner level — including paying PRs". */
		memberOwnerLevelTag: "owner-level",
		/* Shown only once an owner-level lane is chosen. An admin MAY grant these
		   (owner's decision, 14 Sep 2026) as a failsafe when the organisation has
		   asked them to; the sentence is there so it is never a casual pick. */
		memberOwnerLevelWarning:
			"Owner and Guarantor both carry full authority over this organisation — a Guarantor stands in for the owner, including paying PRs. Grant one only if the organisation has asked you to. The change is recorded against your account.",
		/* The org sheet's Team tab is a doorway to the full list, not a second copy of it. */
		teamTabDoorwayHint:
			"Everyone on this team, with search, filters and their full records, lives on the Team members page.",
		teamTabOpenList: "Open this team",
		teamMembersOneOrg: "One organisation",
		teamMembersShowAll: "Show every organisation",
		teamMembersAgencyHint:
			"Every operator across every PR agency — owners, financial heads, guarantors and directors.",
		teamMembersOutletHint:
			"Every operator across every venue — owners, financial heads, ops heads, guarantors and directors.",
		/* Said on the card, not in a tooltip. Since 0160 the sub-role is a column on the MEMBERSHIP row, so someone in two organisations can hold a different one in each — which is the opposite of what this note used to say, and the reason it had to change with the schema. */
		teamMembersLaneNote:
			"Sub-role belongs to the membership, so the same person can hold a different one at each organisation they work in.",
		teamMembersSearchPlaceholder: "Search people or organisations…",
		teamMembersSearchAria:
			"Search team members by name, email, phone or organisation",
		teamMembersNone: "No team member matches this search.",
		teamMembersShowing: "Showing {from} - {to} of {total} team members",
		memberPageHint:
			"Everything the platform holds on this person, and every organisation they belong to.",
		memberNotInTeam: "This person is no longer on this organisation's team.",
		memberRoleHere: "Role in this organisation",
		memberRoleHereHint: "The lane this person works in, and when they joined.",
		memberSubRole: "Sub-role",
		membershipStatus: "Membership status",
		/** A stored membership `pending` — asked to join, nobody has answered yet. */
		membershipStatusPending: "Awaiting approval",
		/** A stored membership `rejected` — the request was turned down; never a member. */
		membershipStatusDeclined: "Declined",
		membershipId: "Membership ID",
		memberAccount: "Account",
		memberAccountHint: "The login itself — separate from the membership above.",
		memberLoginEmail: "Login email",
		memberAccountStatus: "Account status",
		memberLanguage: "Language",
		memberUserId: "User ID",
		memberPersonal: "Personal details",
		memberPersonalHint:
			"From the person's own profile. Most organisation operators never fill this in — an invite only asks for an email.",
		memberFullName: "Full name",
		memberNationality: "Nationality",
		memberGender: "Gender",
		memberDob: "Date of birth",
		memberIdType: "ID type",
		memberIdNo: "ID number",
		memberOrgs: "Organisations",
		memberOrgsHint:
			"Every agency and venue this person belongs to, including the one you came from.",
		memberOrgsNone: "No organisation membership on record.",
		memberOrgThis: "You are here",
		memberGrants: "Portal roles granted",
		/* The sub-role above is DERIVED from these grants and is lossy: the fold keeps one role per portal and falls back to Owner when nothing matches. Saying so on the page is what stops an admin trusting a lane nobody granted. */
		memberGrantsHint:
			"The actual RBAC grants. The sub-role above is derived from these, and reads Owner when none match.",
		memberGrantsNone:
			"No portal role granted — the sub-role above is a fallback, not a grant.",
		memberLoading: "Loading member…",
		/** Agency sheet · the address captured at sign-up. A venue says "venueLocation" because its address is also where the shift happens. */
		agencyAddress: "Registered address",
		/** Agency sheet · the mirror of linkedAgencies on the venue sheet. */
		linkedOutlets: "Linked venues",
		linkedOutletsHint:
			"Venues this agency may staff, and requests still waiting on a decision.",
		noOutletsLinked: "No venue is linked to this agency yet.",
		/** {n} venues have said yes — the count that decides whether this agency can be booked at all. */
		outletsApprovedCount: "{n} approved",
		/** The admin sheet's shorter spelling; outletSettings.financeHeadHint is the outlet's own longer one and carries the Sunday due date. */
		teamFinanceHint: "Weekly reconciliation · billing sign-off",
		teamGuarantorHint:
			"Stands in for the owner · same rights while the owner is away",
		teamDirectorHint: "View only · reads every screen, changes nothing",
		loadingPrs: "Loading PRs…",
		/** Spelled out as a second key rather than appending "matching" — Chinese cannot glue that clause on. */
		prsCount: "PRs ({n})",
		prsCountMatching: "PRs ({n} matching)",
		searchPrsPlaceholder: "Search PRs…",
		searchPrsAria: "Search PRs under this agency",
		noPrsMatchSearch: "No PRs match this search.",
		noPrsLinked: "No PRs linked to this agency yet.",
		/** Rendered label for a stored agency_pr.approve_status of "approved". */
		prStatusApproved: "Approved",
		/** approve_status "rejected". */
		prStatusRejected: "Rejected",
		/** approve_status "leave_pending" — the PR asked to leave the agency and the request is undecided. */
		prStatusLeavePending: "Leave pending",
		/** approve_status "left". */
		prStatusLeft: "Left",
		/** alt text on the details hero image. */
		profilePhotoAlt: "{name} profile",
		systemInformation: "System Information",
		createdBy: "Created by",
		createdAt: "Created at",
		updatedBy: "Updated by",
		updatedAt: "Updated at",
		approvalStatus: "Approval Status",
		awaitingFirstApproval: "Submitted signup awaiting first approval",
		/** {entity} is adminOrg.entityAgency / entityOutlet — already translated, because it lands mid-sentence. */
		approvalPendingBody:
			"Waiting for admin approval before this {entity} goes live.",
		approvalActiveBody: "This {entity} is live on the platform.",
		approvalSuspendedBody: "This {entity} has been suspended by an admin.",
		approvalInactiveBody:
			"This {entity} is inactive — its accounts are refused at login until an admin reactivates it.",
		/** The hard off switch (owner, 2 Sep 2026). Suspend keeps a profile-only session; inactive refuses every login. */
		activate: "Activate",
		setInactive: "Deactivate",
		setInactiveBody:
			"Every account in this {entity} will be signed out now and refused at login until an admin presses Activate.",
		confirmSetInactive: "Yes, deactivate",
		/** The person-shaped card (PR / admin accounts). */
		accountActiveBody: "This account can sign in.",
		accountInactiveBody:
			"This account is refused at login until an admin activates it.",
		accountBlockedBody: "This account is blocked and cannot sign in.",
		/** Lower-case on purpose: it lands MID-sentence in the four approval bodies. Not the stored "agency" value, which is never rendered. */
		entityAgency: "agency",
		/** Mid-sentence noun for the four approval bodies. Never compared or sent. */
		entityOutlet: "outlet",
	},
	libTiers: {
		/** Commission halves of one pay-tier row. Both percentages are the tier's own rate — drinks vs services are split by a category column elsewhere, so this is never a per-item figure. */
		drinksTipsPct: "{drinks}% drinks · {tips}% tips",
		/** Optional sales target on a pay-tier row. */
		targetSales: "Target RM {amount}",
		/** Compact-card shorthand for the commission-only column, beside T1…T5. */
		commissionShort: "Comm.",
	},
	webLib: {
		/** Fallback when a password reset (code or old link) fails without a server message. */
		passwordResetFailed: "Could not reset password",
		/** Fallback when PATCH /user/:id rejects a display-name change silently. */
		displayNameUpdateFailed: "Failed to update display name",
		/** Thrown when a profile-image upload is attempted with no access token. */
		notSignedIn: "Not signed in",
		/** Thrown when the profile-image upload answers 401. */
		sessionExpired: "Session expired",
	},
	libShift: {
		/** Check-in hero when no roster slot resolves. */
		tonightsShift: "Tonight's shift",
		/** Check-in hero for an `outlet-pending` slot. */
		outletRequestedPendingApproval:
			"Outlet requested you · pending agency & PR approval",
		/** {agency} is the supplier's own NAME — data, inserted untranslated. */
		agencyAssignedBy: "Agency assigned · {agency}",
		/** Same fact with no agency named — the suffix leaves with its separator rather than trailing a bare dot. */
		agencyAssigned: "Agency assigned",
		/** Both holes arrive already carrying their currency — no RM lives in the dictionary. */
		estShiftPayPerShift: "{pay} shift pay · {rate}/shift",
		/** Replaces copy that told PRs to "approve or decline" — a PR can only CANCEL. */
		eventAgencyAssignment: "Agency assignment — see it in your schedule",
		/** {note} is the agency's own free text when it has one, else libShift.swapRequestFromAgency. */
		swapMoveToOutlet: "Move to {outlet} — {note}",
		/** Lands mid-sentence inside swapMoveToOutlet, hence lowercase in English. */
		swapRequestFromAgency: "agency swap request",
		outletMustConfirmSlot: "{outlet} must confirm your slot on their roster",
		swapAwaitingOutlet: "Swap in progress — awaiting outlet confirmation",
		scheduledOnAgencyRoster: "Scheduled on agency roster",
		outletConfirmedOnBookings:
			"{outlet} confirmed you on their bookings roster",
		/** Names the ROLE, not the demo agency: the two English strings this replaces both said "Atlas". */
		agencyProposedNotConfirmed:
			"Your agency proposed this shift — the outlet has not confirmed yet",
		/** Timetable pill. NOT today.awaitingAgencyConfirm, whose English is "Awaiting agency confirm". */
		awaitingAgency: "Awaiting agency",
		/** Timetable pill. Same term as roster.requestOutletSwap (申请换店). */
		outletSwap: "Outlet swap",
		/** Sentence case. portalShell.pillEnRoute is the same fact SHOUTED for the outlet roster pill. */
		enRoute: "En route",
		/** Replaces copy naming the demo agency ("Atlas confirmed"). */
		outletRequestedAgencyConfirmed:
			"{outlet} requested you — your agency confirmed",
		/** Replaces copy naming the demo agency ("Atlas assigned you"). */
		agencyAssignedCancelPolicy:
			"Your agency assigned you — cancel per agency policy if needed",
		agencyAssignedOnYourRoster: "Agency assigned this shift on your roster",
		liveShiftFromOutletCheckIn: "Live shift from outlet check-in roster",
		/** Catch-all source line. Replaces "Atlas agency roster". */
		agencyRoster: "Agency roster",
		/** Rendered weekday for a WEEKDAY_SHORT token. The token itself stays English — it is persisted on PrPvRow.day and parsed back out of stored dispute text. NOT calendar.wdSun, which is the SHOUTED month-grid head; these land mid-sentence in prPortal.withdrawDisputeOnDay. */
		weekdaySun: "Sun",
		weekdayMon: "Mon",
		weekdayTue: "Tue",
		weekdayWed: "Wed",
		weekdayThu: "Thu",
		weekdayFri: "Fri",
		weekdaySat: "Sat",
	},
	libDemo: {
		/** Receipt slip line — self-logged receipt that DOES carry a stamp. {when} is the stored display stamp ("18 Jun 2026 · 22:15"), filled in rather than glued in front. */
		receiptKeyedAt: "Keyed {when}",
		/** Same line for an OCR-scanned receipt. Same 扫描上传 as receipts.scanned, so the pill and this line cannot drift apart. */
		receiptScannedAt: "Scanned {when}",
		/** Receipt lifecycle badge for the stored status `attached`. Its own key rather than receipts.pending/disputed: those five are the agency's REVIEW states, these are where the receipt sits in the shift → PV → paid chain, and the badge renders in caps. */
		receiptOnShift: "ON SHIFT",
		/** Same badge, stored status `in_pv`. */
		receiptInPv: "IN PV",
		/** Same badge, stored status `paid`. Same 已付款 as payroll.statusPaid. */
		receiptPaid: "PAID",
		/** Same badge, stored status `disputed`. Same 有争议 as receipts.disputed. */
		receiptDisputed: "DISPUTED",
		/** Same badge, the remaining stored statuses. Same 待处理 as receipts.pending. */
		receiptPending: "PENDING",
		/** Remark-field placeholder for a service offer this build has never seen. The known offers keep their own hints (ssPortal.hint*), so only this generic default is here. */
		addJobDetails: "Add job details…",
		/** One part of the outlet shift's adjustments line. 提前放行 matches outletPanels/postJob, not agencyPanels' 提前放班. */
		cutLossReleasedEarly: "{n} released early",
		/** Same line — headcount slots removed from the shift. 名额 is the dictionary's word for a PR headcount slot. */
		cutLossDemandCut: "{n} demand cut",
		/** Same line — sales target dialled below 100%. Chinese puts the percentage after the word, which glued fragments could not express. */
		cutLossTargetPct: "{pct}% target",
		/** Post Job headcount hint when the day is full. {plan} is the plan NAME and stays English by the owner's instruction; {date} arrives already formatted for the active locale. */
		planDayLimitReached: "{plan} plan · {max} PRs/day limit reached for {date}",
		/** Same hint with room left. Says WHICH counter this is — total headcount including agency fill, unlike the picker's named-PR limit beside it. */
		planDayHeadcountAvailable:
			"{plan} plan · {band} PRs/day · {remaining} of {max} headcount available on {date}",
		/** Outlet's PR-rating note placeholder at 1 star. Placeholder only — nothing here is stored (unlike PR_RATING_TAGS, which is). */
		ratingNotePlaceholder1:
			"Serious issue — late, attitude, guest complaint, or floor impact…",
		/** Same placeholder at 2 stars. 着装要求 is the dictionary's term for dress code. */
		ratingNotePlaceholder2:
			"Below standard — drinks, upsell, dress code, or table engagement…",
		ratingNotePlaceholder3:
			"Acceptable shift — one coaching note for next booking…",
		ratingNotePlaceholder4: "Good shift — what would make this a 5 next time?",
		ratingNotePlaceholder5:
			"Standout moment — VIP upsell, bottle push, teamwork, or vibe…",
	},
	/**
	 * The organisation chooser — the screen between signing in and the portal,
	 * shown ONLY to someone who works in two or more agencies or venues.
	 */
	chooseOrg: {
		/*
		 * The platform console, offered beside the organisations (owner,
		 * 11 Sep 2026). An admin who is also on a team holds TWO places to be,
		 * and picking one for them silently is what this screen exists to stop.
		 */
		adminConsoleGroup: "INNOCENZ",
		adminConsoleName: "Admin console",
		adminConsoleHint: "Platform administration — not an organisation",
		title: "Choose your organisation",
		/** Why they are being asked. Says what the choice actually decides, so it does not read as an extra click. */
		body: "You work in more than one. The portal opens for the one you pick, and shows that organisation’s people, shifts and money only.",
		/** Group headings over the cards. Plural of the labels used everywhere else. */
		agencies: "Agencies",
		outlets: "Outlets",
		/** Prefix on each card for this person’s member id INSIDE that organisation. */
		memberId: "Member ID",
		/**
		 * Why a card cannot be opened. Three DIFFERENT reasons, kept apart on
		 * purpose: "you were removed from here" and "this whole organisation is
		 * switched off" are opposite situations — one is about this person, the
		 * other about everybody — and pointing someone at the wrong person to
		 * ask is the failure this screen exists to prevent.
		 */
		membershipInactive: "You were removed from this organisation",
		/** A join request nobody has decided on yet — the OPPOSITE of removed,
		    and it must never borrow that wording. Nothing has gone wrong; they
		    are waiting, and the organisation is the one to chase. */
		membershipPending: "Waiting for this organisation to approve you",
		orgInactive: "This organisation is deactivated",
		unavailable: "Unavailable",
		/** Heading over the cards that cannot be entered. */
		noLongerAvailable: "No longer available",
		noLongerAvailableHint:
			"Ask an InnocenZ admin to restore access. Your other organisations are unaffected.",
		loading: "Loading your organisations…",
		failed: "Could not load your organisations",
		retry: "Try again",
		/** Answers the obvious next question. Sign-out is the only switch today. */
		switchHint: "To work in another one, sign out and sign in again.",
	},
	invitePages: {
		/** The /invite/org-member page heading. */
		joinTheTeam: "Join the team",
		acceptToGetStarted: "Accept your invitation to get started.",
		/** The ?token= search param is absent. The token itself is data and is never translated. */
		missingToken:
			"This invite link is missing a token. Open the link from your email.",
		checkingInvitation: "Checking invitation…",
		/** Heading of the preview-failed card; the server's own message renders beneath it. */
		inviteUnavailable: "Invitation unavailable",
		/** OUR stand-in when the API answered success:false with no message of its own. A message the server did send wins over this and stays as sent. */
		notFound: "Invitation not found",
		/** Stand-in for a bare 404 with no server message. */
		notFoundAskOwner:
			"Invitation not found or already used — ask the owner to send a new invite",
		/** Last-resort body when the thrown Error carries an empty message. */
		notFoundOrUsed: "This invitation was not found or was already used.",
		/** Stand-in when the accept POST answered success:false with no message. */
		couldNotAccept: "Could not accept invitation",
		/** Success banner. {org} is the org's own name and is never translated; no space before it in Chinese, which is how a Latin name reads correctly there. */
		youJoined: "You joined {org}",
		/** Fills {org} in youJoined when the accept response carried no orgName. Lands mid-sentence, hence lower case in English. */
		theTeam: "the team",
		/** {portal} arrives ALREADY translated from orgKindLabel — the zh portal labels already carry 端, so no second 门户 is glued on. */
		accountReadySignIn:
			"Your account is ready. Sign in to open the {portal} portal.",
		/** Fills {portal} in accountReadySignIn when the response kind is neither outlet nor agency (the caller's own fallback word). Lands mid-sentence, hence lower case in English. */
		organisation: "organisation",
		/** Link to /login from both the success card and an already-active membership. */
		goToSignIn: "Go to sign in",
		/** Whole sentence: Chinese puts the role BEFORE the org, so this cannot be glued from fragments. {org} is the stored org name; {role} arrives already resolved by portalRoleLabel. */
		invitedToJoin: "You are invited to join {org} as {role}.",
		inviteExpired:
			"This invitation has expired. Ask the owner to send a new invite.",
		membershipAlreadyActive:
			"This membership is already active. You can sign in now.",
		setUpAccountHint:
			"Set up your account to accept. You can change the email if needed.",
		/** Field label on the accept form. The value typed here is POSTED and stays as typed. */
		name: "Name",
		email: "Email",
		phone: "Phone",
		/** Qualifier rendered inside the Phone label in its own lighter span. Parentheses baked in because the Chinese ones are full-width. */
		optional: "(optional)",
		password: "Password",
		confirmPassword: "Confirm password",
		/** Client-side validation message shown above the submit button. */
		enterYourName: "Enter your name",
		enterYourEmail: "Enter your email",
		/** Not profile.passwordsDoNotMatch, which says NEW passwords — this form has no current password. */
		passwordsDoNotMatch: "Passwords do not match",
		creatingAccount: "Creating account…",
		createAccountAndJoin: "Create account & join",
		/** /no-access heading in the WRONG-PORTAL case. {portal} arrives already translated from portalCodeLabel; the stored code stays in the URL. */
		linkNeedsPortal: "This link needs the {portal} portal",
		/** /no-access heading in the other case — an account with no web portal at all. */
		noPortalTitle: "You cannot access this web portal",
		/** Colon baked in; the signed-in email follows in code, emphasised. Same shape as webShell.privacyContact. */
		signedInAs: "Signed in as:",
		/** Stands in for the email when /auth/me has not answered yet. */
		thisAccount: "this account",
		wrongPortalBody:
			"This account does not have access to the {portal} portal. Your role has not changed — this browser is simply signed in to a different account.",
		/** Colon baked in; the same-origin path follows in a mono span, verbatim. */
		linkYouOpened: "Link you opened:",
		wrongPortalHint:
			"Sign out and sign in with the {portal} account to open it. A link cannot carry a sign-in between browsers — if it could, anyone who received it would be signed in as you.",
		noPortalBody:
			"Your account role does not have a web portal on InnocenZ yet. Please contact support if you believe this is a mistake.",
		/*
		 * WAITING, NOT REFUSED. An account that has just asked to join a team
		 * holds no portal role — which is the same state as "no portal at all",
		 * and used to render the same red refusal. It was a flat contradiction of
		 * the sign-up screen the person had seen seconds earlier ("you can sign in
		 * now"), and it reads as a rejection of a request nobody has looked at.
		 * Amber, per the standing colour code: waiting is not a failure.
		 */
		waitingTitle: "Waiting for approval",
		/*
		 * REMOVED — the fourth thing /no-access has to be able to say (0162).
		 *
		 * Removal revokes the portal role, so somebody deactivated at their only
		 * organisation holds no role and lands here — where the generic line read
		 * "your account role does not have a web portal yet", as though they had
		 * never worked anywhere. They know they worked there; what they need is
		 * which organisation ended it and who to ask about it.
		 */
		removedTitle: "Your access was removed",
		removedBody:
			"{org} removed you from their team, so this portal is closed to you. Your account itself is fine — another organisation can still invite you.",
		removedHint:
			"If you think this is a mistake, contact {org} directly — reinstating you is theirs to do.",
		waitingBody:
			"{org} has your request to join as {role}. Sign in again once they approve you — nothing else is needed from you.",
		waitingHint:
			"Approval is theirs to give, and they set your final role. If it is taking too long, contact them directly.",
		/** /no-access primary button in the wrong-portal case. */
		signOutSwitchAccount: "Sign out and switch account",
		/** Same button in the no-portal case — it also signs out, then lands on /login. */
		backToLogin: "Back to login",
		checkingSession: "Checking your account…",
		/** Shown to the RIGHT person, naming the account — a shared computer must
		    not let somebody accept another person's invitation by accident. */
		acceptAsHint: "You are signed in as {email}. Accept to join this team.",
		acceptInvitation: "Accept invitation",
		accepting: "Joining…",
		signInToAccept: "Sign in to accept",
		/** Nobody is signed in. Says WHY there is no sign-up form here: an
		    invitation only ever goes to an account that already exists. */
		signInToAcceptHint:
			"This invitation was sent to {email}. Sign in to that account to accept it — invitations are only sent to accounts that already exist.",
		/** The WRONG person is signed in. Kept separate from the line above:
		    telling somebody already signed in to "sign in" is the message that
		    makes a person try the same thing twice. */
		signedInAsOther:
			"You are signed in as {current}, but this invitation was sent to {invited}. Sign out and sign in as {invited} to accept it.",
	},
	authPages: {
		/** Field label over the email input on /login and /forgot-password. */
		emailLabel: "Email address",
		/** Client-side validation on both the sign-in zod schema and the forgot-password form. */
		emailInvalid: "Please enter a valid email address",
		/** Field label over the sign-in password input. */
		passwordLabel: "Password",
		/** Placeholder in the sign-in password input. */
		passwordPlaceholder: "Enter your password",
		/** Sign-in zod message for an empty password. Worded differently from passwordPlaceholder on purpose — one asks, the other refuses. */
		passwordRequired: "Password is required",
		/** Follows "© {year} InnocenZ." in code — the year and the gold wordmark are their own nodes, so only this clause is a string. Same shape as the landing dictionary's signup footer. */
		rightsReserved: "All rights reserved.",
		/** Link back to /login from the forgot-password footer. */
		backToSignIn: "Back to sign in",
		/**
		 * One line in the sign-in page's left column.
		 *
		 * Deliberately a STATEMENT, not a feature list: /signup's aside already
		 * carries the functional line ("One portal for rosters, shifts and
		 * payroll"), and two near-identical sentences across the two pages read
		 * as filler. This one echoes the landing hero instead.
		 */
		loginAsideDescription: "The operating platform for nightlife.",
		/** First line of the /login h1. loginHeadingAccent finishes the sentence in the royal gradient, and it trails the phrase in both languages. */
		loginHeadingLine1: "Sign in to your",
		/** Second, gradient-filled line of the /login h1 — reads as one sentence with loginHeadingLine1. */
		loginHeadingAccent: "portal",
		/** Sub-line under the /login h1. */
		loginSubheading: "Enter your credentials to continue.",
		/** aria-label on the sign-in <form>. Announced, never displayed. */
		loginFormLabel: "Sign in form",
		/** Link beside the sign-in password label, carrying the typed email to /forgot-password. */
		forgotPasswordLink: "Forgot password?",
		/** The /login submit button at rest. */
		signIn: "Sign in",
		/** The /login submit button while the request is in flight. */
		signingIn: "Signing in…",
		/** Lead-in before the sign-up link at the foot of /login. */
		needAccount: "Need an account?",
		/** Link from /login to /signup. "PR" is the product's own term for the role and stays English in both. */
		signUpCta: "Sign up as Outlet or PR Agency",
		/** Lead-in before the support mailto at the foot of /login. */
		needHelp: "Need help?",
		/** The support mailto's link text. 客服支持 matches webShell.supportContact. */
		contactSupport: "Contact support",
		/** Sign-in banner when the request never reached a response at all. */
		errorNetwork: "Internal server error.",
		/** Sign-in banner when the server rejected the attempt without sending a message of its own. */
		errorInvalidCredentials: "Invalid email or password. Please try again.",
		/** Sign-in banner for a thrown value that is not an Error and not an axios failure. */
		errorUnexpected: "An unexpected error occurred. Please try again.",
		/** Rendered in place of the identical English sentence the backend sends — ONE answer for an unknown account, an account with no password and a wrong password (owner, 29 Sep 2026: "General message, both"). The backend's wording is the map KEY in login.tsx and stays untranslated — change this pair together with the backend's account-answers.ts. */
		errorWrongEmailOrPassword: "Wrong email or password",
		/** The phone sign-in's version of errorWrongEmailOrPassword. */
		errorWrongPhoneOrPassword: "Wrong phone number or password",
		/** Display side of the backend's "This account is inactive." — said only once the password is right. See errorWrongEmailOrPassword. */
		errorAccountInactive: "This account is inactive.",
		/** Owner, 19 Nov 2026 (reverses 29 Sep for sign-in): the backend's LOGIN_EMAIL_ACCOUNT_NOT_FOUND — no account for that email. login.tsx adds a sign-up link under it. */
		errorAccountNotFoundEmail:
			"Account not found — please sign up as an Outlet or PR Agency",
		/** The phone sign-in's version (LOGIN_PHONE_ACCOUNT_NOT_FOUND) — phone sign-in is the PR app's, so no organisation door. */
		errorAccountNotFoundPhone: "Account not found — please sign up first",
		/** The backend's LOGIN_WRONG_PASSWORD — the account exists, the password is wrong. */
		errorWrongPassword: "Wrong password",
		/** First line of the /forgot-password h1; forgotHeadingAccent finishes it. */
		forgotHeading: "Forgot your",
		/** Gradient second line of the /forgot-password h1 — one sentence with forgotHeading. */
		forgotHeadingAccent: "password?",
		/** Sub-line under the /forgot-password h1. */
		forgotSubheading:
			"Enter the email or phone number on your account and we'll send a code by WhatsApp, SMS and email.",
		/**
		 * Label over the ONE /forgot-password field. An `@` makes it an email,
		 * digits make it a phone (lib/auth/forgot-identifier.ts) — the server
		 * takes either (owner, 17 Sep 2026).
		 */
		identifierLabel: "Email or phone number",
		/** Nothing typed, or letters with no `@` — neither an email nor a number. */
		identifierInvalid:
			"Enter the email address or phone number on your account",
		/** aria-label on the /forgot-password <form>. Announced, never displayed. */
		forgotFormLabel: "Forgot password form",
		/** The /forgot-password submit button at rest. */
		sendCode: "Send code",
		/** The /forgot-password submit button while the request is in flight. */
		sending: "Sending…",
		/** First line of the /forgot-password code-step h1; codeStepAccent finishes it. */
		codeStepHeading: "Enter your",
		/** Gradient second line of the code-step h1 — one sentence with codeStepHeading. */
		codeStepAccent: "code",
		/** Sub-line on the code step. Says IF on purpose — the endpoint answers identically whether or not the account exists, and this copy must not leak that. */
		codeStepSubheading:
			"If that account exists, we sent a code by WhatsApp, SMS and email.",
		/** Whole sentence with the typed email OR phone as the {email} hole — split there so it keeps its gold highlight. It only repeats what the person typed, so it reveals nothing. */
		codeRequestedFor: "Code requested for {email}.",
		/** Fine print on the code step. {minutes} comes from the server's expiresInSec. The code goes to EVERY contact on the account, whichever one was typed. */
		codeExpiryHint:
			"The code works for {minutes} minutes. Nothing arrived? Check WhatsApp, your messages and your email's spam folder, and make sure this is the email or phone number on your account.",
		/** Label over the 6-digit code input. */
		codeLabel: "6-digit code",
		/** aria-label on the code-step <form>. Announced, never displayed. */
		codeFormLabel: "Reset password with code form",
		/** Code-step submit button at rest. The in-flight label reuses common.saving. */
		updatePassword: "Update password",
		/** Code-step resend button once the cooldown is over; the countdown reuses portalUi.resendOtpIn. */
		resendCode: "Resend code",
		/** Body copy on the success state after a code reset. */
		codeUsedUp: "That code has been used and will not work again.",
		/** Ghost button that returns the /forgot-password code step to the email-or-phone field. */
		useDifferentIdentifier: "Use a different email or number",
		/** Lead-in before the back-to-sign-in link at the foot of /forgot-password. */
		rememberedIt: "Remembered it?",
		/** First line of the /reset-password h1; resetHeadingAccent finishes it (设置新 + 密码). */
		resetHeading: "Choose a new",
		/** Gradient second line of the /reset-password h1 — one sentence with resetHeading. */
		resetHeadingAccent: "password",
		/** Sub-line under the /reset-password h1. */
		resetSubheading: "Pick something you have not used on this account before.",
		/** aria-label on the /reset-password <form>. Announced, never displayed. */
		resetFormLabel: "Reset password form",
		/** The /reset-password submit button at rest. The in-flight label reuses common.saving. */
		saveNewPassword: "Save new password",
		/** {min} is MIN_PASSWORD_LENGTH, which mirrors the backend schema — filled in code so the number cannot drift from the constant. Chinese has no plural, so no "s" is appended anywhere. */
		passwordMinLength: "New password must be at least {min} characters",
		/** /reset-password confirmation mismatch. Kept separate from profile.passwordsDoNotMatch, whose English says "New passwords" — that sheet compares against a current password, this page does not. */
		passwordsDoNotMatch: "Passwords do not match",
		/** Last-resort banner when the throw carried no message — the server's own "Reset link is invalid or has expired." is shown verbatim when it arrives. */
		resetFailed: "Could not reset your password. Please try again.",
		/** First line of the h1 shown when /reset-password is opened with no token; linkIncompleteAccent finishes it. */
		linkIncompleteHeading: "This link is",
		/** Gradient second line — one sentence with linkIncompleteHeading (该链接 + 不完整). */
		linkIncompleteAccent: "incomplete",
		/** Sub-line for the tokenless /reset-password state. */
		linkIncompleteSubheading: "The reset link is missing its token.",
		/** Body copy for the tokenless /reset-password state. */
		linkIncompleteHint:
			"Open the link straight from the email, or reset with a code instead.",
		/** Button back to /forgot-password (now the code flow) from the tokenless state. */
		requestNewLink: "Reset with a code",
		/** First line of the /reset-password success h1; passwordUpdatedAccent finishes it (密码 + 已更新). */
		passwordUpdatedHeading: "Password",
		/** Gradient second line — one sentence with passwordUpdatedHeading. */
		passwordUpdatedAccent: "updated",
		/** Sub-line under the /reset-password success h1. */
		passwordUpdatedSubheading: "You can now sign in with your new password.",
		/** Body copy on the /reset-password success state. */
		resetLinkUsedUp: "The reset link has been used up and will not work again.",
		/** Button to /login from the /reset-password success state. Distinct from backToSignIn, which is a "return" after an aborted attempt. */
		goToSignIn: "Go to sign in",
	},
	/**
	 * The code flows — forgot password, change password, change phone and change
	 * email (owner, 17 Sep 2026: codes by WhatsApp, SMS and email). Shared by the
	 * agency, outlet and admin portals and the public forgot-password page.
	 *
	 * The `server*` keys are the DISPLAY side of sentences the backend sends.
	 * The English value must stay word-for-word the server's sentence — the map
	 * in lib/auth/auth-server-copy.ts is keyed on it, and its test fails if the
	 * two drift.
	 */
	authCodes: {
		/** Channel names inside "Code sent by {channels} to {target}". */
		channelWhatsapp: "WhatsApp",
		channelSms: "SMS",
		channelEmail: "email",
		/** Joins two channel names: "WhatsApp and SMS". */
		channelJoin: " and ",
		/** {segments} is one or more deliverySegment joined by deliverySegmentJoin. */
		deliveryLead: "Code sent {segments}.",
		/** {target} is ALREADY masked by the server (+60 ••••• 6789). */
		deliverySegment: "by {channels} to {target}",
		deliverySegmentJoin: " and ",
		/** Non-production OTP_DELIVERY_LOG_ONLY: nothing was delivered. */
		deliveryLogged:
			"Dev mode — the code was written to the server log, not delivered.",
		deliveryFailed: "Could not send by {channels}.",
		deliveryNone:
			"No channel confirmed the code was sent — wait a moment, then use Resend.",
		codeSendFailed: "Could not send the code — try again in a moment",
		codeCheckFailed: "Could not check that code — try again",
		codeRequired: "Enter the 6-digit code",
		codeResent: "A new code is on its way",
		verifying: "Checking…",
		passwordMaxLength: "New password must be at most {max} characters",
		/**
		 * The change SAVED but the answer carried no new tokens, so this tab's
		 * session is already over (lib/auth/sign-in-again.ts). Shown on the
		 * Security sheet, and again on /login if a background request's 401
		 * gets there first.
		 */
		signInAgainTitle: "Your change is saved — sign in again",
		signInAgainBody:
			"For your security this session has ended. Sign in again to carry on.",
		signInAgainAction: "Sign in again",
		changedPassword: "Your password was changed.",
		changedEmail: "Your email was changed.",
		changedPhone: "Your phone number was changed.",
		newEmailTitle: "Verify your new email",
		newPhoneTitle: "Verify your new number",
		newEmailHint: "Enter the code we sent to the new email address.",
		newPhoneHint: "Enter the code we sent to the new number.",
		/*
		 * Owner, 21 Sep 2026: the code goes to the NEW contact and nowhere else
		 * — nothing is sent to the email or number already on the account, and
		 * no notice is sent there afterwards either. The current password is
		 * what proves it is you.
		 */
		emailStepsHint:
			"Enter your current password, then the code we send to the new email address. Nothing is sent to your current email.",
		phoneStepsHint:
			"Enter your current password, then the code we send to the new number by WhatsApp and SMS. Nothing is sent to your current number.",
		/*
		 * THE SIGNED-IN PASSWORD CHANGE — two steps (owner, 21 Sep 2026, asked
		 * what it should become: "Current password + a code"). Unlike the email
		 * and phone lanes the code goes to the contacts ALREADY on the account,
		 * because neither of them is changing.
		 */
		passwordStepsHint:
			"Enter your current password and choose a new one. We then send one code to your phone by WhatsApp and SMS and to your email — enter it to finish.",
		passwordCodeTitle: "Confirm your new password",
		passwordCodeHint:
			"Enter the code we sent you. Your new password is saved once the code is accepted.",
		/** {n} = pendingInvitesToCurrentEmail from the server. */
		pendingInvitesWarning:
			"{n} pending invitation(s) went to your current email. They stay tied to that address — accept them before you change it, or ask for new ones.",
		emailUpdateFailed: "Could not update your email",
		phoneUpdateFailed: "Could not update your phone number",

		serverCouldNotSend: "Could not send the code — try again later",
		serverInvalidCode: "Invalid code",
		/** {n} is read out of the server's own sentence. */
		serverWaitSeconds: "Wait {n}s before requesting another code",
		serverForgotNeutral:
			"If that account exists, we sent a code by WhatsApp, SMS and email.",
		serverCodeExpired: "This code has expired — request a new one",
		serverPasswordResetDone:
			"Password updated — sign in with your new password",
		serverUseForgotPassword: "Use Forgot password on the sign-in page",
		serverAlreadyYourEmail: "That is already your email",
		serverAlreadyYourPhone: "That is already your phone number",
		serverEmailTaken: "That email is already used by another account",
		serverPhoneTaken: "That phone number is already used by another account",
		serverNoContactChannel:
			"Your account has no phone or email we can send a code to",
		/** The 422 of `password/change/start` — nowhere to send the code. */
		serverAddContactFirst:
			"Add a phone number or an email to your account before changing your password",
		serverCodeSent: "Code sent",
		serverCodeAlreadyUsed: "This code was already used",
		serverEmailUpdated: "Email updated",
		serverPhoneUpdated: "Phone number updated",
		serverSetPasswordFirst:
			"Set a password before you change your sign-in email or phone",
		serverNewPasswordMustDiffer: "New password must be different",
		serverCurrentPasswordWrong: "Current password is incorrect",
		serverPasswordUpdated: "Password updated",
		serverChangeEmailInSecurity: "Change your email from Security settings",
		serverChangePhoneInSecurity: "Change your phone from Security settings",
		serverOnlyPrChangesSignIn:
			"Only the PR can change their sign-in email or phone",
		/**
		 * Not named in the contract, but sent on these routes by the backend as
		 * built (account-code/shared.ts TOO_MANY_ATTEMPTS and the limiters mounted
		 * on them, read 17 Sep 2026). English stays word-for-word.
		 */
		serverTooManyAttempts: "Too many attempts — request a new code",
		/**
		 * THE LOGIN LOCKOUT, answered by the two routes that take a current
		 * password (`contact-change/start` and `password/change/start`). {n} is
		 * read out of the server's own sentence; English needs both forms
		 * because the server writes both.
		 */
		serverLockedOutMinute: "Too many failed attempts. Try again in {n} minute.",
		serverLockedOutMinutes:
			"Too many failed attempts. Try again in {n} minutes.",
		limiterResetRequests:
			"Too many password reset requests. Please try again later.",
		limiterAttemptsWait:
			"Too many attempts. Please wait a few minutes and try again.",
		limiterCodesRequested:
			"Too many verification codes requested. Please try again later.",
		limiterAttempts: "Too many attempts. Please try again later.",
		limiterPasswordChange:
			"Too many password change attempts. Please try again later.",
		/**
		 * Also sent on these routes (contact-change 500s, password-change for an
		 * account with no password, the handlers' catch-all, and the zod messages
		 * in account-code/schemas.ts). English stays word-for-word.
		 */
		serverCouldNotSendCode: "Could not send the code",
		serverCannotChangePasswordHere: "This account cannot change password here",
		serverInternalError: "Internal Server Error",
		serverValidationFailed: "Validation failed",
		serverEnterEmailOrPhone: "Enter your email or your phone number",
		serverEnterValidEmail: "Enter a valid email address",
		serverEnterValidPhone: "Enter a valid phone number",
		serverEnterSixDigitCode: "Enter the 6-digit code",
		serverEnterNewContact: "Enter the new email or phone number",
		serverCurrentPasswordRequired: "Current password is required",
		/** {min} / {max} are read out of the server's own sentence. */
		serverPasswordMinLength: "Password must be at least {min} characters long",
		serverPasswordMaxLength: "Password must be at most {max} characters long",
		/**
		 * The forgot-password page's ONE answer to a wrong, expired or used-up
		 * code. Deliberately the same sentence for all three: telling them apart
		 * told a stranger whether an address has an account. NOT a server
		 * sentence, so it is free to read naturally.
		 */
		forgotCodeRejected:
			"That code didn't work — it may be wrong or expired. Check it, or request a new code.",
	},
	dates: {
		/** Rendered short weekday. The English TOKEN it resolves stays English wherever it is stored or parsed — see date-label.ts. */
		weekdaySun: "Sun",
		weekdayMon: "Mon",
		weekdayTue: "Tue",
		weekdayWed: "Wed",
		weekdayThu: "Thu",
		weekdayFri: "Fri",
		weekdaySat: "Sat",
		/** Rendered short month. Chinese does not distinguish short from long, so monShort* and monLong* share a value there and differ only in English. */
		monShortJan: "Jan",
		monShortFeb: "Feb",
		monShortMar: "Mar",
		monShortApr: "Apr",
		monShortMay: "May",
		monShortJun: "Jun",
		monShortJul: "Jul",
		monShortAug: "Aug",
		monShortSep: "Sep",
		monShortOct: "Oct",
		monShortNov: "Nov",
		monShortDec: "Dec",
		/** Rendered full month, for a month picker. Deliberately 1月 rather than 一月: it matches the PR mobile app and the agency schedule picker, and the two web copies of this vocabulary had disagreed. */
		monLongJanuary: "January",
		monLongFebruary: "February",
		monLongMarch: "March",
		monLongApril: "April",
		monLongMay: "May",
		monLongJune: "June",
		monLongJuly: "July",
		monLongAugust: "August",
		monLongSeptember: "September",
		monLongOctober: "October",
		monLongNovember: "November",
		monLongDecember: "December",
	},
	/** The (?) help beside agency section titles (SectionHelp). One or two plain sentences each. */
	sectionHelp: {
		ariaLabel: "What is this section?",
		prSwapRequests:
			"PRs ask here to swap a shift with another PR. Check each request and approve or reject it, so the roster stays covered.",
		shifts:
			"Every shift your PRs are booked on, by outlet and date. Assign PRs to open slots and follow attendance here.",
		paymentVouchers:
			"Each PR's weekly pay slip, built from the shifts they worked. Review and sign the vouchers here before your PRs are paid.",
		approvals:
			"Everything waiting for your agency's answer, one tab per kind of request. Open a tab to see what needs a decision.",
		requests:
			"The requests in the tab you picked. Tap one to see its details, then approve or reject it.",
	},
} as const;

/**
 * Derived from the English object, so `zh` cannot silently omit a key.
 * Widened to `string` — translations are not const-narrowed.
 */
export type PortalTranslations = {
	[Section in keyof typeof en]: { [Key in keyof (typeof en)[Section]]: string };
};

const zh: PortalTranslations = {
	approvedDesign: {
		aboutFigures: "关于这些数据",
		clearFilters: "清除筛选",
		fromDate: "开始日期",
		toDate: "结束日期",
		templateHint:
			"选择已保存的活动或新建空白班次。每个班次都有独立的日期、人员及薪资。",
		choosePrs: "选择 PR",
		staffedDemand: "已安排 / 需求",
		todayShifts: "今日班次",
		shiftSelectionHint:
			"按开始时间排序。选择班次以查看下方数据和详情。展开详情不会更改当前选择。",
		viewComcard: "查看模卡",
		viewVenue: "查看场所",
		moreFilters: "更多筛选",
		completedShifts: "已完成班次",
		prVoucher: "PR / 凭单",
		drinksTips: "酒水 / 小费",
		otherEarnings: "加班 / 其他",
		deductions: "扣款",
		reviewVoucher: "查看凭单",
		organizationProfile: "机构资料",
		identityContact: "您的机构身份及联系方式。",
		address: "地址",
		yourPlan: "您的方案",
		currentPlan: "当前方案",
		nextBilling: "下次账单日期",
		shiftsThisMonth: "本月班次",
		staffedUpcoming: "已安排的未来班次",
		prPlaces: "PR 名额",
		unfilled: "未填补",
		staffingSuggestions: "排班建议",
		reviewAutoAssignment: "审核自动排班",
		venueShare: "门店所得",
		salesDescription: "销售额 · 酒水、小费和服务",
		prSpendDescription: "工资、佣金和已批准加班",
		venueShareDescription: "未扣除门店其他费用",
		wages: "工资",
		commission: "佣金",
		approvedOvertime: "已批准加班",
		rank: "排名",
		prAgency: "PR / 经纪公司",
		totalPayout: "总报酬",
		comparedWithTop: "与最高者比较",
		viewBreakdown: "查看明细",
		hideBreakdown: "收起明细",
		tierIncludes: "方案 / 包含内容",
		pvsPerWeek: "每周付款凭证",
		dailyCapacity: "每日人数",
		weeklyPrice: "每周费用",
		monthlyPrice: "每月费用",
		statusAction: "状态 / 操作",
		approvalsDescription: "审核申请、查看详细资料并作出决定。",
		outletApprovalsDescription: "审核加入门店团队的申请。",
		personalInformation: "个人资料",
		race: "族群",
		floorName: "工作昵称",
		languages: "语言",
		age: "年龄",
		height: "身高",
		weight: "体重",
		email: "邮箱",
		mobile: "手机",
		documentCompleteness: "文件完整度",
		requests: "申请",
	},
	lang: {
		language: "语言",
		english: "English",
		chinese: "简体中文",
	},
	common: {
		save: "保存",
		saving: "保存中…",
		cancel: "取消",
		close: "关闭",
		back: "返回",
		edit: "编辑",
		view: "查看",
		delete: "删除",
		confirm: "确认",
		approve: "批准",
		reject: "驳回",
		decline: "拒绝",
		rejectNamed: "驳回",
		search: "搜索",
		loading: "加载中…",
		retry: "重试",
		yes: "是",
		no: "否",
		none: "无",
		all: "全部",
		today: "今天",
		tapToExpand: "点击展开",
		tapToCollapse: "点击收起",
		iconGuide: "图标说明",
	},
	shell: {
		agencyPortal: "经纪公司端",
		outletPortal: "门店端",
		signOut: "退出登录",
		expandSidebar: "展开侧栏",
		collapseSidebar: "收起侧栏",
		menu: "菜单",
		closeMenu: "关闭菜单",
		notifications: "通知",
		profile: "个人资料",
		demoData: "演示数据",
		demoDataHint:
			"这是演示数据。此登录未连接后端，页面内容并非真实，操作也不会被保存。",
		navAlertWaiting: "项待处理",
		goodMorning: "早上好",
		goodAfternoon: "下午好",
		goodEvening: "晚上好",
		greetingNamed: "{greeting}，{name}",
	},
	notifications: {
		title: "通知",
		hint: "排班变更、签到、薪资单、争议、评价、紧急求助和报表 — 点击查看。",
		empty: "已全部查看 — 新的班次更新、签到和 SOS 提醒会显示在这里。",
		unreadSuffix: "条未读",
		isNew: "新",
		openLiveRoster: "打开实时排班",
		openFloor: "打开现场",
		sosIncident: "紧急求助事件",
		outletLabel: "门店",
		agencyLabel: "经纪公司",
		reported: "上报于",
		incidentNote: "事件说明",
		sosEvidence: "紧急求助证据",
		kindSos: "紧急求助",
		kindShiftAssigned: "派班",
		kindShiftEdit: "排班",
		kindSwapUpdate: "换班",
		kindCheckIn: "签到",
		kindPvReady: "薪资单",
		kindPvSigned: "薪资单已签",
		kindPvPaid: "已付款",
		kindDisputeRaised: "争议",
		kindRatingPrompt: "评价",
		kindReconciliationDue: "对账",
		kindReportReady: "报表",
		kindCollectionReminder: "账单到期",
		kindSpecialService: "职位发布",
		kindReceiptSelfLog: "自行记录",
		kindDisputeResolved: "争议已解决",
		kindOvertimePending: "加班",
		kindAgencyJoinResolved: "经纪公司",
		kindPrRatingLow: "评分下降",
		kindShiftCoverNeeded: "需要顶班",
		kindPvDayReviewPending: "每日复核",
		kindSubscription: "订阅",
		kindLeave: "病假 / 请假",
		kindCutlost: "缺班损失",
		kindUnknown: "更新",
		shiftAssignedTitle: "已派班",
		shiftAssignedPrBody: "{outlet} —— 请在班次首页确认",
		assignmentTitle: "派班 · {name}",
		assignmentAgencyBody: "{outlet} 的班次 —— 等待 PR 确认",
		shiftUpdatedTitle: "班次已更新",
		rosterEditTitle: "排班调整 · {name}",
		swapApprovedTitle: "换班已批准",
		swapDeclinedTitle: "换班已拒绝",
		swapPendingTitle: "换班待处理",
		swapCoverageOfferTitle: "代班邀约",
		swapUpdateTitle: "换班更新",
		swapOfferSentTitle: "代班邀约已发出",
		swapReplacementDeclinedTitle: "顶班人已拒绝代班",
		aPr: "有位 PR",
		swapOfferPrBody: "{name} 需要 {outlet} 的代班 —— 请在班次页接受或拒绝",
		swapApprovedPrBody: "{outlet} —— 代班已确认",
		swapReplacementDeclinedBody: "{name} 拒绝为 {other} 代班 · {outlet}",
		swapOfferAgencyBody: "{name} 提出为 {other} 代班 · {outlet}",
		checkedInBody: "{name} 已签到",
		checkedInLateBody: "{name} 已签到（迟到）",
		checkInConfirmedTitle: "签到已确认",
		prOnFloorTitle: "PR 已在现场",
		sosSentTitle: "紧急求助已发出",
		sosNamedTitle: "紧急求助 · {name}",
		sosAgencyBody: "经纪公司直属 · {outlet} —— {note}",
		sosOutletBody: "值班经理警报 —— {note}",
		pvReadyForReviewTitle: "薪资单待复核",
		pvGeneratedTitle: "班次薪资单已生成",
		pvPreSignedBody: "{id} · 净额 {amount} —— 财务主管已预先签署",
		pvRaisedTitle: "薪资单已开立 · {name}",
		pvPrSignedTitle: "PR 已签署 · {name}",
		pvQueuedTransferBody: "{id} · {amount} —— 已排入周五转账",
		paymentReceivedTitle: "已收到款项",
		paymentInBankBody: "{id} · {amount} 已到账",
		paidTitle: "已付款 · {name}",
		paidTransferredBody: "{id} · {amount} 已转账",
		disputeSubmittedTitle: "争议已提交",
		disputeHeldBody: "{id} 已暂缓 —— 经纪公司正在与 {outlet} 核实",
		disputeNamedTitle: "争议 · {name}",
		disputeResolveWindowBody: "{id} · {outlet} —— 须在 7 天内解决",
		disputePvNamedTitle: "薪资单争议 · {name}",
		disputeVerifyBody: "{id} —— 经纪公司可能会联系您核实",
		rateYourPrsTitle: "为 PR 评价",
		ratePostSealBody: "{name} · {outlet} —— 封存后评价窗口",
		reconciliationDueTitle: "对账到期",
		reconciliationAgencyBody: "请核对今日数据与 {outlet} 的销售额",
		reconciliationWeekTitle: "周末对账",
		reconciliationOutletBody: "复核已封存总额与实时销售额",
		paymentReminderTitle: "付款提醒 · {agency}",
		collectionDueBody: "{outlet}：{amount} 于 {date} 到期 · {id}",
		reportReadyTitle: "报表已就绪",
		jobPostingRequestTitle: "职位发布请求",
		agencyServiceBookingTitle: "经纪公司服务预订",
		serviceForPrBody: "{name} 的 {service} —— 请接受或拒绝",
		serviceOutletRequestedBody: "{outlet} 为您申请了 {service} —— 请接受或拒绝",
		serviceAgencyBookedBody:
			"经纪公司在 {outlet} 为您预订了 {service} —— 请接受或拒绝",
		serviceAtOutletBody: "{outlet} 的 {service} —— 请接受或拒绝",
		outletServiceRequestTitle: "门店服务申请",
		serviceConfirmedForBody: "{name} 的 {service} 已确认",
		serviceAcceptedBody: "{service} 已接受",
		serviceDeclinedBody: "{service} 已拒绝",
		jobPostingUpdateTitle: "职位发布更新",
		selfLogNamedTitle: "自行记录 · {name}",
		selfLogVerifyBody:
			"{category} {amount} · {outlet} —— 请核实手动录入（{ref}）",
		selfLogVerifiedTitle: "自行记录已核实",
		selfLogRejectedTitle: "自行记录被驳回",
		selfLogApprovedBody: "经纪公司已批准您的手动收据记录 · {amount}",
		selfLogRejectedBody:
			"经纪公司已驳回您的手动收据记录 · {amount} —— 请联系经纪公司",
		srvAVenue: "某门店",
		srvTheVenue: "该门店",
		srvYourVenue: "你的门店",
		srvAPr: "一位 PR",
		srvUpcomingShift: "即将到来的班次",
		srvListSep: "；",
		srvOvertimeTitle: "加班待审批",
		srvOvertimeBody: "{name} 于 {date} 超出排定结束时间 {minutes} 分钟",
		srvOvertimeBodyNoDate: "{name} 超出排定结束时间 {minutes} 分钟",
		srvLeaveTitle: "病假 / 请假申请 —— {name}",
		srvLeaveBody:
			"{name} 申请免除 {when} 的班次：「{reason}」。请到「审批 → 病假 / 请假」处理。",
		srvCoverTitle: "需要顶班 —— {name}",
		srvCoverBodyCancelled:
			"{name} 不上 {when} 的班（已取消）。请在排班的补位名单中找人替补。",
		srvCoverBodyLeave:
			"{name} 不上 {when} 的班（请假已批准）。请在排班的补位名单中找人替补。",
		srvNewShiftTitle: "新班次 —— {venue}",
		srvNewShiftBodyOne: "{venue} 发布了 {when} 的班次，需要 1 位 PR。",
		srvNewShiftBodyMany: "{venue} 发布了 {when} 的班次，需要 {n} 位 PR。",
		srvWithdrawnTitle: "班次已撤回 —— {venue}",
		srvWithdrawnBodyNone:
			"{venue} 撤回了 {when} 的班次。该班次没有已排班的人。",
		srvWithdrawnBodyOne:
			"{venue} 撤回了 {when} 的班次。已排班的 1 位 PR 已被放行并收到通知。",
		srvWithdrawnBodyMany:
			"{venue} 撤回了 {when} 的班次。已排班的 {n} 位 PR 已被放行并收到通知。",
		srvWithdrawnPrTitle: "有班次被撤回",
		srvWithdrawnPrBody: "{venue} 撤回了 {when} 的班次。你已不再被安排该班次。",
		srvCutRequestTitle: "门店申请削减班次",
		srvCutRelease: "放行 {names}",
		srvCutSlotsOne: "削减 1 个名额",
		srvCutSlotsMany: "削减 {n} 个名额",
		srvCutApprovedTitle: "缺班损失申请已批准",
		srvCutDeclinedTitle: "缺班损失申请已拒绝",
		srvRatingLowTitle: "{name} 的评分已下降",
		srvRatingLowBody:
			"目前平均 {avg} 分（共 {n} 条评价），低于 {line} 分的警戒线。",
		srvDayReviewTitleSignOne: "1 张薪资单等待你签署",
		srvDayReviewTitleSignMany: "{n} 张薪资单等待你签署",
		srvDayReviewTitleReviewOne: "1 张薪资单等待收据审核",
		srvDayReviewTitleReviewMany: "{n} 张薪资单等待收据审核",
		srvDayReviewTitleBoth: "{n} 张薪资单需要审核或签署",
		srvDayReviewPartReviewOne:
			"1 张仍有未决定的收据或加班 —— 请在「薪资 › 收据」中批准",
		srvDayReviewPartReviewMany:
			"{n} 张仍有未决定的收据或加班 —— 请在「薪资 › 收据」中批准",
		srvDayReviewPartSignOne: "1 张已审核但未签署 —— 需财务签署后才能发给 PR",
		srvDayReviewPartSignMany: "{n} 张已审核但未签署 —— 需财务签署后才能发给 PR",
		srvDayReviewBody:
			"上周（{start} 至 {end}）的薪资单未能发出：{parts}。在此之前，PR 看不到该周的任何薪资。",
		srvTierTitleCustom: "上周 {n} 张薪资单 · 定制价",
		srvTierTitleFrozen: "上周 {n} 张薪资单 · 定制价仍待确认",
		srvTierTitlePast: "上周 {n} 张薪资单 · 超出价目表",
		srvTierTitleUnchanged: "上周 {n} 张薪资单 · 维持 {plan}",
		srvTierTitleMoved: "上周 {n} 张薪资单 · 现为 {plan}",
		srvTierBodyCustom:
			"你在 {start} 至 {end} 期间开出了 {n} 张薪资单。你使用的是协商的定制价，不随用量变动 —— 价目表的档位不适用。",
		srvTierBodyFrozen:
			"你在 {start} 至 {end} 期间开出了 {n} 张薪资单。你的定制价申请尚未回复，档位暂时维持在 {plan}，以免正在协商的价格随之变动。InnocenZ 管理员回复后，档位会恢复按每周用量调整。",
		srvTierBodyPast:
			"你在 {start} 至 {end} 期间开出了 {n} 张薪资单 —— 超出最高公开档位，该档位没有标价。已请 InnocenZ 管理员与你协商定制价。在对方回复前，你维持在 {plan}。",
		srvTierBodyUnchanged:
			"你在 {start} 至 {end} 期间开出了 {n} 张薪资单，仍在 {plan} 档位内，每周费用不变。",
		srvTierBodyMoved:
			"你在 {start} 至 {end} 期间开出了 {n} 张薪资单，落在 {plan} 档位，因此从本期起每周费用按 {plan} 计算 —— 你原本是 {previous}。无需操作：档位随你开出的薪资单自动调整，不需要选择方案。",
		srvBillTitle: "新账单：{amount}",
		srvBillBody:
			"{start} 至 {end}。{proRata}{credit}打开「订阅」查看所有未付款项。",
		srvBillBodyLines:
			"{start} 至 {end}，共 {n} 项。{proRata}{credit}打开「订阅」查看所有未付款项。",
		srvBillProRata:
			"按比例计费：自 {from} 起 {days} 天中的 {billed} 天（整期 {full}）。",
		srvBillCredit: "因改用较便宜的方案，已抵扣 {credit}（抵扣前 {before}）。",
		srvAutopayTitle: "自动扣款失败：{amount}",
		srvAutopayBodyCard:
			"我们无法从你的银行卡扣取 {start} 至 {end} 的费用{why}。账单仍未支付 —— 请在「订阅 › 付款记录」中以 FPX 或电子钱包付款。",
		srvAutopayBodyWallet:
			"我们无法从你的电子钱包扣取 {start} 至 {end} 的费用{why}。账单仍未支付 —— 请在「订阅 › 付款记录」中以 FPX 或电子钱包付款。",
		srvAutopayReason: "（{reason}）",
		srvShiftAssignedTitle: "你有新的班次",
		srvShiftAssignedBody: "你的班次在 {date}。",
		srvShiftCancelledTitle: "班次已取消",
		srvShiftRemovedTitle: "你已被移出一个班次",
		srvShiftCancelledBody: "你已不再被安排 {date} 的班次。",
		srvPrDetachApprovedTitle: "解除关联已批准",
		srvPrDetachApprovedBody:
			"InnocenZ 管理员已批准你的申请 —— {pr} 已移出你的名单。",
		srvPrDetachDeclinedTitle: "解除关联被拒绝",
		srvPrDetachDeclinedBody:
			"InnocenZ 管理员拒绝了你的申请 —— {pr} 仍在你的名单中。",
		srvPrDetachThisPr: "该 PR",
		srvLeaveApprovedTitle: "病假 / 请假已批准",
		srvLeaveApprovedBody:
			"经纪公司已批准你的申请 —— 你免于出勤这个班次，且不会被扣款。",
		srvLeaveRejectedTitle: "病假 / 请假被拒绝",
		srvLeaveRejectedBody: "经纪公司拒绝了你的申请 —— 你仍需出勤这个班次。",
		srvOvertimeApprovedTitle: "加班已批准",
		srvOvertimeApprovedBody:
			"你于 {date} 的 {minutes} 分钟加班已获批准 —— {amount} 已列入该周的薪资单。",
		srvOvertimeRejectedTitle: "加班未获批准",
		srvOvertimeRejectedBody:
			"你于 {date} 的 {minutes} 分钟加班未获批准。如认为有误，请联系你的经纪公司。",
		srvDisputeAcceptedTitle: "你的争议已被接受",
		srvDisputeRejectedTitle: "你的争议已被驳回",
		srvDisputeBody: "{date} 的{part}",
		srvDisputeBodyNote: "{date} 的{part} —— {note}",
		srvPartWages: "工资",
		srvPartDrinks: "酒水",
		srvPartTips: "小费",
		srvPartOthers: "其他",
		srvPvIssuedTitle: "你的薪资单已就绪",
		srvPvResentTitle: "提醒：你的薪资单还在等你处理",
		srvPvIssuedBody:
			"{start} 至 {end} 这一周。请核对金额，如有出入请提出争议。",
		srvPvIssuedBodyNoWeek: "请核对金额，如有出入请提出争议。",
		srvPvPaidTitle: "款项已支付",
		srvPvPaidBody: "{voucher} —— {amount} 已转入你的银行账户。",
		srvYourVoucher: "你的薪资单",
		srvReleasedTitle: "你被安排提前收工",
		srvReleasedBody:
			"{venue} · {date} —— 工资已按你实际工作的时数锁定为 {amount}",
		srvTheVenueStart: "该门店",
		srvJoinAcceptedTitle: "经纪公司已接受你的申请",
		srvJoinAcceptedBody: "现在可以为你安排班次了。",
		srvJoinDeclinedTitle: "你的加入申请被拒绝",
		srvDepartureApprovedTitle: "你的离开申请已批准",
		srvDepartureApprovedBody: "你已不再隶属这家经纪公司。",
		srvDepartureDeclinedTitle: "你的离开申请被拒绝",
		srvSwapTitle: "换班请求 —— 需要你的答复",
		srvSwapBody:
			"经纪公司请求把你 {date} 的班次（{slot}）调到另一家门店。请在班次开始前在应用中接受或拒绝 —— 未回复的请求会在开始时间失效。",
		srvSwapBodyAt:
			"经纪公司请求把你 {date} 的班次（{slot}）调到另一家门店，时间为 {to}。请在班次开始前在应用中接受或拒绝 —— 未回复的请求会在开始时间失效。",
		srvTimeTbc: "时间待定",
	},
	outletServer: {
		noApprovedAgency:
			"没有可请求 PR 的已批准经纪公司 —— 请先在「设置」中关联一家经纪公司",
		selectedAgenciesNotApproved: "所选的经纪公司都未获准为此门店服务",
		ownOutletOnly: "你只能为自己的门店发布班次",
		onlyOutletPosts: "只有门店可以发布班次，由门店把职位发给其经纪公司。",
		noOrganisation: "此账号未关联任何机构",
		unknownTemplate: "此门店没有这个活动模板",
		venuePending:
			"此门店仍在等待 InnocenZ 审核，暂时无法发布班次。审核通过后会立即通知你。",
		venueBlocked:
			"此门店目前{status}，无法发布班次。请联系 InnocenZ 恢复权限。",
		venueSuspended: "已被暂停",
		venueInactive: "已停用",
		noPlan:
			"此门店没有有效的订阅方案，无法发布班次。请在「设置 → 订阅」中选择方案，或联系 InnocenZ。",
		planCapacityOne:
			"你的 {plan} 方案每天可请求 1 位 PR。{date} 已请求 {used} 位，因此此班次最多只能再请求 {left} 位 —— 请减少人数或升级方案。",
		planCapacityMany:
			"你的 {plan} 方案每天可请求 {limit} 位 PR。{date} 已请求 {used} 位，因此此班次最多只能再请求 {left} 位 —— 请减少人数或升级方案。",
		tiersOverAskedOne:
			"各薪资档共请求 {asked} 位 PR，但此班次只有 1 个名额 —— 请减少某一档的人数或增加总人数。",
		tiersOverAskedMany:
			"各薪资档共请求 {asked} 位 PR，但此班次只有 {slots} 个名额 —— 请减少某一档的人数或增加总人数。",
		sameWindow:
			"你在 {date} {slot} 已有一个班次。请提高该班次的人数，不要在同一时间再发布一个。",
		sameWindowNamed:
			"你在 {date} {slot} 已有一个班次（「{event}」）。请提高该班次的人数，不要在同一时间再发布一个。",
		overlap:
			"这与你在 {date} {slot} 的班次时间冲突 —— 同一门店的班次不能重叠。请修改此班次的时间，或先调整另一个班次。",
		overlapNamed:
			"这与你在 {date} {slot} 的班次（「{event}」）时间冲突 —— 同一门店的班次不能重叠。请修改此班次的时间，或先调整另一个班次。",
		slotNeedsWindow:
			"请为班次设置时间段，例如「22:00 - 04:00」—— 仅有名称无法检查时间冲突。",
		eventNameTooLong: "活动名称太长",
		specialNameTooLong: "活动名称太长",
		languagesTooLong: "语言内容太长",
		dressCodeTooLong: "着装要求太长",
		noTimeCannotSeal: "此班次没有排定时间，因此无法结束",
		sealAfterFinish: "班次时段结束后才能结束此班次",
		cannotWithdrawToday:
			"此班次在今天或已经过去 —— 无法再撤回。请联系经纪公司通知团队取消。",
		shiftNotFound: "找不到该班次",
		prNotFound: "找不到该 PR",
		prNotOnShift: "该 PR 没有在此班次上值班",
		salesTotalTooLarge: "销售总额过大",
		onlyVenueCutLoss: "只有门店可以提出减损申请",
		assignmentsNotOnShift: "有一个或多个排班不在此班次上",
		prsNotOnShift: "有一位或多位 PR 不在此班次上",
		invalidRequest: "请求无效",
		ratingShiftMismatch: "该班次不属于这位 PR 在此门店的班次。",
		notOutletMember: "无权操作 —— 你不是此门店的成员",
		forbiddenPermission: "无权操作 —— 需要 {module} 模块的 {verb} 权限",
		forbiddenPermissionShort: "无权操作 —— 需要 {module} 模块的 {verb} 权限",
		forbiddenRole: "无权操作 —— 需要以下角色之一：{roles}",
		forbiddenRoleJoin: "、",
		batchEmpty: "请至少添加一个班次再发布。",
		batchTooMany: "一次最多只能发布 {max} 个班次 —— 其余的请分开另行发布。",
	},
	nav: {
		today: "今天",
		roster: "排班",
		approvals: "审批",
		payroll: "薪资",
		history: "历史记录",
		managePr: "PR 管理",
		manageOutlet: "门店管理",
		subscription: "订阅",
		settings: "设置",
		postJob: "发布职位",
		calendarPage: "日历",
		ratings: "评价",
		reports: "报表",
		workspace: "工作区",
		dashboard: "仪表板",
		specialService: "特别服务",
		profile: "个人资料",
	},
	todo: {
		heading: "待办",
		subhead: "现在需要你处理的事项，最紧急的排在最前。点按钮即可直达。",
		allClearTitle: "全部处理完毕",
		allClearBody: "目前没有需要你处理的事项。有新工作时会首先显示在这里。",
		checking: "正在检查需要你处理的事项…",
		disputesTitle: "待回复的 PR 争议",
		disputesMeta: "有 PR 认为金额有误。在你作出决定前，其付款凭单将保持暂停。",
		disputesCta: "回复争议",
		vouchersTitle: "待完成的付款凭单",
		vouchersMeta: "审核、签署并发送，你的 PR 才能收到付款。",
		vouchersCta: "审核凭单",
		receiptsTitle: "待核对的收据",
		receiptsMeta: "每张收据在你批准或拒绝之前，都会暂停该 PR 的凭单。",
		receiptsCta: "核对收据",
		overtimeTitle: "待决定的加班申请",
		overtimeMeta: "每项申请都会暂停其整周的薪资。",
		overtimeCta: "处理加班",
		approvalsTitle: "等待你答复的申请",
		approvalsMeta: "每一项都在等待你的同意或拒绝。",
		approvalsCta: "打开审批",
		shiftsTitle: "仍缺 PR 的班次",
		shiftsMeta: "即将开始的班次 PR 人数不足，请在当晚之前查看。",
		shiftsCta: "查看班次",
		membersTitle: "申请加入你团队的人",
		membersMeta: "请逐一批准或拒绝。",
		membersCta: "查看申请",
		adminAgenciesTitle: "等待审批的经纪公司",
		adminAgenciesCta: "审核经纪公司",
		adminOutletsTitle: "等待审批的门店",
		adminOutletsCta: "审核门店",
		adminOrgsMeta: "他们可以登录，但在你批准之前无法使用门户。",
		adminPlanChangesTitle: "待决定的方案变更",
		adminPlanChangesMeta: "门店申请更换方案，需要你批准后才会生效。",
		adminPlanChangesCta: "决定方案变更",
		adminPlanRequestsTitle: "待回复的方案申请",
		adminPlanRequestsMeta: "每个申请都在等你回复。",
		adminPlanRequestsCta: "打开方案申请",
		adminPrDetachTitle: "待决定的 PR 解除关联申请",
		adminPrDetachMeta:
			"经纪公司申请解除与绑定不足一年的 PR 的关联，在你决定之前该 PR 仍在名单中。",
		adminPrDetachCta: "决定解除关联申请",
		adminJobsTitle: "等待处理的服务工作",
		adminJobsMeta: "经纪公司已提交，等你处理。",
		adminJobsCta: "打开服务工作",
	},
	agencyHome: {
		totalPr: "PR 总数",
		totalOutlets: "门店总数",
		prNeeded: "今日需要 PR",
		prNeededReady: "有 {n} 位空闲可补",
		prNeededNobodyFree: "暂无空闲 PR —— 请查看排班",
		pendingPayout: "待付款",
		prOnDuty: "在岗 PR",
		pendingApprovals: "待审批",
		pendingAgencyReview: "待经纪公司审核",
		disputes: "争议",
		pendingReceipts: "待处理收据",
		pendingOvertime: "待处理加班",
		liveWorkforce: "实时在岗",
		fullRoster: "完整排班",
		noPrsOnFloor: "目前没有 PR 在岗。",
		aiSuggestion: "AI 建议",
		assignAvailablePr: "分配可用 PR",
		checkingRoster: "正在检查今日排班",
		loadingShiftsAndPrs: "正在加载班次与可用 PR",
		rosterUnavailable: "排班暂不可用",
		couldNotLoadShifts: "班次加载失败 — 请稍后重试",
		noOpenShiftsToday: "今日没有空缺班次",
		everyShiftStaffed: "所有已发布的班次均已排满",
		noFreePrs: "没有空闲 PR",
		freePrsWrongTier: "今日空闲的 PR 不符合这些班次要求的等级",
		everyoneBookedOrInactive: "没有空闲 PR — 所有人均已排班或未启用",
		prUnit: "名 PR",
		readyFor: "可安排",
		openSlotUnit: "个空缺岗位",
		todayWord: "（今日）",
		openRosterPlanning: "打开排班规划",
		signInToAutoAssign: "登录经纪公司账号即可自动派单",

		overdue: "已逾期",
		payBy: "付款截止",
		pvs: "张付款单",
		financeScopeBanner:
			"薪资与付款单 — 您可以审核并签署付款单，并在排班中指派公关。历史记录为只读。",
	},
	outletHome: {
		liveShiftHint: "进行中的班次 · 点击卡片展开详情与操作",
		live: "进行中",
		tonight: "今晚",
		prTonight: "今晚 PR",
		noPrsYet: "暂无 PR",
		laborCost: "人力成本",
		actual: "实际",
		target: "目标",
		reduceCutlost: "减少缺班损失",
		underfillCutlost: "缺班损失",
		readOnlyOverview: "只读概览",
		onDuty: "人在岗",
		enRoute: "人在途",
		checkedOut: "人已签退",
		booked: "人已预约",
	},
	postJob: {
		title: "发布职位",
		buildHint: "设置班次内容，准备好后即可发布",
		viewOnlyHint: "仅可查看 — 您的角色可以查看班次发布，但不能创建。",
		readOnlyNotice:
			"仅可查看。您可以看到本门店如何发布班次，但只有东主、担保人、运营主管或财务才能发布。",
		agencyAddOns: "经纪公司增值服务",
		prShift: "PR 班次",
		services: "增值服务",
		shiftList: "班次列表",
		shiftDetails: "班次详情",
		shiftSummaryActions: "班次摘要与发布操作",
		selectPrs: "选择 PR",
		resetToWorkspaceRates: "重置为工作区费率",
		loadingYourPrs: "正在加载您的 PR…",
		couldNotLoadPrs: "无法加载您的 PR — 请刷新页面重试。",
		noPrsToNameYet:
			"暂无可指定的 PR — 只能指定曾在本店上过班的 PR。不指定人员直接发布，由经纪公司安排。",
		notAvailableYet: "暂未开放",
		accessRestricted: "无访问权限",
		servicesComingLater:
			"预订经纪公司增值服务将在后续版本推出。届时你的角色会自动获得权限，无需更改账户。",
		roleCannotPost: "您的门店角色无法发布班次或预订增值服务。",
		couldNotPost: "班次发布失败 — 请重试",
		dailyLimitReached: "所选日期已达到每日 PR 人数上限",
		setPrCountPerTier: "添加班次前，请先设置各等级的 PR 人数",
		setPeopleNeeded: "添加班次前，请先设置所需人数",
		nameEventType: "请填写特别活动类型名称",
		nameDressCode: "请填写着装要求名称",
		nameEventTypeBeforePosting: "发布前请填写特别活动类型名称",
		nameDressCodeBeforePosting: "发布前请填写着装要求名称",
		shiftNofM: "第 {n} / {m} 个班次",
		shiftN: "第 {n} 个班次",
		date: "日期",
		tonight: "今晚",
		tomorrow: "明天",
		pickDates: "选择日期",
		datesCount: "{n} 个日期",
		noneSelected: "未选择",
		eventType: "活动类型",
		normalEvent: "普通活动",
		specialEvent: "特别活动",
		nameYourEventType: "为活动类型命名",
		customSpecialEventType: "自定义特别活动类型",
		prices: "价格",
		followWorkspace: "沿用工作区 · RM {min}–{max}",
		locked: "已锁定",
		editPricesInWorkspace: "在工作区中编辑价格",
		resetToWorkspacePrices: "重置为工作区价格",
		eventName: "活动名称",
		nameYourEvent: "为活动命名",
		event: "活动",
		time: "时间",
		start: "开始",
		end: "结束",
		startTime: "开始时间",
		endTime: "结束时间",
		peopleNeeded: "所需人数",
		prsUnit: "位 PR",
		preferredLanguages: "偏好语言",
		languages: "语言",
		languagesHint:
			"指你的 PR 会说的语言 —— 加分项，非硬性要求。未列出的语言请用「其他」。",
		noLanguagesOnProfiles: "你的 PR 资料中还没有语言 —— 请用「其他」添加。",
		plusOthers: "+ 其他",
		noLanguagesToChoose: "没有可选的语言。",
		nameALanguage: "输入语言名称",
		otherPreferredLanguage: "其他偏好语言",
		add: "添加",
		enter: "确定",
		other: "其他",
		dressCode: "着装要求",
		nameDressCodeField: "输入着装要求",
		customDressCode: "自定义着装要求",
		payByPrTier: "按 PR 等级付薪",
		payByPrTierHint:
			"点击金色单元格设置薪资 · 点击 + 设置酒水与小费抽成 · 设置每个等级的 PR 人数",
		allocatedAcrossTiers: "已在各等级中分配 {used} / {total} 位 PR",
		allocatedAcrossTiersMany: "已在各等级中分配 {used} / {total} 位 PR",
		colWages: "工资",
		colDrinks: "酒水",
		colTips: "小费",
		colTarget: "目标",
		colPrCount: "PR 人数",
		colCommission: "抽成",
		noWages: "无工资",
		optional: "可选",
		ratedNoneRequested: "已设费率 · 未请人",
		tapEditWages: "点击编辑该 PR 等级的工资",
		tapEditDrinksTips: "点击编辑酒水与小费抽成",
		howToReadThisForm: "如何阅读此表单",
		legendViolet: "紫色 = 可编辑 · 点击金色单元格设置薪资",
		legendGold: "金色 = 付款 / 成本数值",
		legendLocked: "已锁定 = 取自工作区 · 无法在此编辑",
		selectedCount: "已选择",
		clearAll: "全部清除",
		edit: "编辑",
		done: "完成",
		noPrsAvailable: "没有可选择的 PR。",
		notRatedYet: "尚未评分",
		tapToAdd: "点击添加",
		selectedOfCap: "已选 {n}/{cap}",
		searchPrPlaceholder: "搜索昵称",
		searchPrLabel: "按昵称搜索 PR",
		searchPrClear: "清除搜索",
		noPrMatches: "你的 PR 名单中没有匹配“{q}”的人。",
		removeNamed: "移除 {name}",
		dailyPrLimitOne: "每日 PR 上限 —— 你的套餐今天还剩 {n} 个名额",
		dailyPrLimitMany: "每日 PR 上限 —— 你的套餐今天还剩 {n} 个名额",
		planAllowsPerShiftOne: "你的套餐每班最多 {n} 位 PR —— 请先移除一位再添加",
		planAllowsPerShiftMany: "你的套餐每班最多 {n} 位 PR —— 请先移除一位再添加",
		shiftNeedsOne: "此班次需要 {n} 位 PR —— 请先移除一位再添加",
		shiftNeedsMany: "此班次需要 {n} 位 PR —— 请先移除一位再添加",
		planDailyLimitReached: "{plan} 套餐 · 该日期指名 PR 已达每日上限 {max} 位",
		planPickerRule: "{plan} 套餐 · {rule} · 今天还剩 {left} 个指名 PR 名额",
		headcount: "人数",
		estCost: "预估成本",
		summary: "摘要",
		totalHeadcount: "总人数",
		estimatedCost: "预估成本",
		addAnotherShift: "再添加一个班次",
		postShiftOne: "发布 {n} 个班次",
		postShiftMany: "发布 {n} 个班次",
		greenWord: "绿色",
		submitHint: "发布会创建职位，并立即通知与你关联的经纪公司。",
		greenExplains: "按钮会创建职位，并立即通知与你关联的经纪公司。",
		sendTo: "发送给",
		chooseWhoCanFill: "选择由谁来填补这个班次。",
		onlyAgency: "此班次将发送给你唯一的经纪公司。",
		selectAll: "全选",
		allAgencies: "全部 {n} 家经纪公司 —— 任何一家都可以填补这些名额。",
		goingToSome: "将发送给 {total} 家中的 {n} 家。",
		waitingForAgency: "正在等待经纪公司接受你",
		linkAgencyBeforePosting: "发布前请先关联一家经纪公司",
		goToSettingsAgencies: "前往「设置 → 经纪公司」",
		postedShiftOne: "已发布 {n} 个班次",
		postedShiftMany: "已发布 {n} 个班次",
		batchRefusedOn: "未发布任何班次 —— {date} 的班次被拒绝：{reason}",
		sessionExpired: "你的门店登录已过期 —— 请退出后重新登录再发布",
		shiftExceedsPlan: "班次超出套餐限制 —— 每班最多 {max} 位指名 PR（{date}）",
		peopleExceedsPlan:
			"{date} 的所需人数超出你的 {plan} 套餐上限（每天 {max} 位）",
		dailyNamedLimit:
			"每日指名 PR 上限为 {max} 位 —— {date} 已指名 {existing} 位，无法再添加 {total} 位",
		dailyHeadcountLimit:
			"每日 PR 人数上限为 {max} 位 —— {date} 已预订 {existing} 位，无法再添加 {total} 位",
		duplicateShift:
			"你在 {other} 已经有一个班次 —— 请提高该班次的人数，而不是为同一时段再发一个",
		overlapShift:
			"这与你 {other} 的班次冲突 —— 班次之间不能重叠，请改动此时间或先调整那一个",
		tapEditDrinksCommission: "点击编辑酒水抽成",
		noApprovedAgencyYet:
			"还没有已批准的经纪公司。请在设置中添加并等待对方接受。",
		atLeastOneAgency: "班次至少要发送给一家经纪公司。",
		dontSendTo: "不要发送给 {name}",
		alsoSendTo: "同时发送给 {name}",
		dcBlackElegant: "黑色优雅",
		dcCocktailAttire: "鸡尾酒会着装",
		dcBrandUniform: "品牌制服",
		dcSmartCasual: "商务休闲",
		dcFormalGown: "正式礼服",
		evNormal: "普通活动",
		evSpecial: "特别活动",
		evVip: "VIP",
		evLaunch: "产品发布",
		evPrivateTable: "包桌",
		evBrandActivation: "品牌活动",
		evCorporate: "企业活动",
		evOther: "其他",
		evSpecialWithSub: "{kind} · {sub}",
		pricesWorkspace: "沿用工作区 · RM {min}–{max}",
		pricesEventSpecific: "活动专属 · RM {min}–{max}",
		pricesEventSpecificBare: "活动专属",
		groupTheNight: "当晚安排",
		groupWhoWorks: "工作人员",
		groupWhatItPays: "薪酬设置",
		followingWorkspacePrices: "沿用您的工作区价格",
		fromWorkspace: "来自工作区",
		drinksWord: "酒水",
		servicesWord: "服务",
		changeInWorkspace: "前往工作区修改",
		linkDrinksPrice: "酒水价格",
		linkTierRates: "按 PR 等级的费率",
		specialPricesIntro: "本活动专属价格表 — 之后的活动仍沿用工作区价格。",
		infoTipLabel: "使用说明",
		helpDates:
			"点击日期添加或移除。日历内「3 天 / 1 周」选择连续日期，双击某天则只选当天。",
		helpPeopleNeeded:
			"本班次所需的 PR 人数。下方薪酬表会把这个人数分配到各等级，「选择 PR」可指定想要的人。",
		helpSelectPrs:
			"选填。指名 PR 只是请求，不是保证 —— 由经纪公司决定派谁。未指名的名额由经纪公司安排。",
		helpPrices:
			"酒水与服务价格来自您的工作区，适用于所有普通活动。可通过链接前往修改。",
		helpTierGrid:
			"点击金色单元格设置日薪；点击「佣金」设置酒水与小费 %；目标销售额选填；「PR 人数」把所需人数分配到各等级。",
		whatYouCanDoHere: "此页面能做什么",
		canDoPostJob1:
			"发布一个班次，或一次发布多晚 — 在日期选择器中用「3 天 / 1 周」",
		canDoPostJob2: "按 PR 等级设置薪酬，或继续沿用工作区费率",
		canDoPostJob3: "从经纪公司名册中请求 PR，或交由经纪公司安排",
		canDoPostJob4: "为特别活动设置专属价格表",
		canDoPostJob5: "添加多个班次后一起发布",
		canDoPostJob6: "选择将职位发送给哪些已关联的经纪公司",
		chooseAnEvent: "选择活动",
		allEvents: "全部",
		clickToPutEventName: "点击此处输入",
		returnBack: "返回",
		specialEventTypeLabel: "特别活动类型",
		tapToZoom: "点击图片可放大查看",
		otherTypeEditableHint: "自定义文字 — 点击下方输入框，写下任何活动类型。",
		blankStartFresh: "空白 — 从头开始",
		loadingTemplates: "正在加载活动卡片…",
		newTemplate: "新建模板",
		editTemplate: "编辑模板",
		deleteTemplate: "删除模板",
		discard: "放弃",
		saveTemplate: "保存",
		templateName: "模板名称",
		templateNamePlaceholder: "女士之夜",
		coverPicture: "封面图片",
		uploadPicture: "上传图片",
		chosenEvent: "活动",
		changeEvent: "更换活动",
	},
	payroll: {
		couldNotLoadVouchers: "无法加载工资单 — 此列表可能不完整。请刷新重试。",
		showMoney: "显示",
		allDays: "全部日期",
		nothingLoggedThatDay: "当天没有记录",
		clearSelection: "清除",
		kindUnlabelled: "此列表尚未标注酒水／小费。",
		nothingForKindDay: "该收入类型或该日期没有记录 — 清除上方筛选即可放宽。",
		title: "薪资与付款单",
		paymentVouchers: "付款单",
		pendingPayout: "待付款",
		pendingPayoutCount: "{n} 笔待付",
		bulkSelectedCount: "已选 {n} / {total}",
		bulkSelectAll: "全选",
		bulkClear: "清除",
		bulkMarkPaid: "标记为已付款",
		bulkConfirmPaid: "确认 —— 将 {n} 笔标记为已付款",
		bulkSendToPr: "发送给 PR",
		bulkWorking: "处理中…",
		bulkPaidDone: "已将 {n} 笔标记为已付款",
		bulkSentDone: "已将 {n} 笔发送给 PR",
		bulkPartial: "成功 {done} 笔 · 被拒 {refused} 笔 —— {reason}",
		bulkSelectForPay: "选择 {ref} 标记为已付款",
		bulkSelectForSend: "选择 {ref} 发送给 PR",
		pvList: "付款单列表",
		perItemCalc: "按项计算",
		thisWeek: "本周",
		lastWeek: "上周",
		paymentWeek: "结算周",
		weekly: "每周",
		toPay: "待付款",
		pendingAgencyReview: "待经纪公司审核",
		signedPvsManualPayment: "已签署付款单 · 手动付款",
		noVouchersMatch: "没有符合筛选条件的付款单",
		noSignedVouchersThisWeek: "本周没有待付款的已签署付款单",
		filterAndSort: "筛选与排序",
		sortBy: "排序",
		sortDefault: "默认顺序",
		sortIssuedNewest: "开单日期 — 最新优先",
		sortIssuedOldest: "开单日期 — 最早优先",
		sortPrAz: "PR 姓名 A–Z",
		sortNetHigh: "实付金额 — 从高到低",
		sortNetLow: "实付金额 — 从低到高",
		clearAll: "全部清除",
		clearFilters: "清除筛选",
		netPayable: "应付净额",
		toPayNow: "现在应付",
		awaitingSignature: "等待签署",
		heldDisputed: "暂扣 — 有争议",
		subtotal: "小计",
		deductions: "扣款",
		drinkCommissions: "酒水提成",
		tipCommissions: "小费提成",
		overtimeCheckOut: "加班（签退结算）",
		other: "其他",
		verify: "核实",
		verified: "已核实",
		rejected: "已驳回",
		receiptScans: "收据扫描件",
		editLineItems: "编辑明细项",
		disputeResolution: "争议处理",
		saveDisputeEdit: "保存争议修改",
		prDisputeResolveWithin: "PR 争议 — 请在 7 天内处理",
		past7DaysFollowUp: "已超过 7 天 — 请直接与 PR 联系跟进",
		prReason: "PR 申诉理由",
		agencyNote: "经纪公司备注：",
		duplicatePaymentBlocked: "已拦截重复付款",
		dualSignPv: "双人签署付款单",
		financeSign: "财务签署",
		financeSignatureRequired: "需要财务签名",
		drawYourSignature: "请手写您的签名",
		yourSignatureOnFile: "您已存档的签名",
		signing: "签署中…",
		signWithMySignature: "使用我的签名签署",
		voucherSignedCanSend: "付款单已签署 — 现在可以发送",
		couldNotRecordSignature: "签名记录失败",
		recordPayment: "登记付款",
		overrideSignedPv: "撤改已签署付款单",
		reasonForOverride: "撤改原因…",
		bankReference: "银行流水号",
		bankReferenceOptional: "银行流水号（选填）",
		officialPvOpened: "正式付款单已打开",
		officialPvDemoOnly: "这是演示付款单 — 正式 PDF 仅适用于真实付款单。",
		officialPvFailed: "无法打开正式付款单 — 请重试。",
		excelDownloaded: "付款单 Excel 已下载",
		receiptDownloaded: "付款收据已下载",
		statusPendingReview: "待经纪公司审核",
		statusPendingAny: "待审核",
		statusSent: "待 PR 确认",
		statusSigned: "待付款",
		statusDisputed: "有争议",
		statusPaid: "已付款",
		signingChainHint: "PR 端签署 · PR 确认每周收入",
		pendingPrReviewOrDispute: "待 PR 确认或提出争议",
		overtime: "加班",
		unchargedPenaltiesFees: "未入账的罚款与费用",
		nothingOutstanding: "暂无未处理项",
		nothingBilledYet: "尚未入账",
		checkingPenalties: "正在检查罚款…",
		notYetRecorded: "尚未登记",
		notYetRecordedHint: "本周已产生的违规。登记后即可作为扣款加入付款凭单。",
		couldNotLoadPenalties: "无法加载本周的罚款。",
		thisWeeksPenalties: "本周罚款",
		addToVoucher: "加入付款单",
		adding: "添加中…",
		voidPenalty: "作废",
		voidConfirm: "作废 —— 确认",
		voiding: "作废中…",
		penaltiesVoided: "已作废 {n} 项罚款，不会计入账单。",
		couldNotVoid: "无法作废该罚款。",
		carriedOver: "已结转",
		weeklyPenalties: "每周罚款",
		cancellationFees: "取消费用",
		carriedOverFromOtherWeeks: "从其他周结转",
		nothingWasAdded: "未添加任何项目 — 这些可能已在某张付款单上。",
		couldNotAddToVoucher: "加入付款单失败",
		paidPvs: "已付款单",
		fourPartBreakdown: "四项收入明细",
		netPaid: "实付净额",
		onThisPv: "张在此付款单上",
		loggedSuffix: "已记录",
		downloadPaymentReceipt: "下载付款收据",
		thisWeekSuffix: "本周",
		filters: "筛选",
		noReceiptsLoggedYet: "暂无收据记录。PR 在上班期间可从「收款」页面填报。",
		nothingDisputedThisWeek:
			"本周没有争议。PR 可在「收款」页面按日期、按款项类别提出争议。",
		noOvertimeThisWeek:
			"本周没有待处理的加班申请。PR 签退晚于排定下班时间时会自动生成加班记录。",
		commissionLoggedKpi: "已记录提成",
		theShiftBehindFigure: "该金额对应的班次",
		claimCoversWholeDay: "此申诉涵盖全天 — 共 1 个班次",
		theReceipt: "收据内容",
		noOrderNo: "无订单号",
		open: "未解决",
		editReceipt: "编辑收据",
		accepted: "已接受",
		withdrawn: "已撤回",
		voucherSaysLabel: "付款单金额",
		prClaims: "PR 申报金额",
		reasonLabel: "理由：",
		overtimeWorked: "加班时长",
		ontoTheWeekOf: "计入所属周",
		confirmPayNothing: "确认 · 不予支付",
		noMoneyAddedWarning: "不会增加任何金额，并会通知 PR。此操作无法撤销。",
		saved: "已保存",
		outletFallback: "门店",
		inProgressNotClosed: "进行中 · 尚未结算",
		outstandingVouchersPrefix: "待付款 · 不含较新周次",
		readyToPay: "可付款",
		notSignedYet: "张尚未签署",
		useToRecordTransfer: "登记每笔银行转账",
		paidInHistory: "张已付款（见历史记录）",
		use: "使用",
		contactAdminPricing: "如需定制价格请联系管理员",
		prProof: "PR 提供的凭证",
		toldThePr: "已告知 PR：",
		noteToPrRequired: "给 PR 的说明（驳回时必填）",
		loadingDisputes: "正在加载争议…",
		searchDisputesPlaceholder: "PR、日期、理由…",
		searchDisputes: "搜索争议",
		wagesShort: "工资",
		drinksCommission: "酒水提成",
		tipsCommission: "小费提成",
		overtimeShort: "加班",
		refPenalty: "罚款",
		earlierDays: "更早",
		unclassified: "未分类",
		thisWeekByComponent: "本周各款项类别",
		noCommissionLinesToVerify: "此付款单没有需要核实的提成明细。",
	},
	filters: {
		filters: "筛选",
		filterShifts: "筛选班次",
		filterOutlets: "筛选场地",
		source: "来源",
		search: "搜索",
		name: "姓名",
		allNames: "全部姓名",
		outlet: "门店",
		status: "状态",
		date: "日期",
		allOutlets: "全部门店",
		allPrs: "全部 PR",
		allDates: "全部日期",
		anyStatus: "全部状态",
		everyone: "全部人员",
		startFrom: "开始时间不早于",
		endBy: "结束时间不晚于",
		startTime: "开始",
		endTime: "结束",
		shiftStartFrom: "班次开始时间不早于",
		shiftEndBy: "班次结束时间不晚于",
		minPayout: "最低支出（RM）",
		shiftTime: "班次时间",
		payoutRange: "支出（RM）",
		maxPayout: "最高支出（RM）",
		optional: "选填",
		prType: "PR 类型",
		showPrs: "显示 PR",
		shiftStatus: "班次状态",
		agencyTiedOnly: "仅签约 PR",
		withShifts: "有班次",
		freeSomeDays: "部分日期空闲",
		egAmount300: "例如 300",
		egAmount500: "例如 500",
		noShiftsMatch: "没有符合筛选条件的班次 — 请清除或放宽筛选条件。",
	},
	rosterGrid: {
		awaitingPr: "待 PR 确认",
		leaveAwaitingAgency: "请假 —— 待你审批",
		outletRequest: "门店请求",
		openDemandRow: "待分配需求",
		openDemandCell: "空缺 {n} · 待分配",
		openDemandCount: "空缺 {n}",
		everyShiftStaffedFor:
			"当天所有班次都已排满 {name} — 请增加人数，或改选其他日期。",
		everyShiftTierFull:
			"当天每个班次的{tier}名额都已排满，{name} 无法加入。仍有空缺的名额属于其他等级。",
		openDemandSummary: "{shifts} 个班次 · 待补 {seats} 人",
		openDemandOneShift: "1 个班次 · 待补 {seats} 人",
		openDemandNone: "本周没有待分配的需求",
		openDemandEnded: "已结束",
		autoAssignWorkedHere: "曾在此工作",
		demandFilled: "已排 {n}/{total}",
		demandCartHeading: "门店点名",
		demandBookedHeading: "已预订",
		demandNoBooked: "尚未预订",
		demandCoverZoom: "全屏查看班次图片",
		demandFor: "点名 {names}",
		swapPending: "换班待处理",
		lateFlag: "迟到标记",
		noShowFlag: "缺勤标记",
		late: "迟到",
		noShow: "缺勤",
		releasedEarly: "提前放行",
		checkIn: "签到",
		estPayout: "预计支出",
		shift: "班次",
		agency: "经纪公司",
		actions: "操作",
		reassignToOpenShift: "改派至空缺班次",
		addAnotherShiftThisDay: "为当天新增另一个班次（不同时间）",
		previousWeek: "上一周",
		nextWeek: "下一周",
		liveBackendRoster: "实时排班 · 点击空白格即可指派 PR",
		liveBackendRosterViewOnly: "实时排班 · 仅可查看",
		checkInLocations: "签到位置",
		nobodyRostered: "当天无排班",
		loading: "加载中",
		noPrsRosteredForDate: "当天没有排班的 PR，因此没有考勤记录可显示。",
		aiAutoAssign: "AI 自动派单",
		aiAutoAssignNextFree: "AI 自动指派下一位空闲 PR",
		forOpen: "可填补",
		openSlotUnit: "个空缺岗位",
		week: "本周",

		awaitingOutlet: "待门店确认",
		swapArrow: "调班",
		openInManagePrPrefix: "在 PR 管理中打开",
		openInManagePrSuffix: "",

		// 中文量词不分单复数，因此单／复数两条模板内容相同 —— 保留两个键是为了让
		// 英文那边能各自加 "s"，而不是在调用处判断语言。
		prCountOne: "{n} 名 PR",
		prCountMany: "{n} 名 PR",
		slotCountOne: "{n} 个空缺岗位",
		slotCountMany: "{n} 个空缺岗位",
		autoAssignPlan: "AI 智能派班 · {day} · {prs}可补 {slots}",
		autoAssignNextFreeDate: "AI 自动派下一位空闲 PR · {date}",
		autoAssignChecking: "正在查询 {day} 的排班…",
		autoAssignError: "无法读取排班 — 班次加载失败",
		autoAssignNoOpenSlots: "{day} 没有空缺岗位 — 所有班次已排满",
		autoAssignNoFreePrs: "{day} 有 {slots} — 但没有空闲的 PR",
		autoAssignTitle: "分配可用 PR",
		autoAssignIntro: "按等级排序，其次是本周班次最少的。确认前不会分配任何人。",
		autoAssignSelectedOf: "已选 {n}/{total}",
		autoAssignSelectAll: "全选 {n} 项",
		autoAssignClear: "清除",
		autoAssignPickSome: "请至少选择一项",
		autoAssignConfirmOne: "确认 {n} 项分配",
		autoAssignConfirmMany: "确认 {n} 项分配",
		autoAssignAssigning: "正在分配…",
		autoAssignShiftsThisWeekOne: "本周 {n} 个班次",
		autoAssignShiftsThisWeekMany: "本周 {n} 个班次",
		autoAssignDoneOne: "已将 {n} 位 PR 分配到空缺班次",
		autoAssignDoneMany: "已将 {n} 位 PR 分配到空缺班次",
		autoAssignDroppedOne: "已跳过 {n} 位 PR —— {reasons}",
		autoAssignDroppedMany: "已跳过 {n} 位 PR —— {reasons}",
		autoAssignFailedOne: "{n} 项分配未能完成 —— {reasons}",
		autoAssignFailedMany: "{n} 项分配未能完成 —— {reasons}",
		autoAssignFailedNoReason: "服务器拒绝了该请求",
		autoAssignErrorToast: "分配失败 —— 请重试",
		autoAssignTierBlockedOne:
			"{scope}有 {n} 个空缺岗位保留给没有空闲 PR 的等级 —— 请调整该班次的等级配置以填补。",
		autoAssignTierBlockedMany:
			"{scope}有 {n} 个空缺岗位保留给没有空闲 PR 的等级 —— 请调整该班次的等级配置以填补。",
		autoAssignTierBlockedRest: "另外 {n} 个需要更多空闲 PR。",
		autoAssignShortOne:
			"{scope}有 {n} 个空缺岗位无法填补 —— 只有 {prs} 位空闲 PR。",
		autoAssignShortMany:
			"{scope}有 {n} 个空缺岗位无法填补 —— 只有 {prs} 位空闲 PR。",
		autoAssignScopeToday: "今天",
		autoAssignScopeOn: "{day}",
		prsAndShifts: "{prs} · {shifts}",
		shiftCountOne: "{n} 个班次",
		shiftCountMany: "{n} 个班次",
		clearFilters: "清除筛选",
		readingAttendanceStamps: "正在读取今日签到记录…",
		maps: "地图",
		noLocation: "无位置信息",
		notCheckedIn: "未签到",
		tapA: "点击",
		comcard: "个人卡",
		tapComcardHint: "可修改状态、班次时间或申请换店。",
		declineSwap: "拒绝换班",
		drinks: "酒水",
		tips: "小费",
		estimatedPayout: "预计支出",
		clearWeek: "清除周选择",

		stampCoverage: "已签到 {stamped}/{rostered} · 围栏内 {inRange}/{withFix}",
		positionsNote:
			"仅在签到和签退时记录，不是实时定位。下方每个时间都是当次定位的时刻。",
		unpinnedVenueNote: " 未设置定位点的门店，签到时不做位置校验。",
		withinFencePin: "围栏内 {inRange}/{total} · 定位点 {radius} 米",
		noMapPin: "未设置地图定位点 —— 此处签到不做位置校验",
		latestStamp: " · 最近 {time}",
		notFenced: "无围栏",
		withinFence: "围栏内",
		outsideFence: "围栏外",
		checkedInNoPosition: "{time} 已签到 · 未记录位置",
		rosteredSlot: "已排班 · {slot}",
		rostered: "已排班",
		dueAt: "预计 {time} 到岗",
		stampedIn: "{time} 签到",
		stampedOut: " · {time} 签退",
		sinceCheckedInAt: " · 之后已在 {outlet} 签到",
		stillCheckedInElsewhere: " · 仍在 {outlet} 签到中（未签退）",

		weekOf: "本周 · {label}",
		loadingRoster: "正在加载排班…",
		planningOn: "排班计划 · {date}",
		assignName: "安排 {name}",
		noPrsYet: "还没有 PR · 先添加 PR 才能安排班次",
		noOpenShiftsThisDay: "当天没有空缺班次",
		busyElsewhereAt: "{name} 在 {time} 不可排班",
		unavailableAtTime: "不可排班",
		busyTimeUnknown: "未注明时间",
		busyTimeUnknownAdvice:
			"当天另有一段不可排班的时间——未注明具体时间，因此不会锁定任何班次。",
		alreadyOnThisShift: "{name} 已在此班次上",
		alreadyOnShiftShort: "已在此班次",
		noShiftsPostedThisDay: "当天没有发布班次。",
		openShiftsCount: "空缺班次 · {n}",
		openCount: "{n} 个空缺",
		fullyStaffed: "已排满",
		fullyStaffedOf: "已排满（{staffed}/{quantity}）",
		noSeatLeft: "{bucket}名额已满",
		noSeatLeftRequested: "{bucket}名额已满（需求 {asked} 人）",
		notPublishedYet: "尚未发布",
		notPublishedYetWhy: "此班次仍是草稿——须由商户发布后才能安排人员。",
		sealedClosed: "已封存 · 薪资已结算",
		sealedClosedWhy: "此班次已封存，薪资已结算，无法再添加人员。",
		tierSplitUnavailable:
			"其中 {n} 个名额由其他机构填补且未提供等级，无法进行等级校验 —— 派班仍可能被拒绝。",
		tierNotOnShift: "此班次不含{tier}",
		commissionOnlyNoDayRate: "仅抽成 · 无日薪",
		noRateSetFor: "{tier}未设置费率",
		thisTier: "该等级",
		perDay: "{amount}/天",
		assigning: "正在派班…",
		schedulePr: "安排 PR",
		couldNotAssignPr: "派班失败。",
		noEventName: "未填写活动名称",
		specialEvent: "特别活动",
		normalShift: "常规班次",
		prAtOutletOn: "{date} {name} 在 {outlet}",
		assignAnotherShift: "为 {name} 在 {date} 再安排一个班次",
		assignPrOn: "在 {date} 安排 {name}",
		markedUnavailableReason: "{name} 已将 {date} 标记为不可排班 ——「{reason}」",
		markedUnavailable: "{name} 在个人日程中将 {date} 标记为不可排班",
		ofTotals: "（共 {prs} · {shifts}）",
		dotsMarkRosterDays: "圆点表示当天有排班。",
		checkingRate: "正在查询费率…",
		rateUnavailable: "费率不可用",
		lateDone: "迟到 ✓",
		noShowDone: "缺勤 ✓",
	},
	agencyMisc: {
		specialServiceComingLater:
			"为场地的服务订单定价将在后续版本推出。您的账号无需作任何更改。",
		outletStatusPendingReview: "待平台审核",
		outletStatusActive: "正常",
		outletStatusInactive: "已停用",
		outletStatusSuspended: "已暂停",
		history: "历史记录",
		byPr: "按 PR 查看",
		jobPosting: "职位发布",
		settings: "设置",
		ownerInformation: "东主信息",
		organization: "公司名称",
		agencyNamePlaceholder: "经纪公司名称",
		ownerName: "东主姓名",
		fullNamePlaceholder: "完整姓名",
		mobile: "手机号",
		email: "电子邮箱",
		name: "姓名",
		changeInLoginSecurity: "请在「登录与安全」中修改",
		icForPv: "身份证号（用于付款单）",
		financeHeadDualSign: "财务主管 · 付款单双人签署",
		inviteFinanceHead: "邀请财务主管",
		loginAndSecurity: "登录与安全",
		subscription: "订阅",
		usageBasedWeekly: "按使用量计费 · 每周",
		negotiatedTier: "协商价格档位",
		custom: "定制",
		negotiated: "已协商",
		rateCard: "价目表",
		yourTier: "您的档位",
		paymentHistory: "付款记录",
		collectionsOwedToYou: "应收账款 · 门店欠您的款项",
		outstanding: "未结清",
		overdue: "已逾期",
		settled: "已结清",
		paymentMethod: "付款方式",
		noAccessJobPostings: "你没有查看职位发布的权限。",
		bookServicesSubtitle: "{org} · 为 PR 与门店预订服务",
		outletCountOne: "{n} 个门店",
		outletCountMany: "{n} 个门店",
		openRosterToAssign: "打开排班以指派（{n}）",
		contactAdminCustomPricing: " · 定制价格请联系 InnocenZ 管理员",
		draftsNotShownYet: "草稿 · {total} · 尚未向任何门店展示",
		nextChargeSuffix: " · 下次扣费 {date}",
		renewsOnSuffix: " · {date} 续期",
		ic: "身份证",
	},
	managePr: {
		profileSaved: "资料已保存。",
		prSuspended: "已停用此 PR。",
		prDetached: "已将此 PR 移出您的名单。",
		couldNotSaveProfile: "无法保存此资料 — 请重试",
		couldNotSuspend: "无法停用此 PR — 请重试",
		couldNotDetach: "无法将此 PR 移出名单 — 请重试",
		detachRequestSentNamed:
			"已提交 {name} 的解除关联申请 —— InnocenZ 管理员将进行审核。",
		couldNotRequestDetach: "无法提交解除关联申请 —— 请重试",
		detachAlreadyRequested:
			"此 PR 的解除关联申请已在等待 InnocenZ 管理员处理。",
		detachNoRequestNeeded:
			"此 PR 已在你的经纪公司满一年 —— 可直接解除关联，无需管理员申请。",
		detachNotOnRoster: "此 PR 已不在你的经纪公司名单中。",
		signInContactHint:
			"手机号和邮箱是此 PR 的登录方式。PR 设置密码后，只有其本人可以在自己的应用中修改。",
		signInContactLockedHint:
			"此 PR 已设置密码，只有其本人可以在自己的应用中修改手机号和邮箱。",
		onlyAdminAddsById: "只有管理员可以通过账户 ID 添加现有账户",
		noAgencyForAccount: "您的账户尚未关联任何经纪公司",
		noLinkedAccount: "此 PR 尚未关联账户，因此无法保存资料",
		nameRequired: "请输入 PR 的姓名",
		mobileRequired: "请输入 PR 的手机号 — PR 注册时须用此号码认领账户。",
		title: "PR 管理",
		accessRestricted: "无访问权限",
		tapToMultiSelect: "点击 PR 卡片可多选",
		select: "选择",
		editing: "编辑中",
		cancelEdit: "取消编辑",
		active: "在职",
		inactive: "已停用",
		floorNickname: "花名",
		legalIcName: "身份证姓名",
		mobile: "手机号",
		email: "电子邮箱",
		contact: "联系方式",
		profileDetails: "个人资料",
		race: "种族",
		place: "所在地",
		experience: "经验",
		yearsExperience: "从业年数",
		agencyGrade: "经纪公司评级",
		trainingTier: "培训等级",
		payClass: "薪资级别",
		notGraded: "未评级",
		languages: "语言",
		subtitle: "筛选人员 · 批量群发 · 自动标记",
		broadcast: "群发通知",
		nSelected: "已选 {n} 位",
		selectAll: "全选",
		financeCannotManageRoster: "财务角色无法管理 PR 人员。",
		penaltiesLoadFailed: "无法加载处罚记录 —— 处罚提案接口请求失败。",
		noActivePenaltiesThisWeek: "本周没有生效中的处罚。",
		pendingDeduction: "待扣款",
		broadcastMessage: "群发消息（{n}）",
		recentPenalties: "近期处罚",
		attendanceAndPenaltyRules: "出勤与处罚规则",
		appliesToEveryPr: "· 适用于所有在册 PR",
		filterPrs: "筛选 PR",
		metricPaid: "已付",
		metricAtt: "出勤",
		metricKpi: "KPI",
		joinDate: "加入日期",
		joinedNewestFirst: "最新加入在前",
		joinedOldestFirst: "最早加入在前",
		noConcludedShifts: "还没有已完成或缺勤的班次",
		keptMissed: "出勤 {kept} · 缺勤 {missed}",
		age: "年龄",
		ageLabel: "{n} 岁",
		flagSuspended: "已停用",
		flagWarn: "警告",
		flagSuspend: "建议停用",
		flagTied: "绑定中",
		suspend: "停用",
		editProfile: "编辑资料",
		syncedFromPrProfile: "已从 PR 个人资料同步 · {name}",
		previewOnly: "仅为预览 · {payClass} · 尚未从薪资中扣除。",
		statHeight: "身高",
		statWeight: "体重",
		statAge: "年龄",
		payClassBasic: "基本薪酬",
		payClassCommissionOnly: "仅抽成",
		prList: "PR 列表",
		tapToSelectLanguages: "点击选择向门店展示的语言。",
		managedPr: "在册 PR",
		notRatedYet: "尚无评分",
		yearsExp: "{n} 年",
		noLanguages: "未填写语言",
		rating: "评分",
		attendance: "出勤",
		paid: "已付款",
		penalties: "罚款",
		noActivePenalties:
			"暂无新的违规记录。已记录但尚未入账的罚款与取消费用列在薪资页。",
		loadingPenalties: "正在加载罚款…",
		loadingPenaltyRules: "正在加载罚款规则…",
		couldNotSavePenaltyRules: "罚款规则保存失败",
		warning: "警告",
		photoComcard: "照片模卡",
		portfolioGallery: "作品集相册",
		heightCm: "身高（厘米）",
		weightKg: "体重（公斤）",
		ageDimmed: "年龄（已淡化显示）",
		shiftHistory: "班次记录",
		noShiftsYet: "暂无班次",
		payClassHistory: "薪资级别变更记录",
		auditTrail: "审计轨迹",
		ratingsFeed: "评价动态",
		noRatingsYet: "暂无评价",
		noNote: "无备注",
		agencyActions: "经纪公司操作",
		discipline: "纪律处理",
		requestDetach: "申请解除关联",
		detachRequested: "已申请解除关联",
		detach: "解除关联",
		changePayClass: "确认更改薪资级别？",
		allLanguages: "全部语言",
		allRaces: "全部种族",
		allPlaces: "全部所在地",
		minAge: "最低年龄",
		minRating: "最低评分",
		minYears: "最少年数",
		enterFloorNickname: "请填写花名",
		nicknameLength: "花名须为 2–20 个字符",
		enterLegalIcName: "请填写身份证姓名",
		enterMobile: "请填写手机号",
		selectAtLeastOneLanguage: "请至少选择一种语言",
		manageOutletTitle: "门店管理",
		financeCannotManageOutlets: "财务角色无法管理门店。",
		tapOutletCardsToMultiSelect: "点击门店卡片可多选",
	},
	roster: {
		leaveApproved: "已批准请假。",
		leaveRejected: "已驳回请假。",
		couldNotFlagNoShow: "无法将此 PR 标记为旷工。",
		couldNotUnassign: "无法移除此排班。",
		couldNotApproveLeave: "无法批准此请假申请。",
		couldNotRejectLeave: "无法驳回此请假申请。",
		couldNotAssign: "无法排班此 PR。",
		couldNotAddPr: "无法添加此 PR。",
		pickWeek: "选择周次",
		weekHint: "点击任意日期 — 将选中该整周（周一至周日）。",
		dateTodayLive: "日期：今天（实时视图）",
		plannedPrs: "已排班 PR",
		activePrs: "在岗 PR",
		unavailablePrs: "不可排班 PR",
		estPayout: "预计支出",
		prsRosteredThisWeek: "本周已排班 PR",
		weekShiftCountOne: "{n} 个班次",
		weekShiftCountMany: "{n} 个班次",
		estLabourCost: "预计人力成本",
		liveGps: "实时定位",
		prSwapRequests: "PR 换班申请",
		replacement: "替班人员",
		shifts: "班次",
		shiftsHint: "可编辑排班 · 与门店现场同步",
		assignReplacement: "指派替班人员",
		selectPr: "选择 PR…",
		availableShiftToday: "当日可选班次",
		selectOpenShift: "选择空缺班次…",
		assigning: "指派中…",
		assign: "指派",
		onDuty: "在岗",
		scheduled: "已排班",
		ended: "已结束",
		unavailable: "不可排班",
		newShift: "新增班次",
		loadingShifts: "正在加载班次…",
		couldNotLoadShifts: "班次加载失败",
		noOtherOutletShift: "当天没有其他门店的班次",
		selectShift: "选择班次…",
		shiftTheyMoveTo: "调往的班次",
		windowNotSet: "未设置时间段",
		noteToPrOptional: "给 PR 的说明（选填）",
		relocationReasonPlaceholder: "调班原因…",
		sending: "发送中…",
		sendSwapRequest: "向 PR 发送换班申请",
		saveChanges: "保存修改",
		removeThisAssignment: "确认移除此排班？",
		live: "实时",
		planning: "排班计划",
		releasedEarlyReassign: "已提前放班 · 可重新指派",
		releasedEarlyCount: "{n} 人已提前放班 · 可重新指派",
		pickReplacement: "选择替班人员",
		replacementPr: "替班 PR",
		sendOfferToReplacement: "向替班人员发送邀约",
		reassign: "重新指派",
		noOpenShiftsOtherOutlets: "当天其他门店没有空缺班次。",
		editShift: "编辑班次",
		requestOutletSwap: "申请换店",
		checkedOut: "已签退",
		removeAssignment: "移除排班",
		keepAssignment: "保留排班",
		shiftAlreadyPassed:
			"此班次已结束 — 出勤与薪资都挂在它上面，因此不能调动或移出该 PR。如需更正，请标记为缺勤。",
		prAlreadyCheckedIn:
			"该 PR 已打卡 — 出勤与薪资挂在这条排班上，因此不能调动或移出。如需更正，请标记为缺勤。",
		remove: "移除",
		countOf: "/",
	},
	history: {
		txnLogAgencyTap:
			"交易记录 —— 每位 PR 一行，汇总所选班次。点击可查看按门店的明细。",
		txnLog: "交易记录 —— 每位 PR 一行，汇总所选班次。",
		agencyLedgerTap:
			"经纪公司台账 —— 每个门店一行，汇总 PR 班次。点击可查看按 PR 的明细。",
		colOutlet: "门店",
		colName: "姓名",
		colPr: "PR",
		colPrAgency: "PR 所属经纪公司",
		venueOutlet: "门店",
		venueAgency: "经纪公司",
		outletCountOne: "{n} 个门店",
		outletCountMany: "{n} 个门店",
		agencyCountOne: "{n} 家经纪公司",
		agencyCountMany: "{n} 家经纪公司",
		countPair: "{a} · {b}",
		agencyHome: "经纪公司首页",
		portalAgency: "经纪公司",
		portalOutlet: "门店",
		allNames: "全部姓名",
		allAgencies: "全部经纪公司",
		shiftLogFor: "班次记录 · {name}",
		earnedBreakdownBy: "按{venue}的收入明细",
		shiftsInFilteredLog: "所选记录中共 {shifts}",
		venueSuffix: " · {venue}",
		tapOutletToSeeShifts: "点击门店查看全部班次",
		readOnlyMirrored: "只读 · 与门店端同步",
		agencyViewHint: "经纪公司视图 · PR ↔ 门店班次记录",
		nothingHere: "暂无内容",
		loadingShiftHistory: "正在加载班次记录…",
		noShiftHistoryForPrAt: "{pr} 在 {outlet} 还没有班次记录",
		prCountShort: "{n} 名 PR",
		rangeFromTo: "{from} – {to}",
		rangeFrom: "{from} 起",
		rangeUntil: "至 {to}",
		chooseDateRange: "选择日期范围",
		clearDateRange: "清除日期范围",
		chooseDate: "选择日期",
		clearDate: "清除日期",
		pickDate: "选择日期",
		from: "起始",
		to: "结束",
		pickFromThenTo:
			"先选起始日期，再选结束日期。可选到今天为止的任意日期 —— 没有班次的日期不会显示记录。",
		any: "全部",
		filterBy: "筛选条件",
		noRecordsMatch: "没有符合筛选条件的记录",
		noShiftHistoryYet: "还没有班次记录 —— 已完成的班次会显示在这里。",
		byOutlet: "按门店",
		byOutletCount: "按门店（{n}）",
		paidPvsCount: "已付薪资单（{n}）",
		transactionLog: "交易记录",
		paidPvCountOne: "{n} 张已付薪资单",
		paidPvCountMany: "{n} 张已付薪资单",
		prShifts: "PR 班次",
		prShiftsAcross: "{outlets}的 PR 班次",
		paidPvIntro:
			"已完成的薪资单 —— 银行转账后归档在此。点击某行可获取 PDF、Excel 或收据。",
		paidPvSectionTitle: "已付薪资单",
		recordCountOne: "{n} 条记录",
		recordCountMany: "{n} 条记录",
		recordsAndTotal: "{records} · 合计 {total}",
		totalPaid: "已付总额",
		noPaidVouchersMatch: "没有符合筛选条件的已付薪资单",
		summaryLine: "{count} {label} · {range} · 实得 {total} · 工资 {wages}",
		summaryLineWagesOnly: "{count} {label} · {range} · 工资 {total}",
		datePaid: "付款日期",
		paid: "已付款",
		cycleLabel: "周期",
		perWeekSuffix: "/周",
		issued: "开具于",
		sales: "销售额",
		netPaid: "实付净额",
		colDate: "日期",
		paidPvs: "已付薪资单",
		prViewHint:
			"PR 视图 —— 每个 PR 的实得（旁边注明其中的工资部分），以及其带来的现场销售。实得 = 封存的工资 + 已批准的加班费 + 已批准收据的抽成 − 薪资单扣款与罚款明细；实际付款以薪资单为准（见「已付薪资单」）。点击 PR，再点门店，可查看逐班明细。",
		outletViewHint:
			"门店视图 —— 同一批已完成的班次，按门店分组。点击某行可查看 PR 明细。",
		noShiftHistory: "还没有班次历史 —— 已完成的班次会显示在这里。",
		summary: "{n} 个 PR 班次 · {range} · 工资 {total}",
		latestOn: "最近 {day} · {date}",
		latestPlain: "最近 {date}",
		checkOutLooksWrong: "签退时间似乎有误 · 已打卡 {n} 小时",
		checkOutLooksWrongHint:
			"签到与签退相隔超过 16 小时，打卡时间可能有误。所显示的工资不受影响。",
		topEarner: "收入榜首",
		rating: "评分",
		starsOutOf: "{total} 星中的 {filled} 星",
		metricReceived: "进账",
		metricPayout: "支出",
		metricTotalReceived: "总进账",
		metricTotalPayout: "总支出",
		metricReceivedHint: "该 PR 为门店带来的全部酒水销售额与小费（未扣抽成）。",
		metricPayoutHint:
			"该 PR 实际拿到的金额 —— 工资、加班费，以及按工作区费率计算的抽成。",
		whatTheseIconsMean: "这些图标的含义",
		metricTakeHome: "实得",
		metricWages: "工资",
		wagesBeside: "工资 {amount}",
	},
	languages: {
		english: "英语",
		mandarin: "华语",
		cantonese: "粤语",
		malay: "马来语",
		japanese: "日语",
		korean: "韩语",
		thai: "泰语",
		hindi: "印地语",
		tagalog: "菲律宾语",
		vietnamese: "越南语",
		tamil: "泰米尔语",
		hokkien: "福建话",
		chinese: "中文",
		indonesian: "印尼语",
	},
	penalties: {
		minShiftsTitle: "每周最少班次",
		minShiftsDesc: "低于此班次数将触发处罚 —— 但仅在你已排足这个数量时生效。",
		minPerWeek: "每周最少",
		shiftsUnit: "个班次",
		fine: "罚款",
		mcCapTitle: "每月病假上限",
		mcCapDesc: "每超过月度上限一次病假，即收取一次罚款。",
		maxPerMonth: "每月上限",
		mcUnit: "次病假",
		finePerExcess: "每超一次罚款",
		latenessTitle: "每周迟到次数",
		latenessDesc: "一周内迟到达到此次数即罚款。",
		latePerWeek: "每周迟到",
		timesUnit: "次",
		grace: "宽限",
		minUnit: "分钟",
		cancellationTitle: "取消班次",
		cancellationDesc: "取消已确认的班次，将按该班次日薪的一定比例收费。",
		freeCancel: "免费取消",
		hBefore: "小时前",
		shortNotice: "临时取消",
		shortNoticeCharge: "临时取消收费",
		lateCharge: "迟取消收费",
		pctWages: "% 工资",
		cancellationBands:
			"提前 ≥ {free} 小时取消免费 · {short}–{free} 小时收取 {shortPct}% · 不足 {short} 小时收取该班次日薪的 {latePct}%。",
		shortNoticeOrderWarning:
			"临时取消的小时数必须小于免费取消，否则 {pct}% 这一档永远不会生效。",
		footer:
			"已启用的规则适用于所有 PR。每次违规各计一次罚款，从下一张薪资单扣除。设为 RM 0 则仅作警告。",
	},
	races: {
		chinese: "华裔",
		malay: "马来裔",
		indian: "印度裔",
		indonesian: "印尼裔",
		thai: "泰裔",
		vietnamese: "越南裔",
		filipino: "菲律宾裔",
		other: "其他",
	},
	manageOutlet: {
		subtitle: "浏览门店 · 空缺班次 · 从人员库派班",
		explainerBefore: "门店通过你的经纪公司发布班次并申请 PR。派班状态会保持为",
		explainerAwaiting: "待 PR 确认",
		explainerAfter: "直到该 PR 在自己的端口确认为止。",
		anySource: "全部来源",
		postedShift: "已发布班次",
		awaitingPr: "待 PR 确认",
		minOpenSlots: "最少空缺岗位",
		egTwo: "例如 2",
		endedFinishing: "合作已结束 · 正在完成已排班次",
		perShift: "RM {wage}/班",
		eventCountOne: "{n} 场活动",
		eventCountMany: "{n} 场活动",
		today: "今天",
		future: "未来",
		drinksAndTips: "酒水 {pct}% · 小费 {tips}%",
		demandSupplied: "需求 / 已派",
		dotsMarkOpenShifts: "圆点表示当天有空缺班次。",
	},
	outletDetail: {
		returnLabel: "返回",
		headMeta: "薪酬 RM{wage}/班 · 酒水 {drinks}% · 小费 {tips}%",
		events: "活动",
		today: "今天",
		future: "未来",
		eventCountOne: "{n} 场活动",
		eventCountMany: "{n} 场活动",
		openSuffix: " · {n} 个空缺",
		ratesByPrTier: "按 PR 等级的费率",
		readOnlyOnAgency: "经纪公司端只读",
		availableShifts: "班次与配置",
		fullyStaffed: "已配满",
		listingCountOne: "{n} 条",
		listingCountMany: "{n} 条",
		todayAndFuture: "{listings} · 今天及以后",
		noOpenShiftsMatch: "没有符合筛选条件的班次。",
		demandSupplied: "需求 / 已派",
		agencyOffer: "经纪公司邀约",
		estPayout: "预计支出",
		eventType: "活动类型",
		colTier: "等级",
		colDailyWages: "日薪",
		colRmHr: "每小时 (RM)",
		colTargetSales: "销售目标",
		colHhDrinks: "欢乐时段酒水",
		colNhDrinks: "非欢乐时段酒水",
		colTips: "小费",
		colOtHr: "加班时薪",
		commissionOnly: "仅抽成",
		commissionOnlyRm0: "仅抽成 —— 班次工资 RM 0",
		otHourlyRate: "加班时薪（RM/小时 的 1.5 倍）",
		loadingRates: "正在加载费率…",
		derivedFromDailyWages: "由日薪 ÷ {hours} 小时班次推算（默认 6 小时）",
		notApplicable: "不适用",
		noWorkspaceRates: "此门店尚未保存其工作区费率。",
		couldNotLoadRates: "无法加载该门店的费率 —— 工作区请求失败。请刷新重试。",
		outletNotLinked: "该场地不在您已审批的门店列表中，因此无法读取其费率。",
		syncedFromWorkspace: "{range} · 已从门店工作区同步",
		tier1: "等级 1",
		tier2: "等级 2",
		tier3: "等级 3",
		tier4: "等级 4",
		tier5: "等级 5",
		servant: "服务员",
	},
	subscription: {
		invoiceStatusDraft: "草稿",
		invoiceStatusIssued: "已开具",
		invoiceStatusSettled: "已结清",
		invoiceStatusVoid: "已作废",
		couldNotCheckBilling: "无法查询账单 — 显示的内容可能不是最新的",
		agingCurrent: "未到期",
		dueOn: "到期日 {date}",
		overdueByDays: "逾期 {n} 天",
		overdueByOneDay: "逾期 1 天",
		dueInDays: "{n} 天后到期",
		dueInOneDay: "明天到期",
		currentPeriodNotDue: "本期",
		overdueWarning:
			"{n} 个计费周期共 {amount} 已逾期。最早一笔到期日为 {date}，已逾期 {days} 天。",
		heroOverdue: "{amount} 已逾期",
		agingDueSoon: "即将到期",
		agingOverdue: "已逾期",
		noAccess: "你没有查看订阅账单的权限。",
		financeReadOnly: "财务视图 —— 只读 · 如需更换银行卡请联系东主",
		memberReadOnly: "只读 · 只有东主可以更改套餐、付款或更新银行卡",
		lastPayrollWeek: "上一个薪资周 · {cycle}",
		pvIssuedOne: "已开具 {n} 张薪资单",
		pvIssuedMany: "已开具 {n} 张薪资单",
		customPricedByAdmin:
			"定制方案由 InnocenZ 管理员定价 —— 薪资单数量不会改变价格",
		tierAutoSelected: "由每周薪资单数量决定",
		nextWeeklyCharge: "下次周扣费 {date}",
		atAgreedPrice: " · 按与 InnocenZ 管理员议定的价格",
		basedOnPvOne: " · {price}，依据 {n} 张薪资单",
		basedOnPvMany: " · {price}，依据 {n} 张薪资单",
		pricedPerAgency: "按经纪公司单独定价",
		awaitingPrice: "等待报价",
		pricedForYourAgency:
			"由 InnocenZ 管理员为你的经纪公司单独定价 —— 该价格取代标准费率表，因此薪资单数量不会改变你的费用。",
		resetPending:
			"InnocenZ 管理员已收到你的重置申请 —— 在他们处理或取消之前，你仍按此价格使用定制方案。",
		pricePending:
			"InnocenZ 管理员正在商定你的定制价格 —— 在他们答复前一切不变。",
		askForDifferentFigure:
			"可向 InnocenZ 管理员申请其他价格。在他们答复前，仍按当前价格计算。",
		asksToLeaveCustom:
			"申请退出定制方案，改用与每周薪资单数量对应的等级。InnocenZ 管理员在「方案申请」中处理 —— 在此之前仍用定制方案。",
		tierChosenByPv:
			"等级由每个薪资周开具的薪资单数量决定 —— 无需选择。超过 150 张后，系统会通知 InnocenZ 管理员商定定制价格。",
		referenceTiers: "参考等级 —— 每周费用依据该薪资周实际开具的薪资单数量",
		perWeek: "/周",
		requestedWithAdmin: "已提交 · 等待 InnocenZ 管理员处理",
		preparingYourPrice: "他们正在准备你的报价 —— 在此之前你的等级不变。",
		askAdminForPrice: "向管理员申请报价",
		sending: "正在提交…",
		renegotiatePrice: "重新商定价格",
		renegotiating: "正在提交…",
		resetToNormal: "重置为常规订阅",
		resetRequesting: "正在提交重置…",
		resetPendingAdmin: "重置 · 等待管理员",
		pricePendingAdmin: "报价 · 等待管理员",
		oneRowPerPeriod:
			"每个计费周期一行 —— 经纪公司按周计费，周日至周六。在 InnocenZ 确认收款前显示为未付款。",
		moneyComingIn:
			"这是应收款项，与上方订阅无关 —— 每个门店每周一份对账单，依据已完成的班次生成。由你与门店自行结算。",
		overduePartOfOutstanding: "逾期金额已包含在未结金额内，不另行累加",
		loadingCollections: "正在加载应收款…",
		noCollections: "暂无内容。门店账单直接与场地结算，此列表仅保留历史对账单。",
		markSettled: "标记为已结算",
		markedSettled: "{outlet} 已标记为已结算",
		couldNotUpdateInvoice: "无法更新 {outlet} 的对账单 —— 状态未改变",
		pvThisWeekNegotiate:
			"本周 {n} 张薪资单 —— 已通知 InnocenZ 管理员商定你的定制价格",
		couldNotNotifyAdmin: "无法通知 InnocenZ 管理员 —— 请重试",
		pvThisWeekTierNow: "本周 {n} 张薪资单 —— 你的等级现为 {plan}",
		adminNotifiedWillQuote: "已通知 InnocenZ 管理员 —— 他们会给出你的定制报价",
		resetRequestedToast:
			"重置申请已提交 —— InnocenZ 管理员会将你转为 {plan} 或取消该申请。在他们答复前你仍使用定制方案。",
		couldNotSendRequest: "提交申请失败 —— 请重试",

		loadingPaymentHistory: "正在加载付款记录…",
		noBillingPeriods:
			"还没有计费周期 —— 第一个周期会在你的方案周期开始时生成。",
		nothingOutstanding: "没有未结款项 —— 目前每个计费周期都已标记为已付款。",
		paidPeriods: "已付周期",
		billedWeekly: "按周",
		billedMonthly: "按月",
		billedAnnually: "按年",
		statusActive: "生效中",
		statusPastDue: "已逾期",
		statusCancelled: "已取消",
		statusEnded: "已结束",
		settledPeriodsOne: "{n} 个已结算周期 · 已向 InnocenZ 支付 {total}",
		settledPeriodsMany: "{n} 个已结算周期 · 已向 InnocenZ 支付 {total}",
		paidOn: " · 付款于 {date}",
		statusPaid: "已付款",
		statusUnpaid: "未付款",
		statusVoid: "已作废",
		voidedPeriods: "已作废的账单",
		voidedPeriodsSummary: "{n} 张账单已由 InnocenZ 作废 —— 无需支付",

		cardNumber: "卡号",
		expiry: "有效期（月/年）",
		nameOnCard: "持卡人姓名",
		billingEmailOptional: "账单邮箱（选填）",
		cardPrivacyNote:
			"仅保存卡组织和后四位数字 —— 完整卡号只留在此浏览器中，且不保存 CVV。",
		cardNumberInvalid: "卡号似乎不正确 —— 请检查数字",
		expiryFormat: "有效期格式须为 月/年",
		expiryMonthRange: "有效期月份须为 01–12",
		cardExpired: "该卡已过期",
		noCardSaved: "未保存付款方式",
		noCardSavedYet: "尚未保存付款方式",
		loadingCard: "正在加载银行卡…",
		editCard: "编辑银行卡",
		addCard: "添加银行卡",
		asPrinted: "与卡面一致",
		savingCard: "正在保存…",
		saveCard: "保存银行卡",
		cardExpires: "{billed} · 有效期至 {mm}/{yy}",
		noMethodPaysByFpx:
			"{billed} · 未开启自动扣款 —— 请在付款记录中以 FPX 或电子钱包支付每个账期",
		autoPayEnabled: "{billed} · 已开启自动扣款",
		visaNextCharge: "Visa ···· {last4} · 下次扣费 {date}",

		payHow: "付款方式",
		methodCard: "银行卡",
		methodFpx: "银行直接扣账",
		methodTransfer: "银行转账",
		methodCardNote:
			"任何银行的 Visa 或 Mastercard 借记卡、信用卡。每个账期自动扣款。扣款被拒时，该账期需以 FPX 或电子钱包支付。",
		methodFpxNote:
			"在银行一次性授权后，每个账期自动扣款。扣款失败时，该账期需以 FPX 支付。",
		methodTransferNote:
			"每个账期由您自行转账，InnocenZ 收到后标记为已付款，绝不会自动扣款。",
		lanePlan: "套餐",
		lanePosAddon: "POS 加购",
		periodsCount: "{n} 个周期",
		methodEwallet: "电子钱包",
		methodEwalletNote:
			"电子钱包一次绑定后，每个账期自动扣款。扣款失败时，该账期需以 FPX 或电子钱包支付。",
		methodCardAuto: "借记卡 / 信用卡",
		nextBillOpens: "下期账单 {date} 开出 —— 请在付款记录中付款",
		setupAutoPay: "设置自动扣款",
		autoCardHow:
			"在支付网关的安全页面输入银行卡，并以银行 OTP 确认。首期账单即完成付款，之后每期账单自动从该卡扣款。",
		autoWalletHow:
			"在 Touch 'n Go 电子钱包应用中批准自动付款。之后每期账单自动从该钱包扣款。",
		addCardSecure: "添加银行卡",
		linkWallet: "绑定 Touch 'n Go 电子钱包",
		autoNotConnected:
			"支付网关接入后即可使用。在此之前，请在付款记录中以 FPX 或电子钱包支付每期账单。",
		needMobile: "请先在个人资料中填写手机号码 —— 付款页面需要真实号码。",
		walletSaved: "Touch 'n Go 电子钱包已保存，用于自动扣款",
		yourWallet: "您的电子钱包",
		chooseWalletPlaceholder: "请选择电子钱包…",
		chooseWallet: "请选择您将用于付款的电子钱包。",
		walletPushNote:
			"InnocenZ 会记录你选择的钱包。发送付款请求需要支付网关，目前尚未接入。",
		mandatePending: "正在等待银行批准此直接扣账授权，批准前不会扣款。",
		addPaymentMethod: "添加付款方式",
		editPaymentMethod: "编辑付款方式",
		savePaymentMethod: "保存付款方式",
		savedTransfer: "银行转账",
		savedFpx: "银行直接扣账",
		methodOptional:
			"选填。保存银行卡或 Touch 'n Go 电子钱包后，每个账期自动扣款。未保存或扣款失败时，请在付款记录中以 FPX 或电子钱包支付。",
		removePaymentMethod: "移除付款方式",
		removeMethodNote:
			"移除后将关闭自动扣款 —— 之后每个账期需在付款记录中以 FPX 或电子钱包支付。",
		confirmRemoveMethod: "是，移除",
		removingMethod: "正在移除…",
		methodRemoved: "付款方式已移除 —— 之后每个账期以 FPX 或电子钱包支付",
		couldNotRemoveMethod: "无法移除付款方式 —— 请重试",

		methodFpxLink: "FPX（网上银行）",
		selectToPay: "勾选要以 FPX 或电子钱包付款的账期",
		paySelected: "以 FPX 或电子钱包付款 {amount}",
		paySelectedCount: "已选 {n} 项",
		payWaysNote:
			"在下一页选择个人或公司账户的网上银行（FPX），或电子钱包 —— Touch 'n Go、GrabPay、ShopeePay 或 Boost。",
		payOpening: "正在打开付款页面…",
		payNotConnected:
			"在线付款尚未接入 — 收到您的转账后，InnocenZ 会将此账期标记为已付款。",
		receiptTitle: "收据",
		receiptInvoiceNo: "账单编号",
		receiptPeriod: "账期",
		receiptPaidOn: "付款日期",
		receiptPaidBy: "付款方式",
		receiptReference: "参考号",
		receiptFrom: "付款方",
		receiptTo: "收款方",
		receiptTotal: "已付总额",
		receiptPrint: "打印",
		receiptNoPayment: "由 InnocenZ 标记为已付款 — 此账期未附付款记录。",
		receiptTap: "点击已付款账期查看收据",
		laneUpgrade: "升级",
		upgradeTo: "→ {plan}",
		planTotalWith: "方案合计 · {plan}",
		priceBeforeDeduction: "方案价格 {amount}",
		creditDeducted: "前方案抵扣 −{amount}",
		receiptBase: "方案价格",
		receiptCredit: "抵扣（前方案余额）",
		receiptUpgrade: "升级差额",
		receiptProRated: "按天折算",
		proRatedShare: "{date} 起，{of} 天中的 {n} 天 · 整期 {amount}",
		proRatedShort: "按天折算 {n}/{of} 天",
		sendLinksTo: "付款链接发送至",
		linksAlsoReachYou:
			"选填 — 付款链接也会通过应用内通知和 WhatsApp 发送给负责人和财务账号，Today 页面也有「立即付款」按钮。",
		methodFpxLinkNote:
			"每个账期我们会发送付款链接，您在自己的银行完成付款 — 支持所有马来西亚银行，无需任何设置。",
		savedFpxLink: "FPX",
		fpxLinkNote:
			"InnocenZ 会记录您以 FPX 付款。每期的付款链接需要接入 Fiuu，目前尚未接入。",

		billingDueTitle: "订阅费待付",
		billingDueOne: "1 个账单周期未付",
		billingDueMany: "{n} 个账单周期未付",
		billingDueOneSince: "1 个账单周期未付，自 {date} 起",
		billingDueManySince: "{n} 个账单周期未付，最早自 {date} 起",
		billingDueCta: "打开订阅页面",
		billingOverdueTitle: "订阅费已逾期",
		billingOverdueOne: "到期日 {date} · {late}",
		billingOverdueMany: "共 {n} 个周期 · 最早到期日 {date} · {late}",
		settleBeforeCustomAsk:
			"尚有 {n} 个账期未付，共 {amount} —— 请先与 InnocenZ 结清，再申请 Custom 价格。重置回普通价目表随时可用。",

		yourBank: "您的银行",
		chooseBankPlaceholder: "请选择银行…",
		chooseBank: "请选择您将用于授权直接扣账的银行。",
		bankRedirectNote:
			"系统会将您转到该银行完成授权。InnocenZ 不会看到或保存您的账户号码。",
		mandateNotLiveYet:
			"InnocenZ 会记录你选择的银行。跳转银行授权需要支付网关，目前尚未接入。",
		transferRecordedNote:
			"每个账期由您自行转账；管理员确认收款后 InnocenZ 才会记录。",

		capStarter: "每周 5 张薪资单",
		capPlus: "每周 6–10 张薪资单",
		capGrowth: "每周 11–25 张薪资单",
		capEnterprise: "每周 26–75 张薪资单",
		capScale: "每周 76–150 张薪资单",
		capRenego: "每周 151 张以上薪资单",
		descStarter: "InnocenZ 经纪公司 · 基础端口权限",
		descPlus: "人员扩充 · 薪资与历史记录",
		descGrowth: "人员进一步扩充 · 薪资与报表",
		descEnterprise: "大规模人员 · 优先支持",
		descScale: "高业务量 · 专属客户成功",
		descRenego: "企业级业务量 · 与 InnocenZ 管理员议定条款",
		priceRenegotiate: "重新商定价格",
		perWeekPrice: "RM {amount}/周",
		pricePerCycle: "RM {amount} / {cycle}",
		settledOn: " · 结算于 {date}",
		issuedOn: " · 开具于 {date}",
		cardBrandLast4: "{brand} ···· {last4}",
		billedWeeklyFromUsage: "按薪资单用量每周计费 · 当前等级 {tier} · {price}",
		cardSaved: "银行卡已保存用于订阅扣费",
		couldNotSaveCard: "保存银行卡失败 —— 请重试",
		nothingToCharge: "没有生效中的订阅 —— 无需扣费",
	},
	profile: {
		noAccess: "你没有查看经纪公司设置的权限。",
		financeReadOnly: "财务视图 —— 只读 · 无法修改东主设置",
		memberReadOnly:
			"只读。只有经纪公司东主可以编辑东主信息 —— 你仍可在下方修改自己的登录与安全设置。",
		icAutoStamps: "身份证 + 电子签名会自动加盖到每张薪资单（双签中的第 1 签）",
		eSignatureOnFile: "已保存电子签名 ✓",
		subRoleInviteHint: "子角色邀请 · 双签薪资单需要身份证 + 电子签名",
		passwordOtpHint:
			"修改密码需先输入当前密码，再输入发送到您手机和邮箱的验证码。更改邮箱或手机号需先输入当前密码，再输入发送到新邮箱或新号码的验证码。",
		securitySettings: "安全设置",
		chooseImageFile: "请选择图片文件",
		imageUnder5Mb: "图片大小须小于 5 MB",
		onlyJpgPngWebp: "仅支持 JPG、PNG 和 WebP 格式的图片",
		logoSelected: "已选择标志 —— 点击「保存」上传",
		enterOrgName: "请输入机构名称",
		enterOwnerName: "请输入东主姓名（至少 2 个字符）",
		enterAddressLine1: "请输入地址第一行",
		enterMobile: "请输入手机号码",
		onlyOwnerCanEdit: "只有经纪公司东主可以编辑此资料",
		couldNotSave: "保存失败 —— 服务器拒绝了本次修改",
		profileSaved: "经纪公司资料已保存",
		settingsSaved: "设置已保存",
		financeInviteNotSent:
			"给 {email} 的财务主管邀请尚未发送 —— 目前不会发出邀请邮件",
		suspendedProfileOnly: "已停用 · 仅可查看资料",
		verifiedUsageBased: "已验证 · {price} · 按用量每周计费",
		pendingAdminApproval: "等待管理员审批",
		pendingOtpActivation: "等待验证码激活",

		addressLine1: "地址第一行",
		addressLine1Hint: "街道地址、楼宇、单位",
		addressLine2: "地址第二行",
		addressLine2Hint: "楼层、房号、地标",
		city: "城市",
		selectCity: "请选择城市",
		selectStateFirst: "请先选择州属",
		postcode: "邮政编码",
		state: "州属",
		selectState: "请选择州属",
		country: "国家",
		malaysia: "马来西亚",
		malaysiaOnly: "目前仅支持马来西亚。",
		noResultsFound: "没有找到结果。",
		searchEllipsis: "搜索…",
		search: "搜索",

		teamCount: "团队 · {n} 位成员",
		loadingTeam: "正在加载团队…",
		noTeamMembers: "还没有团队成员。",
		you: "（你）",
		inviteTeamMember: "邀请团队成员",
		enterPersonEmail: "请输入对方的邮箱",
		pickRoleForInvite: "请为此邀请选择角色",
		emailOfPersonToInvite: "受邀人邮箱",
		roleForNewMember: "新成员的角色",
		invitationSent: "邀请已发送至 {email} —— 对方需在邮件中确认才能加入",
		couldNotInvite: "邀请该用户失败",
		roleChangedTo: "角色已变更为 {role}",
		couldNotChangeRole: "变更该角色失败",
		memberRemoved: "成员已移除",
		couldNotRemoveMember: "移除该成员失败",
		roleForMember: "{name} 的角色",
		removeMemberAria: "移除 {name}",
		removeTeamMemberTitle: "确认移除团队成员？",
		removeFromTeamConfirm:
			"确认将 {name} 从团队中移除？对方会立即失去访问权限。",
		removeThisMemberConfirm: "确认将该成员从团队中移除？",
		removing: "正在移除…",
		remove: "移除",
		sending: "正在发送…",
		invite: "发送邀请",
		securitySettingsTitle: "安全设置",
		chooseWhatToUpdate: "请选择要修改的项目。",
		changeName: "修改姓名",
		currentName: "当前姓名",
		yourName: "你的姓名",
		enterYourName: "请输入你的姓名",
		nameShownHint: "团队名单、审批记录和薪资单上显示的都是这个姓名。",
		saveName: "保存姓名",
		savingName: "保存中…",
		nameUpdated: "姓名已更新",
		nameUpdateFailed: "无法更新你的姓名",
		nameUpdateNotYours: "你只能修改自己的姓名",
		nameLengthRange: "姓名长度需在 {min} 到 {max} 个字符之间",
		legalNameLengthRange: "全名长度需在 {min} 到 {max} 个字符之间",
		changePassword: "修改密码",
		changePhone: "修改手机号",
		changeEmail: "修改邮箱",
		back: "返回",
		close: "关闭",
		currentPassword: "当前密码",
		enterCurrentPassword: "请输入当前密码",
		newPassword: "新密码",
		enterNewPassword: "请输入新密码",
		confirmNewPassword: "确认新密码",
		confirmYourNewPassword: "请再次输入新密码",
		savePassword: "保存密码",
		enterANewPassword: "请输入新密码",
		PasswordMinLength: "新密码至少需要 6 个字符",
		passwordsDoNotMatch: "两次输入的新密码不一致",
		passwordMustDiffer: "新密码必须与当前密码不同",
		passwordUpdated: "密码已成功更新",
		savingPassword: "保存中…",
		passwordUpdateFailed: "无法更新密码",
		currentEmail: "当前邮箱",
		newEmailAddress: "新邮箱地址",
		enterValidEmail: "请输入有效的邮箱地址",
		emailMustDiffer: "新邮箱必须与当前邮箱不同",
		currentMobile: "当前手机号",
		newMobileNumber: "新手机号码",
		enterMobileNumber: "请输入手机号码",
		mobileMustDiffer: "新手机号必须与当前号码不同",
		sendOtpAndUpdate: "发送验证码并更新",
		readOnlyForRole: "你的角色为只读。",
		invalidOtpDemo: "验证码不正确 —— 演示环境请输入 123456",
		otpDemoNoMessage: "演示模式 —— 不会发送任何消息，请输入 123456。",
		otpWillSendTo: "验证码将通过 WhatsApp 和短信发送到新号码 {target}",
		mobileTooShort: "这个号码位数太少 —— 请检查数字。",
		mobileTooLong: "这个号码位数太多 —— 请检查数字。",
		phoneFormatHint: "怎么写都可以 —— 0123456789 或 +60 12-345 6789 都能识别。",
		verifyNewEmail: "验证新邮箱",
		verifyNewMobile: "验证新手机号",
		enterSixDigitCode: "请输入发送至以下号码的 6 位验证码",
		verifyAndSave: "验证并保存",
		/*
		 * Word-for-word identical to the `roles` section — see the EN block.
		 * `roleDirector` moved 董事 → 总监 to match: 董事 is a BOARD director,
		 * 总监 the head-of-function these lanes actually mean, and the two lists
		 * cannot name one role two ways.
		 */
		roleOwner: "东主",
		roleFinance: "财务主管",
		roleOps: "运营主管",
		roleDirector: "总监",
		roleGuarantor: "担保人",
		memberFallback: "成员",
		thisMemberFallback: "该成员",

		signatureOnFile: "已存签名",
		signatureHint: "在此手写一次，之后即可一键签署薪资单。每张仍需你打开查看。",
		yourSignatureOnFile: "你的已存签名",
		drawSignature: "请手写你想保存的签名",
		signAs: "签署人",
		drawHere: "请在此处手写签名",
		signaturePadAria: "签名板 —— 可用手指或鼠标书写",
		timestampAuto: "确认后会自动记录时间戳。",
		clear: "清除",
		confirmSignature: "确认签名",
		recordMySignature: "录入我的签名",
		signatureSaved: "签名已保存 —— 现在可以一键签署薪资单",
		couldNotSaveSignature: "保存该签名失败",
		signatureRemoved: "签名已移除",
		couldNotRemoveSignature: "移除该签名失败",
		replace: "替换",

		yourPhoto: "你的照片",
		personalAvatarHint: "个人账号头像 —— 与上方的机构标志不同。",
		photoUploaded: "照片上传成功",
		couldNotUploadPhoto: "上传头像失败",
		change: "更换",
		upload: "上传",

		notEditableHere: "此处不可编辑",
		highlightedFieldsHint: "高亮的字段可以修改。完成后请点击下方的「保存」。",
		saveProfile: "保存资料",
		saving: "正在保存…",
		saveChanges: "保存修改",
		editProfile: "编辑资料",
		changePhoto: "更换照片",
		addPhoto: "添加照片",
		cropTitle: "调整照片位置",
		cropHint: "拖动图片，选择要显示的部分",
		cropFallbackWarning:
			"正在使用已保存的照片——原图未保留，因此只能裁得更小，且每次调整画质都会略有下降。",
		cropZoom: "缩放",
		cropReset: "重置",
		cropPreview: "显示效果",
		cropUse: "使用这张照片",
		cropAdjust: "调整裁剪",
		cropFrameLabel: "照片裁剪区域 —— 拖动可移动，方向键微调，+ 和 − 缩放",
		cropFailed: "无法处理这张图片 —— 请换一个文件",
	},
	outletSettings: {
		accessRestricted: "访问受限",
		noAccess: "你没有权限访问门店设置。",
		loadingProfile: "正在加载你的门店资料…",
		financeReadOnly: "财务视图 —— 只读。只有门店东主可以编辑负责人信息。",
		opsReadOnly: "运营视图 —— 只读。只有门店东主可以编辑负责人信息。",
		memberReadOnly:
			"只读。只有门店东主可以编辑负责人信息 —— 你仍可在下方修改自己的登录与安全设置。",
		ownerInformation: "负责人信息",
		outletName: "门店名称",
		venueOutletName: "场所 / 门店名称",
		ownerName: "负责人姓名",
		displayName: "显示名称",
		mobile: "手机号码",
		changeInLoginSecurity: "请在「登录与安全」中修改",
		email: "电子邮箱",
		icForPv: "身份证（用于 PV）",
		ic: "身份证",
		name: "姓名",
		financeHead: "财务主管",
		financeHeadHint: "每周对账 · 周日截止 · 账单签核",
		opsHead: "运营主管",
		opsHeadHint: "现场运营 · 班次配置 · 销售录入",
		notifications: "通知",
		shiftUpdates: "班次更新",
		shiftUpdatesHint: "PR 接受/拒绝 · 排班变动",
		loginSecurity: "登录与安全",
		enterOutletName: "请输入门店名称",
		onlyOwnerCanEdit: "只有门店东主可以编辑此资料",
		ownerInfoSaved: "负责人信息已保存",
		verifiedOutletActive: "已验证 · 门店启用中",
	},
	geofence: {
		attendance: "考勤",
		demoSession:
			"演示账号 —— 请使用真实门店账号登录，才能标记场所位置并开启签到围栏。",
		checkInLocation: "签到位置",
		withinMetres:
			"PR 必须在此定位点 {radius} 米范围内才能签到 —— 超出范围将被拒绝。",
		noPinYet: "尚未设置定位点 —— 此处的签到会被无条件接受，不作距离验证。",
		loading: "加载中",
		fenced: "已设围栏",
		notSet: "未设置",
		onlyOwnerCanChange: "只有门店东主可以更改签到定位点。",
		radius: "半径",
		metres: "米",
		radiusAria: "签到半径（米）",
		updateRadius: "更新半径",
		radiusRange: "必须是 {min} 到 {max} 之间的整数（米）。",
		radiusMustBe: "半径必须介于 {min}–{max} 米",
		movePin: "重新搜索地址即可移动定位点。",
		findFrontDoor: "找到场所的正门。保存后将立即开启验证。",
		lookingUp: "正在查找…",
		findFromVenueAddress: "从门店地址查找",
		or: "或",
		searchAnotherAddress: "搜索其他地址",
		searched: "已搜索：{address}",
		useThisLocation: "使用此位置",
		useThisLocationAndAddress: "使用此位置并更新地址",
		alsoUpdateVenueAddress: "同时将门店地址更新为此位置",
		addressBecomes: "门店地址将变为：{address}",
		addressStays: "门店地址维持不变：{address}",
		noAddressOnFile: "尚未填写",
		addressWillDiffer:
			"定位点与门店地址将指向不同的地点 —— 围栏是以定位点为准测量的。",
		partialMatch: "Google 只匹配了您输入内容的一部分 —— 保存前请先核对定位点。",
		keepsOwnAddress:
			"Google 为此地点提供的地址不如您的详细，因此门店保留自己的地址 —— 只移动定位点。",
		pinAndAddressSaved: "签到定位点与门店地址已保存",
		couldNotSaveLocation: "无法保存位置",
		removeConfirm:
			"移除定位点？考勤验证将关闭 —— 此处的签到会再次被无条件接受，不限地点。",
		keepThePin: "保留定位点",
		removing: "正在移除…",
		yesRemoveIt: "确认移除",
		removePin: "移除定位点",
		pinSaved: "签到定位点已保存",
		couldNotSavePin: "无法保存定位点",
		pinRemoved: "签到定位点已移除 —— 此门店不再设有围栏",
		couldNotRemovePin: "无法移除定位点",
		precisionRooftop: "屋顶级精度",
		precisionInterpolated: "插值定位",
		precisionBlockCentre: "街区中心",
		precisionApproximate: "大致位置 —— 可能是整个区域",
		precisionPlace: "Google 地图地点",
		precisionPlacePin: "Google 为此地点设定的定位点",
		typedAddressTitle: "使用您输入的地址",
		typedAddressPin: "签到定位点将设在第一个匹配项：{place}",
		useTypedAddress: "使用我的地址",
	},
	agencyLinks: {
		agencies: "经纪公司合作",
		blurb:
			"允许为本门店配置人员的经纪公司。添加后即发出申请 —— 是否接受由对方决定。",
		loading: "正在加载经纪公司…",
		noneYet:
			"还没有经纪公司。请在下方添加 —— 在经纪公司批准之前，发布职位没有可以派送的对象。",
		noApprovedYet:
			"还没有已批准的经纪公司 —— 在有一家接受之前，发布职位不可用。",
		statusApproved: "已批准",
		statusPending: "等待批准",
		statusRejected: "已拒绝",
		statusEnded: "已结束",
		couldNotSave: "无法保存。请检查网络连接后重试。",
		removeNamed: "移除 {name}",
		confirmRemove: "移除经纪公司",
		endNamed: "结束与 {name} 的合作",
		withdrawNamed: "撤回向 {name} 提交的申请",
		endApprovedTitle: "结束与 {name} 的合作？",
		withdrawPendingTitle: "撤回向 {name} 提交的申请？",
		confirmEnd: "结束合作",
		confirmWithdraw: "撤回申请",
		endedByYou: "您已于 {date} 结束此合作。",
		endedByThem: "{name} 已于 {date} 结束此合作。",
		requestAgain: "重新申请",
		requestAgainHint: "重新申请同样需要对方批准，与首次申请一样。",
		removeApprovedWarning:
			"你将无法再向他们发布新工作。已发布的班次维持不变，直到最后一个班次结束前他们仍可管理。若要恢复合作，需重新申请。",
		removePendingWarning: "您的申请将被撤回。您可以随时重新提交。",
		allAdded: "所有经纪公司都已添加",
		chooseAgency: "选择经纪公司…",
		request: "申请",
	},
	plans: {
		agencyStarterCapacity: "每周 5 张 PV",
		agencyStarterDesc: "InnocenZ 经纪公司 · 核心门户权限",
		agencyPlusCapacity: "每周 6–10 张 PV",
		agencyPlusDesc: "成长中的团队 · 薪资与历史记录",
		agencyGrowthCapacity: "每周 11–25 张 PV",
		agencyGrowthDesc: "扩充团队 · 薪资与报表",
		agencyEnterpriseCapacity: "每周 26–75 张 PV",
		agencyEnterpriseDesc: "大型团队 · 优先支持",
		agencyScaleCapacity: "每周 76–150 张 PV",
		agencyScaleDesc: "高业务量 · 专属客户成功服务",
		agencyRenegoCapacity: "每周 151 张以上 PV",
		agencyRenegoDesc: "企业级业务量 · 与 InnocenZ 管理员定制条款",
		outletStarterCapacity: "每天 5 位 PR",
		outletStarterDesc: "完整 InnocenZ 服务 · 每班从 10 位 PR 中挑选 5 位",
		outletPlusCapacity: "每天 6–10 位 PR",
		outletPlusDesc: "成长中的场所 · 每班从 20 位 PR 中挑选 10 位",
		outletProCapacity: "每天 11–25 位 PR",
		outletProDesc: "多活动之夜 · 每班从 50 位 PR 中挑选 25 位",
		outletEnterpriseCapacity: "每天 26–50 位 PR",
		outletEnterpriseDesc: "大型场所 · 每班从 100 位 PR 中挑选 50 位",
		outletScaleCapacity: "每天 51–100 位 PR",
		outletScaleDesc: "高流量之夜 · 每班从 200 位 PR 中挑选 100 位",
		outletPremierCapacity: "每天 101 位以上 PR",
		outletPremierDesc: "旗舰场所 · 每班可挑选 100 位以上 PR",
		posAddon: "接入 POS 系统",
		posAddonPrice: "来电询价",
		posAddonCapacity: "POS 同步",
		posAddonDesc:
			"将现场销售与你的 POS 系统同步 —— InnocenZ 管理员会为你的场所报价",
	},
	outletSubscription: {
		noAccessBilling: "你没有权限查看订阅账单。",
		financeReadOnly: "财务视图 —— 只读 · 如需更改套餐或银行卡请联系东主",
		memberReadOnly: "只读 · 只有东主可以更改套餐、付款或更新银行卡",
		guarantorReadOnly:
			"担保人视图 · 只有东主可以付款或更新银行卡 —— 你可以查看已付和未付账单",
		plansMonthly: "套餐 · 按月",
		prLimitHint:
			"PR 上限 = 你每天可指名的 PR 人数上限（由经纪公司补位的不计入） · 今天已请求 {today} 位 · 峰值日 {peak} 位",
		current: "当前",
		awaitingAdmin: "等待管理员处理",
		atDailyLimit: "已达每日上限",
		perMonth: "/ 每月",
		renewalPrefix: "续订日 {date} · ",
		windowRenewalPrefix: "{window} · 续订日 {date} · ",
		windowRenewal: "{window} · 续订日 {date}",
		requestedTodayPool: "今天已请求 {today} / {max} 位 PR · 人才库 {pool} 位",
		sentToAdmin: "已发送给 InnocenZ 管理员 —— 在获批前你仍使用 {plan}。",
		yourCurrentPlan: "你当前的套餐",
		switchTo: "切换到 {plan}",
		pickerRule: "从 {pool} 位 PR 中挑选 {select} 位",
		pickerRulePremier: "可挑选 100 位以上 PR",
		addOn: "增值服务",
		active: "已启用",
		cancelPendingAdmin: "取消 · 等待管理员处理",
		newPricePendingAdmin: "新价格 · 等待管理员处理",
		requestSentPendingAdmin: "申请已发送 · 等待管理员处理",
		addonActiveSubtitle:
			"{capacity} · {price} / 每月 · 已与 InnocenZ 管理员议定",
		addonOfferSubtitle: "{capacity} · {price}",
		posFeatureRealtime: "从你的 POS 系统实时同步酒水与台位销售",
		posFeatureSetup: "针对你的场所布局定制配置",
		posFeatureQuoted: "由 InnocenZ 管理员报价",
		posActive: "POS 接入已启用",
		posActiveBody:
			"InnocenZ 管理员已为你的场所议定每月 {price}。此费用在套餐之外另行计费。",
		cancelPendingBody:
			"你的取消 POS 申请正在 InnocenZ 管理员处 —— 在他们答复前费用照常收取。",
		requotePendingBody:
			"你的新价格申请正在 InnocenZ 管理员处 —— 在他们答复前仍按当前价格计费。",
		newPriceRequested: "新价格 · 已申请",
		askForNewPrice: "申请新价格",
		cancelPosRequested: "取消 POS · 已申请",
		cancelPosPlanOnly: "取消 POS · 仅保留套餐",
		adminNotified: "已通知管理员",
		adminNotifiedBody:
			"InnocenZ 管理员已收到你的申请，将联系 {contact} 洽谈价格。",
		cancelRequest: "撤回申请",
		requestAdminQuote: "向管理员索取报价",
		paymentHistory: "付款记录",
		oneRowPerPeriod:
			"每个计费周期一行 —— 门店按月计费，从订阅当天起算。在 InnocenZ 标记收款前显示为未付款。",
		prWorkOwed: "PR 工作 · 应付给经纪公司",
		prWorkOwedBody:
			"与上方的 InnocenZ 订阅无关 —— 每周一张结算单，来自你门店完成的班次。由你与经纪公司直接结算。",
		owedNow: "当前应付",
		overdue: "逾期",
		paid: "已付",
		overduePartOfOwed: "逾期金额包含在应付金额之内，并非额外增加",
		multipleAgencies:
			"有多家经纪公司向本门店计费。结算单不记录经纪公司名称，因此下方各行无法显示来自谁。",
		loadingStatements: "正在加载结算单…",
		noStatements:
			"没有结算单。你的经纪公司直接与你结算本门店账款，不经过应用 —— 过往结算单仍会保留。",
		prWorkWeek: "PR 工作 · {week}",
		completedShiftOne: "已完成 {n} 个班次",
		completedShiftMany: "已完成 {n} 个班次",
		markedReceived: " · 已于 {date} 标记收款",
		issuedOn: " · 已于 {date} 开出",
		received: "已收款",
		cardHint: "{brand} ···· {last4}",
		cardHintRenewal: "{brand} ···· {last4} · 续订日 {date}",
		demoCardHint: "Visa ···· {last4} · 续订日 {date}",
		billedMonthly: "按月计费 · {price}",
		billedMonthlyWithPos: "按月计费 · {total}（方案 {plan} + POS {pos}）",
		nextRenewal: "下次续订 {date}",
		settleBeforeSwitch:
			"尚有 {n} 个账期未付，共 {amount} —— 请先与 InnocenZ 结清，再更换方案。POS 申请与取消随时可办。",
		unpaidReminderPos:
			"提醒：尚有 {n} 个账期未付，共 {amount}。本次申请仍已提交。",
		settleBeforeRequote:
			"尚有 {n} 个账期未付，共 {amount} —— 请先与 InnocenZ 结清，再申请新的 POS 价格。取消 POS 随时可办。",
		nothingToRenew: "没有生效中的订阅 —— 无需续订",
		cardSaved: "银行卡已保存，用于订阅扣款",
		couldNotSaveCard: "无法保存银行卡 —— 请重试",
		newPriceRequestedToast:
			"已申请新价格 —— InnocenZ 管理员将重新为你的 POS 接入报价",
		posRequestSent: "POS 接入申请已发送给管理员",
		couldNotSendRequest: "无法发送申请 —— 请重试",
		posRemovalSent: "移除 POS 接入的申请已发送给 InnocenZ 管理员",
		couldNotSendTheRequest: "无法发送该申请 —— 请重试",
		posRequestWithdrawn: "POS 接入申请已撤回",
		couldNotWithdrawRequest:
			"无法撤回该申请——管理员可能已经处理。请刷新查看当前状态。",
		peakDayReduce:
			"峰值日已请求 {peak} 位 PR —— 降级到 {plan} 前请先减到每天 {max} 位",
		planListLoading: "套餐列表仍在加载 —— 请稍后重试",
		couldNotSendSwitch: "无法发送切换申请 —— 请重试",
		switchSentToAdmin: "切换到 {plan} 的申请已发送给 InnocenZ 管理员审批",
		switchedTo: "已切换到 {plan} · {price}/月 · {capacity} · {rule}",
	},
	workspace: {
		ratesForNewShifts: "新班次的费率 · {outlet}",
		readOnlyFinance: "只读（董事）",
		saveWorkspace: "保存工作区",
		ratesByPrTier: "按 PR 等级的费率",
		drinksPrice: "酒水价格",
		drinksSummary: "{n} 款酒水 · RM {min}–{max}",
		drinksSummaryOne: "{n} 款酒水 · RM {min}–{max}",
		addDrinksBelow: "请在下方添加酒水",
		drink: "酒水",
		moveToServices: "移至服务项目",
		serviceEntitlement: "服务项目",
		servicesSummary: "{n} 项服务 · RM {min}–{max}",
		servicesSummaryOne: "{n} 项服务 · RM {min}–{max}",
		addServicesBelow: "请在下方添加服务项目",
		service: "服务",
		moveToDrinks: "移至酒水",
		happyHour: "欢乐时段",
		happyHourSummary: "{start}–{end} · 酒水 {pct}% 折扣",
		start: "开始",
		end: "结束",
		drinkDiscount: "酒水折扣",
		workspaceSaved: "工作区已保存",
		couldNotSaveWorkspace: "无法保存工作区 —— 请重试",
		price: "价格",
		addMore: "添加更多",
		moveNamed: "移动 {name}",
		moveNamedTo: "{hint}：{name}",
		removeNamed: "移除 {name}",
		tipsRowLocked: "小费固定在此列表中 —— 只可设定价格，无法移除",
		decrease: "减少",
		increase: "增加",
		optional: "可选",
		highlightedCells: "高亮单元格",
		areEditableTapToChange: " 可编辑 · 点击即可修改 · ",
		dimmedCells: "灰色单元格",
		areReadOnly: " 为只读",
		derivedAnd: " 与 ",
		workedOutFromDailyWage: " 由日薪折算得出",
		overStandardShift: "（按 {n} 小时标准班次）",
		overEachTierShift: "（按各等级各自的标准班次）",
		otRuleTail:
			" —— 加班时薪为普通时薪的 1.5 倍。两者都随你预订的班次变化：班次越短，每小时越值钱。",
		tapEditDailyPay: "点击编辑日薪 / 每班工资",
		tapSetTargetSales: "点击设置销售目标（可选）",
		tapEditHappyHourCommission: "点击编辑欢乐时段酒水抽成",
		tapEditNormalHoursCommission: "点击编辑非欢乐时段酒水抽成",
		tapEditTipsCommission: "点击编辑小费抽成",
		tapEditPayPerShift: "点击编辑每班工资",
		tapEditDrinksTipsCommission: "点击编辑酒水与小费抽成",
		tapEditOtThreshold: "点击编辑加班起算时长",
		legacyDrinksTips: "酒水与小费",
		legacyRequested: "已请求",
		legacySupplied: "已供应",
		legacyOtAfter: "加班起算",
		legacyDr: "酒水",
		legacyTip: "小费",
		legacyHrs: "小时",
	},
	reports: {
		title: "报表",
		subtitle: "每周收益、盈亏拆分与顶尖 PR",
		noAccess: "你没有权限查看门店报表。",
		thisWeek: "本周",
		lastWeek: "上周",
		customRange: "自定义区间",
		netSalesSoFar: "目前净销售额",
		netSalesThisPeriod: "本期净销售额",
		formula: "现场销售 {sales} − PR 工资与抽成 {cost}",
		noPriorData: "无往期数据",
		vsPrior: "较上期 {pct}%",
		marginPct: "利润率 {pct}%",
		outletEarned: "门店收益",
		floorSales: "现场销售",
		prSpend: "PR 支出",
		avgPerNight: "每晚平均",
		fullBreakdownBelow: "完整明细见下方",
		pnlSplit: "盈亏拆分",
		youKeep: "你留存 {pct}%",
		prSpendPct: "PR 支出 {pct}%",
		netEarnedByNight: "各晚净收益",
		barHeightHint: "柱形高度 = 你的净留存 · ",
		nightsSealedOne: "本周已封存 {n} 晚",
		nightsSealedMany: "本周已封存 {n} 晚",
		daysInPeriodOne: "本期 {n} 天",
		daysInPeriodMany: "本期 {n} 天",
		dailyBreakdown: "每日明细",
		daysSummaryOne: "{n} 天 · {week}",
		daysSummaryMany: "{n} 天 · {week}",
		colDay: "星期",
		colDate: "日期",
		colSales: "销售额",
		colPrSpend: "PR 支出",
		colNet: "净额",
		colDrinks: "酒水",
		colTips: "小费",
		colServices: "服务",
		colTotal: "合计",
		rowMobileSummary: "销售 {sales} · PR −{cost} · 利润率 {pct}%",
		rowMobileSummaryNoSales: "销售 {sales} · PR −{cost}",
		drinkSales: "酒水销售",
		tipsSales: "小费收入",
		serviceSales: "服务销售",
		floorFormulaHint:
			"酒水销售 = 已记录数量 × RM {perDrink} · 小费 = 每班记录的现场小费 · 服务 = 已批准收据上的服务项目",
		noDrinkOrTips: "本期没有记录任何酒水或小费销售。",
		prSpendByPerson: "按人员的 PR 支出",
		viewInTopPrs: "在「顶尖 PR」中查看",
		noPrSpend: "本期没有记录任何 PR 支出。",
		topPerformingPrs: "顶尖 PR",
		rankedCount: "{n} 位上榜",
		noPrShifts: "本期没有 PR 班次。",
		totalPayouts: "{week} · 支出合计 {total}",
		noPrAttributed:
			"本期没有归属于 PR 的收益 —— 请换一周或换一个日期区间试试。",
		onlyNightsHint:
			"仅显示有现场销售与 PR 班次的日子 · 点击可添加或移除 · 双击某一天可只选择该日期",
		showingDates: "正在显示 {dates} · 图表、明细与顶尖 PR 已同步",
		noSealedNights: "还没有已封存且有销售的日子 —— 记录班次后再来选择日期。",
		daysCount: "{n} 天",
		pctOfTopEarner: "为榜首的 {pct}%",
		rankLabel: "第 {rank} 名",
	},
	datePicker: {
		start: "开始",
		end: "结束",
		singleDay: "单日",
		selected: "已选择",
		dates: "日期",
		tapADay: "点击选择日期",
		dateRange: "日期区间",
		chooseDateRange: "选择日期区间",
		step1: "第 1 步 · 点击开始日期",
		step2: "第 2 步 · 点击结束日期（同一天即为单班）",
		noDatesYet: "尚未选择日期",
		datesCountOne: "{n} 个日期",
		datesCountMany: "{n} 个日期",
		previousMonth: "上一个月",
		nextMonth: "下一个月",
		chooseDates: "选择日期",
		chooseNamedDate: "选择{label}日期",
		tapToAddRemove: "点击可添加或移除 · 双击某一天可只选择该日期",
	},
	calendar: {
		title: "日历",
		subtitle: "本门店的所有班次 —— 点击任一班次查看详情。",
		pageTitle: "日历页面",
		noAccess: "你的角色无权查看即将到来的班次。",
		today: "今天",
		previousMonth: "上一个月",
		nextMonth: "下一个月",
		statusLegend: "班次状态图例",
		legendLive: "进行中",
		legendExpired: "已结束",
		legendConfirmed: "已确认",
		legendOpen: "招募中",
		legendDraft: "草稿",
		legendPast: "已过去",
		legendSealed: "已封存",
		sealThisShift: "确定结束此班次？",
		sealExplains:
			"这会告知经纪公司当晚已结束，之后无法再加入人员。已赚取的薪资不受影响。",
		keepOpenShift: "暂不",
		sealShift: "结束班次",
		sealing: "正在结束…",
		couldNotSeal: "无法结束此班次。",
		alreadySealed: "已结束 —— 无法再为此班次加入人员。",
		closedToast: "班次已结束 —— 不能再加入其他人。",
		withdrawnToast: "班次已撤回。",
		updatedToast: "班次已更新。",
		wdSun: "日",
		wdMon: "一",
		wdTue: "二",
		wdWed: "三",
		wdThu: "四",
		wdFri: "五",
		wdSat: "六",
		noUpcomingShifts: "没有即将到来的班次 —— 请用「发布职位」创建。",
		summaryShiftsOne: "1 个班次",
		summaryShiftsMany: "{n} 个班次",
		summarySlots: "未来名额已配置 {filled}/{total}",
		summaryUnfilled: "{n} 个空缺",
		summaryAllStaffed: "已全部配置",
		summaryNoShifts: "{month} 没有班次",
		moreShifts: "另有 {n} 个",
		staffedAria: "已配置 {supplied}/{demand} 人",
		demandSupplied: "需求 / 已配置",
		demandSuppliedAria: "需求 {demand} 人，已配置 {supplied} 人",
		noPrsBooked: "尚未预订 PR",
		cannotWithdraw:
			"该班次就在今天或已经过去 —— 无法再撤回。请联系经纪公司安排撤场。",
		withdrawThisShift: "确定撤回此班次？",
		withdrawLosesOne: "已预订的 {n} 位 PR 将失去这次预订。",
		withdrawLosesMany: "已预订的 {n} 位 PR 将失去这次预订。",
		withdrawNobodyBooked: "目前还没有人预订。",
		withdrawCannotUndo: "此操作无法撤销。",
		keepShift: "保留班次",
		withdrawShift: "撤回班次",
		withdrawing: "正在撤回…",
		couldNotWithdraw: "无法撤回此班次。",
		agencyLine: "经纪公司 · {name}",
		postedQuantity: "已发布 {n} 位",
		nWaiting: "{n} 位待处理",
	},
	today: {
		noAgencyYet: "你还没有经纪公司",
		requestWithAgency:
			"你的申请正在经纪公司处。一旦有一家接受，你就可以发布班次，由他们负责配置人员。",
		agenciesFillShifts:
			"PR 经纪公司负责为你的班次配置人员，因此本门店至少需要一家才能发布职位。",
		pricesNotSetTitle: "请先设置价格",
		pricesNotSetBody: "班次金额与 PR 签收的收据都按这些价目表计算。",
		pricesGoToWorkspace: "前往工作区设置价格",
		pricesDrinks: "酒水",
		pricesTips: "小费",
		pricesServices: "服务项目",
		eventTypePrefix: "活动类型 ·",
		serviceEntitlement: "服务项目",
		dressCodeLabel: "着装要求：",
		languagesLabel: "语言：",
		statusSealed: "已封存",
		sales: "销售额",
		laborCost: "人力成本",
		cutlost: "缺班损失",
		target: "目标",
		actual: "实际",
		onTarget: "达标",
		amountUnder: "低于 {amount}",
		amountOver: "超出 {amount}",
		amountAbove: "高出 {amount}",
		amountBelow: "差 {amount}",
		onTrack: "正常",
		watch: "需留意",
		attention: "需关注",
		savedAmount: " · 已节省 {amount}",
		applicants: "申请者",
		requestedPrs: "已指名的 PR",
		pendingAgency: "等待经纪公司处理",
		agencyApproves: "每一项申请由你的经纪公司批准或拒绝。",
		salesLocked: "封存后销售数据即被锁定。",
		payrollSent: "薪资已发送 · 班次已封存",
		logSales: "录入销售",
		logSalesHint:
			"本班次每位 PR 的酒水销售额 —— 即「今天」的数字与报表所读取的数据。经纪公司批准该 PR 的收据后，此数字会被收据的合计取代。",
		logSalesAmountLabel: "{name} 的酒水销售额（RM）",
		logSalesRecorded: "已记录 {amount}",
		logSalesNothingRecorded: "尚未记录",
		logSalesInvalid: "请输入金额，例如 1250 或 1,250.50。",
		logSalesTooLarge: "这超过一位 PR 一晚的销售额 —— 请核对数字。",
		logSalesKeptNote:
			"其中包含 {amount} 的小费和服务项目 —— 保存只会更改酒水销售额，这些金额保持记录不变。",
		logSalesNoPrs: "此班次没有已排班的人。",
		saleLoggedServer: "销售额已记录。",
		couldNotLogSale: "无法记录此笔销售。",
		couldNotLoadTonight: "无法加载今晚的安排",
		couldNotLoadTonightHint:
			"班次或人员加载失败 — 下方内容可能不完整。请刷新重试。",
		confirmStaffing: "确认人员配置",
		confirmStaffingHint: "锁定 PR 并将此班次标记为进行中",
		staffingConfirmed: "人员配置已确认 — 代理商可以看到",
		couldNotConfirmStaffing: "无法确认人员配置 — 请重试",
		sealShift: "封存班次",
		sealShiftHint: "结算销售并把薪资发送给经纪公司",
		noPrsTonight: "今晚还没有安排 PR。",
		prTonight: "今晚的 PR",
		liveSales: "实时销售",
		shiftHistory: "班次记录",
		rate: "评分",
		submit: "提交",
		ratingSaved: "已保存对 {name} 的评分",
		couldNotSaveRating: "评分未能保存 —— 经纪公司未收到",
		dismiss: "忽略",
		ratePrsPromptOne: "为 {n} 位 PR 评分 · 24 小时",
		ratePrsPromptMany: "为 {n} 位 PR 评分 · 24 小时",
		outAt: "下班 {time}",
		drinksCount: "{n} 杯酒水",
		viewComcardFor: "查看 {name} 的作品卡",
		enlargeComcard: "放大作品卡",
		comcardTitle: "{name} · 作品卡",
		laborCostReport: "人力成本报表",
		actualVsTarget: "实际 {actual} · 目标 {target}",
		colItem: "项目",
		colActual: "实际",
		colBudget: "预算",
		colBudgetVariance: "预算差异",
		reduceCutlost: "减少缺班损失",
		cutOrRelease: "削减空缺名额，或提前放行 PR（尽力而为）",
		underfillCutlost:
			"缺员缺班损失 {amount} · 已请求 {demand} 位中有 {open} 位空缺",
		noUnderfill:
			"无缺员 · 尽力而为节省 {amount}（未使用工资 {unused} 的 {pct}%）",
		cutlostExplainer:
			"缺班损失仅指空缺名额的计划工资。提前放行按实际工时结算，抽成另计。尽力而为可收回未使用工资的 {pct}%。任何削减都需经纪公司批准。",
		cutOneSlot: "削减 1 个空缺名额",
		cutNSlots: "削减 {n} 个空缺名额",
		cutSlotsHint:
			"约减少计划人力成本 {amount} · 已请求 {demand} 位中有 {open} 位未配置",
		clearsCutlost: "可清除缺班损失",
		bestEffortCutLost: "尽力减损",
		bestEffortShort:
			"提前放行 PR —— 按实际工作时数支付；门店保留未使用工资的 {pct}%。",
		whyThisMix: "为什么是这个组合",
		requestAgencyApproval: "申请经纪公司批准",
		noSavingsPlan: "目前无法为此班次计算提前放行的节省方案。",
		tonightFloorSummary: "今晚现场汇总",
		todayColon: "今天：",
		totalsFromTonight: "来自今晚 PR 现场销售的合计",
		breakdownByPr: "按 PR 的明细见下方",
		avgPerDrink: "约 {amount} / 杯",
		totalSalesReport: "销售总额",
		totalDrinks: "酒水总额",
		totalTips: "小费总额",
		noUnderfillLong:
			"无缺员 · 尽力而为节省 {amount}（未使用工资 {unused} 的 {pct}%）",
		bestEffortLong:
			"提前放行 PR —— 按实际工作时数支付；门店保留未使用工资的 {pct}%（当班 {supplied} 位）。",
		tapToRespond: "点击处理",
		lockedRow: "已锁定",
		acceptNamed: "接受 {name}",
		acceptHint: "接受 —— 加入班次",
		declineNamed: "拒绝 {name}",
		declineHint: "拒绝 —— 移除该申请",
		salesLockedAfterSeal: "封存后销售数据即被锁定。",
		drinks: "酒水",
		addDrinkPricesInWorkspace: "请在工作区中添加酒水价格。",
		scan: "扫描",
		scanBarcode: "扫描条形码",
		barcodeLogged: "条形码扫描 · 已记录销售",
		removeNamedItem: "移除 {name}",
		noFloorSalesTonight: "今晚还没有记录任何 PR 现场销售。",
		noFloorSalesForPr: "今晚还没有记录这位 PR 的现场销售。",
		colPrName: "PR 姓名",
		colPrId: "PR 编号",
		colDailyWages: "日薪",
		colNormal: "普通时段",
		colTotalEarn: "总收入",
		tonightTotal: "今晚合计",
		floorDrinksAndTips: "现场酒水 {drinks} · 小费 {tips}",
		weeklyReconciliation: "每周对账",
		reconciliationHint:
			"结算单只计入已完成的班次，这个合计还包含已开班但未标记完成的班次，因此差额值得核对。",
		statement: "结算单",
		reports: "报表",
		confirm: "确认",
		billedAbove: "计费比你的班次记录高出 {amount}",
		recordsShowMore: "你的记录比计费多出 {amount}",
		agenciesDiffer: "{count} 份经纪公司结算单与你的记录不符",
		statementMatches: "与你的班次记录一致",
		billedVsRecords: "{week} · 经纪公司计费 {billed}，你的班次记录为 {own}",
		varianceActionNeeded: "差异 {amount} · 需要处理",
		awaitingAgencyConfirm: "等待经纪公司确认",
		confirmWeek: "确认本周 · {date}",
		varianceReason: "差异原因",
		sealPerPrReview: "封存班次 · 逐位 PR 复核",
		totalPayroll: "薪资合计",
		sealAndGeneratePvs: "封存并生成 PV",
		back: "返回",
		agency: "经纪公司",
		applicantsHint: "申请此活动的 PR —— 请在确认班次前先复核。",
		statusBooked: "已预订",
		statusApplied: "已申请",
		statusAccepted: "已接受",
		statusDeclined: "已拒绝",
		appliedSuffix: " · {n} 人已申请",
		waitingReview: "{n} 人待复核",
		requestedHeading: "您点名的 PR · {n}",
		requestedHint: "在发布职位时点名 — 由中介确认实际到岗人选。",
		requestedPill: "已点名",
		bookedPill: "已预订",
		addItemsBelow: "请在下方添加{noun}",
		salesTarget: "销售目标",
		payPerShift: "每班工资",
		targetPayAndSales: "各等级的目标薪资与销售",
		payPerShiftByTier: "各等级的每班工资",
		drinkSales: "酒水销售",
		unitCountOne: "{n} 件",
		unitCountMany: "{n} 件",
		lineCountOne: "{n} 项",
		lineCountMany: "{n} 项",
		wages: "工资",
		drinkCommission: "酒水抽成",
		tipCommission: "小费抽成",
		payout: "支出",
		receivedBreakdown: "进账明细",
		payoutBreakdown: "支出明细",
		total: "合计",
		outletSettingsTitle: "门店设置",
		innocenzOutlet: "InnocenZ · 门店端",
		manager: "负责人",
		venue: "场所",
		location: "地址",
		weekRange: "{range} 这一周",
		salesVsPv: "销售额 {sales}，结算单 {pv}",
	},
	admin: {
		navOverview: "总览",
		navOperation: "运营",
		navService: "服务",
		navSubscription: "订阅",
		navSecurity: "安全",
		navDashboard: "仪表板",
		navSettings: "设置",
		navRbac: "权限管理",
		navModules: "模块",
		navAdmin: "管理员",
		navPrAgency: "经纪公司",
		navOutlet: "门店机构",
		navPr: "PR",
		navLegacyMember: "旧版会员",
		navAgencyTeam: "经纪公司成员",
		navOutletTeam: "门店成员",
		navPlanRequest: "套餐申请",
		navPlanChange: "套餐变更",
		navPrDetach: "PR 解除关联",
		navPlanPayment: "套餐付款",
		navPaymentVouchers: "付款凭证",
		navPlan: "套餐",
		navCurrentPlan: "当前套餐",
		navAuditLog: "审计日志",
		navUser: "用户",
		navBusiness: "业务",
		navProfile: "个人资料",
		adminNavigation: "管理端导航",
		expandSidebar: "展开侧栏",
		collapseSidebar: "收起侧栏",
		breadcrumb: "面包屑导航",
		logOut: "退出登录",
		notificationsOne: "通知：{n} 项待处理申请",
		notificationsMany: "通知：{n} 项待处理申请",
		outletTitle: "门店",
		outletSubtitle: "审批与管理门店机构及其成员。",
		outletOrganizations: "门店机构",
		outletOrganizationsHint:
			"点击某一行可查看场所详情。审核注册申请、批准启用中的门店，或暂停场所。",
		outletPageTitle: "门店机构 —— InnocenZ 管理端",
		outletApproved: "门店已批准",
		outletApproveFailed: "批准门店失败",
		outletDeactivated: "门店已停用 —— 其账号无法再登录",
		outletDeactivateFailed: "停用门店失败",
		allStatus: "全部状态",
		filterByStatus: "按状态筛选",
		colName: "名称",
		colLocation: "地址",
		colSsmLicense: "SSM / 执照",
		colStatus: "状态",
		colCreated: "创建时间",
		colActions: "操作",
		loadingOutlets: "正在加载门店…",
		failedToLoadOutlets: "加载门店失败",
		tryAgain: "重试",
		queueWaitingOne: "1 项等待你的决定",
		queueWaitingMany: "{count} 项等待你的决定",
		queueShowWaiting: "只看这些",
		queueShowAll: "显示全部",
		sourceAll: "全部",
		sourceFilter: "显示来源",
		noOutletsFound: "未找到门店",
		viewOutletDetails: "查看门店详情",
		previous: "上一页",
		next: "下一页",
		dashSystemOperational: "系统运行正常",
		dashCheckingServices: "正在检查服务",
		dashWelcomeNamed: "欢迎回来，{name} — 以下是今天需要您关注的事项。",
		dashWelcome: "欢迎回来 — 以下是今天需要您关注的事项。",
		dashLoading: "加载中…",

		dashPlatformBreakdown: "平台分布",
		dashPlatformBreakdownHint: "平台的实时状态分布。",
		dashAgenciesByStatus: "公关公司状态分布",
		dashOutletsByStatus: "门店状态分布",
		dashJobsByStatus: "工作状态分布",
		dashCenterAgencies: "家公司",
		dashCenterOutlets: "家门店",
		dashCenterJobs: "项工作",

		dashActionItems: "今日待办事项",
		dashActionItemsHint: "等待您审核的事项 — 选择一行进行处理。",
		dashNeedAttention: "{n} 项需要关注",
		dashAllClear: "一切正常",
		dashLoadingReminders: "正在加载今日提醒…",
		dashNothingUrgent: "目前没有紧急事项",
		dashNothingUrgentHint:
			"新的注册审批、议价请求以及公司发布的工作都会显示在这里。",
		dashOpen: "打开",

		dashPlatformSnapshot: "平台概览",
		dashLiveTotals: "实时总计",
		dashAgenciesPending: "待审公司",
		dashOutletsPending: "待审门店",
		dashActiveAgencies: "活跃公司",
		dashActiveOutlets: "活跃门店",

		dashRecentActivity: "近期动态",
		dashViewAll: "查看全部",
		dashLoadingActivity: "正在加载动态…",
		dashActivityUnavailable: "动态信息暂时无法加载。",
		dashNoActivity: "暂无近期动态。",
		dashSystem: "系统",
		dashVerbCreated: "创建了",
		dashVerbUpdated: "更新了",
		dashVerbDeleted: "删除了",
		dashVerbApproved: "批准了",
		dashVerbRejected: "拒绝了",
		dashVerbSuspended: "暂停了",
		dashVerbSignedIn: "登录了",
		dashVerbSignedOut: "退出了",
		dashVerbChanged: "更改了",
		dashJustNow: "刚刚",
		dashMinAgo: "{n} 分钟前",
		dashHrAgo: "{n} 小时前",
		dashHrsAgo: "{n} 小时前",
		dashDayAgo: "{n} 天前",
		dashDaysAgo: "{n} 天前",

		dashLatestRegistrations: "最新注册",
		dashLatestRegistrationsHint: "最新注册的机构，以及各自的当前状态。",
		dashFilterAll: "全部",
		dashLoadingRegistrations: "正在加载注册记录…",
		dashNoRegistrations: "暂无注册记录。",
		dashReview: "审核",
		colOrganization: "机构",
		colType: "类型",
		colSubmitted: "提交时间",
		colAction: "操作",

		statusPending: "待审核",
		statusActive: "活跃",
		statusInactive: "停用",
		statusSuspended: "已暂停",
		jobOpen: "开放中",
		jobAssigned: "已分配",
		jobInProgress: "进行中",
		jobCompleted: "已完成",
		jobCancelled: "已取消",
		reqPosQuote: "POS 报价",
		reqCustom: "定制",
		reqPlanChange: "套餐变更",
		reqContact: "联系",
		reqOther: "其他",
		reqPrDetach: "PR 解除关联",

		kpiPendingAgencies: "待审公关公司",
		kpiPendingAgenciesHint: "等待批准的注册申请",
		kpiPendingOutlets: "待审门店",
		kpiPendingOutletsHint: "等待批准的场所",
		kpiPlanRequests: "套餐请求",
		kpiPlanRequestsHint: "POS 报价与套餐变更",
		kpiJobPostings: "工作发布",
		kpiJobPostingsHint: "待审核的公司工作",
		kpiNeedsApproval: "需要批准",
		kpiNeedsQuote: "需要报价",
		kpiNeedsReview: "需要审核",

		todoApproveAgency: "批准公关公司：{name}",
		todoApproveAgencyDetail: "编号 {code} · 提交于 {date}",
		todoApproveOutlet: "批准门店：{name}",
		todoApproveOutletDetail: "提交于 {date}",
		todoQuoteFor: "为 {name} 报价",
		todoQuoteDetail: "{type} · 待处理 · {date}",
		todoFinishQuote: "完成报价：{name}",
		todoFinishQuoteDetail: "{type} · 已联系 — 请设定议定价格",
		todoReviewJob: "审核工作：{title}",
		todoDecidePrDetach: "决定解除关联：{pr}",
		todoDecidePrDetachDetail: "{agency} · 待处理 · {date}",
		badgePrDetach: "PR 解除关联",
		todoAgencyFallback: "公司",
		badgeOrgApproval: "机构审批",
		badgePlanRequest: "套餐请求",
		badgeReminder: "提醒",
		badgeJobPosting: "工作发布",
		setSubtitle: "配置应用偏好设置与主数据。",
		setSystemConfig: "系统配置",
		setSystemConfigHint: "适用于支付、地理围栏与订阅的平台默认值。",
		setLoadingConfig: "正在加载配置…",
		setLoadFailed: "无法加载平台配置。",
		setPlatformFee: "平台费 (%)",
		setGeofenceRadius: "地理围栏半径（米）",
		setSubscriptionFee: "订阅费 / 每月",
		setDuplicateWindow: "重复付款窗口（小时）",
		setCurrency: "货币",
		setSaveChanges: "保存更改",
		setUpdated: "平台配置已更新",
		setUpdateFailed: "平台配置更新失败",
		setRequired: "此项必填",
		setEnterNumber: "请输入数字",
		setEnvironment: "环境",
		setEnvironmentHint: "从环境变量加载的 API 配置。",
		setApiUrl: "API 地址",
		descAdmin: "管理平台管理员与系统操作员。",
		descAgency: "审批与管理公关公司机构及其成员。",
		descOutlet: "审批与管理门店机构及其成员。",
		descPr: "查看平台上已注册的 PR 账户。",
		descLegacyMember: "已暂停的机构、已停用的账户，以及被移出的成员。",

		adminUsers: "管理员用户",
		adminUsersHint: "管理 admin 表中的管理员",
		createAdmin: "新建管理员",
		colDisplayName: "显示名称",
		colEmail: "电子邮箱",
		loadingAdmins: "正在加载管理员用户…",
		adminsLoadFailed: "管理员用户加载失败",
		noAdminsFound: "未找到管理员用户",
		thisIsYou: "这是您本人",
		removeAdmin: "移除管理员",
		disable: "停用",
		enable: "启用",
		showingAdmins: "显示第 {from} - {to} 项，共 {total} 位管理员",
		pageOf: "第 {page} 页，共 {total} 页",

		createAdminUser: "新建管理员用户",
		createAdminHint: "向 admin 表中添加一位新的管理员。",
		enterDisplayName: "请输入显示名称",
		displayNameRequired: "请填写显示名称",
		invalidEmail: "请输入有效的电子邮箱地址",
		password: "密码",
		minSixChars: "至少 6 个字符",
		passwordMinSix: "密码至少需要 6 个字符",
		activeStatus: "启用状态",
		toggleAdminActive: "切换管理员启用状态",
		viewOnly: "仅可查看",
		viewOnlyHint: "可以查看所有内容，不能更改任何内容。",
		viewAs: "以此人身份查看",
		viewAsOwner: "以负责人身份查看",
		viewAsTitle: "以 {name} 的身份查看？",
		viewAsBody:
			"您会看到与 {name} 相同的画面。仅可查看，不能更改任何内容。10 分钟后自动结束，并会记录在审计日志中。",
		viewAsOpen: "在新标签页打开",
		viewAsBlocked: "浏览器拦截了新标签页。请允许此网站弹出窗口，然后重试。",
		viewAsNoOwner: "这里没有启用中的负责人。请从成员页面打开其中一位成员。",
		viewAsFailed: "无法打开此画面，请重试。",
		cancel: "取消",
		creating: "创建中…",
		adminCreated: "管理员用户创建成功",
		adminCreateFailed: "管理员用户创建失败",

		accountUpdated: "账户已更新",
		accountChangeFailed: "无法更改该账户",
		roleRemoved: "角色已移除",
		roleRemoveFailed: "无法移除该角色",
		removeRoleTitle: "移除{role}？",
		disableAccountTitle: "停用此账户？",
		enableAccountTitle: "重新启用此账户？",
		revokeRoleBody: "{name} 将保留账户，但会失去{role}。角色可稍后重新授予。",
		disableAccountBody:
			"{name} 将在下一次请求时被登出，并且在撤销此操作之前无法再次登录。不会删除任何数据。",
		enableAccountBody: "{name} 将可以重新登录。",
		removeAccess: "移除权限",
		confirm: "确认",
		roleAdminAccess: "管理员权限",
		rolePrAccess: "PR 权限",
		dashEntityFallback: "记录",
	},
	rbac: {
		sectionRbacTitle: "权限管理",
		sectionRbacHint: "按门户划分的角色，以及模块的增/查/改矩阵。",
		sectionModulesTitle: "模块",
		sectionModulesHint:
			"按门户划分的功能模块（每个模块会自动生成增/查/改权限）。",
		tabPending: "待审批",

		roleCreated: "角色已创建",
		roleMatrixSaved: "角色权限矩阵已保存",
		roleUpdateFailed: "角色更新失败",
		roleCreateFailed: "角色创建失败",
		deleteRole: "删除角色",
		deleteRoleSeededHint: "平台内置角色 — 每次重启都会重新创建，无法删除。",
		deleteRoleConfirmTitle: "确定删除此角色？",
		deleteRoleConfirmBody:
			"{name} 将被永久删除，且无法撤销。若仍有账号持有该角色，删除会被拒绝。",
		roleDeleted: "角色已删除",
		roleDeleteFailed: "角色删除失败",

		allStatus: "全部状态",
		allStatusCaps: "全部状态",
		statusActive: "启用",
		statusInactive: "停用",
		statusPlaceholder: "状态",
		filterByStatus: "按状态筛选",
		createRole: "新建角色",
		loadingRoles: "正在加载角色…",
		rolesLoadFailed: "角色加载失败",
		tryAgain: "重试",
		tryAgainCaps: "重试",
		noRolesYet: "暂无角色",
		noRolesInPortal: "该门户暂无角色",
		filterByPortal: "按门户筛选",
		allPortals: "全部门户",
		portalAdmin: "管理端",
		portalAdminHint: "平台控制",
		portalAgency: "经纪公司端",
		portalAgencyHint: "经纪公司门户权限",
		portalOutlet: "门店端",
		portalOutletHint: "门店门户权限",
		portalNone: "未分配",
		portalNoneHint: "未绑定门户",
		showingRoles: "显示第 {from} – {to} 项，共 {total} 个角色",
		showingModules: "显示第 {from} - {to} 项，共 {total} 个模块",
		previous: "上一页",
		next: "下一页",
		pageOf: "第 {page} 页，共 {total} 页",

		modulesSubtitle: "按门户划分的功能区域，使用稳定键进行增/查/改校验",
		modulesCardHint:
			"按门户划分的模块，使用稳定键。创建模块时会同时生成其 增 · 查 · 改 权限，供角色矩阵使用。",
		searchModules: "搜索模块…",
		searchModulesAria: "按名称搜索模块",
		createModule: "新建模块",
		colModule: "模块",
		colKey: "键",
		colPortal: "门户",
		colStatus: "状态",
		colCreated: "创建时间",
		loadingModules: "正在加载模块…",
		modulesLoadFailed: "模块加载失败",
		noModulesFound: "未找到模块",
		edit: "编辑",
		deactivate: "停用",
		actionsFor: "{name} 的操作",

		moduleCreated: "模块创建成功",
		moduleUpdated: "模块更新成功",
		moduleDeactivated: "模块已停用",
		moduleUpdateFailed: "模块更新失败",
		moduleDeactivateFailed: "模块停用失败",
		moduleCreateFailed: "模块创建失败",
		deactivateModule: "停用模块",
		deactivateConfirm: "确定要停用“{name}”吗？",

		editModule: "编辑模块",
		editModuleHint: "更新模块的名称、键、门户与状态。",
		createModuleHint: "添加一个按门户划分的模块，用于归类增/查/改权限。",
		moduleName: "模块名称",
		moduleKey: "模块键",
		enterModuleName: "请输入模块名称",
		selectPortal: "请选择门户",
		activeStatus: "启用状态",
		toggleModuleActive: "切换模块启用状态",
		cancel: "取消",
		saving: "保存中…",
		creating: "创建中…",
		saveChanges: "保存更改",
		confirm: "确认",
		processing: "处理中…",

		manageRole: "管理角色",
		manageRoleHint: "将该角色绑定到一个门户，并设置模块的 增 / 查 / 改 权限。",
		createRoleHint: "每个角色只能归属于一个主门户。",
		roleName: "角色名称",
		enterRoleName: "请输入角色名称",
		inactiveNoAccess: "停用的角色不授予任何权限。",
		modulePermissions: "模块权限",
		cCreate: "C 新增",
		rRead: "R 查看",
		uUpdate: "U 修改",
		loadingMatrix: "正在加载权限矩阵…",
		selectPortalToSeeModules: "请先选择门户以查看其模块。",
		noModulesForPortal: "该门户暂无模块，请先创建模块。",
		all: "全选",
		allFor: "{name} 全选",
		close: "关闭",
		savingEllipsis: "保存中…",
		save: "保存",
		create: "创建",

		pendingTitle: "待审批事项",
		pendingSubtitle: "等待审核的经纪公司与门店注册。",
		pendingIncomplete: "部分待审批事项未能加载 — 此列表并不完整。",
		colItem: "事项",
		colType: "类型",
		colSubmitted: "提交时间",
		colAction: "操作",
		loadingPending: "正在加载待审批事项…",
		nothingPending: "暂无待审批事项",
		nothingPendingHint: "新的经纪公司与门店注册将在此处等待审核。",
		review: "审核",
		typePrAgency: "公关公司",
		typeOutlet: "门店",
		typePlanRequest: "套餐申请",
		typePlanChange: "套餐变更",
		typeJobPosting: "工作发布",
		codePrefix: "编号 {code}",
		venueSignup: "场所注册",
		agencyFallback: "公司",
		pendingTruncated:
			"仅显示最近 {shown} 项，共 {total} 项待审批（每类 {perCategory} 项）。其余请前往各分类页面查看。",
	},
	/** See the EN block: the role only — the header's org name says whose. */
	roles: {
		agencyOwner: "东主",
		agencyFinance: "财务主管",
		agencyDirector: "总监",
		agencyGuarantor: "担保人",
		outletOwner: "东主",
		outletFinance: "财务主管",
		outletOps: "运营主管",
		outletDirector: "总监",
		outletGuarantor: "担保人",
	},
	receipts: {
		receipts: "收据",
		loadingReceipts: "正在加载收据…",
		commissionLogged: "已记录提成",
		waitingOnYou: "待您处理",
		approveAll: "全部批准",
		approveAllFailed: "无法批准这些收据",
		pending: "待处理",
		approved: "已批准",
		verified: "已核实",
		disputed: "有争议",
		reviewed: "已审核",
		reviewedBy: "审核人",
		scanned: "扫描上传",
		selfLogged: "自行填报",
		checkIn: "签到录入",
		allPrs: "全部 PR",
		allOutlets: "全部门店",
		allEntryMethods: "全部录入方式",
		searchReceipts: "搜索收据",
		searchPlaceholder: "收据号、订单号、PR、门店或项目",
		noReceiptsMatch: "没有符合筛选条件的收据。",
		noReceiptsThisWeek: "本结算周暂无收据记录。",
		noProofAttached: "未附凭证",
		prsNote: "PR 备注：",
		closeEditor: "关闭编辑",
		unknownPr: "未知 PR",
		couldNotRecordDecision: "审核结果记录失败",
	},
	approvals: {
		title: "审批",
		pendingApprovals: "待审批",
		selectSignupToReview: "请选择一份注册申请进行审核",
		ownerInitiatedOnboarding: "由东主发起的入驻",
		selectOutletToReview: "请选择一间店铺进行审核",
		address: "地址",
		companyRegistration: "公司注册编号",
		requestedOn: "申请日期",
		personalInfo: "个人信息",
		contact: "联系方式",
		documents: "证件资料",
		documentTypes: "证件类型",
		icPhotos: "身份证照片",
		icFront: "身份证正面",
		icBack: "身份证背面",
		icFrontLabel: "身份证 · 正面",
		icBackLabel: "身份证 · 背面",
		front: "正面",
		back: "背面",
		profilePicture: "头像照片",
		comcard: "模卡",
		photoComcard: "照片模卡",
		portfolioGallery: "作品集相册",
		gallery: "相册",
		viewComcard: "查看模卡",
		enlargeComcard: "放大模卡",
		openFullSize: "查看原图",
		empty: "空缺",
		outletLinking: "门店合作",
		linkPending: "等待你的决定",
		linkApproved: "合作中",
		linkRejected: "已拒绝",
		linkEnded: "已结束",
		loadingOutlets: "正在加载门店…",
		noOutletsPending: "没有等待处理的门店。",
		noOutletsApproved: "还没有正在合作的门店。",
		noOutletsRejected: "你还没有拒绝过任何门店。",
		noOutletsEnded: "还没有已结束的合作。",
		returningWorkedWith: "曾与你合作 {from} – {to}",
		returningAskedBefore: "曾申请过，已于 {date} 撤回",
		returningEndedByYou: "由你结束",
		returningEndedByOutlet: "由门店结束",
		historyTitle: "历史记录",
		historyEmpty: "暂无变更记录。",
		evCarriedOver: "由入驻资料迁移而来",
		evRequested: "已提交申请",
		evAskedAgain: "重新申请",
		evApproved: "已批准",
		evDeclined: "已拒绝",
		evEnded: "合作已结束",
		evWithdrawn: "申请已撤回",
		bySideOutlet: "由门店操作",
		bySideAgency: "由你操作",
		declineReasonHint: "拒绝的原因是什么？门店会看到这条说明。",
		decline: "拒绝",
		approve: "批准",
		detailVenueTitle: "门店资料",
		detailPartnershipTitle: "合作关系",
		partnerSince: "合作始于",
		endedOn: "结束于",
		decisionApproved: "场地已通过 — 双方已建立合作",
		decisionDeclined: "已拒绝该申请",
		couldNotDecideLink: "无法保存该决定 — 请重试",
		partnershipEnded: "合作已结束",
		couldNotEndPartnership: "无法结束合作 — 请重试",
		endSectionTitle: "结束这段合作",
		endPartnership: "结束合作",
		endPartnershipWarning:
			"该门店将无法再向你发布新工作。已发布的班次维持不变，直到最后一个班次结束前你仍可管理。",
		endReasonHint: "填写备注供你自己存档（选填）。",
		confirmEndPartnership: "结束合作",
		appliedOn: " · 申请于 {date}",
		photoCount: "{n} 张照片",
		missing: "缺失",
		verified: "已核验",
		reasonSentToPr: "驳回理由将发送给 PR（必填）",
		rejectReasonPlaceholder: "例如：身份证验证资料不完整…",
		confirmReject: "确认驳回",
		declineCutlostRequest: "拒绝缺班损失申请",
		declineReasonPlaceholder: "拒绝原因…",
		confirmDecline: "确认拒绝",
		bestEffort: "尽力方案",
		prsAffected: "受影响的 PR",
		rationale: "方案说明",
		linkRequest: "关联申请",
		mcSupportingDocument: "病假 / 证明文件",
		reasonGiven: "申请理由",
		noReasonGiven: "未填写理由。",
		shift: "班次",
		shiftTimeNotRecorded: "未记录班次时间",
		stillLoading: "仍在加载",
		approved: "已批准",
		rejected: "已驳回",
		awaitingDecision: "待处理",
		onlyPendingLeaveCanBe: "只有待处理的请假申请才能…",
		noLeaveRequestsWaiting: "暂无待处理的病假 / 请假申请",
		noLeaveRecordsHere: "此处暂无病假 / 请假记录",
		specialEvent: "特别活动",
		normalShift: "普通班次",
		groupPr: "PR",
		groupOutlet: "门店",
		agencyTied: "签约 PR",
		cutlost: "缺班损失",
		mcLeaves: "病假 / 请假",
		addPr: "添加 PR",
		adding: "添加中…",
		current: "待处理",
		history: "历史记录",
		cancelAgency: "解约申请",
		joinRequest: "加入申请",
		joinRejected: "加入已拒绝",
		agencyPr: "签约 PR",
		leaveRequest: "解约申请",
		departureApproved: "解约已批准",
		departureRejected: "解约已拒绝",
		approveDeparture: "批准解约",
		rejectDepartureNamed: "拒绝 {name} 的解约申请",
		departureReasonSentToPr:
			"理由会发送给 PR — 拒绝解约必须填写。合作关系将继续。",
		selectDepartureToReview: "请选择要审核的解约申请",
		noDepartureRequests: "暂无待处理的解约申请",
		noPendingSignups: "暂无待处理的注册申请",
		noRecordsHere: "此处暂无记录",
		wantsToLink: "申请关联",
	},
	table: {
		sortAscending: "升序排列",
		sortDescending: "降序排列",
		pr: "PR",
		outlet: "门店",
		outletOrPr: "门店 / PR",
		status: "状态",
		type: "类型",
		details: "详情",
		day: "日期",
		net: "实付金额",
		component: "款项类别",
		voucherSays: "付款单金额",
		receipt: "收据",
		shiftDay: "班次日期",
		logged: "记录方式",
		pays: "应付金额",
	},
	agencyHub: {
		pendingApprovalsTitle: "待审批",
		openApprovals: "打开审批",
		openPayroll: "打开薪资",
		loadingApprovals: "正在加载审批…",
		nothingAwaitingApproval: "暂无待审批事项。",
		pvPendingReviewTitle: "待审核付款单",
		noPvsAwaitingReview: "暂无待审核付款单。",
		openDisputesTitle: "未解决争议",
		loadingDisputes: "正在加载争议…",
		noOpenDisputes: "暂无未解决争议。",
		receiptsWaitingTitle: "待您处理的收据",
		loadingReceipts: "正在加载收据…",
		noReceiptsAwaiting: "暂无待审批收据。",
		overtimeAwaitingTitle: "待处理的加班申请",
		loadingOvertime: "正在加载加班申请…",
		noOvertimeAwaiting: "暂无待处理的加班申请。",
		newSignup: "新注册",
		linkRequest: "关联申请",
		wantsToLink: "申请关联",
		mcLeave: "病假 / 请假",
		cutlostRequest: "缺班损失申请",
		selfLog: "自行填报",
		outletLinkRequest: "店铺关联申请",
		scanned: "扫描上传",
	},
	money: {
		dailyWages: "日薪",
		drinks: "酒水",
		tips: "小费",
		others: "其他",
	},
	iconGuide: {
		hint: "各图标的含义 — 同一图标在任何页面含义相同。",
		shifts: "我的班次",
		checkIn: "签到",
		payment: "收款",
		earned: "已赚取",
		owner: "东主",
		finance: "财务",
		todayMeaning: "首页 — 今晚进行中的班次与概览",
		postJobMeaning: "发布新职位 / 特别服务需求",
		rosterMeaning: "班次排期与日历",
		shiftsMeaning: "您已接下的班次",
		checkInMeaning: "在场地进行 GPS 签到",
		paymentMeaning: "钱包、付款与付款单",
		reportsMeaning: "销售看板与数据分析",
		historyMeaning: "历史班次与操作记录",
		managePrMeaning: "PR 人员配置与管理",
		manageOutletMeaning: "管理已关联的门店",
		subscriptionMeaning: "订阅方案与账单",
		workspaceMeaning: "运营设置",
		settingsMeaning: "偏好设置与账户设置",
		profileMeaning: "您的账户与个人形象",
		notificationsMeaning: "提醒与更新",
		earnedMeaning: "班次收入 — 工资 + 酒水提成",
		drinksMeaning: "本班次售出并记录的酒水",
		tipsMeaning: "本班次收到的客人小费",
		ownerMeaning: "东主角色",
		financeMeaning: "财务角色",
		signOutMeaning: "退出登录",
	},
	outletRoutes: {
		awaitingAgencyDecision:
			"您已申请与一家经纪公司合作，对方尚未答复。一旦有一家接受，您就可以向他们发布班次。",
		noAgencyAddInSettings:
			"班次由 PR 经纪公司配置人员，本门店至少需要一家。请在「设置」中添加。",
		shiftsForDate: "{date} 的班次",
		slotCountOne: "1 个时段",
		slotCountMany: "{n} 个时段",
		specialServiceComingLater:
			"预订经纪公司增值服务将在后续版本推出。您的账户无需做任何更改。",
		roleCannotAccessPostings: "您的门店角色无法访问职位发布。",
	},
	adminProfile: {
		subtitle: "您当前登录的管理员账户信息。",
		platformSettings: "平台设置",
		account: "账户",
		accountHint: "更新您的显示名称与头像。更改会保存到您的账户。",
		loadingProfile: "正在加载个人资料…",
		uploadPictureAria: "上传头像",
		fileHint: "JPG、PNG 或 WebP · 最大 5 MB",
		displayName: "显示名称",
		yourDisplayName: "您的显示名称",
		role: "角色",
		roleAdmin: "管理员",
		userId: "用户 ID",
		reset: "重置",
		saveChanges: "保存更改",
		onlyJpgPngWebp: "仅支持 JPG、PNG 和 WebP 格式的图片",
		imageMax5Mb: "图片大小不得超过 5 MB",
		profileSaved: "个人资料已保存",
		loginSecurity: "登录与安全",
		loginSecurityHint:
			"您本人的登录信息。修改邮箱和手机号需先输入当前密码，再输入发送到新邮箱或新号码的验证码。",
		phone: "手机号",
		notSet: "未设置",
		change: "修改",
	},
	adminUsers: {
		thisAccount: "此账户",
		agencyApproved: "经纪公司已批准",
		agencyApproveFailed: "批准经纪公司失败",
		agencyDeactivated: "经纪公司已停用 —— 其账号无法再登录",
		agencyDeactivateFailed: "停用经纪公司失败",
		aboutLegacyMember: "关于旧版会员",
		aboutLegacyMemberBody:
			"当前处于停用状态的所有记录：已暂停的机构、已停用的账户，以及被移出的成员。被移出的成员可能仍在其他机构任职——列中会显示其被移出的机构。机构与账户可在此重新启用；被移出的成员请前往该机构的成员页面恢复。",
		searchFilters: "搜索筛选",
		searchFiltersHint: "按名称、代码、联系方式和角色查找已暂停的记录。",
		placeholderName: "姓名 / 机构名称",
		colCodeId: "代码 / ID",
		placeholderCode: "经纪公司代码、SSM、证件号",
		colContact: "联系方式",
		placeholderContact: "邮箱、电话、地区",
		role: "角色",
		filterByRole: "按角色筛选",
		allRoles: "全部角色",
		roleAgency: "经纪公司",
		roleOutlet: "门店",
		rolePr: "PR",
		roleRemovedMember: "团队成员",
		statusAwaitingOrg: "等待审批 · {org}",
		statusDeclinedByOrg: "已拒绝",
		roleDisabledAccount: "已停用账户",
		statusRemoved: "已移出",
		statusRemovedStillActive: "已移出 · 仍在其他机构",
		statusBlockedAccount: "已封禁",
		openTeam: "打开成员页",
		sortBy: "排序方式",
		sortOrder: "排序顺序",
		colUpdated: "更新时间",
		colDeactivatedBy: "停用操作人",
		declinedBy: "拒绝操作人",
		actorUnknown: "未知",
		actorSystem: "系统",
		ascending: "升序",
		descending: "降序",
		suspendedInactiveRecords: "已暂停与已停用的记录",
		suspendedInactiveHint: "按角色分组。点击行或查看按钮可打开详情。",
		refresh: "刷新",
		legacyLoadFailed: "旧版会员加载失败",
		noSuspendedRecords: "未找到已暂停的记录。",
		reactivate: "重新启用",
		view: "查看",
		viewNamed: "查看 {name}",
		showingRecords: "显示第 {from} - {to} 项，共 {total} 条记录",
		agencyReactivated: "经纪公司已重新启用",
		agencyReactivateFailed: "重新启用经纪公司失败",
		outletReactivated: "门店已重新启用",
		outletReactivateFailed: "重新启用门店失败",
	},
	adminBusiness: {
		currentPlanSubtitle:
			"每家门店和经纪公司当前所用的套餐 —— 套餐变更获批后即时更新。",
		currentViewHint:
			"每家门店和经纪公司当前所用的套餐 —— 每个订阅方一行，套餐变更获批后更新",
		historyViewHint: "历来所有订阅记录 —— 每行是订阅方用过的一个套餐，最新在前",
		searchOutletOrAgency: "搜索门店或经纪公司",
		searchOutletOrAgencyPlaceholder: "搜索门店或经纪公司…",
		viewCurrentPlan: "当前套餐",
		viewFullHistory: "全部历史",
		viewSwitchLabel: "显示当前套餐或全部历史",
		filterBySubscribedDate: "按订阅日期筛选",
		colSubscriber: "订阅方",
		colRole: "角色",
		colPlan: "套餐",
		colAmount: "金额（RM）",
		colBillingCycle: "计费周期",
		colSubscribed: "订阅时间",
		loadingHistory: "正在加载记录…",
		historyLoadFailed: "加载记录失败",
		noSubscriptionsFound: "未找到订阅记录",
		statusExpired: "已过期",
		showingSubscriptions: "显示第 {from} - {to} 项，共 {total} 条订阅",
		noSubscriptionOnRecord: "无订阅记录",
		neverChargedOne:
			"有 {n} 家已注册机构从未被扣费，因此不会出现在上方账目中。它们仍可登录 —— 为其指定套餐即可开始计费。",
		neverChargedMany:
			"有 {n} 家已注册机构从未被扣费，因此不会出现在上方账目中。它们仍可登录 —— 为其指定套餐即可开始计费。",
		notSubscribed: "未订阅",
		planSubtitle: "管理经纪公司与门店的套餐及计费周期。",
		planCreated: "套餐创建成功",
		planUpdated: "套餐更新成功",
		planCreateFailed: "创建套餐失败",
		planUpdateFailed: "更新套餐失败",
		cancelSubscription: "取消订阅",
		cancelSubscriptionFor: "取消订阅 —— {name}",
		cancelSubscriptionTitle: "确定取消此订阅？",
		cancelSubscriptionConfirm:
			"{name} 自今日起不再使用 {plan}。该记录会以「已取消」保留在历史中。机构唯一的套餐不能直接结束 —— 请改为将其转到其他套餐。",
		keepSubscription: "保留订阅",
		subscriptionCancelled: "订阅已取消",
		cancelSubscriptionFailed: "无法取消订阅",
	},
	adminService: {
		disputeAccepted: "已接受争议",
		disputeRejected: "已驳回争议",
		couldNotResolveDispute: "无法处理该争议 — 请重试",
		role: "角色",
		agency: "经纪公司",
		colAmount: "金额",
		pendingReview: "待审核",
		jobsTitle: "工作与特别服务",
		jobsSubtitle:
			"浏览订单与经纪公司发布的工作。点击某一行可打开编辑器，修改详情或状态。可使用筛选器按来源、类别或状态缩小范围。",
		agencyJobPostings: "经纪公司发布的工作",
		agencyJobPostingsHint: "经纪公司提交、等待管理员批准或拒绝的发布",
		allOrders: "全部订单",
		allOrdersHint: "门店订单与经纪公司工作 —— 状态与分配情况",
		viewMode: "视图模式",
		searchServiceId: "搜索特别服务 ID",
		searchServiceIdPlaceholder: "搜索特别服务 ID…",
		allCategories: "全部类别",
		filterByCategory: "按类别筛选",
		filterByScheduledDate: "按预定日期筛选",
		filterByRequestedDate: "按申请时间筛选",
		scheduledFor: "预定日期",
		selectDate: "选择日期",
		requestedTime: "申请时间",
		colServiceId: "特别服务 ID",
		colTitle: "标题",
		colCategory: "类别",
		colDescription: "描述",
		colBudget: "预算",
		colThirdParty: "第三方",
		sortedNewestFirst: "按申请时间排序，最新在前 —— 点击可改为最早在前",
		sortedOldestFirst: "按申请时间排序，最早在前 —— 点击可改为最新在前",
		failedToLoad: "加载失败",
		noPendingJobs: "没有待审核的工作发布",
		noServicesFound: "未找到特别服务",
		editNamed: "编辑 {title}",
		showingJobs: "显示第 {from} - {to} 项，共 {total} 个工作",
		showingOrders: "显示第 {from} - {to} 项，共 {total} 个订单",
		editOrder: "编辑订单",
		editOrderHint: "修改订单详情或状态，然后保存更改。",
		sourceNameLabel: "{role}名称",
		roleNameLocked: "角色与申请人名称由提交订单的一方决定，无法修改。",
		descriptionRequiredForOthers: "描述（选择「其他」时必填）",
		descriptionPlaceholder: "PR / 门店对此订单的备注…",
		thirdPartyOptional: "第三方（选填）",
		thirdPartyPlaceholder: "由谁提供支持 —— 供应商或合作方名称…",
		thirdPartyHint: "您为该类别找到的支持方。暂时没有可留空。",
		titleRequired: "请填写标题",
		budgetInvalid: "请输入有效的非负预算金额",
		statusUpdated: "状态已更新",
		statusUpdateFailed: "状态更新失败",
		jobApproved: "工作发布已批准",
		jobApproveFailed: "批准工作发布失败",
		jobDeclined: "工作发布已拒绝",
		jobDeclineFailed: "拒绝工作发布失败",
		orderUpdated: "订单已更新",
		orderUpdateFailed: "订单更新失败",
		catTransportation: "交通接送",
		catDelivery: "配送",
		catWardrobe: "服装与造型",
		catMakeup: "妆发与仪容",
		catVipEscort: "VIP 陪同",
		catUniform: "制服与证件",
		catEmergencyCover: "紧急替班",
		catTraining: "培训补充",
		catOthers: "其他",
		pvSubtitle:
			"经纪公司每周开给旗下 PR 的付款单。点击某一行可查看付款单及其明细项。",
		vouchers: "付款单",
		pvReadOnlyHint: "平台上所有付款单的只读视图。",
		searchPrName: "搜索 PR 姓名",
		searchPrNamePlaceholder: "例如 Ali",
		searchVoucherOrPr: "搜索付款单号或 PR 姓名",
		searchVoucherOrPrPlaceholder: "例如 PV-000004 或 Ali",
		issuedFrom: "开单起始日",
		issuedTo: "开单结束日",
		pvSent: "已发送",
		pvSigned: "已签署",
		colPrName: "PR 姓名",
		colVoucher: "付款单",
		colSigned: "签署",
		colCycle: "结算周期",
		issued: "开具日期",
		pvLoadFailed: "付款单加载失败，请重试。",
		noVouchersFound: "未找到付款单。",
		voucherCountOne: "共 {n} 张付款单",
		voucherCountMany: "共 {n} 张付款单",
		pvDetailLoadFailed: "付款单加载失败。",
		paymentVoucher: "付款单",
		due: "到期日",
		weekStart: "周起始日",
		weekEnd: "周结束日",
		prIc: "PR 身份证",
		financeHead: "财务主管",
		bankRef: "银行流水号",
		paidAt: "付款时间",
		lineItems: "明细项",
		colQty: "数量",
		noLineItems: "暂无明细项。",
		deduction: "扣款",
		legacyDisputeNote: "付款单记录上的争议备注",
		noteLabel: "备注：",
		autoSealed: "系统自动结算",
		receiptEvidence: "收据凭证",
		noReceiptEvidence:
			"此付款单未附任何收据 —— 这里的提成明细没有扫描件或自行填报的收据作为依据。",
		reviewedAt: "审核：{when}",
		reviewedAtBy: "审核：{when} · 审核人 {name}",
		openFullSize: "查看原图",
		proofForReceipt: "收据 {no} 的凭证",
		disputes: "争议",
		disputeEscalationHint:
			"在此处理属于经纪公司未处理时的升级通道。系统会记录该决定并通知 PR，但不会改动付款单的金额。",
		resolvedAccepted: "已处理 · 接受",
		resolvedRejected: "已处理 · 驳回",
		resolvedWithdrawn: "已处理 · 已撤回",
		proofForDispute: "{date} {component}争议的凭证",
		disputeNotePlaceholder: "接受或驳回的原因…",
		tellPrWhyRejected: "请告知 PR 驳回的原因。",
		accept: "接受",
		planPaymentSubtitle:
			"各门店与经纪公司按周期应向 InnocenZ 支付的套餐费用。经纪公司按周计费（周日至周六），门店按月计费。每个周期开出时均为未付款，直到您标记为已付款。",
		billingPeriods: "计费周期",
		billingPeriodsHintBefore:
			"每个订阅方需付费的周期各占一行 —— 经纪公司按周计费（周日至周六），门店从订阅当天起按月计费。数据由订阅本身生成，因此这里是实际已计费的内容，而非申请的内容；相关的方案切换记录见",
		billingPeriodsHintAfter: "。每个周期开出时均为未付款，直到您标记为已付款。",
		searchOutletOrAgency: "搜索门店或经纪公司",
		searchOutletOrAgencyPlaceholder: "搜索门店或经纪公司…",
		refreshPeriods: "刷新周期",
		paymentStatusUpdated: "付款状态已更新",
		paymentStatusUpdateFailed: "付款状态更新失败",
		ledgerUpToDate: "账目已是最新",
		ledgerRefreshFailed: "刷新账目失败",
		colWho: "订阅方",
		colPlan: "计费项目",
		colBillingPeriod: "计费周期",
		colPaidOn: "付款日期",
		noBillingPeriods: "没有符合此筛选条件的计费周期。",
		markPaid: "标记为已付款",
		markUnpaid: "标记为未付款",
		paymentReference: "银行参考号",
		paymentReferenceHint: "选填 — 便于将此账期与银行对账单核对",
		paymentReferencePlaceholder: "例如 MBB-20260827-0001",
		confirmPayment: "确认付款",
		voidInvoice: "作废",
		voidInvoiceConfirm: "确认作废",
		voidReason: "作废原因",
		voidReasonPlaceholder: "为何作废此账单？",
		voidReasonHint:
			"仅未付款、且无进行中付款的账单可以作废。作废后不再计入欠款，账单与此原因都会保留在记录中。",
		voidFailed: "无法作废此账单",
		voidedReason: "已作废：{reason}",
		refundsDueTitleOne: "1 笔付款需要退款",
		refundsDueTitleMany: "{n} 笔付款需要退款",
		refundsDueHint:
			"这些款项付给了已作废或已付款的账单，没有结清任何费用，应退还给该机构。点击任一行查看该笔付款。",
		refundReasonVoided: "为已作废的账单付款",
		refundReasonPaidTwice: "重复付款",
		refundsDueLoadFailed: "无法检查待退还的款项",
		markRefunded: "标记为已退款",
		markRefundedTitle: "将 {invoice} 标记为已退款",
		markRefundedIntro:
			"记录已将 {amount} 退还给 {org}。这笔付款会以「已退款」保留在记录中，并附上当初应退还的原因；账单本身不会改变。",
		refundReference: "退款参考号",
		refundReferenceHint:
			"退回款项的银行或支付网关参考号 —— 最多 {max} 个字符。它会与该付款原有的参考号一并保存。",
		refundReferencePlaceholder: "例如 MBB-20260930-0001",
		refundReferenceTooLong: "过长 —— {n}/{max} 个字符",
		confirmRefunded: "确认退款",
		markRefundedFailed: "无法将此付款标记为已退款",
		markedRefunded: "已标记为已退款",
		markRefundedFor: "标记为已退款 —— {invoice}",
		serverRefunded: "{invoice}：{amount} 已标记为已退款 —— 参考号 {reference}",
		serverRefundAlreadyDone: "此付款已标记为已退款",
		serverRefundNotOwed:
			"只有应退还的付款才能标记为已退款 —— 这笔付款并非付给已作废或已付款的账单",
		serverRefundReferenceMissing:
			"请输入退款参考号 —— 即退回款项的银行或支付网关参考号",
		serverRefundReferenceTooLong: "退款参考号过长 —— 最多 {max} 个字符",
		serverRefundNoRoom:
			"此退款参考号过长，无法与该付款原有的参考号一并保存 —— 请使用较短的参考号",
		serverRefundPaymentGone: "这笔付款已不存在",

		paymentPanelIntro:
			"此账期的费用、订户的付款方式，以及针对它的每一次付款尝试。",
		subscriptionDetails: "订阅详情",
		thisInvoiceFor: "此账单对应",
		allBillingLanes: "当前订阅",
		allBillingLanesHint:
			"该机构今天所用的方案。方案与每项附加服务分开计费，各自生成独立账单；下方「账单记录」中某个计费周期可能是按已退出的方案开具的。",
		thisPeriodBadge: "本账单",
		billingHistory: "账单记录",
		showingFilteredPeriods: "显示 {total} 个周期中的 {n} 个 · 查看全部",
		alsoThisPeriod: "本周期另有",
		totalThisPeriod: "本周期合计",
		totalPerCycle: "每期合计",
		planLabel: "方案",
		billingCycleLabel: "计费周期",
		billingPeriodLabel: "账期",
		amountLabel: "金额",
		statusLabel: "状态",
		paidOnLabel: "付款日期",
		openFullRecord: "查看完整资料",
		noMethodOnFile: "尚无付款方式 — 该订户从未保存过。",
		defaultMethod: "默认",
		mandatePendingShort: "等待银行批准",
		paymentAttempts: "付款尝试",
		noAttemptsYet: "尚无付款记录。将此账期标记为已付款即会记录第一笔。",
		recordedBy: "记录人",
		paymentDetailLoadFailed: "无法加载此付款记录",
		actorSystem: "系统",
		attemptInitiated: "已发起",
		attemptPending: "等待银行处理",
		attemptSucceeded: "已结清",
		attemptFailed: "已拒付",
		attemptRefunded: "已退款",
		attemptRefundDue: "待退款",
		attemptVoided: "已撤回",
		showingBillingPeriods: "显示第 {from} - {to} 项，共 {total} 个计费周期",
		showingSubscribers: "显示第 {from} - {to} 项，共 {total} 个门店与经纪公司",
		expandPeriods: "展开计费周期",
		collapsePeriods: "收起计费周期",
		periodsCount: "{n} 个周期",
		unpaidOfTotal: "{total} 个中 {unpaid} 个未付",
		paidCount: "{n} 个已付",
	},
	agencyPending: {
		cutlostApproved: "减损申请已批准。",
		cutlostRejected: "减损申请已驳回。",
		couldNotDecideCutlost: "无法记录此决定 — 请重试",
		couldNotRaiseCutlost: "无法发送此减损申请 — 请重试",
		cutlostRaised: "减损申请已发送给经纪公司。",
		cutlostPartlyApplied:
			"其中 {n} 位 PR 未能释放 — 其排班记录已关闭。请查看排班表。",
		legal: "证件姓名",
		icNumber: "身份证号",
		ownerInvite: "东主邀请",
		comcard3dPreview: "3D 预览",
		joinApprovedDetail: "已批准 — 现为本经纪公司签约 PR",
		departureApprovedDetail: "解约已批准 — 已不再隶属本经纪公司",
		departureRejectedDetail: "解约已驳回 — 合作关系继续",
		enlargeNamed: "放大{name}",
		portfolioSlot: "作品集 {n}",
		requestedAt: "申请于 {date}",
		saves: "可省",
		releaseOnApprove:
			"批准后：按已工作时数结算工资并加提成。除非你改派到其他门店，否则直接收工。",
		wantsToLinkTo: "申请关联至 {agency}",
		agencyLinkRequest: "经纪公司关联申请",
		approveLink: "批准关联",
		askingToJoin: "{name} 申请加入 {agency}。",
		approveToAddRoster:
			"批准后即可将其加入你的 PR 名单，之后就能像其他签约 PR 一样为其排班。",
		mcLeaveRequest: "病假 / 请假申请",
		approveExcuseShift: "批准 · 免除该班次",
		noMcPhotoAttached: "未附照片 — 这份申请早于病假照片规定。",
		mcDocumentNumbered: "{name} 提交的病假证明 {n}",
		mcDocumentFrom: "{name} 提交的病假证明",
		leaveDecisionNote:
			"批准后 PR 不受处罚，该班次空出一个名额，会进入排班的补位清单。驳回则让 PR 回到该班次。",
		financeCannotApprove: "您可以查看注册申请，但仅限拥有者或担保人审批。",
		loadingLeaveRequests: "正在加载病假 / 请假申请…",
		noCutlostRequests: "暂无缺班损失申请",
		selectLeaveToReview: "请选择要审核的病假 / 请假申请",
		selectCutlostToReview: "请选择要审核的缺班损失申请",
		addPrHint:
			"立即将其加入您的名单。系统不会向 PR 发送任何消息 —— PR 需用此手机号在 PR 应用中注册，才能登录自己的账号。",
		addToRoster: "加入名单",
		addingToRoster: "正在添加…",
		prInvited: "已将 PR 加入您的名单。",
		couldNotInvitePr: "无法添加此 PR —— 请重试",
		couldNotSaveDecision: "无法保存此决定 —— 请重试",
		srvJoinApproved: "已批准申请 —— 对方现已在您的名单中。",
		srvJoinDeclined: "已拒绝申请 —— 对方未被加入您的名单。",
		srvDepartureApproved: "已批准解约 —— 对方已不在您的名单中。",
		srvDepartureDeclined:
			"已驳回解约 —— 对方仍在您的名单中，您的理由已发送给对方。",
		srvAlreadyApproved: "此前已批准 —— 对方已在您的名单中。没有任何改动。",
		srvDepartureAlreadyDeclined:
			"其解约此前已被驳回 —— 对方仍在您的名单中。没有任何改动。",
		srvApprovedCannotDecline:
			"此申请已获批准，对方已在您的名单中，因此无法再拒绝。没有任何改动。",
		srvAlreadyDeclined: "此前已拒绝。没有任何改动。",
		srvDeclinedCannotApprove:
			"此申请已被拒绝，因此无法再批准 —— 对方可重新申请，新申请会显示在这里。没有任何改动。",
		srvDepartureAlreadyApproved:
			"其解约此前已获批准 —— 对方已不在您的名单中。没有任何改动。",
		srvDepartureApprovedCannotDecline:
			"其解约已获批准，因此无法再驳回。没有任何改动。",
		srvDecisionChanged:
			"您处理期间此申请已发生变化 —— 请刷新页面查看最新状态。没有任何改动。",
		srvDepartureReasonRequired: "驳回解约需填写理由 —— 理由会发送给 PR。",
	},
	/**
	 * Flow 2 — the agency's payout runs (agency pays PR). Not to be confused with
	 * `payroll`, which is the voucher itself, or with the subscription strings,
	 * which are flow 1 (an org pays InnocenZ).
	 */
	payouts: {
		runCancelled: "批次已取消。",
		runSubmitted: "批次已标记为已提交银行。",
		settlementRecorded: "已记录结算。",
		responseImported: "已汇入银行回覆。",
		fileDownloaded: "银行档案已下载 — 此批次现已标记为已送银行。",
		couldNotCancelRun: "无法取消此批次 — 请重试",
		couldNotMarkSubmitted: "无法标记为已提交 — 请重试",
		couldNotSettle: "无法记录此结算 — 请重试",
		couldNotDownloadFile: "无法下载银行档案 — 请重试",
		couldNotReadFile: "无法读取该档案。",
		chooseWeek: "支付某一周",
		loading: "载入中…",
		noneSigned: "本周暂无已签收的付款单 — PR 需先签收才能收款。",
		ready: "可支付",
		blocked: "受阻",
		alreadyInRun: "已在批次中",
		inRun: "批次中",
		noBankDetails: "未填银行资料",
		blockedHint:
			"已签收但未填写银行资料，无法纳入本次支付。请提醒他们在应用内填写。",
		createRun: "建立支付批次",
		creating: "建立中…",
		cannotCreate: "无法建立此批次",
		runs: "支付批次",
		noRuns: "暂无支付批次。",
		downloadFile: "下载银行档案",
		downloadHint:
			"下载后此批次即标记为已送出。请在贵公司银行上传档案，再回来记录银行的回覆。",
		markSubmitted: "标记为已提交银行",
		cancelRun: "取消批次",
		pasteResponse: "在此贴上银行的回覆档案",
		importResponse: "汇入回覆",
		markPaid: "已支付",
		markFailed: "失败",
		bankRefPlaceholder: "银行流水号（选填）",
		statusDraft: "草稿",
		statusExported: "已送银行",
		statusSubmitted: "已提交",
		statusSettled: "已结清",
		statusCancelled: "已取消",
		itemPending: "待处理",
		itemSent: "已送出",
		itemPaid: "已支付",
		itemFailed: "失败",
		itemReturned: "退回",
		itemCancelled: "已取消",
	},
	agencyPv: {
		overdueTitle: "已逾期",
		overdueUnsignedHint: "PR 无法签署从未发送的付款单。",
		overdueUnsignedAction:
			"请逐日审核后发送，付款单会出现在其「收款」页面供签署。",
		weekWorked: "工作周",
		latest: "最新",
		raisedOn: "开立于",
		prIdLabel: "PR 编号",
		commissionShort: "提成",
		verifySelfLog: "核实自行填报",
		stepRaisePv: "开具付款单",
		stepSentToPr: "已发送给 PR",
		stepPrSigned: "PR 已签署",
		stepPaid: "已付款（周五定时）",
		signerFirst: "第一签",
		signerSecond: "第二签",
		pendingSignature: "待签署",
		eSignOnFile: "电子签名已存档",
		awaitingManualSign: "待手动签署",
		agencySignedBy: "机构 —— 由 {name} 签署 · {when}",
		agencyWaitingToSign: "机构 —— 等待东主或财务签署",
		agencyNoSignatureOnRecord: "机构 —— 没有机构签名记录",
		agencySignatory: "机构签署人",
		weekTotalLinesLoading: "本周合计 —— 正在载入明细…",
		weekTotalLinesFailed: "本周合计 —— 明细无法载入",
		breakdownLinesLoading: "正在载入此付款单的明细…",
		breakdownLinesFailed:
			"此付款单的明细无法载入，因此无法拆分收入。下方的实付金额为记录中的金额。",
		downloadsWaitForLines: "明细载入后即可打开 PDF 和 Excel。",
		signatureOf: "{name} 的签名",
		raised: "提出于",
		daysLeftToAdjust: "还有 {n} 天可修改并重新发送",
		prUpdated: "PR 已更新于",
		loadingLetterhead: "正在加载贵公司的信头…",
		letterheadUnavailable:
			"无法加载贵公司资料，此付款单暂时无法打印。请重新加载或检查网络。",
		printLayoutNote:
			"PDF 与 Excel 均与正式付款单版式一致 · 发送时会拦截重复付款。",
		signingOpensWhenWeekCloses: "本周结算后方可签署",
		weekStillOpenBody:
			"此付款单属于仍在进行中的周期（{cycle}），金额仍可能变动，目前还没有最终总额可供确认。周期结束后，它会出现在",
		weekStillOpenTail: "中，可从那里签署。",
		signToAttest:
			"签名即确认这些金额。PR 会对您在此处的签名进行会签，因此需在发送付款单之前完成。",
		drawDifferentSignature: "手写另一个签名",
		signThisVoucher: "签署此付款单",
		saveSignatureHint: "在「设置」中保存签名，下次即可一键签署。",
		sendToPrForESign: "发送给 PR 电子签署",
		signAboveFirst: "请先在上方签名 — PR 会对您的签名进行会签。",
		approveInPayrollReceipts: "请在「薪资与付款单 › 收据」中审批。",
		decideInPayrollOvertime: "请在「薪资与付款单 › 加班」中处理。",
		voucherUpdateRefused: "此变更未能提交 — 请检查网络连接后重试。",
		resendToPr: "重新发送给 PR",
		resolveDisputeAndReassign: "处理争议并重新指派",
		markPaidHint:
			"将此付款单标记为已付款并移入历史记录。付款日期只记录一次，无法更改。",
		markAsPaid: "标记为已付款",
		recordedAsPaid: "{amount} 已登记为已付款",
		overriddenByAt: "由 {by} 撤改 · {at}",
		overrideSignedPvAuditLogged: "撤改已签署付款单（记入审计日志）",
		overrideExplainer:
			"财务可在填写必填的审计原因后撤改 — 付款单将重新开放供 PR 审核。双方签名将被撤除：重新发送前您需再次签署更正后的付款单，PR 也需再次会签。",
		confirmOverride: "确认撤改",
		signBeforePaying:
			"本机构尚未签署此付款单。请先签名确认 PR 已会签的金额，然后再登记付款。",
		voucherReopened: "付款单已重新开放 — 双方签名已撤除",
		voucherSignedCanPay: "付款单已签署 — 现在可以登记付款",
		searchVouchers: "搜索付款单",
		searchVouchersPlaceholder: "付款单号、PR 姓名、身份证号或门店",
		noActivePlan: "暂无生效中的方案",
	},
	agencyPrs: {
		penaltyBreachOne: "{n} 项违规 · 合计 {amount}",
		penaltyBreachMany: "{n} 项违规 · 合计 {amount}",
		penaltyPrOne: "{n} 位 PR · 合计 {amount}",
		penaltyPrMany: "{n} 位 PR · 合计 {amount}",
		penaltyRecorded: "已记为应扣 —— 详见薪资与薪资单",
		penaltyNotRecorded: "尚未记录 · 请在薪资与薪资单中记录",
		penaltyRulesLoadFailed:
			"无法加载罚款规则 —— 经纪公司罚款规则接口请求失败。",
		starsAvg: "平均 {stars} ★",
		comcard3d: "3D 模卡",
		editable: "可编辑",
		ageFollowsIc: "年龄以 PR 的身份证为准 —— 由其身份信息更新，无法在此修改。",
		suspendedShiftsPaused: "已停用 —— 班次已暂停",
		warnBelowAverage:
			"警告 · 平均评分 {stars}★ 低于 {threshold}★ —— 请关注其表现",
		autoFlagConsiderSuspend:
			"自动标记 · 连续 {n} 场班次评分低于 {stars}★ —— 建议停用",
		tiedDetachNeedsAdmin: "已绑定 {duration} · 解除关联需 InnocenZ 管理员批准",
		detachRequestWaiting:
			"已于 {date} 提交解除关联申请 —— 等待 InnocenZ 管理员处理",
		tiedMonths: "{n} 个月",
		tiedYears: "{n} 年",
		lastNofM: "最近 {n} 条，共 {total} 条",
		outcomeCancelled: "已取消",
		outcomeLeave: "请假",
		outcomeLeavePending: "请假待审批",
		fromDate: "自 {date} 起",
		ratingCountOne: "{n} 条评价",
		ratingCountMany: "{n} 条评价",
		saveProfile: "保存资料",
		suspendNamed: "确认停用 {name}？",
		suspendBody:
			"暂停该 PR 的所有班次邀约与打卡，直到你解除为止。已排入的班次可能需要重新指派。",
		confirmSuspend: "确认停用",
		detachNamed: "确认解除与 {name} 的关联？",
		requestDetachNamed: "申请解除与 {name} 的关联？",
		detachTiedBody:
			"已绑定 {duration}（不足一年），无法直接解除 —— 请提交申请交 InnocenZ 管理员审核。",
		detachBody:
			"解除关联会将该 PR 移出你的经纪公司名单，其之后不会再收到你公司的绑定班次或薪资。",
		submitAdminRequest: "提交管理员申请",
		confirmDetach: "确认解除关联",
		payClassChangeBody:
			"{name} 的薪资级别 {date} 起由 {from} 变更为 {to}。已完成或已预订的班次仍按原薪资，新班次按新级别。",
		payClassConflictOne:
			"有 {n} 个已预订的未来班次不是仅抽成班次。仅抽成的 PR 无法上这个班 —— 请检查或重新指派。",
		payClassConflictMany:
			"有 {n} 个已预订的未来班次不是仅抽成班次。仅抽成的 PR 无法上这些班 —— 请检查或重新指派。",
		confirmChange: "确认更改",
		outletRequestOne: "{n} 条门店请求",
		outletRequestMany: "{n} 条门店请求",
		swapCountOne: "{n} 条换班申请",
		swapCountMany: "{n} 条换班申请",
		releasedFrom: "{name}（来自 {outlet}）",
		releasedFromAt: "{name}（来自 {outlet} · {time}）",
		releasedEarlyAssignHint:
			"{names}。可在排班中将其指派到其他门店，或让其直接下班回家。",
		prAssignedSaved: "已指派 PR —— 已保存到排班",
		pendingCount: "{n} 条待处理",
		awaitingCoverageAccept: "等待 {name} 接受代班邀约",
		replacementDeclined: "{name} 已拒绝：“{reason}”",
		swapWantsToLeave:
			"{name} 希望从 {from} 调往 {to} · {date} · {shift}。请为其原班次选择替班人员。",
		pickOpenShiftHoursPaid:
			"请选择当天其他门店的空缺班次。在 {outlet} 已工作的时数照常计薪。",
		suppliedEstimate: "已供给 {supplied}/{demand} · 预计 {amount}",
		mustApproveBeforeChange: "需 {name} 同意后才会更换门店。",
		swapTargetFull: "—— 已满",
		swapTargetTierBlocked: "—— 该 PR 的等级没有空位（{staffed}/{quantity}）",
		staffedOf: "已配 {staffed}/{quantity} 人",
		unassignExplain:
			"将 {name} 移出此班次 — 排班记录删除，空位重新开放。这是撤销指派，不是取消班次。",
		unassignConfirmBody:
			"{name} · {outlet} · {date} · {shift}。该排班记录将被删除，空位重新开放。此操作无法撤销。",
		breachBelowMinShifts: "低于每周最少班次",
		breachMcCapExceeded: "超出每月病假上限",
		breachLateTooOften: "迟到次数过多",
	},
	prDetachAdmin: {
		pageDescription:
			"经纪公司在此申请解除与绑定不足一年的 PR 的关联。批准后该 PR 将移出该经纪公司名单；拒绝则保留。两种结果都会通知经纪公司。",
		cardTitle: "解除关联申请",
		cardHint: "打开申请即可批准或拒绝。",
		colPr: "PR",
		colAgency: "经纪公司",
		colNote: "备注",
		colStatus: "状态",
		colRequested: "申请时间",
		colAction: "操作",
		empty: "暂无解除关联申请",
		failedToLoad: "无法载入解除关联申请",
		sheetTitle: "解除关联申请",
		noNote: "经纪公司未留备注",
		approveDetach: "批准解除关联",
		decline: "拒绝",
		approveConsequence:
			"批准 —— {pr} 将移出 {agency} 的名单。双方之间已有的款项不受影响，经纪公司之后可以重新加入此 PR。",
		declineConsequence: "拒绝 —— {pr} 将继续留在 {agency} 的名单中。",
		answered: "此申请已处理。",
		toastApproved: "已批准解除关联。",
		toastDeclined: "已拒绝解除关联申请。",
		toastFailed: "无法处理此申请 —— 请重试",
		filterWaiting: "待处理",
		filterAll: "全部",
		unknownPr: "PR",
	},
	adminRequests: {
		pageDescription:
			"这里汇总两类申请：门店申请 Integrate with POS 报价，以及经纪公司重新协商 Custom（151+ PV）档位。处理前可协商或修改预估价 —— 一经处理，价格即为最终价。",
		cardTitle: "申请",
		cardHint:
			"点击任一行打开编辑器 —— 谁提出、针对哪个套餐，以及最终敲定的价格",
		summaryOutletQuotes: "门店报价",
		summaryAgencyQuotes: "经纪公司报价",
		summaryTotalNegotiated: "议价总额",
		summaryResolvedWithPrice: "已带价处理 {n} 项",
		searchPlaceholder: "搜索门店或经纪公司…",
		searchAria: "搜索门店或经纪公司",
		filterByRequestedDate: "按申请日期筛选",
		requestedDate: "申请日期",
		colWho: "申请方",
		colRole: "角色",
		colRemarks: "备注",
		colFromPlan: "原套餐",
		colToPlan: "新套餐",
		colQuoted: "报价（RM）",
		colRequestedAt: "申请时间",
		colContact: "联系人",
		loadingRequests: "正在加载申请…",
		failedToLoadRequests: "加载申请失败",
		noRequestsFound: "未找到申请",
		requestedPill: "申请中",
		estimatePill: "预估",
		setBeforeResolve: "处理前需设定",
		showingRequests: "显示第 {from} - {to} 项，共 {total} 项申请",
		statusContacted: "已联系",
		statusResolved: "已处理",
		statusDeclined: "已拒绝",
		statusDirect: "自动生效",
		statusApproved: "已批准",
		statusWithdrawn: "已撤回",
		roleOutlet: "门店",
		roleAgency: "经纪公司",
		editRequest: "编辑申请",
		editRequestHint: "填写备注，在可议价时设定报价，并推进该申请。",
		arrangementEnds: "{name}（终止）",
		planStays: "套餐（维持不变）",
		planContinues: "套餐（继续生效）",
		tierReturnsTo: "档位（回到）",
		addOn: "增值服务",
		tier: "档位",
		addonCancelling: "增值服务 · 取消中",
		tierResetting: "议价档位 · 重置为标准价目",
		addonBilledOnTop: "增值服务 · 在套餐费之外另计",
		tierReplacesPrice: "议价档位 · 取代档位价格",
		chargeStopsOnResolve: "处理后即停止计费",
		previousPriceEnds: "此前价格 RM {price} —— 即将终止",
		previousPriceRenegotiating: "此前价格 RM {price} —— 正在重新议价",
		beforeFromPlan: "变更前 · 原套餐",
		afterToPlan: "变更后 · 新套餐",
		negotiated: "议价",
		noPriceHint:
			"此类申请不涉及价格 —— 只有门店的 POS 报价和经纪公司的 Custom 重新议价可以议价。",
		addRemarks: "添加备注…",
		neededToResolve: "处理前必填",
		quoteMissingWarn: "留空即处理，经纪公司会落在一个价格为零的议价档位上。",
		quoteAnchor: "{plan} 为 RM {price}（{cycle}）—— Custom 将取而代之。",
		noQuoteNeeded: "无需报价 —— 处理后议价价格终止，改按标准价目计费。",
		estimateHint: "预估价 —— 处理前可协商或修改。",
		leaveEmptyUsesPlanPrice: "留空则在处理时采用当前套餐价格（RM {price}）。",
		quoteBecomesTierPrice: "处理后，RM {price} 将成为该经纪公司的档位价格。",
		quoteBecomesAddonPrice:
			"处理后，RM {price} 将成为 POS 加购价格 —— 在门店套餐之外另行计费，套餐本身不变。",
		resolvedPriceFinal: "已处理 —— 价格已最终确定。",
		markContacted: "标记为已联系",
		cancelRequest: "取消申请",
		resolve: "处理",
		saveChanges: "仅保存，不处理",
		saveRemarks: "保存备注",
		toPlanReset: "重置 · {plan}",
		toPlanCancelOnly: "POS 结束 · 继续使用 {plan}",
		fallbackItsTier: "其档位",
		fallbackItsPlan: "其套餐",
		fallbackTierNamed: "其指定的档位",
		noteDeclinedExitAddon:
			"已取消 —— 门店按已议定的价格继续保留 POS 增值服务。",
		noteDeclinedExitTier: "已取消 —— 经纪公司按已议定的价格继续留在 Custom。",
		noteDeclinedJoinAddon: "已取消 —— 未开通增值服务。门店只支付套餐费。",
		noteDeclinedJoinTier: "已取消 —— 未议定价格。经纪公司维持当前档位。",
		noteResolvedExitAddon: "已处理 —— POS 增值服务已终止。门店只支付套餐费。",
		noteResolvedExitTier:
			"已处理 —— Custom 价格已终止。经纪公司按标准价目使用 {plan}。",
		noteExitPendingAddon:
			"已提出取消申请 —— 等待你处理。在你处理之前，门店保留 {plan}，增值服务费用继续计收。",
		noteExitPendingTier:
			"已提出取消申请 —— 等待你处理。在你处理之前，经纪公司按已议定价格留在 Custom，处理后转为 {plan}。",
		noteResolvedJoinAddon: "已处理 —— 在门店套餐费之外另行计收，套餐本身不变。",
		noteResolvedJoinTier: "已处理 —— 从现在起，这就是该经纪公司的档位价格。",
		notePendingJoinAddon:
			"先设定价格，再点击「处理」。该费用在门店套餐费之外另行计收 —— 套餐本身不变。",
		notePendingJoinTier:
			"先设定价格，再点击「处理」。它将成为该经纪公司的档位价格 —— Custom 没有可回退的标准价目。",
		toastMarkedContacted: "已标记为已联系",
		toastMarkContactedFailed: "标记为已联系失败",
		toastResolved: "申请已处理",
		toastResolveFailed: "处理申请失败",
		toastCancelled: "申请已取消",
		toastCancelFailed: "取消申请失败",
		toastUpdated: "申请已更新",
		toastUpdateFailed: "更新申请失败",
		toastInvalidAmount: "请输入有效的非负金额",
		toastSetCustomPrice: "处理前请先设定 Custom 价格",
		planChangeDescription:
			"门店与经纪公司的套餐切换记录。经纪公司按薪资单数量自动切换（自动生效）。门店切换会保持待审核 —— 点击任一行批准或拒绝；批准前按原套餐计价，批准后按新套餐计价。",
		activityTitle: "套餐变更记录",
		activityHintLatest:
			"每个订阅方一行 —— 仅显示仍待处理的那次切换。选择「全部记录」可查看以往每一次变更。",
		activityHintAll:
			"所有提交过的套餐变更 —— 每次切换各占一行，同一门店或经纪公司会重复出现。POS 与 Custom 的变动在「套餐申请」页。",
		billedRecordHint:
			"这里记录的是提出的切换申请。若要查看各订阅方实际计费的记录（与其订阅页看到的一致），请打开",
		currentPlanFullHistoryLink: "当前套餐 → 全部记录",
		viewLatestOnly: "仅最新",
		viewFullHistory: "全部记录",
		filterBySwitchedDate: "按变更日期筛选",
		switchedDate: "变更日期",
		colPrice: "价格（RM）",
		colSwitchedAt: "变更时间",
		currentlyOn: "当前套餐",
		livePlanDiffers:
			"与上方套餐不一致 —— 可能已被后续变更取代，或这次切换从未写入计费台账。实际计费以「套餐付款」为准。",
		loadingPlanChanges: "正在加载套餐变更…",
		failedToLoadPlanChanges: "加载套餐变更失败",
		noPlanChangesFound: "未找到套餐变更",
		showingPlanChanges: "显示第 {from} - {to} 项，共 {total} 项套餐变更",
		priceNoteNegotiatedCustom: "议价 · Custom",
		priceNoteFromPlanStays: "原套餐 · 维持不变",
		priceNoteFromPlanUntilApproved: "原套餐 · 直至批准",
		sheetHintDirect: "经纪公司切换 —— 按薪资单数量自动生效。",
		sheetHintPending: "门店切换 —— 核对变更前后的套餐，然后批准或拒绝。",
		sheetHintActioned: "门店切换 —— 已处理。",
		noteDirect: "按薪资单数量自动切换 —— 价格随新套餐。",
		notePendingApproval:
			"提醒：在你批准之前，门店仍按原套餐价格付费。批准后价格随新套餐。",
		noteApproved: "已批准 —— 价格现已随新套餐。",
		noteDeclinedPlanChange: "已拒绝 —— 门店维持原套餐价格。",
		noteWithdrawnPlanChange: "门店已撤回 —— 维持原套餐价格。",
		toastPlanChangeApproved: "套餐变更已批准",
		toastPlanChangeApproveFailed: "批准套餐变更失败",
		toastPlanChangeDeclined: "套餐变更已拒绝",
		toastPlanChangeDeclineFailed: "拒绝套餐变更失败",
		toastRemarksUpdated: "备注已更新",
		toastRemarksUpdateFailed: "更新备注失败",
	},
	agencySpecial: {
		filterBookings: "筛选预约",
		countOfTotal: "{n} / {total}",
		dotsMarkBookingDays: "圆点表示当天有预约。",
		service: "服务",
		serviceType: "服务类型",
		allServices: "全部服务",
		allStatuses: "全部状态",
		statusPendingAdmin: "待审核",
		statusAccepted: "已接受",
		statusRejected: "已驳回",
		statusPendingAgency: "待经纪公司确认",
		statusPendingPr: "待 PR 确认",
		statusPendingOutlet: "待门店确认",
		statusPendingBoth: "待 PR 与门店确认",
		statusConfirmed: "已确认",
		statusDeclined: "已拒绝",
		statusPaid: "已付款",
		newJob: "新建工作",
		queuedJobs: "待提交工作",
		jobCountOne: "{n} 个工作",
		jobCountMany: "{n} 个工作",
		addJob: "添加工作",
		addAnotherJob: "再添加一个工作",
		editJobN: "编辑工作 {n}",
		postJobsForReview: "提交工作供管理员审核",
		postJobCountOneForReview: "提交 {n} 个工作供管理员审核",
		postJobCountManyForReview: "提交 {n} 个工作供管理员审核",
		yourJobPostings: "你发布的工作",
		chooseVenueForEveryJob: "提交前请为每个工作选择门店",
		jobPostingSubmitted: "工作发布已提交管理员审核",
		jobPostingSubmitFailed: "无法提交工作发布 —— 请重试",
	},
	agencyGps: {
		noActivePrs: "没有可追踪的在岗 PR",
		locationsWhenOnDuty: "当天有 PR 在岗时，这里会显示他们的位置。",
		outletsWithinFenceOne: "{n} 家门店 · 围栏内 {inRange}/{total}",
		outletsWithinFenceMany: "{n} 家门店 · 围栏内 {inRange}/{total}",
		noGpsRecorded: "未记录 GPS 位置",
		estimated: "估算位置",
		fallback: "备用定位",
		zoomIn: "放大",
		zoomOut: "缩小",
		resetZoom: "重置缩放",
		clickToZoom: "点击放大",
		layerMap: "地图",
		dragMapHint: "拖动地图 · 点选图钉或列表行",
		mapAttribution: "地图 © OpenStreetMap · CARTO",
	},
	agencyBroadcast: {
		titleOne: "群发给 1 位 PR",
		titleMany: "群发给 {n} 位 PR",
		hint: "向他们的 InnocenZ 收件箱发送一条文字通知。无需对方确认 —— 需要回复请发布班次。",
		recipientsHeading: "收件人",
		plusNMore: "另有 {n} 位",
		subjectLabel: "主题 *",
		messageLabel: "消息内容 *",
		subjectPlaceholder: "例如：排班提醒",
		bodyPlaceholder: "发给所选 PR 的消息…",
		sendMessage: "发送消息",
		enterSubject: "请填写主题",
		enterMessage: "请填写消息内容",
		completeBeforeSending: "发送前请填写主题和消息内容。",
		couldNotSend: "发送失败 —— 请重试",
		noActiveAgency: "未选定经纪公司 —— 请重新登录后重试",
		sentToOne: "消息已发送给 1 位 PR",
		sentToMany: "消息已发送给 {n} 位 PR",
		backfillNeeded: "需要补位",
		backfillOpenSlotOne: "1 个空缺岗位",
		backfillOpenSlotMany: "{n} 个空缺岗位",
		backfillSlotLine:
			"{slot} · 已配 {staffed}/{quantity} 人 · {reason} —— {name}",
		backfillReasonLeaveApproved: "请假已批准",
		backfillReasonCancelled: "已取消",
		backfillEyebrow: "补位 · {date}",
		backfillMatching: "正在匹配空闲 PR…",
		backfillNoneFree: "当晚没有空闲 PR —— 所有在职 PR 在 {date} 都已有排班。",
		backfillFreeThatNight: "当晚空闲 · {n} 位",
		backfillTierWorkedHere: "{tier} · 曾在此门店工作 {n} 次",
		backfillTierNewToOutlet: "{tier} · 首次来此门店",
	},
	agencyPvReview: {
		dayReview: "每日复核",
		held: "已暂缓",
		notReviewed: "未审核",
		viaApproveAll: "批量批准",
		statusOpen: "待审核",
		statusChanged: "已变动",
		staleWithApproved:
			"此日在审核后发生变动 — 当时按 {approved} 通过，现为 {now}。此前的决定已失效。",
		staleWithoutApproved:
			"此日在审核后发生变动 — 现为 {now}。此前的决定已失效，请重新审核。",
		noteLabel: "备注：",
		holdNotePlaceholder:
			"为什么暂缓这一天？（选填，但 PR 看不到原因就会来追问）",
		holdAction: "暂缓",
		confirmHold: "确认暂缓",
		clearDecision: "清除",
		loadingDays: "正在加载本周各日…",
		noDatedLines:
			"此付款单没有带日期的明细，因此没有需要复核的日期。可以直接发送。",
		approveEachDayHint:
			"在把付款单发送给 PR 之前，请逐日批准。有一天被暂缓就会拦截发送，包括周一的付款任务。",
		approvingDayApprovesReceipts:
			"批准某一天，也就同时批准了该日的收据。跨两天的收据要等两天都获批才算通过。",
		everyDayDecided: "每一天都已有决定 — 此付款单可以发送。",
		notReadyToSend: "尚不能发送：{reason}。",
		staleDaysNeedAnotherLook: "有 {n} 天在审核后发生变动，需要重新查看。",
		approveRemainingDays: "批准剩余的 {n} 天",
		readOnlyDays:
			"您的经纪公司角色可以查看这些决定，但无权作出决定 — 每日复核由东主和财务批准。",
		toastDayApproved: "该日已批准",
		toastDayHeld: "该日已暂缓 — 在清除该决定之前，此付款单无法发送",
		toastDecisionCleared: "决定已清除",
		couldNotApproveRemaining: "无法批准剩余的日期",
		orderNoValue: "订单号 {no}",
		lineCountOne: "{n} 项明细",
		lineCountMany: "{n} 项明细",
		proofPhotoCountOne: "{n} 张凭证照片",
		proofPhotoCountMany: "{n} 张凭证照片",
		beforeReviewExisted: "早于本审核功能上线",
		receiptScanLabel: "{no} 扫描件",
		prSignedLocked: "PR 已签署此付款单 — 单上的收据不能再批准或修改。",
		withdrawApproval: "撤回批准",
		unbackedCommissionOne: "{n} 条提成明细没有收据",
		unbackedCommissionMany: "{n} 条提成明细没有收据",
		selfDeclaredWarning:
			"{amount} 为自行申报，没有任何凭证可供核对。开具前请与门店确认。",
		everyCommissionBacked: "此付款单上的每一条提成明细都有收据支持。",
		unclassifiedExplainer:
			"未分类的明细产生于款项类别功能之前 — 它们计入总额，但无法按款项类别提出争议。",
		pendingWaitingOnYou: "{n} 张待您处理",
		pendingReceiptsBlockSend:
			"这些收据全部获批前，此付款单无法发送；在此之前 PR 也无法提出争议。",
		readOnlyReceipts:
			"您的经纪公司角色可以查看这些收据，但无权批准 — 收据由东主和财务审核。",
	},
	agencyPanels: {
		shiftEnd: "班次结束",
		duration: "时长",
		stillOnDuty: "仍在值班",
		otSuffix: " · 加班 +{n} 分钟",
		dateTimeRange: "日期与时间范围",
		fromDate: "起始日期",
		toDate: "结束日期",
		fromTime: "起始时间",
		toTime: "结束时间",
		clearRange: "清除范围",
		rangeHint:
			"按付款单与发票的开具日期筛选 · 收据扫描件若有扫描时间，则按扫描时间筛选。",
		syncedReadOnly: "{hint} · 只读",
		outletTierRatesReadOnly: "门店等级费率 · 经纪公司端只读",
		drinkPricesSynced: "酒水价格 · 已从门店同步",
		payAndTiers: "薪酬与等级",
		languagesLine: "语言 · {langs}",
	},
	agencyReceipts: {
		kindSubtotalOf: "{kind} {sub}，共 {total}",
		unlabelledBucket: "未标注",
		correctingReceipt: "正在更正 {receiptNo}",
		itemCountOne: "{n} 个项目",
		itemCountMany: "{n} 个项目",
		savingReopensHint:
			"保存后此收据会重新回到待处理状态；任何金额改动都会使当天的批准失效。",
		whatThatMeans: "这是什么意思",
		editCostExplainer:
			"修改数量、提成、明细或日期后，该日需重新批准才能发送付款单。仅更正订单号则不需要。",
		items: "项目明细",
		unsavedCount: "{n} 项未保存",
		noLinesYet: "此收据尚未记录任何明细 — 请在下方添加单据上显示的酒水或小费。",
		colItem: "项目",
		colQty: "数量",
		colCommission: "提成 · 整行合计",
		undo: "撤销",
		commissionIsPrCut:
			"提成是 PR 在整行（全部数量合计，而非单件）的分成，不是单据上打印的售价。修改数量不会自动重算提成。",
		paperShowsMissingItem: "单据上有此清单缺少的项目",
		addMissingLine: "添加遗漏的明细",
		category: "类别",
		add: "添加",
		itemFromOutletList: "来自 {outlet} 清单的项目",
		theOutlet: "该门店",
		thisOutlet: "该门店",
		loadingOutletList: "正在加载门店清单…",
		nothingToPick: "无可选项目",
		pickItemOffPaper: "请选择单据上的项目…",
		outletPriceLabel: "门店价",
		quantity: "数量",
		commissionInRm: "整行提成金额（RM）",
		noListConfigured:
			"{outlet}尚未配置{list}，因此无法核实明细 — 请先请门店完成设置。",
		drinksList: "酒水清单",
		serviceEntitlementList: "服务项目清单",
		outletListUnavailable: "门店清单不可用，因此无法核实明细。",
		outletPriceVsCommission:
			"每个项目旁的 RM 是{outlet}单件的售价，用于与单据核对。您填写的是 PR 在整行（全部数量合计）的提成 — 那是另一个数字。",
		lockedKindHint:
			"这是一张{kind}收据，因此在此添加的明细也属于{kind} — 一张单据只对应一种类别。",
		drinksAndTipsOnly: "仅限酒水与小费 — 工资和加班由签到与签退记录决定。",
		theReceiptItself: "收据本身",
		orderNoOnPaper: "单据上的订单号",
		egOrderNo: "例如 ORD1111",
		receiptDate: "收据日期",
		timePrinted: "单据打印时间",
		saveReceipt: "保存收据",
		orderDateSaveHint:
			"清空订单号即删除。更改日期会移动金额 — 移出日与移入日都需重新批准，且日期必须在此付款单所属的周内。",
		quantityRange: "数量必须是 1 至 999 之间的整数。",
		commissionMinLeaveFilled: "提成必须为 0.00 或以上 — 请勿留空。",
		commissionMin: "提成必须为 0.00 或以上。",
		nothingChangedOn: "「{item}」没有任何改动。",
		orderDateTimeUnchanged: "订单号、日期和时间均未改动。",
		linesMovedOne: "{n} 条明细已移至 {date}",
		linesMovedMany: "{n} 条明细已移至 {date}",
		pickFromOutletList:
			"请从门店清单中选择项目 — 明细必须对应该门店实际销售的商品。",
		quantityForItem: "{item} 的数量",
		commissionRmForItem: "{item} 的整行提成金额（RM）",
		orderNoInline: "订单号 {no}",
		loggedAt: "记录于 {when}",
		printedAt: "打印于 {time}",
		photoCountOne: "{n} 张照片",
		photoCountMany: "{n} 张照片",
		noPhoto: "无照片",
		disputingOne: "PR 正在对此收据提出争议",
		disputingMany: "PR 对此收据提出了 {n} 项未解决的申诉",
		correctThenSettleHint:
			"若 PR 的说法属实，请在此更正金额，再到「争议」中接受或驳回 — 仅改金额不会结案。",
		noLineItemsOnReceipt: "此收据没有任何明细 — 不会计入付款单。",
		receiptScanLabel: "{receiptNo} 扫描件",
		beforeThisReviewExisted: "早于本审核功能上线",
		withdrawApproval: "撤回批准",
		openPv: "打开付款单",
		prSignedNoCorrections: "PR 已签署此付款单 — 其金额不能再更正。",
		toastApproved: "{receiptNo} 已批准",
		toastBackToPending: "{receiptNo} 已退回待处理",
		couldNotLoadReceipts: "无法加载收据。请确认后端服务已启动后重新加载。",
		awaitingApprovalOne: "{n} 张收据待您批准",
		awaitingApprovalMany: "{n} 张收据待您批准",
		ofThemDisputed: "其中 {n} 张有争议",
		voucherBlockedHint:
			"只要有收据待处理，付款单就无法发送；在你决定前，PR 也无法提出争议。",
		receiptCountOne: "{n} 张收据",
		receiptCountMany: "{n} 张收据",
		offWeekOne: "另有 {n} 张收据属于其他结算周 — 请切换上方的周标签查看。",
		offWeekMany: "另有 {n} 张收据属于其他结算周 — 请切换上方的周标签查看。",
		roleCannotApprove:
			"您的经纪公司角色可以查看这些收据，但无权批准 — 收据由负责人和财务审核。",
	},
	agencyRoster: {
		viewBreakdownAria: "查看{label}明细",
		hintIdentifyPrs: "可识别 PR 身份",
		hintAmounts: "{drinks}、{tips}或{payout}",
		hintForBreakdown: "可查看该班次明细",
		checkedInAtTime: "签到 {time}",
		prSwapAwaitingAgency: "PR 申请换店至 {outlet} —— 待你审批",
		nickname: "花名",
		icNo: "身份证号",
		phone: "手机号",
		prNameField: "PR 姓名",
		couldNotAddPr: "添加 PR 失败，请重试。",
		phoneRequiredHint: "必填 — PR 注册时须用此号码认领账户。",
		drinksBreakdown: "酒水明细",
		tipsBreakdown: "小费明细",
		estPayoutBreakdown: "预计支出明细",
		estPayoutServerHint:
			"每个排班按 PR 等级计算的工资，由服务器定价 —— 即「预计支出」一栏的数字。收据获批后，抽成会加到该 PR 的薪资单上。",
		shiftTotal: "班次合计",
		noBookingsThisShift: "该班次没有已排班的 PR。",
		noDrinkSalesThisShift: "该班次尚未记录酒水销售。",
		noTipsThisShift: "该班次尚未记录小费。",
		floorDrinksTotal: "现场酒水 {amount}",
		recordedSalesHint:
			"每个 PR 已批准收据的现场销售额，以服务器记录为准 —— 即该栏显示的数字。抽成会计入 PR 的薪资单。",
		chooseWeek: "选择周次",
	},
	agencyQueues: {
		/**
		 * Claims the Drinks/Tips strip cannot reach — see the same pair in EN.
		 */
		claimsHiddenByKindOne:
			"有 1 宗关于工资或其他收入的申诉被「酒水／小费」筛选隐藏。",
		claimsHiddenByKindMany:
			"有 {n} 宗关于工资或其他收入的申诉被「酒水／小费」筛选隐藏。",
		disputesTitle: "争议",
		disputesTitleOpen: "争议（{n} 项未解决）",
		shiftNotLinked:
			"对应班次 · 未关联 —— 此争议未指明收据，或该收据没有班次记录。",
		claimCoversWholeDayMany: "此申诉涵盖全天 — 共 {n} 个班次",
		noReceiptBehindWagesOt:
			"此项没有对应收据 —— 日薪与加班按签到、签退时间计算，应更正班次记录。",
		noReceiptForDayBucket:
			"未找到该日期、该款项类别的收据。可能在争议提出后已被删除。",
		receiptBehindFigureOne: "该金额对应的收据 —— 若 PR 有理，可在此更正。",
		receiptBehindFigureMany:
			"该金额对应的 {n} 张收据 —— 若 PR 有理，可在此更正。",
		theScannedReceipt: "收据扫描件",
		theScannedReceiptPrinted: "收据扫描件 · 打印时间 {time}",
		receiptScanAlt: "{no} 扫描件",
		noPhotoSelfLogged: "此收据没有照片 —— 由 PR 自行填报且未附照片。",
		signedCannotCorrect: "PR 已签署此付款单 —— 单上的金额无法再更正。",
		roleCannotCorrectReceipt:
			"你的角色可以查看此收据，但无法更正 —— 只有负责人与财务可编辑收据。",
		weekFromTo: "{from} – {to} 那一周",
		rejected: "已驳回",
		prAttachedOne: "PR 上传的凭证 · {n} 张图片",
		prAttachedMany: "PR 上传的凭证 · {n} 张图片",
		scopeResolved: "已解决",
		openDisputesElsewhereOne:
			"另有 {n} 项未解决的争议属于其他周 —— 请在上方切换周次处理。",
		openDisputesElsewhereMany:
			"另有 {n} 项未解决的争议属于其他周 —— 请在上方切换周次处理。",
		nothingMatchesAny: "所有争议中都没有与“{q}”匹配的内容。",
		nothingMatchesOpen: "未解决的争议中没有与“{q}”匹配的内容。",
		nothingMatchesResolved: "已解决的争议中没有与“{q}”匹配的内容。",
		nothingWaitingOne:
			"暂无待你处理的争议 —— 已处理 {n} 项。切换到「已解决」即可查看。",
		nothingWaitingMany:
			"暂无待你处理的争议 —— 已处理 {n} 项。切换到「已解决」即可查看。",
		noneSettledYet: "尚未处理任何争议。",
		acceptingRecordsDecision:
			"接受会记录决定并通知 PR，但不会改动金额 —— 若 PR 有理，请先在下方更正收据。",
		disputeAccepted: "已接受争议",
		disputeRejected: "已驳回争议",
		overtimeTitleCount: "加班（{n}）",
		holdingPayroll: "暂扣薪资周",
		overtimeHoldsWeek:
			"加班计入实际工作那一周的付款单，因此在处理前，{week} 起的那一周无法发送。",
		overtimeHoldsItsWeek:
			"加班计入实际工作那一周的付款单，因此在处理前，该周无法发送。",
		durationHoursMinutes: "{h} 小时 {m} 分",
		durationHours: "{h} 小时",
		durationMinutes: "{m} 分钟",
		confirmPayAmount: "确认 · 支付 {amount}",
		approveAddsToVoucher: "{amount} 将加入 {name} 的付款单。此操作无法撤销。",
		thePr: "该 PR",
		onlyOwnerFinanceDecideOvertime: "只有经纪公司负责人或财务可以审批加班。",
		onlyOwnerFinanceDecideDisputes:
			"只有经纪公司负责人或财务可以接受或驳回争议。",
		overtimeElsewhereOne:
			"另有 {n} 项加班申请属于其他周且尚未处理 —— 请在上方切换周次处理。",
		overtimeElsewhereMany:
			"另有 {n} 项加班申请属于其他周且尚未处理 —— 请在上方切换周次处理。",
		openDisputesElsewhereViewOne:
			"另有 {n} 项未解决的争议属于其他周 —— 请在上方切换周次查看。",
		openDisputesElsewhereViewMany:
			"另有 {n} 项未解决的争议属于其他周 —— 请在上方切换周次查看。",
		overtimeElsewhereViewOne:
			"另有 {n} 项加班申请属于其他周且尚未处理 —— 请在上方切换周次查看。",
		overtimeElsewhereViewMany:
			"另有 {n} 项加班申请属于其他周且尚未处理 —— 请在上方切换周次查看。",
		disputesViewOnlyIntro:
			"仅供查看 —— 由经纪公司负责人或财务接受或驳回这些争议。",
		overtimeQueueHint:
			"每项申请在处理前都会暂扣其薪资周。所示金额即批准后写入付款单的金额。",
		cancellationFeeOnVoucherOne: "此付款单上的取消费用",
		cancellationFeeOnVoucherMany: "此付款单上的取消费用",
		waiveBeforeSendHint:
			"PR 取消班次时已自动收取。发送付款单前可豁免，将其从单上移除。",
		voucherSentCannotWaive:
			"此付款单已发送，这些费用无法再移除。请改在下周的付款单上退还给 PR。",
		waiveThisCharge: "豁免此项收费",
		whyWaiving: "豁免原因？（选填）",
		waiveReasonPlaceholder: "例如：住院，或我们自己临时取消了该班次",
		keepTheCharge: "保留收费",
		waive: "豁免",
		waiving: "豁免中…",
		couldNotWaive: "豁免失败，请稍后再试。",
		couldNotLoadUncharged: "无法加载未入账费用 —— 未入账费用接口请求失败。",
		cancelledShift: "已取消的班次",
		feePctOfWage: "日薪 {wage} 的 {pct}%",
		cancelledAfterStart: "开工后取消",
		noticeHours: "提前 {n} 小时通知",
		notYetBilledOutstanding: "{n} 项尚未入账 · 未收 {amount}",
		outstandingAmount: "未收 {amount}",
		weeklyPlusCancellations: "（每周罚款 {weekly} + 取消费用 {cancellations}）",
		addBeforeSendingPv: "请在发送付款单前加入这些费用",
		selectedTotal: "已选 {n} 项 · {amount}",
	},
	izUi: {
		tapToChooseTime: "点击选择时间",
		pickDateFirst: "请先选择日期",
		chooseTime: "选择时间",
		clearTime: "清除时间",
		otherLanguage: "其他语言",
		add: "添加",
		cardNotChargedYet:
			"InnocenZ 仅记录此卡；实际扣款需要支付网关，目前尚未接入。",
	},
	prMedia: {
		manualEntryBanner: "— 手动录入 —",
		ocrExtractedBanner: "— OCR 识别 —",
		receiptIdLabel: "收据编号：",
		outletLabel: "门店：",
		prIdLabel: "PR 编号：",
		totalLoggedLabel: "记录总额：",
		commissionPvCalc: "提成（付款单计算）",
		colRule: "规则",
		colCalc: "计算",
		drinkUnitsCalc: "{n} 件 × {rate}",
		tipRuleCalc: "已记录小费的 100%",
		totalCommission: "提成合计",
		menuHint: "菜单共 {n} 款酒水 · 逐项点击 +/− 记录售出数量",
		eachPrice: "单价 {price}",
		decreaseNamed: "减少 {name}",
		increaseNamed: "增加 {name}",
		drinkCountOne: "{n} 款酒水",
		drinkCountMany: "{n} 款酒水",
		commissionPreview: "提成预估：",
		pickAtLeastOneDrink: "至少为一款酒水填写数量才能提交",
		noteForAgency: "给经纪公司的备注（选填）",
		notePlaceholder: "收据被水浸湿 / OCR 无法识别",
		chooseImageFile: "请选择图片文件",
		imageTooLarge: "图片必须小于 5 MB",
		photoNamed: "作品集照片 {n}",
		addPhotoNamed: "添加作品集照片 {n}",
		removePhoto: "删除照片",
		prComcardAlt: "PR 模卡",
		noComcardYet: "尚未有模卡",
	},
	izPv: {
		payee: "收款人",
		payeeCode: "编号",
		icPassport: "身份证 / 护照",
		phone: "电话",
		week: "周次",
		dueSignBy: "签署截止",
		weekTotal: "本周合计",
		breakdown: "明细",
		breakdownWagesComm: "工资 {wages} · 提成 {comm}",
		shift: "班次",
		timeIn: "签到时间",
		timeOut: "签退时间",
		receiptsThisWeek: "本周 {n} 张",
		receiptsOnThisShift: "本班次 {n} 张",
		financeHead: "财务主管",
		prSigned: "PR 已签署",
		agencySigned: "机构已签署",
		prIcDiffersFromProfile: "此身份证号与 PR 资料不一致——请核实哪一个正确。",
		bankRef: "银行流水号",
		paymentTo: "付款至",
		description: "描述",
		ref: "参考编号",
		amount: "金额",
		weeklyNote: "本周合计 {total} · {days} · 付款单开具于 {day}（周日）",
		verifiedDayOne: "{n} 天已核实",
		verifiedDayMany: "{n} 天已核实",
		month: "月份",
		year: "年份",
		chooseMonth: "选择月份",
		chooseYear: "选择年份",
		anyDate: "任意日期",
		tapToChooseDate: "点击选择日期",
		fromTime: "起始时间",
		toTime: "结束时间",
		pickDateFirstHint: "请先选择日期，才能按当班日内的时间进一步筛选。",
		selectDateAboveHint:
			"请先在上方选择日期 —— 然后点击起始/结束时间打开时钟。",
		matchedByTimeInOrReceipt: "按 {date} 的班次签到时间或收据扫描时间匹配。",
		tapFromOrToTimeHint: "点击「起始时间」或「结束时间」即可打开时钟选择器。",
		hoursShift: "{n} 小时班次",
		prBreakdown: "PR 明细",
		prBreakdownBy: "PR 明细 · {agency}",
		shiftsAtVenueForPr: "{name} 在 {venue} 的 {shifts}",
	},
	portalUi: {
		noPendingMembers: "目前没有待审批的加入申请。",
		noDeclinedMembers: "没有被拒绝的加入申请。",
		noDeactivatedMembers: "没有被停用的团队成员。",
		noMemberRecords: "暂无成员记录。",
		newMembers: "团队成员",
		membersWaiting: "待审批",
		membersActive: "已在团队",
		membersAll: "全部",
		requestedRole: "申请职位",
		roleToGrant: "授予职位",
		approveJoin: "通过",
		declineJoin: "拒绝",
		approveFailed: "无法通过此申请",
		declineFailed: "无法拒绝此申请",
		selectMember: "选择一位申请人查看详情",
		selectMemberHint: "对方的资料与审批操作会显示在这里。",
		memberRequestHeading: "申请内容",
		memberContactHeading: "联系方式",
		memberAccountHeading: "账号信息",
		appliedOn: "申请时间",
		accountId: "成员编号",
		noPhoto: "未上传照片",
		memberEmail: "邮箱",
		memberPhone: "手机号",
		memberNoPhone: "未填写",
		decideHeading: "您的决定",
		decideHint: "对方申请的是一个职位；最终由您在此选定。",
		alreadyOnTeam: "已在团队中",
		membersRejected: "已拒绝",
		membersDeactivated: "已停用",
		deactivatedRole: "已停用",
		reactivateHeading: "恢复其成员身份",
		reactivateHint:
			"停用时其门户角色已被撤销，原有职位也随之失效，请选择其恢复后的职位。",
		reactivateButton: "恢复成员",
		reactivateFailed: "无法恢复该成员",
		reactivatePreviousRole: "移除前的职位：{role}",
		reactivatePickRole: "请选择职位…",
		memberReactivated: "成员已恢复",
		memberDeactivated: "成员已停用",
		memberApproved: "已通过申请",
		memberDeclined: "已拒绝申请",
		serverMemberReactivatedAs: "成员已恢复，职位为{role}。",
		serverRequestApprovedAs: "已通过申请 —— 对方以{role}身份加入。",
		serverMemberDeactivated: "成员已停用 —— 对方已无法访问。",
		serverRoleChangedTo: "职位已更改为{role}。",
		serverMemberUpdated: "成员资料已更新。",
		serverRequestDeclined: "已拒绝申请 —— 对方未被加入团队。",
		deactivatedBy: "停用人",
		declinedRole: "已拒绝",
		declinedBy: "拒绝人",
		acceptedBy: "通过人",
		inviteNeedsAccount:
			"对方必须已拥有 InnocenZ 账号。请先让对方以「团队成员」身份注册，再邀请其注册时使用的邮箱。",
		declinedOn: "拒绝时间",
		acceptedOn: "通过时间",
		deactivatedOn: "停用时间",
		deactivateMember: "停用",
		changeRole: "更改职位",
		currentRole: "当前职位",
		roleFixedHere: "此职位无法在审批队列中更改。",
		onlyOwnerDecides: "您可以在此查看成员，但仅限东主或担保人进行这些更改。",
		lastOwnerStays: "唯一的在职东主无法停用——请先任命另一位东主。",
		saveRole: "保存职位",
		roleSaved: "职位已更新",
		roleSaveFailed: "无法更改该职位",
		deactivateConfirm:
			"确定将 {name} 移出团队？对方会立即失去访问权限，其记录会保留在「已停用」中。",
		deactivateFailed: "无法停用该成员",
		cancel: "取消",
		decisionHeading: "审批结果",
		actorSystemShort: "InnocenZ（系统自动）",
		actorUnknownShort: "已注销的账号",
		toggleSidebar: "切换侧栏",
		sidebar: "侧栏",
		sidebarSrHint: "显示移动端侧栏。",
		pagination: "分页",
		previous: "上一页",
		next: "下一页",
		goToPreviousPage: "转到上一页",
		goToNextPage: "转到下一页",
		morePages: "更多页",
		carousel: "轮播",
		carouselRole: "轮播",
		slideRole: "幻灯片",
		previousSlide: "上一张",
		nextSlide: "下一张",
		showPassword: "显示密码",
		hidePassword: "隐藏密码",
		oneTimePassword: "一次性验证码",
		verifyOtp: "验证",
		resendOtp: "重新发送验证码",
		resendOtpIn: "{seconds} 秒后可重发",
		noEmail: "无邮箱",
		rolesLoadFailedAgency: "无法加载经纪公司端角色 —— 使用默认值。",
		rolesLoadFailedOutlet: "无法加载门店端角色 —— 使用默认值。",
		inviteSavedNoEmail:
			"给 {email} 的邀请已保存，但邮件未发出。请把此链接发给对方 —— 链接 7 天后失效：",
		portalNameOutlet: "门店",
		portalNameAgency: "PR 经纪公司",
		portalSuffixed: "{portal}端",
		signInTo: "登录",
		portalTaglineOutlet: "在一个桌面端安排今晚人手、记录销售、结束班次。",
		portalTaglineAgency: "在一个桌面端排 PR 班表、满足门店用人需求、同步薪资。",
	},
	portalShell: {
		statusOut: "未在岗",
		pillOnDuty: "在岗",
		pillEnRoute: "在途",
		pillBooked: "已预订",
		pillReleased: "已签退",
		pillOut: "未在岗",
		tapDrinksOrTipsHint: "点击{drinks}或{tips}查看该班次明细。",
		prRosterTonight: "今晚 PR 排班",
		onFloorAndBooked: "{onFloor} 人在场 · {booked} 人已预订",
		noPrsBookedYet: "尚未预订任何 PR。",
		adminNotifications: "管理员通知",
		adminNotificationsHint: "面向 InnocenZ 管理员的门店申请与运营提醒",
		adminKindPosIntegration: "POS 系统对接",
		adminKindAlert: "管理员提醒",
		suspendedTitle: "已暂停。",
		suspendedBody:
			"你的{kind}权限目前仅限于此资料页。请联系 InnocenZ 恢复完整门户功能。",
		pendingReviewTitle: "待审核。",
		pendingReviewBody:
			"你的{kind}正在等待 InnocenZ 管理员审批。你可以在此更新资料，其他功能审批后开放。",
		outletNoun: "门店",
		agencyNoun: "经纪公司",
		editingWhat: "正在编辑 {what}",
		postcodeExample: "例如 50450",
		roleNameAgency: "经纪公司",
		rolePrAgencyTied: "签约 PR",
	},
	ssPortal: {
		offerLeaveAgency: "离开经纪公司",
		othersNamed: "其他 - {name}",
		offerTransportationSummary: "班次接送、深夜返程与门店转场",
		offerDeliverySummary: "将服装、鞋子、道具与物资送到场地",
		offerWardrobeSummary: "礼服租借、着装要求采购与造型协调",
		offerMakeupSummary: "VIP 或发布活动前的专业妆容",
		offerVipEscortSummary: "高端桌台接待与重要客户陪同",
		offerUniformSummary: "制服处理、工牌打印与合规文件",
		offerEmergencyCoverSummary: "临时替补 PR 的寻找与派遣",
		offerTrainingSummary: "等级晋升、辅导课程与认证费用",
		offerOthersSummary: "自定义服务 —— 请在下方说明你的需求",
		offerLeaveAgencySummary: "未满一年提前离开，须提交支持工单",
		hintTransportation: "接送地点与目的地",
		hintDelivery: "配送物品与配送地址",
		hintWardrobe: "所需服装或物品、尺码与场合",
		hintMakeup: "活动、开始时间与所需妆容",
		hintVipEscort: "客户或桌台、场地与陪同时长",
		hintUniform: "制服或文件类型与数量",
		hintEmergencyCover: "门店、班次时间与所需 PR 人数",
		hintTraining: "PR 姓名与培训主题或目标等级",
		hintOthers: "自定义服务的详细说明",
		hintLeaveAgency: "原因与预计最后工作日期",
		statusPendingAdmin: "待管理员审核",
		statusAccepted: "已接受",
		statusRejected: "已拒绝",
		statusPendingAgency: "待经纪公司处理",
		statusAwaitingPr: "待 PR 处理",
		statusAwaitingOutlet: "待门店处理",
		statusAwaitingBoth: "待 PR 与门店处理",
		statusConfirmed: "已确认",
		statusDeclined: "已婉拒",
		statusPaid: "已支付",
		accept: "接受",
		out: "支出",
		inAmount: "收入 {amount}",
		orderMoneyLine: "收入 {inAmt} · 支出 {outAmt} · 由 {who} 提出",
		orderMoneyPendingLine: "收入 {inAmt} · 成本待管理员确定 · 由 {who} 提出",
		supportTicketRaisedBy: "支持工单 · 由 {who} 提出",
		acceptedAt: "已接受 {when}",
		agencyApprovedAt: "经纪公司已批准 {when}",
		tbc: "待定",
		support: "支持",
		serviceRequestTitle: "服务申请",
		bookAgencyService: "代订经纪公司服务",
		orderAgencyService: "申请经纪公司服务",
		leaveHint: "与经纪公司签约未满一年，提前离开须提交支持工单。",
		agencyBookHint: "代 PR 或门店预订 —— 系统会通知对方接受或婉拒。",
		outletOrderHint: "向经纪公司申请附加服务 —— 交通接送、配送、服装等。",
		prOrderHint: "申请附加服务 —— 管理员将审核并确认。",
		service: "服务",
		amountOutRm: "支出金额（RM）",
		defaultAmount: "默认 {amount}",
		amountInRm: "收入金额（RM） · 门店回收",
		amountInPlaceholder: "若由经纪公司承担则填 0",
		serviceTime: "服务时间",
		reason: "原因",
		notes: "备注",
		reasonPlaceholder: "提前离开的原因…",
		notesPlaceholder: "接送地址、配送物品、门店联系人…",
		enterReasonForEarlyLeave: "请填写提前离开的原因",
		bookingsNeedResponseOne: "{n} 条预约等待你回复",
		bookingsNeedResponseMany: "{n} 条预约等待你回复",
		outletBanner: "为你的场地申请经纪公司附加服务 —— 配送、紧急替班、造型等。",
		prBannerWithLeave:
			"可申请交通接送、妆发、服装等服务 —— 如需离开经纪公司，请在「服务」中选择「离开经纪公司」。",
		prBanner: "为你的班次申请交通接送、妆发、服装等服务。",
		leaveTicketSubmitted: "离职工单已于 {when} 提交",
		transferRequestSubmitted: "转会申请已于 {when} 提交",
		orderService: "申请服务",
		yourServiceOrders: "你的服务订单",
		recordCountOne: "{n} 条记录",
		recordCountMany: "{n} 条记录",
		noServiceOrders: "暂无服务订单",
		raiseSupportTicket: "提交支持工单",
		submitToAdmin: "提交给管理员",
		budget: "预算",
		budgetRm: "预算（RM）",
		remark: "备注",
		cost: "成本",
		removeJob: "移除工作",
		editJob: "编辑工作",
		enterAmount: "输入金额",
		selectVenue: "选择场地…",
		loadingVenues: "正在加载你的场地…",
		venuesLoadFailed: "无法加载你的场地 —— 请刷新页面后重试。",
		noLinkedVenues: "尚未关联场地 —— 请先关联门店再发布工作。",
		serviceType: "服务类型",
		nameYourService: "为你的服务命名",
		customServiceName: "自定义服务名称",
		queued: "排队中",
		noJobPostingsMatch: "没有符合此筛选条件的工作发布",
	},
	outletPanels: {
		hoursCount: "{n} 小时",
		tipsAmount: "小费 {amount}",
		pvEstimate: "薪资单预估 {amount}",
		baseTier: "基准",
		weekRangeTargets: "本周区间 · {range}",
		noLiveShiftTonight:
			"今晚没有进行中的班次 —— 请到日历页面查看即将到来的活动。",
		noShiftsYet: "还没有班次 —— 请用「发布职位」创建。",
		pickShiftForPanels:
			"勾选上方任一班次，即可查看该班次的 PR、人力成本与止损。",
		showShiftDetails: "查看 {event} 的详情",
		suppliedOfDemandPrs: "PR {supplied}/{demand}",
		salesAmount: "销售额 {amount}",
		savedPill: "已省 {amount}",
		awaitingAgencyRequest: "等待经纪公司 · {title} · 预计省 {amount}",
		alreadyApplied: "已生效 · {detail}",
		bestEffortIntro:
			"针对 {event} 优化 —— 在 {clock} 提前放行 PR。按实际工时结算工资并保留抽成；未使用工资的 {pct}% 计为预计节省。若经纪公司未改派，她们直接下班。",
		bestEffortSaveLine: "约省 {amount}（未使用工资 {unused} 的 {pct}%）",
		releaseNamesEarly: "提前放行 {names}",
		demandPrNeeded: "需求 · 需要 {n} 位 PR",
		suppliedOfDemand: "已配置 {supplied}/{demand}",
		slotsPosted: "已发布 {n} 个名额",
		prsOnShiftBooked: "当班 PR · 已预订 {n} 位",
		noPrsBookedYet: "尚未预订 PR —— {detail}",
		openForApplications: "开放申请中",
		noPrsBookedEnded: "未预订任何 PR —— 此班次已结束。",
		applicantsCount: "申请人 · {n}",
		commissionDrinksAndTips: "+ 酒水与小费",
		commissionDrinksOnly: "+ 酒水",
		commissionTipsOnly: "+ 小费",
		editNamed: "编辑 {name}",
		couldNotSaveTemplate: "保存失败",
		couldNotDeleteTemplate: "删除失败",
		hoursShift: "{n} 小时班次",
		shiftsAtVenueOne: "在 {outlet} 的 {n} 个班次 · {pr}",
		shiftsAtVenueMany: "在 {outlet} 的 {n} 个班次 · {pr}",
		span3Days: "3 天",
		span1Week: "1 周",
		bookingsNeedResponseOne: "有 {n} 个预订等待你回应",
		bookingsNeedResponseMany: "有 {n} 个预订等待你回应",
		newJob: "新工作",
		editJobN: "编辑第 {n} 项工作",
		addJob: "添加工作",
		addAnotherJob: "再添加一项工作",
		queuedJobs: "待提交的工作",
		jobCountOne: "{n} 项工作",
		jobCountMany: "{n} 项工作",
		postJobsForReviewEmpty: "提交工作供管理员审核",
		postJobsForReviewOne: "提交 {n} 项工作供管理员审核",
		postJobsForReviewMany: "提交 {n} 项工作供管理员审核",
		yourJobPostings: "你发布的工作",
		countOfTotal: "{n} / 共 {total}",
		noServiceOrdersMatch: "没有符合此筛选条件的增值服务订单",
		serviceOrderSubmitted: "增值服务订单已提交管理员审核",
		couldNotSubmitServiceOrder: "增值服务订单提交失败 —— 请重试",
	},
	prPortal: {
		cancellationRules: "取消班次规则",
		legendAvailable: "可接班",
		legendScheduled: "已排班",
		legendPending: "待确认",
		legendNotAvailable: "不可接班",
		tapDayToBlockHint: "点击可接班的日期即可标记为不可接班 · 再次点击可恢复",
		timetableForWeek: "班表 · {week}",
		noShiftsThisWeek: "本周暂无班次",
		deductionLoggedAt: "已记录扣款 −{amount} · {at}",
		cancelShift: "取消班次",
		cancelAndAcceptDeduction: "取消并接受扣款 −{amount}",
		assignedByAgencyNote:
			"班次只由你的经纪公司安排 —— 门店可以指名要你，但每一次派班都由经纪公司确认。取消会通知你的经纪公司。",
		reasonRequired: "原因（必填）",
		cancelReasonPlaceholder: "说明你无法出勤的原因",
		bandAnyTimeLabel: "班次开始前任意时间",
		bandAnyTimeOutcome: "免费取消 —— 你的经纪公司不收取消费用",
		bandFreeLabel: "班次开始前 {free} 小时以上",
		bandFreeOutcome: "取消或标记不可接班 —— 不扣款",
		bandShortLabel: "班次开始前 {short}–{free} 小时",
		bandLateLabel: "班次开始前不足 {short} 小时，或迟到 {min} 分钟以上",
		bandWagePctOutcome: "下一张付款单扣日薪的 {pct}%",
		cancelOnTimeHeadline: "提前通知 —— 不扣工资",
		cancelOnTimeDetail:
			"距离班次开始还有 {hours} 小时以上 · 你的经纪公司会另行安排人手。",
		cancelNoChargeDetail: "你的经纪公司不收取取消费用。",
		cancelShortNoticeHeadline: "临时通知 —— 下一张付款单扣 {amount}",
		cancelShortNoticeDetail:
			"距离班次开始不足 {free} 小时，但仍超过 {short} 小时。",
		cancelLateHeadline: "临时取消 —— 下一张付款单扣 {amount}",
		cancelLateDetailBefore:
			"距离班次开始不足 {short} 小时 · 与迟到 {min} 分钟以上适用同一规则。",
		cancelLateDetailStarted:
			"班次已开始或已结束 · 与迟到 {min} 分钟以上适用同一规则。",
		pendingVerification: "待核实",
		verifiedDayCount: "已核实 {n} 天",
		pvIssuedEverySunday: "付款单每周日出具",
		withdrawDisputeOnDay: "撤回 {day} 的争议",
		disputeAmountOnDay: "对 {day} 的{component}提出争议",
		tapAmountToDisputeHint:
			"点击任意金额即可提出争议 · 点击红色金额可撤回误报的争议。",
		weekCollapsedHint: "{week} · {total} · 已核实 {verified}/7 天",
		verifiedDays: "已核实天数",
		pvWillBeSentOn: "本周结束后，付款单将于 {day} 发出",
		runningTotal: "累计 {total}",
		weekTotal: "合计 {total}",
		reviewAndSignTotal: "查看并签署 · {total}",
		pvStatusPendingReview: "待审核",
		pvStatusSent: "待你审核",
		pvStatusSigned: "已签署",
		pvStatusPaid: "已付款",
		pvStatusDisputed: "有争议",
		attachImages: "添加图片凭证",
		removeImage: "移除图片",
		quickReason: "快捷原因",
		presetUnmatchCommission: "提成不符",
		presetMissingRecord: "记录缺失",
		presetUnmatchWages: "工资不符",
		presetRepeatedRecord: "记录重复",
		presetOthers: "其他",
		disputeDetailPlaceholder: "补充说明，供经纪公司查看…",
		disputeReason: "争议原因",
		withdrawDisputeTitle: "撤回争议？",
		disputeThisAmount: "对该金额提出争议",
		raiseDispute: "提出争议",
		withdrawExplainer: "误标了这笔金额？撤回争议后它会恢复为已核实。",
		withdrawDispute: "撤回争议",
		submitDispute: "提交争议",
		vipNight: "VIP 之夜",
		addressDistanceAway: "{address} · 距离 {distance}",
		estPayout: "预计收入",
		outletRating: "门店评分 {rating}",
		outletContact: "门店联系人",
		openDirectionsInMaps: "在地图中查看路线",
		currentWeek: "本周",
	},
	adminAudit: {
		pickerSubtitle: "选择一种用户类型以查看其活动日志。",
		chooseRole: "选择角色",
		chooseRoleHint: "打开管理员、PR、门店、经纪公司或其他角色的审计日志。",
		roleAdmin: "管理员",
		roleAdminHint: "查看平台管理员的活动。",
		rolePr: "PR",
		rolePrHint: "查看 PR 代表的活动。",
		roleOutlet: "门店",
		roleOutletHint: "查看门店用户的活动。",
		roleAgency: "经纪公司",
		roleAgencyHint: "查看经纪公司用户的活动。",
		roleOthers: "其他",
		roleOthersHint: "查看其他用户类型的活动。",
		roleAuditLogTitle: "{role} 审计日志",
		roleActivity: "{role} 活动",
		auditedActionsBy: "由 {role} 用户执行的受审计操作",
		dateFrom: "从",
		dateTo: "至",
		allActions: "全部操作",
		allTables: "全部数据表",
		colTimestamp: "时间戳",
		colUser: "用户",
		colAction: "操作",
		colTable: "数据表",
		colIpAddress: "IP 地址",
		colDetail: "详情",
		colUserAgent: "用户代理",
		viewDetail: "查看审计日志详情",
		systemActor: "系统",
		loadingLogs: "正在加载审计日志…",
		loadFailed: "加载审计日志失败",
		noLogsFound: "未找到审计日志。",
		showingEntries: "显示第 {from} - {to} 条，共 {total} 条",
		previousPage: "上一页",
		nextPage: "下一页",
		detailTitle: "审计日志详情",
		changes: "变更内容",
		colField: "字段",
		colOldValue: "旧值",
		colNewValue: "新值",
		deletedEntityData: "已删除记录数据",
		createdEntityData: "新建记录数据",
		noChangesData: "无变更数据",
	},
	webUi: {
		showPassword: "显示密码",
		hidePassword: "隐藏密码",
		toggleSidebar: "切换侧栏",
		sidebar: "侧栏",
		sidebarMobileHint: "显示移动端侧栏导航。",
		chartNoData: "暂无数据",
	},
	adminSubscription: {
		plansTitle: "套餐",
		plansHint: "管理套餐与计费周期",
		allCycles: "全部计费周期",
		filterByBillingCycle: "按计费周期筛选",
		createPlan: "新建套餐",
		colAudience: "适用对象",
		colPrice: "价格（RM）",
		colCoverage: "额度",
		colLastEdited: "最后编辑",
		loadingPlans: "正在加载套餐…",
		plansLoadFailed: "套餐加载失败",
		noPlansFound: "未找到套餐",
		editPlanNamed: "编辑 {name}",
		posSyncAddon: "POS 同步增值服务",
		showingPlans: "显示第 {from} - {to} 项，共 {total} 个套餐",
		audienceAgency: "经纪公司",
		audienceOutlet: "门店",
		editPlan: "编辑套餐",
		editPlanHint: "更新此套餐的详情。",
		createPlanHint: "为经纪公司新增一个套餐。",
		createPlanHintOutlet: "为门店新增一个套餐。",
		planName: "套餐名称",
		planNamePlaceholder: "例如 Basic、Pro、Enterprise",
		planNameRequired: "请填写套餐名称",
		priceMinimum: "价格不能小于 0",
		selectAudience: "选择适用对象",
		selectBillingCycle: "选择计费周期",
		coverageAmount: "额度数值",
		coverageUnit: "额度单位",
		coveragePeriod: "额度周期",
		periodDaily: "按天",
		shownOnPlanAs: "在套餐上显示为 {value}。",
		coverageHint: "在套餐上显示的用量档位。选填。",
		activeStatus: "启用状态",
		activeStatusHint: "将此套餐设为启用或停用。",
		toggleActiveStatus: "切换订阅套餐的启用状态",
		saveChanges: "保存更改",
	},
	adminBits: {
		selectDates: "选择日期",
		datesSelected: "已选择 {n} 个日期",
		clearDates: "清除日期",
		clearDate: "清除日期",
		clearNamed: "清除{label}",
		setAccountActiveHint: "设置账号为启用或停用。",
		setModuleActiveHint: "设置模块为启用或停用。",
		moduleKeyPlaceholder: "例如 payment_voucher",
		permCreate: "新增",
		permRead: "查看",
		permUpdate: "修改",
		permFor: "{name} {perm}",
		connectApiHint: "接入{name}接口后，此处即可显示数据。",
		connectUserApiHint: "接入{name}用户接口后，此处即可显示数据。",
		namedUsers: "{name}用户",
		setNegotiatedQuote: "设置议价金额",
		setNegotiatedQuoteHint:
			"点击「议价」的用户会以套餐申请的形式进入此处。请输入最终敲定的价格，然后处理。",
		planNamed: "套餐：{name}",
		noCurrentPlan: "暂无当前套餐",
		quotedPriceRm: "报价金额（RM）",
		quotePlaceholder: "例如 4500",
		leaveBlankNoPrice: "留空则在处理时不记录价格。",
		enterValidAmountRm: "请输入有效的非负金额（RM）",
		saveQuoteAndResolve: "保存报价并处理",
	},
	adminPr: {
		title: "PR 账户",
		subtitle:
			"拥有 PR 角色的平台用户。“经纪公司”列显示该 PR 所属的全部经纪公司。",
		searchPlaceholder: "搜索 PR…",
		searchAria: "按姓名、电子邮箱或经纪公司搜索 PR",
		legalName: "身份证姓名",
		phone: "手机号",
		agencies: "经纪公司",
		loadingPrs: "正在加载 PR 用户…",
		prsLoadFailed: "PR 用户加载失败",
		noPrsFound: "未找到 PR 用户",
		removePr: "移除 PR",
		showingPrs: "显示第 {from} - {to} 项，共 {total} 位 PR",
		allAgencies: "全部经纪公司",
		agencyFallback: "经纪公司",
		filterByAgency: "按经纪公司筛选",
		searchAgenciesPlaceholder: "搜索经纪公司…",
		searchAgenciesAria: "搜索经纪公司",
		noAgenciesFound: "未找到经纪公司",
		agenciesCount: "经纪公司（{n}）",
		showAgencyForPr: "显示该 PR 的 {n} 家经纪公司",
		showAgenciesForPr: "显示该 PR 的 {n} 家经纪公司",
		detailsTitle: "PR 详情",
		detailsSubtitle: "PR 账户资料，以及该 PR 绑定的经纪公司。",
		agencyTiedNames: "已绑定经纪公司 · {names}",
		notTiedToAnyAgency: "未绑定任何经纪公司",
		tabPersonal: "个人信息",
		tabContact: "联系方式",
		tabShowcase: "展示",
		sectionIdentity: "身份信息",
		fieldDisplayName: "显示名称",
		idType: "证件类型",
		idNumber: "证件号码",
		gender: "性别",
		race: "种族",
		dateOfBirth: "出生日期",
		nationality: "国籍",
		languages: "语言",
		joined: "加入时间",
		sectionIdDocuments: "身份证件",
		idDocumentsHint: "注册时拍摄。点击证件照片可查看原图。",
		idFront: "正面",
		idBack: "背面",
		idPhotoMissing: "未上传",
		openScan: "打开证件照片放大查看",
		zoomIn: "放大",
		zoomOut: "缩小",
		zoomReset: "重置缩放",
		sectionVerification: "认证",
		verificationStatus: "状态",
		verifyDraft: "草稿",
		verifyPending: "待审核",
		verifyVerified: "已认证",
		verifyRejected: "已拒绝",
		signatureOnFile: "已存签名",
		sectionContact: "联系方式",
		sectionAddress: "住址",
		addressHint: "该 PR 注册时填写的住址",
		addressLine1: "地址第一行",
		addressLine2: "地址第二行",
		city: "城市",
		postcode: "邮政编码",
		state: "州属",
		country: "国家",
		sectionPayout: "收款信息",
		payoutHint: "发放工资所使用的银行账户",
		bankName: "银行",
		bankAccountNo: "银行账号",
		sectionComcard: "模卡",
		comcardHint: "该 PR 模卡上显示的身材信息",
		height: "身高",
		weight: "体重",
		bust: "胸围",
		waist: "腰围",
		hip: "臀围",
		age: "年龄",
		ageYears: "{n} 岁",
		portfolioGalleryCount: "作品集相册（{n}）",
		noPortfolioPhotos: "尚未上传作品集照片。",
		portfolioPhotoAlt: "作品集照片 {n}",
		notLinkedToAnyAgency: "该 PR 未关联任何经纪公司。",
		linked: "已关联",
	},
	webShell: {
		gettingReady: "正在准备…",
		loadingLabel: "加载中",
		userFallback: "用户",
		notFoundTitle: "页面未找到",
		notFoundBody:
			"抱歉，找不到您要访问的页面。该页面可能已被移除，或网址有误。",
		backToDashboard: "返回仪表板",
		backToHome: "返回首页",
		legalEyebrow: "法律条款",
		privacyPolicyTitle: "隐私政策",
		deleteAccountTitle: "删除您的账户",
		effectiveUpdated: "生效日期 {effective} · 最后更新 {updated}",
		privacyContact: "隐私事务联系方式：",
		supportContact: "客服支持：",
		rightsReserved: "© {year} InnocenZ。版权所有。",
		companyEyebrow: "公司",
		aboutTitle: "关于 InnocenZ",
		legalTitle: "条款与法律信息",
		legalIntro:
			"以下是您创建 InnocenZ 账户时所接受的条款与声明，与注册时显示的内容完全一致。我们如何处理个人数据，请另见隐私政策。",
		legalOutletAgencyHeading: "门店与 PR 经纪公司账户",
		legalPrHeading: "PR 账户",
		relatedDocuments: "相关文件",
		contactUs: "联系我们：",
	},
	adminOrg: {
		agencyOrganizations: "PR 经纪公司机构",
		agencyOrganizationsHint:
			"点击某一行可查看经纪公司详情及其名下 PR。可搜索经纪公司或按状态筛选。",
		searchAgenciesPlaceholder: "搜索经纪公司…",
		searchAgenciesAria: "按名称搜索经纪公司",
		/** Badge beside a LINKED organisation an admin has switched off. */
		orgDeactivatedBadge: "已停用",
		orgDeactivatedHint:
			"管理员已停用该机构 — 在重新启用前，该机构人员无法登录。",
		searchOutletsPlaceholder: "搜索门店…",
		/** aria-label on the venue search box. */
		searchOutletsAria: "按名称搜索门店",
		colCode: "代码",
		failedToLoadAgencies: "加载经纪公司失败",
		noAgenciesFound: "未找到经纪公司",
		viewAgencyDetails: "查看经纪公司详情",
		ssmValue: "SSM {no}",
		showingAgencies: "显示第 {from} - {to} 项，共 {total} 家经纪公司",
		showingOutlets: "显示第 {from} - {to} 项，共 {total} 家门店",
		suspend: "暂停",
		agencyDetailsTitle: "PR 经纪公司详情",
		agencyDetailsHint: "经纪公司资料，以及其名下管理的 PR。",
		agencyCodeValue: "公司代码 {code}",
		tabBasicInfo: "基本信息",
		tabPrs: "PR",
		ownerContact: "东主 / 联系人",
		phone: "电话",
		organization: "机构资料",
		agencyName: "经纪公司名称",
		agencyCode: "公司代码",
		ssmOrgNo: "SSM / 机构编号",
		outletDetailsTitle: "门店详情",
		outletDetailsHint: "场所资料、位置与团队 —— 均由门店自行提交。",
		tabBusiness: "业务",
		tabLocation: "位置",
		tabTeam: "团队",
		businessInformation: "业务信息",
		venue: "场所",
		ssmNo: "SSM 编号",
		businessLicense: "营业执照",
		venueLocation: "场所位置",
		coordinates: "坐标",
		geoFenceRadius: "定位围栏半径",
		linkedAgencies: "已关联的经纪公司",
		linkedAgenciesHint:
			"该场所合作的经纪公司。门店在「设置」中发起关联申请，由每家经纪公司自行接受或拒绝 —— 管理员不能代为设置。",
		noAgenciesLinked:
			"尚未关联任何经纪公司。该场所须先在「设置」中关联一家并获其批准，才能发布班次。",
		noAgencyApprovedYet:
			"还没有经纪公司通过审批 —— 在此之前，该场所的每一次发布工作都会被拒绝。",
		linkWorkingWithVenue: "正在与该场所合作",
		linkAwaitingAgency: "等待经纪公司决定",
		linkDeclinedByAgency: "经纪公司已拒绝",
		linkPartnershipEnded: "曾经合作 —— 合作已结束",
		joinedOn: "加入于 {date}",
		otherMembers: "其他成员",
		teamOwnerHint: "场所东主 · 注册门店并管理设置",
		teamAgencyOwnerHint: "代理东主 · 注册代理并管理设置",
		memberPageTitle: "团队成员",
		teamMembersTitle: "团队成员",
		memberAge: "年龄",
		memberCodeLabel: "成员编号",
		memberCodePrefix: "成员编号前缀",
		memberDeactivateTitle: "停用此成员身份？",
		memberDeactivateBody:
			"其在本机构的门户角色也会一并撤销，因此重新启用时需要您指定恢复的职能。其登录账户以及所属的其他机构不受影响。",
		memberActivateTitle: "重新启用此成员身份",
		memberActivateBody:
			"原有职能已随被撤销的角色一并失效，请选择其恢复后的职能。",
		memberOwnerLevelTag: "所有者级别",
		memberOwnerLevelWarning:
			"所有者与担保人均拥有本机构的全部权限——担保人可代行所有者职权，包括向 PR 付款。仅在该机构主动要求时才可授予。此项变更会记录在您的账户名下。",
		teamTabDoorwayHint:
			"该团队的全部成员，连同搜索、筛选与完整档案，都在“团队成员”页面中。",
		teamTabOpenList: "打开此团队",
		teamMembersOneOrg: "单一机构",
		teamMembersShowAll: "显示所有机构",
		teamMembersAgencyHint:
			"所有 PR 代理的全部操作人员 — 东主、财务主管、担保人与总监。",
		teamMembersOutletHint:
			"所有门店的全部操作人员 — 东主、财务主管、运营主管、担保人与总监。",
		teamMembersLaneNote:
			"子角色属于其成员身份，因此同一个人在不同机构可以担任不同的职能。",
		teamMembersSearchPlaceholder: "搜索成员或机构…",
		teamMembersSearchAria: "按姓名、邮箱、电话或机构搜索团队成员",
		teamMembersNone: "没有符合此搜索的团队成员。",
		teamMembersShowing: "显示第 {from} - {to} 位，共 {total} 位团队成员",
		memberPageHint: "平台掌握的该成员全部资料，以及其所属的每一个机构。",
		memberNotInTeam: "该成员已不在此机构的团队中。",
		memberRoleHere: "在本机构的角色",
		memberRoleHereHint: "该成员所属的职能，以及加入时间。",
		memberSubRole: "子角色",
		membershipStatus: "成员状态",
		membershipStatusPending: "等待批准",
		membershipStatusDeclined: "已拒绝",
		membershipId: "成员记录 ID",
		memberAccount: "账户",
		memberAccountHint: "登录账户本身 — 与上方的成员身份分开。",
		memberLoginEmail: "登录邮箱",
		memberAccountStatus: "账户状态",
		memberLanguage: "语言",
		memberUserId: "用户 ID",
		memberPersonal: "个人资料",
		memberPersonalHint:
			"来自本人填写的档案。多数机构操作人员从未填写 — 邀请时只需要邮箱。",
		memberFullName: "全名",
		memberNationality: "国籍",
		memberGender: "性别",
		memberDob: "出生日期",
		memberIdType: "证件类型",
		memberIdNo: "证件号码",
		memberOrgs: "所属机构",
		memberOrgsHint: "该成员所属的每一家代理与门店，包括您当前进入的这一家。",
		memberOrgsNone: "没有任何机构成员记录。",
		memberOrgThis: "当前所在",
		memberGrants: "已授予的门户角色",
		memberGrantsHint:
			"真正的 RBAC 授权。上方的子角色由此推导，若无匹配则显示为东主。",
		memberGrantsNone: "未授予任何门户角色 — 上方的子角色只是回退值，并非授权。",
		memberLoading: "正在加载成员…",
		agencyAddress: "注册地址",
		linkedOutlets: "已关联门店",
		linkedOutletsHint: "此代理可派工的门店，以及仍在等待决定的申请。",
		noOutletsLinked: "此代理尚未关联任何门店。",
		outletsApprovedCount: "已批准 {n} 家",
		teamFinanceHint: "每周对账 · 账单签核",
		teamGuarantorHint: "代东主行事 · 东主不在时享有同等权限",
		teamDirectorHint: "仅查看 · 可浏览所有页面，不能作任何更改",
		loadingPrs: "正在加载 PR…",
		prsCount: "PR（{n}）",
		prsCountMatching: "PR（{n} 项匹配）",
		searchPrsPlaceholder: "搜索 PR…",
		searchPrsAria: "在该经纪公司名下搜索 PR",
		noPrsMatchSearch: "没有符合此搜索的 PR。",
		noPrsLinked: "该经纪公司名下还没有 PR。",
		prStatusApproved: "已批准",
		prStatusRejected: "已拒绝",
		prStatusLeavePending: "退出待审批",
		prStatusLeft: "已退出",
		profilePhotoAlt: "{name} 的资料照片",
		systemInformation: "系统信息",
		createdBy: "创建人",
		createdAt: "创建时间",
		updatedBy: "更新人",
		updatedAt: "更新时间",
		approvalStatus: "审批状态",
		awaitingFirstApproval: "注册申请已提交，等待首次审批",
		approvalPendingBody: "等待管理员审批，通过后该{entity}才会上线。",
		approvalActiveBody: "该{entity}已在平台上线。",
		approvalSuspendedBody: "该{entity}已被管理员暂停。",
		approvalInactiveBody:
			"该{entity}已停用 —— 其账号在管理员重新启用前无法登录。",
		activate: "启用",
		setInactive: "停用",
		setInactiveBody:
			"该{entity}下的所有账号将立即登出，并在管理员点击「启用」前无法登录。",
		confirmSetInactive: "是，停用",
		accountActiveBody: "该账号可以登录。",
		accountInactiveBody: "该账号在管理员启用前无法登录。",
		accountBlockedBody: "该账号已被封锁，无法登录。",
		entityAgency: "经纪公司",
		entityOutlet: "门店",
	},
	libTiers: {
		drinksTipsPct: "酒水 {drinks}% · 小费 {tips}%",
		targetSales: "目标 RM {amount}",
		commissionShort: "抽成",
	},
	webLib: {
		passwordResetFailed: "无法重置密码",
		displayNameUpdateFailed: "显示名称更新失败",
		notSignedIn: "尚未登录",
		sessionExpired: "登录已过期",
	},
	libShift: {
		tonightsShift: "今晚的班次",
		outletRequestedPendingApproval: "门店已指名要你 · 等待经纪公司与 PR 确认",
		agencyAssignedBy: "经纪公司派班 · {agency}",
		agencyAssigned: "经纪公司派班",
		estShiftPayPerShift: "班次工资 {pay} · 每班 {rate}",
		eventAgencyAssignment: "经纪公司派班 —— 可在班表中查看",
		swapMoveToOutlet: "调往 {outlet} —— {note}",
		swapRequestFromAgency: "经纪公司换班申请",
		outletMustConfirmSlot: "{outlet} 需在其排班表上确认你的班次",
		swapAwaitingOutlet: "换班处理中 —— 等待门店确认",
		scheduledOnAgencyRoster: "已列入经纪公司排班表",
		outletConfirmedOnBookings: "{outlet} 已在其预订班表上确认你",
		agencyProposedNotConfirmed: "你的经纪公司已提出此班次 —— 门店尚未确认",
		awaitingAgency: "等待经纪公司",
		outletSwap: "换店",
		enRoute: "在途",
		outletRequestedAgencyConfirmed: "{outlet} 指名要你 —— 你的经纪公司已确认",
		agencyAssignedCancelPolicy:
			"你的经纪公司已为你派班 —— 如需取消，请按经纪公司规定办理",
		agencyAssignedOnYourRoster: "经纪公司已在你的班表上安排此班次",
		liveShiftFromOutletCheckIn: "来自门店签到表的实时班次",
		agencyRoster: "经纪公司排班表",
		weekdaySun: "周日",
		weekdayMon: "周一",
		weekdayTue: "周二",
		weekdayWed: "周三",
		weekdayThu: "周四",
		weekdayFri: "周五",
		weekdaySat: "周六",
	},
	libDemo: {
		receiptKeyedAt: "手动录入 {when}",
		receiptScannedAt: "扫描上传 {when}",
		receiptOnShift: "当班中",
		receiptInPv: "已入付款单",
		receiptPaid: "已付款",
		receiptDisputed: "有争议",
		receiptPending: "待处理",
		addJobDetails: "填写工作详情…",
		cutLossReleasedEarly: "{n} 人提前放行",
		cutLossDemandCut: "削减 {n} 个名额",
		cutLossTargetPct: "目标 {pct}%",
		planDayLimitReached: "{plan} 套餐 · {date} 已达每日 {max} 位 PR 上限",
		planDayHeadcountAvailable:
			"{plan} 套餐 · 每日 {band} 位 PR · {date} 可用人数 {remaining}/{max}",
		ratingNotePlaceholder1: "严重问题 —— 迟到、态度、客人投诉或影响现场…",
		ratingNotePlaceholder2: "低于标准 —— 酒水、加单、着装要求或桌台互动…",
		ratingNotePlaceholder3: "表现合格 —— 给下次排班留一条改进建议…",
		ratingNotePlaceholder4: "表现良好 —— 下次怎样才能拿到 5 星？",
		ratingNotePlaceholder5: "亮眼表现 —— VIP 加单、开瓶、团队配合或现场气氛…",
	},
	chooseOrg: {
		adminConsoleGroup: "INNOCENZ",
		adminConsoleName: "管理后台",
		adminConsoleHint: "平台管理 —— 不属于任何机构",
		title: "选择您的机构",
		body: "您隶属于多个机构。门户将按您选择的机构打开，并仅显示该机构的人员、班次与款项。",
		agencies: "经纪公司",
		outlets: "门店",
		memberId: "会员编号",
		membershipInactive: "您已被移出该组织",
		membershipPending: "等待该组织审批",
		orgInactive: "该组织已停用",
		unavailable: "不可用",
		noLongerAvailable: "已不可用",
		noLongerAvailableHint:
			"请联系 InnocenZ 管理员恢复访问权限。您的其他组织不受影响。",
		loading: "正在加载您的机构…",
		failed: "无法加载您的机构",
		retry: "重试",
		switchHint: "如需前往其他机构，请退出后重新登录。",
	},
	invitePages: {
		joinTheTeam: "加入团队",
		acceptToGetStarted: "接受邀请即可开始使用。",
		missingToken: "此邀请链接缺少令牌。请从邮件中打开该链接。",
		checkingInvitation: "正在核对邀请…",
		inviteUnavailable: "邀请不可用",
		notFound: "未找到该邀请",
		notFoundAskOwner:
			"未找到该邀请，或该邀请已被使用 —— 请联系东主重新发送邀请",
		notFoundOrUsed: "未找到该邀请，或该邀请已被使用。",
		couldNotAccept: "接受邀请失败",
		youJoined: "您已加入{org}",
		theTeam: "该团队",
		accountReadySignIn: "您的账号已就绪。请登录以打开{portal}。",
		organisation: "该机构",
		goToSignIn: "前往登录",
		invitedToJoin: "您受邀以{role}的身份加入{org}。",
		inviteExpired: "该邀请已过期。请联系东主重新发送邀请。",
		membershipAlreadyActive: "该成员身份已生效，您现在即可登录。",
		setUpAccountHint: "请设置账号以接受邀请。如有需要，可以修改邮箱。",
		name: "姓名",
		email: "邮箱",
		phone: "手机号",
		optional: "（选填）",
		password: "密码",
		confirmPassword: "确认密码",
		enterYourName: "请输入您的姓名",
		enterYourEmail: "请输入您的邮箱",
		passwordsDoNotMatch: "两次输入的密码不一致",
		creatingAccount: "正在创建账号…",
		createAccountAndJoin: "创建账号并加入",
		linkNeedsPortal: "此链接需要{portal}权限",
		noPortalTitle: "您无法访问此网页门户",
		signedInAs: "登录账号：",
		thisAccount: "当前账号",
		wrongPortalBody:
			"该账号没有{portal}的访问权限。您的角色没有变化 —— 此浏览器只是登录了另一个账号。",
		linkYouOpened: "您打开的链接：",
		wrongPortalHint:
			"请退出登录，改用{portal}的账号登录后再打开此链接。链接无法在浏览器之间传递登录状态 —— 否则任何拿到该链接的人都会以您的身份登录。",
		noPortalBody:
			"您的账号角色在 InnocenZ 上暂时没有网页门户。如果您认为这是误判，请联系客服。",
		waitingTitle: "等待审批",
		removedTitle: "您的访问权限已被取消",
		removedBody:
			"{org} 已将您移出团队，因此该门户已对您关闭。您的账号本身正常，其他机构仍可邀请您加入。",
		removedHint: "如果您认为这是误操作，请直接联系 {org}，恢复权限由他们决定。",
		waitingBody:
			"{org} 已收到您以「{role}」加入团队的申请。通过后重新登录即可，无需其他操作。",
		waitingHint:
			"审批由该机构决定，最终职位也由他们设定。如长时间未处理，请直接联系他们。",
		signOutSwitchAccount: "退出登录并切换账号",
		backToLogin: "返回登录页",
		checkingSession: "正在检查您的账号…",
		acceptAsHint: "您当前以 {email} 登录。接受邀请即可加入该团队。",
		acceptInvitation: "接受邀请",
		accepting: "正在加入…",
		signInToAccept: "登录以接受",
		signInToAcceptHint:
			"此邀请发送至 {email}。请使用该账号登录以接受 —— 邀请仅发送给已存在的账号。",
		signedInAsOther:
			"您当前以 {current} 登录，但此邀请发送至 {invited}。请退出并以 {invited} 登录后接受。",
	},
	authPages: {
		emailLabel: "电子邮箱",
		emailInvalid: "请输入有效的电子邮箱地址",
		passwordLabel: "密码",
		passwordPlaceholder: "请输入密码",
		passwordRequired: "密码不能为空",
		rightsReserved: "版权所有。",
		backToSignIn: "返回登录",
		loginAsideDescription:
			"面向夜生活行业的劳动力运营平台。在同一个安全门户中管理排班、追踪班次并发放薪资。",
		loginHeadingLine1: "登录您的",
		loginHeadingAccent: "门户",
		loginSubheading: "请输入您的登录信息以继续。",
		loginFormLabel: "登录表单",
		forgotPasswordLink: "忘记密码？",
		signIn: "登录",
		signingIn: "登录中…",
		needAccount: "还没有账户？",
		signUpCta: "注册为门店或 PR 经纪公司",
		needHelp: "需要帮助？",
		contactSupport: "联系客服支持",
		errorNetwork: "服务器内部错误。",
		errorInvalidCredentials: "邮箱或密码有误，请重试。",
		errorUnexpected: "发生意外错误，请重试。",
		errorWrongEmailOrPassword: "邮箱或密码错误",
		errorWrongPhoneOrPassword: "手机号码或密码错误",
		errorAccountInactive: "该账户已停用。",
		errorAccountNotFoundEmail: "找不到该账户——请注册为门店或 PR 经纪公司",
		errorAccountNotFoundPhone: "找不到该账户——请先注册",
		errorWrongPassword: "密码错误",
		forgotHeading: "忘记您的",
		forgotHeadingAccent: "密码？",
		forgotSubheading:
			"请输入您账户绑定的邮箱或手机号，我们会通过 WhatsApp、短信和邮件向您发送验证码。",
		identifierLabel: "邮箱或手机号",
		identifierInvalid: "请输入您账户绑定的邮箱地址或手机号",
		forgotFormLabel: "忘记密码表单",
		sendCode: "发送验证码",
		sending: "发送中…",
		codeStepHeading: "输入您的",
		codeStepAccent: "验证码",
		codeStepSubheading:
			"如果该账户存在，我们已通过 WhatsApp、短信和邮件发送验证码。",
		codeRequestedFor: "已为 {email} 申请验证码。",
		codeExpiryHint:
			"验证码 {minutes} 分钟内有效。没有收到？请查看 WhatsApp、短信以及邮件的垃圾邮件文件夹，并确认这是您账户绑定的邮箱或手机号。",
		codeLabel: "6 位验证码",
		codeFormLabel: "验证码重置密码表单",
		updatePassword: "更新密码",
		resendCode: "重新发送验证码",
		codeUsedUp: "该验证码已使用，无法再次使用。",
		useDifferentIdentifier: "换一个邮箱或手机号",
		rememberedIt: "想起密码了？",
		resetHeading: "设置新",
		resetHeadingAccent: "密码",
		resetSubheading: "请设置一个此账户未使用过的密码。",
		resetFormLabel: "重置密码表单",
		saveNewPassword: "保存新密码",
		passwordMinLength: "新密码至少需要 {min} 个字符",
		passwordsDoNotMatch: "两次输入的密码不一致",
		resetFailed: "无法重置密码，请重试。",
		linkIncompleteHeading: "该链接",
		linkIncompleteAccent: "不完整",
		linkIncompleteSubheading: "该重置链接缺少令牌。",
		linkIncompleteHint: "请直接从邮件中打开链接，或改用验证码重置。",
		requestNewLink: "使用验证码重置",
		passwordUpdatedHeading: "密码",
		passwordUpdatedAccent: "已更新",
		passwordUpdatedSubheading: "现在可以使用新密码登录了。",
		resetLinkUsedUp: "该重置链接已被使用，无法再次使用。",
		goToSignIn: "前往登录",
	},
	authCodes: {
		channelWhatsapp: "WhatsApp",
		channelSms: "短信",
		channelEmail: "邮件",
		channelJoin: "和",
		deliveryLead: "验证码已{segments}。",
		deliverySegment: "通过{channels}发送至 {target}",
		deliverySegmentJoin: "，并",
		deliveryLogged: "开发模式 —— 验证码只写入了服务器日志，并未实际发送。",
		deliveryFailed: "无法通过{channels}发送。",
		deliveryNone: "没有任何渠道确认已发送验证码 —— 请稍候，再点击重新发送。",
		codeSendFailed: "无法发送验证码 —— 请稍后再试",
		codeCheckFailed: "无法核对该验证码 —— 请重试",
		codeRequired: "请输入 6 位验证码",
		codeResent: "新的验证码已发送",
		verifying: "核对中…",
		passwordMaxLength: "新密码不能超过 {max} 个字符",
		signInAgainTitle: "修改已保存 —— 请重新登录",
		signInAgainBody: "为了您的账户安全，本次登录已结束。请重新登录后继续。",
		signInAgainAction: "重新登录",
		changedPassword: "您的密码已修改。",
		changedEmail: "您的邮箱已修改。",
		changedPhone: "您的手机号已修改。",
		newEmailTitle: "验证新邮箱",
		newPhoneTitle: "验证新手机号",
		newEmailHint: "请输入发送到新邮箱的验证码。",
		newPhoneHint: "请输入发送到新号码的验证码。",
		emailStepsHint:
			"请先输入当前密码，再输入我们发送到新邮箱的验证码。我们不会向您当前的邮箱发送任何内容。",
		phoneStepsHint:
			"请先输入当前密码，再输入我们通过 WhatsApp 和短信发送到新号码的验证码。我们不会向您当前的号码发送任何内容。",
		passwordStepsHint:
			"请输入当前密码并设置新密码。我们随后会通过 WhatsApp、短信和邮件向您发送同一个验证码 —— 输入后即可完成修改。",
		passwordCodeTitle: "确认新密码",
		passwordCodeHint:
			"请输入我们发送给您的验证码。验证码通过后，新密码即生效。",
		pendingInvitesWarning:
			"有 {n} 个待处理的邀请发送到了您当前的邮箱。这些邀请仍绑定该地址 —— 请在修改前先接受，或请对方重新邀请。",
		emailUpdateFailed: "无法更新您的邮箱",
		phoneUpdateFailed: "无法更新您的手机号",

		serverCouldNotSend: "无法发送验证码 —— 请稍后再试",
		serverInvalidCode: "验证码不正确",
		serverWaitSeconds: "请等待 {n} 秒后再重新获取验证码",
		serverForgotNeutral:
			"如果该账户存在，我们已通过 WhatsApp、短信和邮件发送验证码。",
		serverCodeExpired: "验证码已过期 —— 请重新获取",
		serverPasswordResetDone: "密码已更新 —— 请使用新密码登录",
		serverUseForgotPassword: "请在登录页面使用「忘记密码」",
		serverAlreadyYourEmail: "这已经是您的邮箱",
		serverAlreadyYourPhone: "这已经是您的手机号",
		serverEmailTaken: "该邮箱已被其他账户使用",
		serverPhoneTaken: "该手机号已被其他账户使用",
		serverNoContactChannel: "您的账户没有可接收验证码的手机号或邮箱",
		serverAddContactFirst: "修改密码前，请先为账户添加手机号或邮箱",
		serverCodeSent: "验证码已发送",
		serverCodeAlreadyUsed: "该验证码已被使用",
		serverEmailUpdated: "邮箱已更新",
		serverPhoneUpdated: "手机号已更新",
		serverSetPasswordFirst: "修改登录邮箱或手机号前，请先设置密码",
		serverNewPasswordMustDiffer: "新密码必须与当前密码不同",
		serverCurrentPasswordWrong: "当前密码不正确",
		serverPasswordUpdated: "密码已更新",
		serverChangeEmailInSecurity: "请在安全设置中修改邮箱",
		serverChangePhoneInSecurity: "请在安全设置中修改手机号",
		serverOnlyPrChangesSignIn: "只有 PR 本人可以修改其登录邮箱或手机号",
		serverTooManyAttempts: "尝试次数过多 —— 请重新获取验证码",
		serverLockedOutMinute: "密码错误次数过多。请在 {n} 分钟后再试。",
		serverLockedOutMinutes: "密码错误次数过多。请在 {n} 分钟后再试。",
		limiterResetRequests: "密码重置请求过多，请稍后再试。",
		limiterAttemptsWait: "尝试次数过多，请等待几分钟后再试。",
		limiterCodesRequested: "请求验证码的次数过多，请稍后再试。",
		limiterAttempts: "尝试次数过多，请稍后再试。",
		limiterPasswordChange: "修改密码的尝试次数过多，请稍后再试。",
		serverCouldNotSendCode: "无法发送验证码",
		serverCannotChangePasswordHere: "此账户无法在这里修改密码",
		serverInternalError: "服务器出错 —— 请稍后再试",
		serverValidationFailed: "提交的内容有误 —— 请检查后重试",
		serverEnterEmailOrPhone: "请输入您的邮箱或手机号",
		serverEnterValidEmail: "请输入有效的邮箱地址",
		serverEnterValidPhone: "请输入有效的手机号",
		serverEnterSixDigitCode: "请输入 6 位验证码",
		serverEnterNewContact: "请输入新的邮箱或手机号",
		serverCurrentPasswordRequired: "请输入当前密码",
		serverPasswordMinLength: "密码至少需要 {min} 个字符",
		serverPasswordMaxLength: "密码不能超过 {max} 个字符",
		forgotCodeRejected:
			"验证码无效 —— 可能输入有误或已过期。请检查，或重新获取验证码。",
	},
	dates: {
		weekdaySun: "周日",
		weekdayMon: "周一",
		weekdayTue: "周二",
		weekdayWed: "周三",
		weekdayThu: "周四",
		weekdayFri: "周五",
		weekdaySat: "周六",
		monShortJan: "1月",
		monShortFeb: "2月",
		monShortMar: "3月",
		monShortApr: "4月",
		monShortMay: "5月",
		monShortJun: "6月",
		monShortJul: "7月",
		monShortAug: "8月",
		monShortSep: "9月",
		monShortOct: "10月",
		monShortNov: "11月",
		monShortDec: "12月",
		monLongJanuary: "1月",
		monLongFebruary: "2月",
		monLongMarch: "3月",
		monLongApril: "4月",
		monLongMay: "5月",
		monLongJune: "6月",
		monLongJuly: "7月",
		monLongAugust: "8月",
		monLongSeptember: "9月",
		monLongOctober: "10月",
		monLongNovember: "11月",
		monLongDecember: "12月",
	},
	sectionHelp: {
		ariaLabel: "这个区块是做什么的？",
		prSwapRequests:
			"PR 在这里申请与其他 PR 调换班次。请逐一查看并批准或拒绝，确保排班有人。",
		shifts:
			"按场所和日期列出 PR 已排的所有班次。在这里为空缺安排 PR，并跟进出勤。",
		paymentVouchers:
			"每位 PR 的每周付款单，根据其实际上过的班次生成。请在 PR 收款前在这里核对并签署。",
		approvals:
			"所有等待本代理回复的事项，每类申请一个标签页。打开标签页即可查看需要决定的事项。",
		requests: "您所选标签页中的申请。点开一项查看详情，然后批准或拒绝。",
	},
};

export const translations: Record<"en" | "zh", PortalTranslations> = {
	en,
	zh,
};
