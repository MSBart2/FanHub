# Work Routing

How to decide who handles what.

## Routing Table

| Work Type | Route To | Examples |
|-----------|----------|----------|
| Node lead/scoping/code review | Lead | Scope, architecture, cross-cutting Node decisions |
| React frontend | Frontend | Components, pages, routing, frontend API calls |
| Express backend | Backend | Routes, SQLite, authentication, backend services |
| Tests/quality | Tester | Unit, integration, and edge-case coverage |

Preset installation adds concrete routes for the configured team. Add or edit rows
here only when their agent names also exist in the casting registry.

## Issue Routing

| Label | Action | Who |
|-------|--------|-----|
| `team:node` | Route Node work to the Lead, then assign the accountable Node specialist | Lead |
| `team:node` + `node:frontend` | Pick up React/frontend work | Frontend |
| `team:node` + `node:backend` | Pick up Express/backend work | Backend |
| `team:node` + `node:test` | Pick up test/quality work | Tester |

### How Issue Assignment Works

1. Only issues labeled `team:node` are in this squad's scope.
2. Work must remain under `node/`; changes outside Node are out of scope.
3. The Lead triages `team:node` issues and assigns the accountable specialist.
4. Specialist labels are routing aids, not replacements for the required `team:node` label.

## Rules

1. **Eager by default** — spawn all agents who could usefully start work, including anticipatory downstream work.
2. **Scribe always runs** after substantial work, always as `mode: "background"`. Never blocks.
3. **Quick facts → coordinator answers directly.** Don't spawn an agent for "what port does the server run on?"
4. **When two agents could handle it**, pick the one whose domain is the primary concern.
5. **"Team, ..." → fan-out.** Spawn all relevant agents in parallel as `mode: "background"`.
6. **Anticipate downstream work.** If a feature is being built, spawn the tester to write test cases from requirements simultaneously.
7. **Node-only routing** — work requires the `team:node` label and changes must stay under `node/`.
