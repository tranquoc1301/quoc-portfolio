#!/usr/bin/env bash
# Stop hook: lint and type-check uncommitted code before the agent finishes.
# Exit 2 sends the output back to the agent so it can fix the errors.
input=$(cat)
# Already continuing because of this hook: let the agent stop, to avoid a loop.
[ "$(jq -r '.stop_hook_active // false' <<<"$input")" = "true" ] && exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0
[ -n "$(git status --porcelain -- '*.ts' '*.tsx' '*.mjs' '*.json')" ] || exit 0
[ -d node_modules ] || exit 0

if ! out=$(bun run lint 2>&1); then
  printf 'bun run lint failed:\n%s\n' "$out" >&2
  exit 2
fi
# typegen first: route types such as LayoutProps are not committed.
if ! out=$({ bunx next typegen && bunx tsc --noEmit; } 2>&1); then
  printf 'tsc --noEmit failed:\n%s\n' "$out" >&2
  exit 2
fi
