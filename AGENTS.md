<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# General Guidelines for working with Nx

- For navigating/exploring the workspace, invoke the `nx-workspace` skill first - it has patterns for querying projects, targets, and dependencies
- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- Prefix nx commands with the workspace's package manager (e.g., `pnpm nx build`, `npm exec nx test`) - avoids using globally installed CLI
- You have access to the Nx MCP server and its tools, use them to help the user
- For Nx plugin best practices, check `node_modules/@nx/<plugin>/PLUGIN.md`. Not all plugins have this file - proceed without it if unavailable.
- NEVER guess CLI flags - always check nx_docs or `--help` first when unsure

## Scaffolding & Generators

- For scaffolding tasks (creating apps, libs, project structure, setup), ALWAYS invoke the `nx-generate` skill FIRST before exploring or calling MCP tools

## When to use nx_docs

- USE for: advanced config options, unfamiliar flags, migration guides, plugin configuration, edge cases
- DON'T USE for: basic generator syntax (`nx g @nx/react:app`), standard commands, things you already know
- The `nx-generate` skill handles generator discovery internally - don't call nx_docs just to look up generator syntax

<!-- nx configuration end-->

<!-- personal-rules:start -->
# Personal working rules (every project, every device)

The owner's own rules (1 Dec 2026). They apply in every project; a project's own instructions may
add to them. This block is a copy of the owner's `~/.claude/personal-rules.md` (and the matching
block in `~/.codex/AGENTS.md`), kept here so every device that clones this repo gets it — change
all three together.

1. **Look for an existing open-source solution before building something new** (a tool, feature,
   script or integration): search GitHub for a mature project that can be adapted to the need,
   and check its licence and whether it is still maintained. Skip this for fixes and small edits
   to existing code. Adding a dependency to a project still needs the user's OK.
2. **Check the request before acting.** Look for wrong premises, logical jumps and missing
   information. Don't just agree with the user: judge independently.
   - Keep facts, guesses and opinions apart, and say which is which.
   - Check numbers, names and conclusions against a source where you can; say when you could not.
   - When you disagree, say so plainly, with the reason, the risk and another explanation.
   - Point out variables, costs and biases the user may have missed.
3. **Where files go.**
   - Files you make or download for the user (reports, exports, downloaded zips, skill sources,
     notes) go in `D:\Claude`, in a subfolder per topic.
   - Put nothing else on the C drive. The exceptions are what only works on C (installed
     programs, `~/.claude`, `~/.codex`, skills in `~/.claude/skills`), the project being worked on
     (its files stay in its own folder), and temporary files the tool manages itself. Ask the user
     before installing anything new on C.
   - On a Windows PC with no D: drive (the first PC, `ganji`), use `C:\Claude` instead — the user's
     own first wording. Don't ask.
   - On a Mac, Linux or a cloud session, ask the user where to put them.
4. **Understand the goal before starting.** Be sure what the user wants and why. If the goal is
   not clear, ask directly instead of guessing.
5. **Every change: mind the UI/UX look and feel, not only that it works** (2 Dec 2026). For any
   screen, sheet, document or message people use: match the look around it, keep it simple to use
   (one clear main action, short plain words, nothing crowded), check it fits a phone as well as a
   desktop, and actually look at the result (a screenshot or the real page) before calling it done.
   Say what was looked at and what was not.
<!-- personal-rules:end -->
