#!/bin/sh
# Claude Code Stop hook: when a turn ends with code changes, run the checks and hand any
# failure back to Claude to fix.
input=$(cat)
# Already sent back once this turn: let it stop, so a check it can't fix never loops forever.
case "$input" in *'"stop_hook_active":true'*|*'"stop_hook_active": true'*) exit 0 ;; esac

cd "$(git rev-parse --show-toplevel 2>/dev/null || pwd)" || exit 0
changed=$(git status --porcelain -- src scripts index.html public 2>/dev/null)
[ -z "$changed" ] && exit 0

if ! out=$( { npm run --silent check && npm test --silent; } 2>&1); then
  echo "Checks did not pass. Fix these before finishing (RULE.md):" >&2
  echo "$out" | tail -40 >&2
  exit 2
fi
exit 0
