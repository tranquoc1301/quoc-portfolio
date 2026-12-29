---
name: ship-pr
description: Take the finished work in this repo to an open pull request - branch, checks, commit, CodeRabbit review, push.
disable-model-invocation: true
---

# ship-pr

Stop and report if a step fails and you cannot fix it. Never merge the PR.

1. **Scope.** Read `git status` and `git diff`. Commit only what belongs to this
   task; ask about unrelated changes. Never commit `.env`.
2. **Branch.** On `main`, or on a branch whose PR is already merged, create
   `<type>/<short-slug>` from `origin/main`.
3. **Check.** `bun run lint`, `bunx next typegen`, `bunx tsc --noEmit`,
   `bun run build`, `bun run smoke`.
4. **UI.** If visitors can see the change, run the `ui-check` skill.
5. **Docs.** Update `CLAUDE.md` or `README.md` if the change makes them wrong.
6. **Commit.** Conventional Commits in English (`feat:`, `fix:`, `refactor:`,
   `docs:`, `chore:`), one commit per logical change.
7. **Review.** Fast-forward the local base first (`git fetch origin main:main`),
   then `coderabbit review --base main`. Verify each finding against the
   code, fix the valid ones, say why you skip the others, then repeat step 3 and
   commit. Run the review at most twice.
8. **PR.** Push with `git push -u origin <branch>` and open a PR against `main`
   with `gh pr create`: what changed, why, and how it was verified.
9. **CI.** `gh pr checks --watch`. Fix failures on the same branch.

Finish with the PR link, skipped findings and anything not verified.
