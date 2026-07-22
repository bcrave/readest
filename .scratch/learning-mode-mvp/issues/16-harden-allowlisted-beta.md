# 16 — Harden the allowlisted beta

**What to build:** Make the completed Learning Mode flow safe to operate for an allowlisted beta by proving transactional behavior, privacy boundaries, observability, and one real preparation smoke path.

**Blocked by:** 05 — Recover or cancel passage preparation; 10 — Prioritize targets across repeated rounds; 13 — Complete Learning Chapters and the Learning Book; 15 — Delete all Learning Book data and artifacts

**Status:** ready-for-agent

- [ ] Every mutating API operation validates ownership and expected current state inside an authoritative transaction.
- [ ] Stable conflict responses return the authoritative current resource for invalid retries or multiple-tab races.
- [ ] Queue processing remains correct under at-least-once delivery across every preparation transition.
- [ ] One active preparation job per learner is enforced consistently across API and worker entry points.
- [ ] Product analytics and application logs exclude book text, Vocabulary Item strings, Word Bank choices, Quiz Prompt text, EPUB locators, raw provider content, private object URLs, and credentials.
- [ ] Allowed telemetry covers only non-content identifiers, lifecycle states, counts, requested and actual durations, voice IDs, playback completion, processing latency, aggregate correctness, retry categories, and completion events.
- [ ] Sentinel privacy tests prove forbidden content does not escape through successful analytics, API errors, worker failures, or provider error handling.
- [ ] Operational dashboards or queries can distinguish preparation latency, retry category, terminal failure, playback completion, round completion, and Learning Book completion without inspecting content.
- [ ] A deterministic end-to-end browser flow covers entry, durable passage creation, controlled ready state, listening, questions, revealing, explicit advancement, and resume.
- [ ] A narrow deployed-environment smoke test uses non-copyrighted German material to verify authenticated creation, Cloudflare Queue delivery, Azure synthesis, private R2 persistence, and authorized playback.
- [ ] The existing ordinary reader and live TTS regression suites remain green.
- [ ] Beta rollout remains server-controlled and does not expose unfinished Learning Mode behavior to non-allowlisted users.
