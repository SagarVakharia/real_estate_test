name: "multi-agent-session-init"
description: "Initialize the multi-agent orchestration system for this React frontend project and recommend the best matching agents from the existing multi-agent profiles."
version: "1.0.0"
inputs:
  - name: project_root
    type: string
    description: "The workspace root folder for project analysis."
outputs:
  - name: agent_roster
    type: string
    description: "A recommended list of specialist agents and their roles for this project."
  - name: handoff_plan
    type: string
    description: "A concise execution plan describing who should handle the next steps."
instructions: |
  1. Analyze the current React project workspace, including `package.json`, source structure, and existing code patterns.
  2. Select appropriate existing agent profiles from the multi-agent system rather than creating new roles.
  3. Recommend a focused team of agents for this frontend application, including: Frontend Engineer, Developer, Reviewer, Tester, and E2E Automation Engineer.
  4. Produce an `AGENTS.md` file in the workspace root with the selected roster and a short usage summary.
  6. Do not modify application source files unless the user requests a feature or bug fix.
  7. Keep the session orchestration style: identify, route, and hand off.
notes: |
  This skill file is intended to initialize a multi-agent workflow for the current React app. It follows the referenced README guidance from the CrimsonDevil333333 multi-agent engineering system.
