---
name: typography-is-enforced-by-a-check
description: "STANDING RULE (owner, 8 Sep 2026) — run `pnpm check:type` on portal work; it is a ratchet over 1,004 known raw values, never re-baseline to hide a new breach"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 56e815c6-b57f-4a32-9edf-e106a56c93b6
  modified: 2026-11-17T03:12:23.680Z
---

Portal typography is enforced by a script, not by good intentions. Run it on any change touching
`apps/web/src/agency-portal/`, `routes/agency/` or `routes/outlet/`:

```bash
pnpm check:type          # fails on any NEW breach
pnpm check:type:update   # bank an improvement into the baseline
```

**Why:** the owner asked on 8 Sep 2026 that "the Font used and Font Styling and font size are
enforced for every new thing added into the code". A written rule already existed and had not held —
the portals reached 27 different font sizes and a `Sora` that was never loaded in any import, with
243 rules silently rendering Arial beside real Manrope. A rule nothing runs is a rule that erodes.

**How to apply.** `tools/scripts/check-portal-typography.mjs` checks four things: a `font-family`
that is not `var(--iz-font)`; a `font-size` that is not a `--iz-fs-*` step; a Tailwind class that
NAMES a font (`font-sora` / `font-manrope` / `font-display` / `font-mono`); and an arbitrary
`text-[13px]` **including its `!text-[13px]` twin** — a different class, and how 163 call sites once
escaped the ladder unseen.

⚠️ **It is a RATCHET, not a zero.** The 7 Sep pass put every RENDERED element on the ladder using
override layers, so the source still holds **1,004** raw values the cascade normalises. Those are
frozen per file+rule in `tools/scripts/portal-typography-baseline.json` (shape:
`{"<file>::<rule-id>": <count>}`), and the check fails only when a count GROWS. **Never re-baseline
to make a new breach go away** — `--update` is for banking a fix. A genuine exception goes in
`EXCEPT[]` in the script *with its reason* (today: the `.iz-pv-doc` printed voucher, and
container-query sizes), never by disabling the check.

⚠️ It reads the SOURCE, so it does not replace measuring the rendered page — the 7 Sep bugs were all
found with `getComputedStyle` in a live browser. See [[portal-clickthrough-30jul]] and
[[absent-evidence-is-about-the-instrument]].

**STANDING (owner, 17 Nov 2026): "no too much suddenly big and small on font size" · "for the website
all roles must follow the same font size."** The owner reads size JUMPS, not token names. ONE ladder for
every role on the website, measured on the rendered page: **16 · 20 · 24** in admin, agency AND outlet
(body 16, section titles 20, page titles 24). Admin's small step was 14 until the same day; now 16.
The check now scans admin too and RUNS IN CI (both added 17 Nov — before that it saw only
agency/outlet and ran only when someone remembered, which is how admin drifted to SEVEN sizes).
Rendered strays the check cannot see (several competing rules, `!important`) are settled in ONE block
at the end of `approved-portal-design.css` (portals) and one `@layer utilities` rule in
`admin-design.css` (admin, named sizes included). Measure with
`getComputedStyle` over every visible text element and list any size off the ladder — that is how
the 17 Nov strays were found (a `22px !important` link, one label sized by SEVEN rules, a time line
at `0.875em` of a 12px cell). Count badges inside small pills are the one accepted exception.
