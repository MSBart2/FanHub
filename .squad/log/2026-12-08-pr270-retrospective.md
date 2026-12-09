# PR #270 Retrospective

- **Date:** 2026-12-08
- **Scope:** PR #270 only
- **Participants:** Lead, Tester
- **Trigger:** Reviewer rejection of PR #270

## 1. What happened? Facts only

- PR #270 is open, titled `fix(frontend): isolate episode season filter cache (#202)`, and targets `main` from `squad/202-season-filter-fix`.
- It contains 2 changed files: `node/frontend/src/pages/Episodes.js` and `node/frontend/src/pages/Episodes.test.js`.
- The implementation separates the episode cache by season and uses a 30-second TTL, a stale-request guard, and season-specific cache keys.
- The original test artifact contains two tests: season filtering and ignoring a slower earlier season response.
- Lead rejected PR #270.
- Lead identified missing coverage for All Seasons/null filter mapping and the `all` cache key, switching among All Seasons/null and season-specific filters, 30-second cache TTL expiry, empty all-season and season-specific responses, and stale-response guard behavior.
- Lead assigned Tester as the revision owner and locked the original author out of the rejected test artifact under strict lockout semantics.
- `.squad/decisions.md` records the PR #270 edge-case review and lockout.

## 2. Root cause analysis

The implementation and test plan did not treat season-filter state transitions and cache boundaries as a complete state matrix. The test artifact covered primary season filtering and request ordering but omitted All Seasons/null mapping, cache expiration, empty results, and filter switching. Test isolation also did not explicitly invalidate the cache, so a cache hit could prevent the stale-response test from exercising the intended network behavior.

## 3. What should change?

- Make edge-case review explicit in test plans before PR submission.
- Treat null/All Seasons as a required edge case for every season-filter change.
- Add cache-TTL and empty-result coverage, including all-seasons and season-specific states.
- Cover direct stale-response behavior and transitions among All Seasons and season-specific selections.
- Use independent revision ownership for rejected artifacts.

## 4. Action items for the next iteration

1. **Tester:** Revise the PR #270 test artifact independently; the original author remains locked out of this artifact.
2. **Tester:** Add explicit tests for null/All Seasons mapping and the `all` cache key.
3. **Tester:** Add filter-switching coverage across All Seasons/null and season-specific filters.
4. **Tester:** Add cache-TTL expiry and stale-response coverage, and isolate cache state between tests.
5. **Tester:** Add empty-response coverage for both all-seasons and season-specific requests.
6. **Lead/independent reviewer:** Re-review the revised test artifact before PR approval.

## Decisions

1. Edge-case review must be explicit in test plans before PR submission.
2. Null/All Seasons is a required edge case for any season filter change.
3. Cache-TTL and empty-result states require tests.
4. Strict lockout requires Tester as independent revision owner for the PR #270 test artifact.

## Lockout status

**Active.** The original author is locked out of producing the next revision of the rejected PR #270 test artifact. Tester is the independent revision owner. The lockout remains active until the revised artifact is approved.
