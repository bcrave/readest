# 09 — Resume or abandon an unfinished Learning Round

**What to build:** Preserve an interrupted learner's exact place in a Learning Round and let them explicitly abandon it without losing already submitted work.

**Blocked by:** 07 — Answer one contextual listening question

**Status:** ready-for-agent

- [ ] Reloading during listening resumes the same round with its high-water position and locked question state.
- [ ] Reloading during questions resumes the next unanswered question with the same targets, order, Quiz Prompts, Word Banks, and choice ordering.
- [ ] Submitted Question Attempts and feedback cannot be rerolled or resubmitted after a reload.
- [ ] The learner can explicitly abandon an unfinished round from the listening or question phase.
- [ ] Abandoning retains every submitted Question Attempt and Earned Vocabulary Item.
- [ ] Earnings from submitted correct answers become visible after abandonment.
- [ ] Unanswered targets are discarded and become eligible for later rounds.
- [ ] An Abandoned Learning Round is distinguishable from a completed Learning Round and does not produce a completed Round Summary.
- [ ] Repeating abandon or sending it concurrently with an answer yields one valid authoritative outcome without partial state.
- [ ] Browser and API tests cover resuming from each phase, abandoning before an answer, abandoning after mixed attempts, and answer-versus-abandon races.
