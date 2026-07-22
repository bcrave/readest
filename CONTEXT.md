# Readest

Readest provides reading experiences for a user's digital books, including experiences designed for language learning.

## Language Learning

**Learning Language**:
The single language a learner selects for a book in Learning Mode. For the MVP, all spoken text in that book is treated as belonging to this language.
_Avoid_: Detected language, interface language, native language

**Learning Book**:
The exact imported EPUB file to which a learner's Learning Mode progress belongs. Different editions or files of the same title start without earned vocabulary and do not share passages or earning state.
_Avoid_: Title, work, edition group

**Learning Chapter**:
A selectable leaf entry in a Learning Book's table of contents, spanning from that entry's valid EPUB location to the next leaf entry in reading order. The MVP requires a usable table of contents and does not infer chapters from raw spine files.
_Avoid_: Spine item, parent TOC group, arbitrary section

**Learning Mode**:
An optional, passage-bounded reading experience in which a learner develops listening comprehension through repeated Learning Rounds and progressively reveals a Learning Passage. It permits revisiting completed passages but does not expose not-yet-created passage content; ordinary reading remains unrestricted outside Learning Mode.
_Avoid_: Language-learning app, quiz mode, study mode

**Learning Passage**:
A fixed, contiguous excerpt contained within one chapter, sized to an approximate listening-duration target, and bounded by complete sentences. A learner repeatedly studies it until its text is fully revealed or finishes it early; finishing early reveals the remaining text without treating it as earned. A passage at 100% Reveal Progress is immediately eligible for explicit advancement, even when it begins fully revealed. Completed passages retain their text, audio, progress, and round history and remain available for revisiting.
_Avoid_: Session, selection, excerpt

**Pending Learning Passage**:
A requested Learning Passage whose audio and timing artifacts are still being prepared. It is the learner's current passage, displays obscured text, survives app visits, permits cancellation, and cannot start a Learning Round until preparation succeeds. Cancelling removes its partial artifacts and leaves the Learning Position unchanged.
_Avoid_: Job, loading screen, draft passage

**Failed Learning Passage**:
A current Learning Passage whose preparation exhausted automatic retries. It preserves its request and Learning Position and requires the learner to retry preparation or cancel it.
_Avoid_: Abandoned passage, skipped passage, dead-letter job

**Target Duration**:
The learner's selected approximate normal-speed length for a Learning Passage: 5, 10, or 30 minutes. Changing playback speed during a Learning Round does not change the passage's text boundaries.
_Avoid_: Exact duration, session length, playback time

**Passage Voice**:
The voice used to produce a Learning Passage's audio and Quiz Prompts. It is chosen when the passage is created and remains fixed for that passage.
_Avoid_: Quiz voice, current voice, alternate voice

**Learning Position**:
The location in a book from which the next Learning Passage will begin. It starts at the beginning of a learner-selected chapter, advances sequentially only when the learner explicitly chooses to continue, skips Learning Chapters already covered by completed passages, and remains independent of ordinary reading progress. A learner can have at most one unfinished Learning Passage per book.
_Avoid_: Reading position, current page, playback position

**Chapter Complete**:
The state reached after the final Learning Passage in a Learning Chapter. Continuing requires the learner to confirm setup for the next Learning Chapter, with the previous Target Duration and Passage Voice offered as defaults.
_Avoid_: Automatic chapter advance, book complete

**Learning Book Complete**:
The state reached when completed Learning Passages cover every selectable Learning Chapter in a Learning Book. It remains independent of the book's ordinary reading status and retains all passages for revisiting.
_Avoid_: End of spine, ordinary reading completion

**Learning Round**:
One durable cycle in which a learner listens through their current Learning Passage and then attempts a limited set of distinct, unearned Vocabulary Items. An unfinished round resumes across app visits with its playback progress, randomized question order, selected targets, and Question Attempts intact. Before reaching the end, the learner may replay already-heard audio but may not skip unheard audio; each Vocabulary Item can appear at most once in the question phase. Each question grants one earning attempt, and an incorrect answer identifies the correct choice without earning it. Earnings are recorded immediately, but their newly revealed occurrences appear together after the question phase. Target selection combines randomness with higher priority for missed items and items that occur more frequently in the current passage, without guaranteeing immediate repetition; when eligible never-attempted items remain, at least one is included.
_Avoid_: Session, attempt, quiz, Listening Round

**Abandoned Learning Round**:
An unfinished Learning Round the learner explicitly ends. Its submitted Question Attempts and earned Vocabulary Items remain, unanswered targets are discarded, and its earnings become visible in the passage without treating the round as completed.
_Avoid_: Completed round, failed round, reset round

**Round Size**:
The number of Vocabulary Items a learner chooses to attempt in an upcoming Learning Round. The available choices are 5, 10, or 20, capped by the number of eligible items remaining in the Learning Passage.
_Avoid_: Intensity, quiz length, session size

**Question Attempt**:
The retained record of one submitted Word Bank choice, including its Learning Round, target Vocabulary Item, selected choice, result, and Quiz Prompt occurrence.
_Avoid_: Aggregate score, answer

**Round Summary**:
The end-of-round feedback showing Vocabulary Items earned out of attempted, Word Occurrences newly revealed, and Reveal Progress before and after the Learning Round.
_Avoid_: Score, XP, streak

**Word Bank**:
The independently generated and randomly ordered six written choices for one question when a learner hears a Vocabulary Item during a Learning Round. Its alternatives come only from Vocabulary Items in the current Learning Passage, and it shrinks only when fewer than six distinct items are available; seeing an unearned item in a Word Bank neither earns it nor reveals its Word Occurrences. Its generated choice order remains stable when an unfinished round resumes.
_Avoid_: Answer list, vocabulary list

**Quiz Prompt**:
The original Learning Passage audio for a complete sentence containing the question's target Vocabulary Item. A Quiz Prompt retains the passage voice and context and can be replayed without limit or penalty; its other Vocabulary Items are excluded from the Word Bank so the question has only one valid choice. When an item is tested across multiple rounds, its prompt rotates among available sentence occurrences and avoids immediately repeating the most recently used occurrence.
_Avoid_: Isolated word, alternate-voice prompt, synthesized quiz audio

**Vocabulary Item**:
A distinct spoken word form, including a spoken number, whose learning state is shared across all of its Word Occurrences within one book. Capitalization variants share one identity while occurrences retain their source spelling, and forms joined by internal apostrophes or hyphens remain intact. Inflected forms remain separate because the learner experiences them as different written and spoken forms; common function words participate like other forms. Earning one reveals all occurrences of that form, including those in future Learning Passages.
_Avoid_: Token, word record

**Word Occurrence**:
One appearance of a Vocabulary Item in a particular location in a book. An unrevealed occurrence is visually obscured while retaining its typographic footprint; it can be revealed without its Vocabulary Item being earned when a learner finishes a Learning Passage early.
_Avoid_: Vocabulary Item, token

Punctuation, quotation marks, whitespace, and non-text book content are not Word Occurrences and remain visible.

**Earned Vocabulary Item**:
A Vocabulary Item that the learner has correctly identified by hearing it during a Learning Round. For the MVP, earned status is monotonic and cannot be individually revoked.
_Avoid_: Revealed word, known word, mastered word

**Reveal Progress**:
The proportion of a Learning Passage's Word Occurrences currently visible to the learner, regardless of whether they were earned or revealed by finishing early.
_Avoid_: Vocabulary mastery, comprehension score
