# Project Context

- **Owner:** rbmathis
- **Project:** FanHub Node application
- **Stack:** React 18, React Router, styled-components, Express 4, better-sqlite3, JWT, bcrypt
- **Scope:** Issues labeled `team:node`; source changes under `node/` only
- **Created:** 2026-12-08

## Node Commands

- Dependencies: `npm --prefix node install` (root); `npm --prefix node/frontend install`; `npm --prefix node/backend install`
- Frontend build: `npm --prefix node/frontend run build`
- Frontend test: `npm --prefix node/frontend test -- --watchAll=false --ci`
- Backend test: `npm --prefix node/backend test`
- Root Node test: `npm --prefix node test`
- All Node dependencies: `npm --prefix node run install:all`

## Learnings

- Frontend test script is React Scripts; no frontend test files are currently present.
- Backend test script runs `node --test src/native-dependencies.test.js`.
- Root Node test script is a placeholder and currently exits successfully without running tests.
