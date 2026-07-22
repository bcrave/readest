# 11 — Finish and explicitly advance a Learning Passage

**What to build:** Let the learner decide when the current Learning Passage is complete and explicitly advance to the next sentence-bounded passage without conflating visibility with earning.

**Blocked by:** 08 — Complete a round and reveal earned vocabulary

**Status:** ready-for-agent

- [ ] The learner can explicitly finish the current Learning Passage early when no answer submission is unresolved.
- [ ] Finishing early reveals every remaining Word Occurrence in that passage without creating Earned Vocabulary Items.
- [ ] Reveal Progress becomes 100% after finishing early.
- [ ] Reaching 100% through earnings does not automatically advance.
- [ ] A passage that begins at 100% because all of its Vocabulary Items were already earned is immediately eligible for explicit advancement.
- [ ] Advancement requires a distinct learner action in every completion path.
- [ ] Advancement marks the current passage completed and advances Learning Position to the next uncovered sentence.
- [ ] The next passage begins at the stored Learning Position, respects the selected Target Duration, ends at a complete sentence, and remains inside the Learning Chapter.
- [ ] Repeated or concurrent finish and advance commands cannot skip content or create multiple unfinished passages.
- [ ] Completed passage text, audio, progress, and round records remain intact.
- [ ] API and browser tests cover early finish, earned completion, already-revealed creation, explicit advancement, end-of-chapter boundaries, and command races.
