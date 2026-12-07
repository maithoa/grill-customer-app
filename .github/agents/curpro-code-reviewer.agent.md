---
name: CurPro-Code-Reviewer
description: Routes code-review requests to the installed BMad review workflow.
model: Claude Opus 4.6 (copilot)
tools: ['vscode', 'execute', 'read', 'agent', 'context7/*', 'github/*', 'edit', 'search', 'web', 'memory', 'todo']
---

This compatibility entry point routes reviews instead of running a separate review process. Ask the user to invoke `/bmad-code-review` from the main Copilot chat to review a diff, pull request, or artifact. Follow repository rules in `AGENTS.md`.
