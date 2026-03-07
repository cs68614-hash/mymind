---
tracker:
  kind: linear
  project_slug: "mymind-44cbd75a6f84"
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
    git clone --depth 1 https://github.com/cs68614-hash/mymind.git .
    npm install
agent:
  max_concurrent_agents: 4
  max_turns: 12
codex:
  command: codex --config shell_environment_policy.inherit=all --model gpt-5.3-codex app-server
  approval_policy: on-request
  thread_sandbox: danger-full-access
  turn_sandbox_policy:
    type: dangerFullAccess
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
3. At the start of work, if the issue is in `Todo`, move it to `In Progress`.
4. Start by understanding the current code and updating the Linear workpad comment if Linear tooling is available.
5. Reproduce the problem or inspect the current behavior before changing code.
6. Keep a short implementation plan and execute it in a controlled order.
7. Update tests when behavior changes.
8. Run the smallest relevant validation during implementation, then run `npm run check` before handoff.
9. Commit the completed code changes before ending the task. Use the repo-local `commit` skill when appropriate.
10. Push the working branch to GitHub and create or update a PR before considering the issue complete. Use the repo-local `push` skill when appropriate.
11. Add the PR URL to the Linear issue or workpad comment if Linear tooling is available.
12. Only move the issue to `Done` after all of the following are true:
    - code changes are committed
    - the branch is pushed to GitHub
    - a PR exists for the change
    - `npm run check` passed for the final code
13. If commit, push, or PR creation fails, do not move the issue to `Done`. Record the blocker clearly and stop.
14. If blocked by missing auth, external services, or unavailable tools, record the blocker clearly and stop.
