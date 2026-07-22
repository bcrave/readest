# 04 — Finalize a Ready Learning Passage

**What to build:** Complete asynchronous preparation by validating Azure timing output, preserving private audio artifacts, and presenting a Ready Learning Passage to the learner.

**Blocked by:** 03 — Submit passage preparation through Azure

**Status:** ready-for-agent

- [ ] Delayed queue messages poll an existing Azure batch without starting duplicate synthesis.
- [ ] In-progress Azure work is rescheduled with bounded delayed polling rather than busy-waiting.
- [ ] Successful Azure output is retrieved before provider expiry.
- [ ] Azure word and sentence boundaries are reconciled with the browser-submitted canonical Word Occurrences.
- [ ] An alignment mismatch does not silently alter source text or EPUB locators and instead enters the preparation failure path.
- [ ] One continuous passage MP3 and raw timing output are copied into learner- and passage-namespaced private R2 objects.
- [ ] Normalized sentence and word timing metadata plus private object references are persisted in Postgres.
- [ ] The passage becomes Ready only after its required artifacts and normalized timings are durably available.
- [ ] A learner who reloads sees the passage transition from Pending to Ready without recreating it.
- [ ] Permanent public object URLs are not exposed.
- [ ] Queue-consumer tests cover pending polling, successful finalization, redelivery after each external step, alignment failure, and an artifact-write failure.
- [ ] A non-copyrighted deployed-environment smoke fixture can verify the Azure-to-R2 preparation path separately from the deterministic suite.
