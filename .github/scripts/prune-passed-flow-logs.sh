#!/bin/bash
# Usage: prune-passed-flow-logs.sh <log_dir> <junit_report>
#
# Keeps artifacts small by dropping the debug output of flows that passed first time: Maestro writes
# one `<flow name>/` per flow (full device logcat, screenshots, hierarchies), named like the JUnit
# testcase. Kept: failed flows, flows that passed only after a `retry` attempt failed (flaky), suite-level
# logs and app logs, and anything the report doesn't name (reruns). No report or no testcase (Maestro
# crashed): keeps everything.

set -euo pipefail

LOG_DIR="$1"
REPORT="$2"
RETRY_FAILED='retryCommand: Attempt [0-9]+ failed'

if [ ! -d "$LOG_DIR" ] || [ ! -f "$REPORT" ]; then
  exit 0
fi

TESTCASES=$(grep -o '<testcase [^>]*>' "$REPORT" || true)
if [ -z "$TESTCASES" ]; then
  exit 0
fi

attribute() {
  sed -E "s/.* $1=\"([^\"]*)\".*/\1/"
}

xml_unescape() {
  sed -e 's/&lt;/</g' -e 's/&gt;/>/g' -e 's/&quot;/"/g' -e "s/&apos;/'/g" -e 's/&amp;/\&/g'
}

PRUNED=0
FLAKY=0
while IFS= read -r testcase; do
  [ "$(attribute status <<< "$testcase")" = "SUCCESS" ] || continue
  name=$(attribute name <<< "$testcase" | xml_unescape)
  name=${name//\//_}
  case "$name" in
    "" | . | ..) continue ;;
  esac
  [ -d "$LOG_DIR/$name" ] || continue
  if grep -rqsE --include=maestro.log "$RETRY_FAILED" "$LOG_DIR/$name"; then
    FLAKY=$((FLAKY + 1))
    continue
  fi
  rm -rf "${LOG_DIR:?}/$name"
  PRUNED=$((PRUNED + 1))
done <<< "$TESTCASES"

echo "Pruned logs of $PRUNED passed flow(s) in $LOG_DIR (kept $FLAKY flaky pass(es))"
