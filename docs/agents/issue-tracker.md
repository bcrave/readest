# Issue tracker: GitHub

Issues and PRDs live in the upstream `readest/readest` GitHub repository. Use the `gh` CLI with `--repo readest/readest` for all operations.

## Conventions

- Create: `gh issue create --repo readest/readest --title "..." --body "..."`
- Read: `gh issue view <number> --repo readest/readest --comments`
- List: `gh issue list --repo readest/readest --state open`
- Comment: `gh issue comment <number> --repo readest/readest --body "..."`
- Label: `gh issue edit <number> --repo readest/readest --add-label "..."`
- Close: `gh issue close <number> --repo readest/readest --comment "..."`

## Pull requests as a triage surface

**PRs as a request surface: no.**

GitHub shares one number space across issues and pull requests. Resolve an ambiguous `#42` using `gh pr view 42 --repo readest/readest`, then fall back to `gh issue view 42 --repo readest/readest`.

## Skill operations

When a skill says “publish to the issue tracker,” create a GitHub issue in `readest/readest`.

When a skill says “fetch the relevant ticket,” run:

`gh issue view <number> --repo readest/readest --comments`

## Wayfinding operations

The map is one issue labelled `wayfinder:map`, with child issues used as tickets.

- Use GitHub sub-issues when available; otherwise use a task list in the map.
- Represent blocking relationships with GitHub issue dependencies when available.
- Claim work using `gh issue edit <number> --repo readest/readest --add-assignee @me`.
- Resolve work by commenting with the answer, closing the issue, and updating the map.
