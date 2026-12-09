# Squad Decisions

## Active Decisions

### Node Issue Scope

- Effective scope: issues labeled `team:node` only.
- Source scope: `node/frontend/` and `node/backend/`; changes outside `node/` are out of scope.
- Frontend build: `npm --prefix node/frontend run build`
- Frontend test: `npm --prefix node/frontend test -- --watchAll=false --ci`
- Backend test: `npm --prefix node/backend test`
- Root Node test: `npm --prefix node test`

### Issue Branch and PR Policy

- Every issue fix must use a dedicated branch named `squad/{issue-number}-{slug}`.
- Each branch is created from `main` and commits only that issue's changes.
- Every issue branch is pushed to `origin`.
- Every issue PR includes `Closes #<N>` in the body.
- Issue fixes must never be left uncommitted on the current working branch.

### PR 270 Edge-Case Review

- Lead rejected PR #270 for missing All Seasons/null, filter-switching, cache-TTL, and empty-response tests.
- Edge-case review must be explicit in test plans before PR submission.
- Null/All Seasons is a required edge case for any season filter change, including the `all` cache key and filter-switching coverage.
- Cache-TTL and empty-result states require tests for both all-seasons and season-specific responses.
- Revision owner: Tester.
- The original author is locked out of the rejected test artifact under strict lockout semantics.

## Governance

- All meaningful changes require team consensus
- Document architectural decisions here
- Keep history focused on work, decisions focused on direction
