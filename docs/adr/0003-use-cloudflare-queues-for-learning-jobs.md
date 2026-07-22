# Use Cloudflare Queues for Learning Mode jobs

Readest Web already runs on Cloudflare Workers, while Azure passage synthesis completes asynchronously. Use Cloudflare Queues and a dedicated consumer Worker to process Learning Mode jobs, including delayed status polling and dead-letter handling, instead of introducing BullMQ and Redis; Next.js API routes create authoritative Postgres job records and enqueue their identifiers rather than performing slow work in request handlers.
