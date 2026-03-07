# AGENTS.md

This repository is structured for coding-agent execution. Use the repository as the source of
truth and avoid relying on unstated assumptions.

## Project goal

`mymind` is a Next.js sandbox for testing Symphony-style issue execution, validation, and review
handoff. Favor small, traceable changes that keep the workflow easy to inspect.

## First reads

1. `README.md`
2. `WORKFLOW.md`
3. `.github/pull_request_template.md`
4. `.codex/skills/*` as needed

## Environment and commands

- Install dependencies: `npm install`
- Run the app: `npm run dev`
- Full quality gate: `npm run check`
- Individual gates:
  - `npm run lint`
  - `npm run typecheck`
  - `npm run test`
  - `npm run build`

## Working rules

- Keep changes narrowly scoped to the issue.
- Reproduce or inspect current behavior before editing code.
- Update or add tests for behavior changes.
- Run the smallest relevant validation while iterating, then run `npm run check` before handoff.
- Do not change workflow files, CI, or skills unless the issue requires it.
- Record assumptions and blockers explicitly in the workpad or PR body.

## Architecture notes

- `app/` contains the Next.js App Router UI.
- Global styling lives in `app/globals.css`.
- Tests live next to the code they cover.
- Root config files define lint, typecheck, test, and build behavior.

## Skills

The following Symphony-compatible skills are included under `.codex/skills/`:

- `commit`
- `debug`
- `land`
- `linear`
- `pull`
- `push`

Use them when the task clearly matches the skill description.

