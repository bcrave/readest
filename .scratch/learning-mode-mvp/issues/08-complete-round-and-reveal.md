# 08 — Complete a round and reveal earned vocabulary

**What to build:** Let the learner finish every question in a Learning Round, see all earned occurrences reveal together, and understand the round's effect through a Round Summary.

**Blocked by:** 07 — Answer one contextual listening question

**Status:** ready-for-agent

- [ ] A round presents its persisted questions one at a time until its effective Round Size is exhausted.
- [ ] Each Vocabulary Item appears at most once in the round.
- [ ] Correct Question Attempts monotonically create Earned Vocabulary Items as soon as they are submitted.
- [ ] Incorrect Question Attempts never earn their targets.
- [ ] Newly earned Word Occurrences remain out of the focused question view and become visibly revealed together when the learner returns to the passage.
- [ ] Earning one Vocabulary Item reveals every matching occurrence already persisted for that Learning Book, including repeated occurrences in the current passage.
- [ ] Original capitalization and source spelling remain visible for each revealed Word Occurrence.
- [ ] Reveal Progress is derived from visible Word Occurrences rather than distinct Vocabulary Items.
- [ ] Completing the final question produces a durable completed Learning Round.
- [ ] The Round Summary shows earned out of attempted, newly revealed Word Occurrences, and Reveal Progress before and after.
- [ ] The summary contains no XP, streak, lives, or composite score.
- [ ] Reloading after the final submission returns the same result without duplicating earnings or completion.
- [ ] API and browser tests verify mixed correct and incorrect answers, repeated occurrences, occurrence-based progress, grouped revealing, and idempotent completion.
