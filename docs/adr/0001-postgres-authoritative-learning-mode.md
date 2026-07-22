# Keep Learning Mode state authoritative in Postgres

Learning Mode requires durable passages, book-wide vocabulary state, round history, and asynchronous audio-processing state. For the web MVP, Postgres is the source of truth for this state rather than extending Readest's local-first, last-writer-wins sync model, because Learning Mode already requires sign-in and online TTS and its fine-grained state would introduce unnecessary synchronization conflicts. A local read cache and offline behavior may be added later without changing ownership.
