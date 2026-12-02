# AGENTS.md

Guidance for AI coding agents in this repo — Claude Code, Cursor, and any tool that reads `AGENTS.md`.

## Output

- Terse: no filler, no pleasantries, fragments OK. Code, commits, PRs, security warnings in normal prose.
- Final answer ≤ 5 bullets, ≤ 80 words: outcome, blocker, next action. Details, evidence, file lists only on request.
- No progress narration while working.
- Subagents report ≤ 5 bullets; the main agent compresses, never relays their reports verbatim.

Topic rules live in `.claude/rules/`: `testing.md`, `e2e.md`, `git-workflow.md`, `documentation.md`, `issues.md`.

Using the emulator/simulator dev build (pick a free device, Android preferred, never reload):
@.claude/docs/device-dev-build.md

## Agent setup

- MCP servers live in `.mcp.json` (Claude Code) / `.cursor/mcp.json` (Cursor) — kept in sync by
  `scripts/sync-cursor.mjs` on pre-commit. Edit `.mcp.json`; Cursor copy is regenerated.
- Skills live only in `.claude/skills/`; Cursor reads them natively (no copy).
- The `github` server needs a personal token — export `GITHUB_MCP_PAT` (a GitHub PAT) in your shell env. Never commit
  it; the config references `${GITHUB_MCP_PAT}`.

## Non-Obvious Architecture Rules

- **No `useCallback`, `useMemo`, `React.memo`** — React Compiler handles memoization automatically
- **DB access**: never call `RecipeDatabase.getInstance()` in components — use focused hooks (`useRecipes`,
  `useIngredients`, `useTags`, `useMenu`, `useShopping`, `useImportHistory`)
- **Path aliases**: always use `@components/*`, `@utils/*`, `@hooks/*`, `@screens/*`, `@context/*`, etc. — never
  relative imports across feature boundaries
- **State**: React Context + hooks only — no Redux

## Code Conventions

- TypeScript strict mode
- React Native Paper components preferred
- No comments unless the *why* is non-obvious — code self-documents via names
- TSDoc for exported functions/types in new files (`pnpm run docs:build` to verify)
