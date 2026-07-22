# 12 — Carry earned vocabulary into later passages

**What to build:** Give the learner visible momentum by revealing occurrences in later Learning Passages when their book-scoped Vocabulary Items were earned earlier.

**Blocked by:** 11 — Finish and explicitly advance a Learning Passage

**Status:** ready-for-agent

- [ ] Creating a later Learning Passage associates its canonical Word Occurrences with existing book-scoped Vocabulary Items using the agreed identity rules.
- [ ] Every occurrence of an already earned Vocabulary Item begins revealed.
- [ ] Reveal Progress for the new passage immediately reflects all such visible occurrences.
- [ ] Previously visible-but-unearned items remain distinguishable from Earned Vocabulary Items.
- [ ] Earning an item in a later passage updates its state even when an earlier occurrence was revealed by finishing early.
- [ ] Matching is case-insensitive while preserving source spelling; inflected forms remain separate; internal apostrophes and hyphens remain intact.
- [ ] Earned state never transfers to a different exact EPUB content hash, edition, or newly imported Learning Book.
- [ ] A new Learning Book begins with no Earned Vocabulary Items and zero inherited Reveal Progress.
- [ ] API and browser tests cover capitalization, repeated occurrences, early-finish visibility, inflected forms, later-passage momentum, and strict cross-book isolation.
