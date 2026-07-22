# 03 — Submit passage preparation through Azure

**What to build:** Move a newly created Pending Learning Passage into asynchronous Azure Batch Synthesis through Cloudflare Queues without making the learner wait on an HTTP request.

**Blocked by:** 02 — Create and resume a Pending Learning Passage

**Status:** ready-for-agent

- [ ] Passage creation commits an authoritative preparation record and enqueues only its identifier.
- [ ] A dedicated Cloudflare Queue consumer claims eligible preparation work and submits one Azure Batch Synthesis request.
- [ ] The synthesis request uses the immutable Passage Voice and one continuous 24 kHz, 48 kbps mono MP3 output with word and sentence boundary data.
- [ ] The learner continues to see a durable Pending Learning Passage while submission and synthesis run asynchronously.
- [ ] HTTP passage creation does not wait for Azure submission or completion.
- [ ] At most one active preparation job is permitted per learner during the beta.
- [ ] Queue redelivery, API retries, and worker restarts do not create a second active Azure synthesis for the same preparation attempt.
- [ ] Cancelled, superseded, or non-Pending records are ignored safely by the consumer.
- [ ] Provider credentials and user content are excluded from application logs and analytics.
- [ ] Queue-consumer tests verify successful submission, duplicate delivery, stale messages, active-job limits, and transient submission failures.
