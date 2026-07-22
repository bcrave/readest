# Separate Learning Passage playback from live TTS

Readest's existing TTS controller synthesizes document SSML on demand and switches among live speech adapters, while Learning Mode plays immutable stored audio with persisted timing, resumable high-water seeking, variable playback rate, sentence highlighting, and sentence-level Quiz Prompts. Put those behaviors behind a separate Learning Passage Player module rather than adding persisted audio as another live TTS adapter; lower-level media helpers may still be shared.
