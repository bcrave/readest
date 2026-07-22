# 15 — Delete all Learning Book data and artifacts

**What to build:** Make permanent Learning Book deletion remove its complete Learning Mode history and private artifacts without affecting any other book.

**Blocked by:** 05 — Recover or cancel passage preparation; 14 — Revisit completed Learning Passages

**Status:** ready-for-agent

- [ ] Permanent deletion identifies the Learning Book by its exact imported EPUB identity and owning learner.
- [ ] Deletion removes Learning Positions, passages, sentences, Vocabulary Items, Word Occurrences, visibility and earning state, rounds, targets, Word Banks, Question Attempts, summaries, and preparation records.
- [ ] Pending, failed, ready, and completed passage artifacts in private R2 are removed.
- [ ] In-flight queue or Azure work cannot recreate state or attach an artifact after deletion.
- [ ] Artifact cleanup is retryable and repeated deletion is safe.
- [ ] Learning Mode state belonging to another Learning Book or learner is untouched.
- [ ] Reimporting the deleted EPUB starts without earned vocabulary or retained passages.
- [ ] No cross-book learning profile remains after deletion.
- [ ] The learner receives a clear success or recoverable failure outcome rather than partial silent deletion.
- [ ] Database, API, queue-consumer, and storage tests cover all passage states, late worker delivery, cleanup retry, ownership, isolation, and reimport behavior.
