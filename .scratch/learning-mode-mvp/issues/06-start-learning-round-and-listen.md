# 06 — Start a Learning Round and listen through the passage

**What to build:** Let the learner choose a Round Size and complete the required listening phase with durable playback progress and controlled seeking.

**Blocked by:** 04 — Finalize a Ready Learning Passage

**Status:** ready-for-agent

- [ ] A Ready Learning Passage offers Round Size choices of 5, 10, and 20, capped by its eligible unearned Vocabulary Items.
- [ ] Starting a round creates one durable unfinished Learning Round and fixes its effective Round Size.
- [ ] The separate Learning Passage Player loads authorized private passage audio rather than using a live TTS adapter.
- [ ] The learner can change playback speed without changing the passage boundaries or Target Duration.
- [ ] The currently playing sentence is highlighted without revealing obscured Word Occurrences.
- [ ] Backward seeking is unrestricted during the listening phase.
- [ ] Forward seeking is capped at the durable furthest-heard position until the passage end has been reached.
- [ ] Playback high-water progress is monotonic and resumes across refreshes and app visits.
- [ ] Reaching the passage end durably unlocks questions; time updates near the end without actually reaching it do not.
- [ ] Reaching the end permits free replay but does not automatically leave the passage.
- [ ] The learner must explicitly choose Start Questions.
- [ ] Multiple tabs and repeated progress updates cannot lower the high-water mark or unlock an invalid state.
- [ ] Player tests use a controlled media clock, and a real-EPUB browser test verifies the complete listening gate through the reader UI.
