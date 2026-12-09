# Project Context

- **Owner:** rbmathis
- **Project:** FanHub test coverage
- **Stack:** React Scripts test runner, Node built-in test runner
- **Scope:** Tests under `node/` for issues labeled `team:node`
- **Created:** 2026-12-08

## Node Commands

- Frontend test: `npm --prefix node/frontend test -- --watchAll=false --ci`
- Backend test: `npm --prefix node/backend test`
- Root Node test: `npm --prefix node test`

## Learnings

- Frontend test files are absent as of initial audit.
- Backend test coverage starts with `node/backend/src/native-dependencies.test.js`.
