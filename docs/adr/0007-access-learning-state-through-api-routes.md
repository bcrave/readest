# Access Learning Mode state through authenticated API routes

Learning Mode has transactional invariants spanning passages, rounds, vocabulary, attempts, and jobs. Browser clients access this state only through authenticated Next.js API routes, which enforce those rules and transact against Postgres; the queue consumer uses privileged server credentials for processing transitions. Postgres row-level security remains defense in depth rather than serving as the browser's business-logic interface.
