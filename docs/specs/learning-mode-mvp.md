# Learning Mode MVP

## Problem Statement

Language learners can often follow written prose that they cannot yet understand from audio alone. Conventional ebook readers make the text continuously available, so learners can rely on reading instead of developing listening comprehension. Audiobook players remove that support entirely and provide little feedback about which sound patterns a learner can recognize.

A learner needs a repeatable way to study a manageable passage from a book, listen before reading, prove that they recognized selected spoken words, and watch the passage become readable as evidence of progress. That progress must survive repeated rounds and app visits so difficult material can be revisited as many times as necessary.

## Solution

Add an optional Learning Mode to Readest Web for signed-in, allowlisted learners reading user-imported German EPUBs. The learner chooses a leaf chapter, an approximate Target Duration, and a Passage Voice. Readest extracts a sentence-bounded Learning Passage in the browser, prepares durable Azure-generated audio asynchronously, and initially obscures its Word Occurrences while preserving the layout.

Each Learning Round requires the learner to hear the entire passage without seeking past the furthest-heard position. The learner then chooses a Round Size and answers randomized questions. Each Quiz Prompt plays the original passage audio for a complete sentence. The learner identifies the target Vocabulary Item from a question-specific Word Bank. A correct answer earns that book-scoped Vocabulary Item and reveals every matching Word Occurrence throughout the Learning Book. Incorrect answers show the correct choice without earning it.

The same Learning Passage persists across rounds and visits until the learner explicitly advances. This makes repeated listening the core activity while Reveal Progress provides visible momentum. Ordinary reading remains available and independent outside Learning Mode.

## User Stories

1. As a signed-in learner, I want to enter Learning Mode from the reader's book menu, so that language learning remains part of my normal reading experience.
2. As a learner outside the initial beta, I want a clear unavailable state, so that I understand why Learning Mode cannot yet be used.
3. As a learner, I want Learning Mode to support my imported EPUB, so that I can study a book I chose.
4. As a learner, I want unsupported book formats to remain unaffected, so that ordinary reading continues to work normally.
5. As a learner, I want to select German as the Learning Language, so that the book is synthesized and segmented using the intended language.
6. As a learner, I want a warning when the book metadata does not indicate German, so that I can catch a likely configuration mistake.
7. As a learner, I want to override the metadata warning, so that inaccurate EPUB metadata does not block me.
8. As a learner, I want Learning Mode progress associated with the exact imported EPUB file, so that different files or editions do not produce misleading shared progress.
9. As a learner, I want a newly imported Learning Book to begin without earned vocabulary, so that each book presents its own progression.
10. As a learner, I want to select a leaf entry from the book's table of contents, so that a Learning Chapter has an understandable boundary.
11. As a learner, I want books without a usable table of contents to be rejected clearly, so that passage boundaries are not silently guessed.
12. As a learner, I want my first Learning Position to begin at the start of the chapter I select, so that I control where learning begins.
13. As a learner, I want Learning Position to remain independent of ordinary reading progress, so that casual reading does not skip learning material.
14. As a learner, I want to choose a 5-, 10-, or 30-minute Target Duration, so that I can match a passage to the time and attention I have.
15. As a learner, I want Target Duration to be approximate, so that passages can end at a natural sentence boundary.
16. As a learner, I want a Learning Passage to remain inside one Learning Chapter, so that it does not unexpectedly cross a chapter transition.
17. As a learner, I want playback-speed changes not to alter an existing passage, so that its content remains stable across rounds.
18. As a learner, I want to choose between the supported German voices before creating a passage, so that I can select a voice I understand.
19. As a learner, I want the Passage Voice to remain fixed after creation, so that repeated rounds use the same durable audio.
20. As a learner, I want to see a Pending Learning Passage immediately, so that I know my request was saved while audio is prepared.
21. As a learner, I want the pending passage text to be obscured, so that preparation does not reveal the answer material.
22. As a learner, I want a pending passage to survive closing or refreshing the app, so that slow synthesis does not require me to wait on one screen.
23. As a learner, I want to cancel a Pending Learning Passage, so that I can change my setup without advancing my Learning Position.
24. As a learner, I want cancelled preparation artifacts removed, so that obsolete private content is not retained.
25. As a learner, I want a Failed Learning Passage to explain that preparation failed, so that I am not left in an indefinite loading state.
26. As a learner, I want to retry or cancel a Failed Learning Passage, so that I can recover without losing my place.
27. As a learner, I want only one unfinished Learning Passage per Learning Book, so that my current learning task is unambiguous.
28. As a learner, I want to return to my current Learning Passage across app visits, so that I can study it over multiple days.
29. As a learner, I want the same text, audio, and vocabulary state on every revisit, so that repetition builds on durable progress.
30. As a learner, I want unrevealed words blurred without collapsing their width, so that the original typography and sentence shape remain legible.
31. As a learner, I want punctuation, quotation marks, whitespace, and non-text content to remain visible, so that I retain useful prosodic and structural cues.
32. As a learner, I want visible words to preserve their original capitalization, apostrophes, and hyphens, so that the revealed text matches the EPUB.
33. As a learner, I want capitalization variants to count as the same Vocabulary Item, so that sentence capitalization does not fragment my progress.
34. As a learner, I want inflected forms to remain separate Vocabulary Items, so that distinct written and spoken forms require separate recognition.
35. As a learner, I want internally hyphenated and apostrophized forms treated as single Vocabulary Items, so that their spoken clusters remain intact.
36. As a learner, I want spoken numbers and common function words included, so that all meaningful spoken material can participate.
37. As a learner, I want earning a Vocabulary Item to reveal all of its occurrences in the Learning Book, so that knowledge gained earlier creates momentum later.
38. As a learner, I want repeated occurrences of one item revealed together, so that a correct recognition has a clear and rewarding effect.
39. As a learner, I want a later Learning Passage to begin partially revealed when it repeats vocabulary earned earlier in the same book, so that progress accumulates through the book.
40. As a learner, I want Reveal Progress based on visible Word Occurrences, so that the percentage reflects how much of the passage I can actually read.
41. As a learner, I want to choose a Round Size of 5, 10, or 20 before each Learning Round, so that I can adjust the intensity each time.
42. As a learner, I want Round Size capped by the number of eligible items, so that a round never promises impossible questions.
43. As a learner, I want an unfinished Learning Round to resume across visits, so that an interruption does not discard my work.
44. As a learner, I want resumed rounds to preserve their chosen targets, question order, Word Banks, attempts, and playback progress, so that refreshing cannot reroll the challenge.
45. As a learner, I want to replay audio I have already heard, so that I can inspect difficult sounds.
46. As a learner, I want forward seeking limited to my furthest-heard position until I reach the end, so that I cannot bypass the listening requirement.
47. As a learner, I want backward seeking to remain unrestricted, so that I retain control over repetition.
48. As a learner, I want the question phase locked until playback reaches the passage end, so that every round includes one complete listen.
49. As a learner, I want reaching the end to unlock an explicit Start Questions action, so that playback does not unexpectedly replace the passage.
50. As a learner, I want the currently playing sentence highlighted, so that I can orient myself without exposing unrevealed words.
51. As a learner, I want to change playback speed for a Learning Round, so that I can adapt the listening difficulty.
52. As a learner, I want each Vocabulary Item to appear at most once in a Learning Round, so that the round covers distinct targets.
53. As a learner, I want question targets randomized while favoring missed and frequent items, so that practice remains varied but useful.
54. As a learner, I want every round to include at least one never-attempted item when one remains, so that I continue exploring the passage.
55. As a learner, I want each question to have its own randomized Word Bank, so that I cannot memorize one shared answer layout.
56. As a learner, I want each Word Bank to contain six choices when the passage has enough distinct items, so that recognition is meaningfully challenged.
57. As a learner, I want a smaller Word Bank when six valid choices do not exist, so that short passages remain usable.
58. As a learner, I want Word Bank alternatives drawn only from the current Learning Passage, so that every choice has contextual relevance.
59. As a learner, I want words elsewhere in the Quiz Prompt sentence excluded from its Word Bank, so that only one choice can be correct.
60. As a learner, I want seeing a distractor to leave it unearned and obscured, so that passive exposure is not mistaken for recognition.
61. As a learner, I want a Quiz Prompt to play the complete source sentence around its target, so that I practice recognition in real context.
62. As a learner, I want Quiz Prompts to use the original passage audio, so that the prompt retains the voice and prosody I heard while listening.
63. As a learner, I want unlimited Quiz Prompt replay without penalty, so that careful listening is encouraged.
64. As a learner, I want repeated testing of an item to rotate among its sentence occurrences and avoid an immediate repeat, so that I recognize the form in varied contexts.
65. As a learner, I want one answer attempt per question, so that a correct result represents recognition rather than elimination through retries.
66. As a learner, I want an incorrect answer to identify the correct choice, so that mistakes still teach me something.
67. As a learner, I want incorrect answers not to earn vocabulary, so that revealed progress remains meaningful.
68. As a learner, I want feedback to wait for an explicit Next action, so that I have time to understand the result.
69. As a learner, I want the question phase to hide the passage, so that I cannot solve questions by reading the obscured text layout.
70. As a learner, I want correct earnings recorded immediately, so that submitted work survives a later interruption.
71. As a learner, I want newly earned words revealed together after the question phase, so that returning to the passage produces a visible reward.
72. As a learner, I want a Round Summary showing items earned, newly revealed occurrences, and Reveal Progress before and after, so that I can understand the round's effect.
73. As a learner, I want to abandon an unfinished Learning Round explicitly, so that I can stop without pretending the round was completed.
74. As a learner, I want attempts and earnings already submitted in an abandoned round retained, so that completed effort is not lost.
75. As a learner, I want unanswered targets discarded when abandoning a round, so that a later round can select a fresh challenge.
76. As a learner, I want to repeat Learning Rounds on the same passage as often as necessary, so that difficult material is not time-limited.
77. As a learner, I want to finish a Learning Passage early, so that I can move on when I understand enough without earning every item.
78. As a learner, I want finishing early to reveal the remaining occurrences without marking their Vocabulary Items earned, so that visible completion and demonstrated recognition remain distinct.
79. As a learner, I want a passage at 100% Reveal Progress to wait for my explicit advancement, so that I remain in control of pacing.
80. As a learner, I want a newly created passage that is already 100% revealed to be immediately eligible for explicit advancement, so that repeated vocabulary does not force an empty round.
81. As a learner, I want advancing to move sequentially from my Learning Position, so that the book is covered without gaps.
82. As a learner, I want advancing to skip Learning Chapters already covered by completed passages, so that revisiting does not corrupt progression.
83. As a learner, I want a Chapter Complete setup step before the next chapter, so that I can reconsider duration and voice at a natural boundary.
84. As a learner, I want the prior Target Duration and Passage Voice offered as defaults, so that continuing usually takes little effort.
85. As a learner, I want Learning Book Complete to reflect coverage of every selectable Learning Chapter, so that completion has a precise meaning.
86. As a learner, I want completed passages to remain revisitable with their text, audio, progress, and history, so that completion does not remove study material.
87. As a learner, I want ordinary reader navigation to remain unrestricted, so that Learning Mode never locks access to my own book.
88. As a learner, I want not-yet-created passage content hidden within Learning Mode, so that ordinary reading and learning progression remain distinct experiences.
89. As a learner, I want permanently deleting a Learning Book to remove all associated Learning Mode state and artifacts, so that deletion is complete and predictable.
90. As a privacy-conscious learner, I want book text, vocabulary, prompts, and locators excluded from telemetry, so that private or copyrighted reading content is not copied into analytics or logs.
91. As a privacy-conscious learner, I want synthesized artifacts stored privately, so that my passage audio is not publicly enumerable.
92. As a learner using multiple tabs, I want conflicting actions rejected or made idempotent, so that I cannot accidentally create duplicate passages or answer a question twice.
93. As a product operator, I want one active preparation job per learner during the beta, so that Azure and queue usage remains controlled.
94. As a product operator, I want preparation status, latency, counts, duration, voice, correctness aggregates, and completion events without content, so that reliability and cost can be evaluated safely.
95. As a product operator, I want automatic preparation retries followed by a visible terminal failure, so that transient provider failures recover without hiding persistent problems.

## Implementation Decisions

### Product and eligibility

- The MVP is an in-Readest Learning Mode for Readest Web, not a separate application.
- Access requires an authenticated account and an initial server-controlled allowlist.
- The MVP supports user-imported EPUB Learning Books only. German is the only Learning Language.
- EPUB language metadata provides a warning, not a hard validation rule; the learner can explicitly override it.
- Learning Mode is entered or resumed from the reader's book menu. The reader footer will not receive another primary control.
- Ordinary reader behavior and ordinary reading progress remain independent and unrestricted.

### Book, chapter, and passage identity

- A Learning Book is identified by the exact imported EPUB content hash. Title, author, and edition metadata do not merge progress.
- Vocabulary earning is scoped to one Learning Book. No earned state transfers between books, even for identical surface forms.
- Permanent Learning Book deletion cascades through all passages, rounds, attempts, vocabulary state, jobs, and private artifacts.
- A Learning Chapter is a selectable leaf table-of-contents entry ending at the next leaf entry in reading order. A usable table of contents is required; no raw-spine fallback is included.
- Learning Position is stored separately from ordinary reading position and advances only through explicit learner action.
- A database constraint must prevent more than one unfinished Learning Passage per learner and Learning Book.
- A Learning Passage is immutable in content boundaries, Target Duration, Learning Language, and Passage Voice after creation.
- Target Duration choices are 5, 10, and 30 minutes at normal playback speed. The selected excerpt ends at the nearest suitable complete-sentence boundary and never crosses the Learning Chapter boundary.
- Passage sizing uses a single estimate from the extracted sentence sequence. Actual Azure audio duration is accepted and does not trigger regeneration solely to more closely match the target.

### Browser extraction and rendering

- The browser remains the only EPUB parser. It extracts the selected Learning Chapter and submits structured sentences and stable EPUB locators; the whole EPUB is never uploaded for Learning Mode processing.
- Existing reader text walking, `Intl.Segmenter`-based language segmentation, and the existing TTS-readable node filter are extended and reused.
- Visible headings are eligible content. Hidden notes, endnotes, navigation, and other content excluded by the reader's speakable-content filter remain excluded.
- Browser-extracted, locator-backed Word Occurrences are canonical. The server validates and normalizes them into Vocabulary Items but does not independently retokenize the passage.
- Replacement-style TTS proofreading rules are not applied to Learning Passage audio because they would break canonical text-to-timing alignment.
- After a Learning Passage is selected, unused extracted chapter content is discarded rather than persisted.
- Unrevealed Word Occurrences are obscured while preserving typographic footprint. Punctuation, quotation marks, whitespace, and non-text content remain visible.
- Passage playback highlights the active sentence, not individual timed words.

### Vocabulary identity and revealing

- Vocabulary Item identity is book-scoped and case-insensitive; every Word Occurrence retains its original source spelling and capitalization.
- Internal apostrophes and hyphens remain part of one Vocabulary Item. Inflected forms remain distinct.
- Spoken numbers and function words participate. Non-spoken punctuation and layout content do not.
- Earned Vocabulary Item status is monotonic in the MVP.
- Earning one Vocabulary Item reveals all of its Word Occurrences in the Learning Book, including occurrences in passages created later.
- Finishing a Learning Passage early sets its remaining Word Occurrences visible without earning their Vocabulary Items. If one of those items is earned in a later passage, it then has both earned state and already-visible occurrences.
- Reveal Progress is derived from the count of visible Word Occurrences divided by total Word Occurrences in the passage.

### Durable audio preparation

- Azure Speech Batch Synthesis generates Learning Passage audio and timing output. The existing Web Speech, native TTS, and Edge consumer TTS adapters are not used for Learning Mode.
- The initial German Passage Voices are Azure's Katja and Conrad voices, with Katja as the default.
- Each passage uses one continuous 24 kHz, 48 kbps mono MP3 to preserve passage prosody. Sentence-level Quiz Prompts seek into slices of that same artifact using persisted timing metadata.
- Cloudflare Queues and a dedicated consumer Worker handle submission, delayed Azure polling, retry, artifact copying, normalization, and dead-letter behavior.
- Authenticated Next API routes create authoritative preparation records and enqueue only identifiers. They never wait for long-running synthesis in an HTTP request.
- A Pending Learning Passage is durable and current immediately after a valid creation transaction. It does not permit a Learning Round.
- Cancellation marks the request unusable, prevents later worker completion from resurrecting it, removes partial artifacts, and leaves Learning Position unchanged.
- Exhausted automatic retries produce a Failed Learning Passage with explicit Retry and Cancel actions.
- Azure word and sentence boundaries must reconcile with the submitted canonical occurrences. Unreconcilable output produces a visible preparation failure rather than silently shifting locators.
- Generated audio and raw timing artifacts are copied from temporary Azure output to a dedicated private R2 bucket. Postgres stores ownership, state, normalized timings, and object references.
- Artifacts are namespaced per learner and passage. The MVP performs no cross-user content or audio deduplication.
- The authenticated application authorizes access to private artifacts; permanent public object URLs are not used.
- The beta permits at most one active preparation job per learner.

### Learning Passage Player

- Stored passage playback is implemented behind a separate Learning Passage Player module rather than as another adapter in the live TTS controller.
- The player owns immutable media loading, persisted playback high-water state, variable playback rate, sentence highlighting, sentence slicing, and Quiz Prompt replay.
- Before the passage end is first reached in a round, forward seeking is capped at the durable furthest-heard position and backward seeking is unrestricted.
- Playback progress updates monotonically and survives visits. Reaching the end durably unlocks the question phase.
- After reaching the end, the learner may replay freely and must explicitly choose Start Questions.
- Low-level media utilities may be shared with existing audio code, but live synthesis orchestration and Learning Passage state remain separate.

### Learning Round and question behavior

- Round Size is selected before every round from 5, 10, or 20 and is capped by remaining eligible Vocabulary Items.
- Creating a Learning Round transactionally selects distinct unearned targets, the question order, prompt occurrences, each Word Bank, and each bank's choice order. Those values are persisted so resuming cannot reroll them.
- A Vocabulary Item appears at most once per Learning Round.
- Target selection combines randomness, greater weight for prior missed items, and greater weight for frequency in the current passage. It does not guarantee immediate repetition.
- If any eligible never-attempted Vocabulary Item remains, at least one is included in the round.
- Each question has an independently selected, randomly ordered Word Bank of six distinct Vocabulary Items from the current passage, shrinking only when six valid choices do not exist.
- Every other Vocabulary Item spoken in the chosen Quiz Prompt sentence is excluded from the Word Bank. The target is therefore the only bank choice present in the prompt sentence.
- A Quiz Prompt is a complete sentence slice from the original continuous passage audio. There is no isolated-word or alternate-voice prompt.
- Prompt selection rotates among sentence occurrences for targets tested across rounds and avoids repeating the immediately preceding prompt occurrence when another is available.
- Quiz Prompt replay is unlimited and unpenalized.
- The focused question view does not display the Learning Passage.
- Each question accepts exactly one submitted choice. Submission is idempotent and records a durable Question Attempt before returning feedback.
- A correct answer immediately and monotonically earns the target Vocabulary Item. An incorrect answer records the miss and identifies the correct choice without earning.
- Feedback remains until the learner explicitly chooses Next.
- Earned state is committed immediately, but newly visible occurrences are presented together when the learner returns to the passage after the question phase.
- A completed round produces a Round Summary containing earned out of attempted, newly visible occurrence count, and Reveal Progress before and after. XP, streaks, and composite scores are absent.
- Explicitly abandoning a round retains submitted Question Attempts and earned Vocabulary Items, reveals resulting earnings, discards unanswered targets, and does not mark the round completed.

### Passage and chapter advancement

- A learner may repeat unlimited Learning Rounds on the current Learning Passage.
- The learner may explicitly finish early at any point outside an unresolved answer submission. This reveals all remaining occurrences without earning them and makes the passage eligible for advancement.
- Reaching 100% Reveal Progress never advances automatically. A passage created at 100% because all its Vocabulary Items were earned earlier is immediately eligible for the same explicit advancement action.
- Advancement marks the current passage completed and moves Learning Position to the next uncovered sentence or next uncovered Learning Chapter.
- The end of a Learning Chapter produces Chapter Complete. Continuing requires a setup confirmation for the next Learning Chapter, prefilled with the previous Target Duration and Passage Voice.
- Learning Book Complete occurs when completed Learning Passages cover every selectable Learning Chapter. All completed passages remain available for revisiting.

### Persistence model and API boundary

- Postgres is authoritative for Learning Mode; the existing local-first replication model is not extended for the MVP.
- The durable model must represent Learning Book enrollment and Learning Position; passages and sentences; Vocabulary Items and Word Occurrences; visibility and earning state; preparation jobs and artifact metadata; Learning Rounds and persisted targets; Word Banks and prompt occurrences; Question Attempts; playback high-water marks; and completion or abandonment states.
- Browser clients access Learning Mode state only through authenticated Next API routes. The queue consumer uses privileged credentials, and row-level security remains defense in depth.
- API operations cover eligibility; Learning Book initialization and deletion; chapter/setup discovery; passage creation, status, cancellation, and retry; current and completed passage retrieval; round creation and resumption; playback progress and end acknowledgement; answer submission; round completion or abandonment; early finish; explicit passage advancement; and private artifact authorization.
- All mutating operations validate ownership and expected current state inside a transaction. Uniqueness constraints and idempotency keys protect against retries, double clicks, multiple tabs, and queue redelivery.
- State-transition conflicts return a stable conflict response with the current authoritative resource rather than partially applying a command.
- Queue processing is safe under at-least-once delivery. Every external step can be retried without creating a second active synthesis or attaching an artifact to a cancelled passage.

### Privacy and observability

- Product analytics and application logs must exclude book text, Vocabulary Item strings, Word Bank choices, Quiz Prompt text, EPUB locators, raw provider output, private object URLs, and credentials.
- Allowed telemetry includes non-content identifiers, lifecycle states, counts, requested and actual durations, voice identifiers, playback completion, processing latency, aggregate correctness, retry categories, and completion events.
- Operational errors use non-content error categories. Provider payloads containing book content are not copied into general application logs.

### Delivery approach

- Work is split into small, reviewable vertical features rather than one large implementation.
- The first vertical slice ends with an authenticated, allowlisted German EPUB learner entering Learning Mode, selecting a leaf Learning Chapter, Target Duration, and Passage Voice, extracting canonical sentences and Word Occurrences in the browser, persisting a Pending Learning Passage through the API, and seeing its obscured text survive a reload.
- The first slice intentionally stops before Azure submission, queue consumption, audio playback, and Learning Rounds. Later slices deepen the same durable passage flow rather than creating throwaway parallel architecture.

## Testing Decisions

- Good tests assert behavior visible at a module boundary: rendered learner experience, authenticated API response plus durable state, or queue input plus externally observable state and artifacts. Tests must not assert private function calls, component structure, SQL statement shape, or implementation-specific timing.
- The primary seam is a reader-level Vitest Browser test using a real EPUB fixture. It covers entry from the book menu, usable leaf-chapter selection, canonical extraction, obscured rendering, playback restrictions, question interaction, grouped revealing, persistence across remounts, and explicit advancement. Network, media time, and asynchronous preparation states are controlled at their public boundaries.
- Prior art for the primary seam includes existing browser tests that load real EPUB fixtures through the document loader and exercise the real reader, paginator, and TTS controller, plus component integration tests that open reader features through the book menu.
- The second seam is the authenticated Learning Mode API. Route-level tests submit complete requests and assert authorization, responses, and resulting durable domain state for passage, round, attempt, earning, abandonment, advancement, deletion, idempotency, and conflicting concurrent commands.
- Prior art for the API seam includes existing Vitest route tests that mock authentication, Supabase, and R2 at adapter boundaries and verify validation, successful persistence, and rollback behavior.
- The third seam is the Cloudflare Queue consumer. Tests deliver representative preparation messages through the consumer boundary with controlled Azure, R2, clock, and database adapters, then assert ready, retrying, failed, cancelled, and timing-mismatch outcomes. Redelivery tests prove idempotency.
- Pure extraction and normalization edge cases may use focused browser tests where DOM Range and `Intl.Segmenter` behavior would be cumbersome to diagnose through the complete reader journey. Fixtures cover headings, hidden notes, capitalization, German apostrophes and hyphens, inflections, numbers, punctuation, repeated forms, and chapter boundaries.
- Target selection may use focused deterministic property tests with an injected random source. Tests assert invariants—distinct targets, eligibility, at least one never-attempted item when available, valid Word Banks, prompt exclusions, and stable persisted output—rather than a particular random sequence or statistical distribution.
- Learning Passage Player tests use a controlled media clock and assert high-water seeking, backward replay, end unlocking, playback-rate independence, sentence highlighting, and sentence-slice boundaries through the player interface.
- Database migration tests verify ownership relationships, cascading deletion, uniqueness of unfinished passages, monotonic earning, one-attempt semantics, and transactional state guards.
- Privacy tests pass sentinel content through API errors, worker failures, and analytics calls and assert that no forbidden content reaches logs or telemetry.
- A narrow deployed-environment smoke test may verify one allowlisted passage from API creation through Azure completion and private playback. It is not part of the deterministic unit suite and must use a non-copyrighted fixture.

## Out of Scope

- Native desktop, iOS, Android, browser-extension, and KOReader Learning Mode experiences.
- Languages other than German and voices other than the initial Katja and Conrad choices.
- PDFs, MOBI, FB2, TXT, CBZ, web articles, or EPUBs without a usable table of contents.
- Anonymous or offline Learning Mode.
- Recorded audiobook upload, audiobook-to-text alignment, narrator audio, or switching between TTS and recorded audio.
- Web Speech API, native platform TTS, Edge consumer TTS, isolated-word synthesis, or alternate quiz voices.
- Exact-duration passage generation or regenerating audio solely to improve duration accuracy.
- Cross-chapter Learning Passages or inferred chapters based on spine structure.
- Uploading or parsing the full EPUB on the server.
- Server-side independent retokenization or application of replacement-style TTS proofreading rules.
- Word lemmas, morphological grouping, semantic vocabulary concepts, pronunciation scoring, translation questions, definitions, or free-text answers.
- Cross-book vocabulary earning, shared progress between editions, global learner vocabulary, or cross-user audio deduplication.
- Individually revoking an Earned Vocabulary Item or decaying vocabulary mastery.
- Multiple simultaneous unfinished Learning Passages within one Learning Book.
- Automatic advancement at 100% Reveal Progress.
- XP, streaks, leaderboards, lives, aggregate mastery scores, social features, or competitive mechanics.
- Paid-plan packaging, public rollout, or final pricing. The allowlisted beta will gather non-content usage measurements first.
- A general-purpose background-job framework for unrelated Readest workloads.
- Changes to ordinary reader access, reading progress, or existing live TTS behavior.

## Further Notes

- The domain glossary is the source of truth for capitalized Learning Mode terminology. The architectural decisions for Postgres authority, Azure Batch Synthesis, Cloudflare Queues, private R2 storage, browser extraction, canonical Word Occurrences, authenticated API access, the separate Learning Passage Player, and content-free telemetry remain binding.
- The central learning loop deliberately distinguishes visibility from earning. Reveal Progress answers “how much of this passage can I see?” while Earned Vocabulary Items record successful auditory recognition within this Learning Book.
- Book-scoped earning intentionally allows momentum within a book without making a new book begin partially completed. This is a product choice, not a limitation of the schema.
- The first vertical slice should establish the canonical content and persistence path before introducing costly asynchronous synthesis. Ticket planning should preserve that tracer-bullet order and keep each change small enough for direct review.
- This specification is stored locally for fork-specific planning and must not be published to the upstream `readest/readest` issue tracker without explicit user authorization.
