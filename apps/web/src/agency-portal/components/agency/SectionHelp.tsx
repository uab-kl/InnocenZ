import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@agency-portal/components/ui/popover";
import { CircleHelp } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { usePortalLocale } from "@/lib/portal-i18n/context";

/** Delay before a mouse-hover popover closes, so the pointer can reach the panel. */
const HOVER_CLOSE_MS = 150;

/**
 * The small (?) beside a section title. A tap (phone) or click toggles a short
 * explanation and a tap outside closes it; a real mouse hovering over it opens
 * it too. Hover is limited to `pointerType === "mouse"` so a phone tap does not
 * open-then-instantly-close. Pass the sentence from `t.sectionHelp.*` so it
 * follows the EN / 中文 switch.
 */
export function SectionHelp({ text }: { text: string }) {
	const { t } = usePortalLocale();
	const [open, setOpen] = useState(false);
	const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
	/** True while the panel is open only because the mouse is over it. */
	const openedByHover = useRef(false);

	const cancelClose = () => {
		if (closeTimer.current) {
			clearTimeout(closeTimer.current);
			closeTimer.current = null;
		}
	};

	// Clear a pending hover close when the (?) unmounts.
	useEffect(
		() => () => {
			if (closeTimer.current) clearTimeout(closeTimer.current);
		},
		[],
	);

	const handleOpenChange = (next: boolean) => {
		cancelClose();
		openedByHover.current = false;
		setOpen(next);
	};

	const onPointerEnter = (e: PointerEvent) => {
		if (e.pointerType !== "mouse") return;
		cancelClose();
		if (!open) {
			openedByHover.current = true;
			setOpen(true);
		}
	};

	const onPointerLeave = (e: PointerEvent) => {
		if (e.pointerType !== "mouse" || !openedByHover.current) return;
		cancelClose();
		closeTimer.current = setTimeout(() => {
			openedByHover.current = false;
			setOpen(false);
		}, HOVER_CLOSE_MS);
	};

	return (
		<Popover open={open} onOpenChange={handleOpenChange}>
			<PopoverTrigger asChild>
				<button
					type="button"
					aria-label={t.sectionHelp.ariaLabel}
					className="inline-flex shrink-0 items-center justify-center rounded-full p-0.5 align-middle text-[var(--iz-muted)] hover:text-[var(--iz-title)]"
					onPointerEnter={onPointerEnter}
					onPointerLeave={onPointerLeave}
					onClick={(e) => {
						// Never let the press reach a surrounding header or row.
						e.stopPropagation();
						// A mouse click while hover already opened it keeps it open
						// (pinned until a click outside or a second click), instead of
						// Radix's toggle closing it straight away.
						if (openedByHover.current) {
							e.preventDefault();
							cancelClose();
							openedByHover.current = false;
						}
					}}
				>
					<CircleHelp className="h-3.5 w-3.5" aria-hidden />
				</button>
			</PopoverTrigger>
			<PopoverContent
				side="bottom"
				align="start"
				className="w-64 normal-case tracking-normal"
				onPointerEnter={onPointerEnter}
				onPointerLeave={onPointerLeave}
			>
				<p className="iz-sm">{text}</p>
			</PopoverContent>
		</Popover>
	);
}
