# 01 — Enter Learning Mode as an eligible learner

**What to build:** Let an authenticated, allowlisted learner enter Learning Mode from the reader's book menu for a supported German EPUB while keeping ordinary reading unchanged.

**Blocked by:** None — can start immediately

**Status:** ready-for-agent

- [ ] The reader's book menu offers Learning Mode on Readest Web without adding a new footer control.
- [ ] An authenticated, allowlisted learner can open Learning Mode for a user-imported EPUB with a usable table of contents.
- [ ] An unauthenticated learner is directed through the existing sign-in experience before access is granted.
- [ ] A signed-in learner outside the allowlist sees a clear beta-unavailable state.
- [ ] Unsupported formats and EPUBs without a usable leaf table-of-contents entry show a clear unsupported state.
- [ ] German is the only available Learning Language.
- [ ] Non-German or missing EPUB language metadata produces an overridable warning rather than a hard failure.
- [ ] Leaving Learning Mode returns to unrestricted ordinary reading without changing ordinary reading progress.
- [ ] Eligibility is enforced by the authenticated server boundary, not solely by hidden client controls.
- [ ] Reader-level and authenticated API tests cover allowed, denied, unsupported, and metadata-warning behavior.
