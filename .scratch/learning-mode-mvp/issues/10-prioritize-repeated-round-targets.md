# 10 — Prioritize targets across repeated rounds

**What to build:** Make repeated Learning Rounds varied and purposeful by favoring missed and frequent Vocabulary Items while continuing to introduce unattempted material.

**Blocked by:** 08 — Complete a round and reveal earned vocabulary

**Status:** ready-for-agent

- [ ] A learner can start another Learning Round on the same unfinished Learning Passage after completing a round.
- [ ] Already earned Vocabulary Items are ineligible as targets.
- [ ] Each new round randomly selects distinct targets up to the chosen Round Size.
- [ ] Previously missed targets receive greater selection weight without being guaranteed immediate repetition.
- [ ] Vocabulary Items with more occurrences in the current passage receive greater selection weight.
- [ ] At least one never-attempted eligible Vocabulary Item is selected whenever one remains.
- [ ] Selection remains valid when fewer eligible items exist than the requested Round Size.
- [ ] An item tested across rounds rotates among its sentence occurrences and avoids immediately repeating the prior occurrence when another exists.
- [ ] Question targets, ordering, prompt occurrences, and Word Banks are persisted at round creation and remain stable on resume.
- [ ] An injectable random source permits deterministic invariant and property tests without fixing production randomness.
- [ ] Tests assert eligibility, distinctness, weighting inputs, never-attempted inclusion, prompt rotation, and persistence rather than a particular random sequence.
