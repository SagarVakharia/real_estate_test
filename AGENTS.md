# Recommended Agent Roster for `real_estate`

This React frontend project is best supported by a small, focused multi-agent team.

## Selected Agents

- **Frontend Engineer** — UI architecture, React best practices, component structure, CSS/asset handling.
  - Path: `agents-profiles/engineering-dev/frontend-engineer.md`
- **Developer** — Implementation and integration of feature updates, refactoring, code consistency.
  - Path: `agents-profiles/engineering-dev/developer.md`
- **Reviewer** — Code review, quality gates, best-practice validation, and maintainability checks.
  - Path: `agents-profiles/engineering-dev/reviewer.md`
- **Tester** — Unit and integration test strategy, test coverage, and regression prevention.
  - Path: `agents-profiles/testing-quality/tester.md`
- **E2E Automation Engineer** — End-to-end UI automation, workflow validation, and browser-based testing.
  - Path: `agents-profiles/testing-quality/e2e-automation-engineer.md`

## Usage

1. Load `skill.md` at the start of the session to initialize the multi-agent orchestration flow.
2. Use `AGENTS.md` as a reference for which specialists should handle each task.
3. For code changes, ask the system to route to the relevant specialist (e.g. "Route to Frontend Engineer for UI improvements").
4. Keep the workflow sequential: analyze → implement → review → test.

## Notes

- The local workspace includes the relevant role documents in `agents-profiles/`, and this file captures the current recommended roster for this app.
- This project only needs the selected core roles; no additional agent profiles were added beyond those needed for the current React frontend.
