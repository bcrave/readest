# 05 — Recover or cancel passage preparation

**What to build:** Give the learner predictable recovery controls when passage preparation is unwanted or cannot complete, without losing or advancing the Learning Position.

**Blocked by:** 04 — Finalize a Ready Learning Passage

**Status:** ready-for-agent

- [ ] A learner can cancel a Pending Learning Passage and remains at the same Learning Position.
- [ ] Cancellation prevents a late queue message or Azure completion from making the passage Ready.
- [ ] Cancellation removes partial private artifacts and its cleanup remains safe when repeated.
- [ ] Transient submission, polling, download, alignment, and storage failures use bounded automatic retries.
- [ ] Exhausting retries produces a durable Failed Learning Passage rather than an indefinite Pending state.
- [ ] A Failed Learning Passage preserves its immutable request and Learning Position.
- [ ] The learner sees a non-content failure category and explicit Retry and Cancel actions.
- [ ] Retry creates one new preparation attempt without duplicating the Learning Passage or advancing its position.
- [ ] Cancel from Failed removes partial artifacts and permits a new passage setup at the unchanged position.
- [ ] Retry, cancellation, queue redelivery, and multiple-tab races resolve transactionally to one authoritative state.
- [ ] API, queue-consumer, and browser tests cover cancellation before submission, cancellation during polling, late completion, exhausted retries, retry success, and repeated cleanup.
