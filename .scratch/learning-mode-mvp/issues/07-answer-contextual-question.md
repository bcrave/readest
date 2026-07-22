# 07 — Answer one contextual listening question

**What to build:** Let the learner hear one complete sentence from the original passage audio, identify its target Vocabulary Item from a stable Word Bank, and receive durable feedback.

**Blocked by:** 06 — Start a Learning Round and listen through the passage

**Status:** ready-for-agent

- [ ] Starting questions presents a focused question view that does not display the Learning Passage.
- [ ] The Quiz Prompt is a complete timed sentence slice from the original continuous passage audio and retains the Passage Voice and prosody.
- [ ] The learner can replay the Quiz Prompt without limit or penalty.
- [ ] The question has a randomly ordered Word Bank containing the target and up to five distinct alternatives from the current Learning Passage.
- [ ] The bank contains six choices when enough valid items exist and shrinks only when they do not.
- [ ] Every other Vocabulary Item spoken in the Quiz Prompt sentence is excluded, leaving the target as the only bank choice heard in that sentence.
- [ ] Seeing a distractor neither earns it nor reveals its Word Occurrences.
- [ ] The target, prompt occurrence, choices, and choice order are persisted and remain stable after reload.
- [ ] Exactly one choice can be submitted for the question.
- [ ] Submission durably records a Question Attempt before feedback is returned.
- [ ] Correct feedback identifies the earned target; incorrect feedback identifies the correct choice without earning it.
- [ ] Feedback remains visible until the learner explicitly chooses Next.
- [ ] Retried or concurrent submissions cannot create a second attempt or change the first result.
- [ ] API and browser tests cover correct, incorrect, replay, short-bank, prompt-exclusion, reload, and duplicate-submission behavior.
