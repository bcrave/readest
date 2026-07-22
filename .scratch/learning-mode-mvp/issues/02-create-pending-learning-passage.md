# 02 — Create and resume a Pending Learning Passage

**What to build:** Let an eligible learner choose a Learning Chapter, Target Duration, and Passage Voice, then create a durable Pending Learning Passage whose canonical text is obscured and survives a reload.

**Blocked by:** 01 — Enter Learning Mode as an eligible learner

**Status:** ready-for-agent

- [ ] The learner can choose a leaf Learning Chapter, a 5-, 10-, or 30-minute Target Duration, and Katja or Conrad as the Passage Voice, with Katja as the default.
- [ ] The first Learning Position begins at the start of the selected Learning Chapter and remains independent of ordinary reading progress.
- [ ] The browser extracts speakable sentences and locator-backed Word Occurrences using the reader's existing content filter and language-aware segmentation.
- [ ] Visible headings are included while hidden notes, endnotes, and navigation content are excluded.
- [ ] Passage selection uses complete sentences, approximates the Target Duration at normal speed, and never crosses the Learning Chapter boundary.
- [ ] Capitalization variants normalize to one Vocabulary Item while retaining source spelling; internal apostrophes and hyphens remain intact; inflections remain distinct.
- [ ] Spoken numbers and function words are included, while punctuation, quotation marks, whitespace, and non-text content are not Word Occurrences.
- [ ] An authenticated request atomically persists the exact Learning Book identity, Learning Position, immutable setup, sentences, Vocabulary Items, and canonical Word Occurrences.
- [ ] The complete EPUB and unused extracted chapter content are not uploaded or persisted.
- [ ] A database invariant permits at most one unfinished Learning Passage per learner and Learning Book.
- [ ] The Pending Learning Passage displays obscured Word Occurrences without collapsing their typographic footprint, while non-occurrence content remains visible.
- [ ] Reloading or revisiting resumes the same Pending Learning Passage and its setup rather than creating a duplicate.
- [ ] Concurrent or repeated creation commands are idempotent or return the authoritative current passage without partial duplicate state.
- [ ] A real-EPUB browser test and authenticated API tests verify extraction, normalization, persistence, obscuring, and reload behavior.
