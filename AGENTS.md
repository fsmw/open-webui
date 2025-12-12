# Repository AGENTS guidelines

## Quick commands
- Install deps (root or per-package): `bun install`
- Run opencode dev: `cd packages/opencode && bun dev`
- Build desktop app: `cd packages/desktop && bun run build`
- Typecheck: `cd <package> && bun run typecheck`
- Run all tests: `bun test` (run from package dir)
- Run a single test file: `bun test <path/to/test-file>` (e.g. `bun test packages/opencode/test/tool/tool.test.ts`)

## Code style (summary)
- Runtime: Bun + TypeScript (ESM). Use `import`/`export` exclusively.
- Imports: prefer relative imports for local modules; `@/` alias is used in `packages/desktop`.
- Formatting: follow Prettier config (120 cols); run `bun run format` where available.
- Types: prefer explicit `interface`/`type`, avoid `any`; validate runtime inputs with Zod schemas.
- Naming: `camelCase` for vars/funcs, `PascalCase` for components/classes, `snake_case` for filenames in desktop package.
- Error handling: validate inputs early, return Result-like objects where appropriate, avoid uncaught throws at top-level tool boundaries; log via `Log.create` pattern.
- Tests: keep unit tests small and deterministic; mock external IO; run single-file tests via `bun test <file>`.

## Cursor / Copilot rules
- This repo references `.cursorrules` and `.cursor/rules/` in templates; check for these files before making agentic changes.
- No `.github/copilot-instructions.md` was found in the repository root.

## Notes
- Check package-specific agent docs: `opencode/packages/opencode/AGENTS.md` and `opencode/packages/desktop/AGENTS.md`.
- Copilot/agent guidance: see `opencode/packages/opencode/src/session/prompt/copilot-gpt-5.txt` for agent behavior guidance.
