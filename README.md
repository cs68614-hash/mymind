# mymind

`mymind` is a small Next.js repository prepared for testing the Symphony workflow and the broader
`harness engineering` approach.

## What is included

- A minimal Next.js App Router application
- Strict TypeScript, ESLint, Vitest, and a single `npm run check` quality gate
- Repository-local agent instructions in `AGENTS.md`
- A Symphony-style `WORKFLOW.md`
- Reusable repo-local skills under `.codex/skills`
- GitHub PR template and CI workflow

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Quality gates

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run check
```

## Symphony setup

Before you run Symphony against this repository, customize `WORKFLOW.md`:

- Set `tracker.project_slug` to your Linear project slug
- Set `hooks.after_create` to clone your own Git remote if needed
- Adjust validation commands and workflow states for your team
- Ensure `LINEAR_API_KEY` and `codex` app-server access are available in the runtime environment

## Suggested test flow

1. Create a Linear issue for a small UI or testing change.
2. Point Symphony at this repository's `WORKFLOW.md`.
3. Let Symphony create an isolated workspace and run Codex.
4. Review the resulting workpad updates, validation output, PR draft, and state transitions.

