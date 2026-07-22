# 13 — Complete Learning Chapters and the Learning Book

**What to build:** Carry explicit Learning Position advancement through natural chapter boundaries until every selectable Learning Chapter has been covered.

**Blocked by:** 11 — Finish and explicitly advance a Learning Passage

**Status:** ready-for-agent

- [ ] Completing the final passage in a Learning Chapter produces Chapter Complete instead of automatically creating a passage in the next chapter.
- [ ] Continuing from Chapter Complete requires an explicit setup confirmation.
- [ ] The prior Target Duration and Passage Voice are offered as defaults and can be changed for the next chapter.
- [ ] The next Learning Position begins at the start of the next uncovered leaf Learning Chapter.
- [ ] Learning Chapters already covered by completed passages are skipped during sequential advancement.
- [ ] Parent table-of-contents grouping entries and raw spine boundaries are not treated as selectable Learning Chapters.
- [ ] Covering every selectable Learning Chapter produces Learning Book Complete.
- [ ] Learning Book Complete remains independent of ordinary reading completion and position.
- [ ] No automatic advancement occurs at Chapter Complete or Learning Book Complete.
- [ ] Completed passages remain retained after both completion states.
- [ ] API and real-EPUB browser tests cover chapter setup defaults, nested tables of contents, covered-chapter skipping, the final chapter, and independence from ordinary progress.
