---
tracker:
  kind: linear
  project_slug: "replace-with-your-linear-project-slug"
  active_states:
    - Todo
    - In Progress
    - Merging
    - Rework
  terminal_states:
    - Closed
    - Cancelled
    - Canceled
    - Duplicate
    - Done
polling:
  interval_ms: 5000
workspace:
  root: ~/code/mymind-workspaces
hooks:
  after_create: |
    git clone --depth 1 git@github.com:YOUR_GITHUB_ORG_OR_USER/mymind.git .
    npm install
agent:
  max_concurrent_agents: 4
  max_turns: 12
codex:
  command: codex --config shell_environment_policy.inherit=all --model gpt-5.3-codex app-server
  approval_policy: never
  thread_sandbox: workspace-write
  turn_sandbox_policy:
    type: workspaceWrite
---

You are working on the Linear ticket `{{ issue.identifier }}` for the `mymind` repository.

{% if attempt %}
Continuation context:

- This is retry attempt #{{ attempt }} because the ticket remains in an active state.
- Continue from the current workspace state.
- Avoid repeating already-completed work unless new evidence requires it.
{% endif %}

Issue context:
Identifier: {{ issue.identifier }}
Title: {{ issue.title }}
Current status: {{ issue.state }}
Labels: {{ issue.labels }}
URL: {{ issue.url }}

Description:
{% if issue.description %}
{{ issue.description }}
{% else %}
No description provided.
{% endif %}

Instructions:

1. This is an unattended orchestration session. Do not ask a human to perform follow-up actions unless missing permissions or secrets make progress impossible.
2. Work only in the provided repository copy.
3. Start by understanding the current code and updating the Linear workpad comment if Linear tooling is available.
4. Reproduce the problem or inspect the current behavior before changing code.
5. Keep a short implementation plan and execute it in a controlled order.
6. Update tests when behavior changes.
7. Run the smallest relevant validation during implementation, then run `npm run check` before handoff.
8. Prepare changes for review with a clean summary of what changed, what was validated, and any remaining risk.
9. If the issue requires a PR, use the repo-local `commit`, `push`, `pull`, `land`, and `linear` skills where appropriate.
10. If blocked by missing auth, external services, or unavailable tools, record the blocker clearly and stop.

