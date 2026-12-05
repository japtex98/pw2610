#!/usr/bin/env bash

set -euo pipefail

RESULTS_FILE="${1:?Usage: publish-proof.sh <playwright-results.json>}"
REPO="${REPO:?REPO is required}"
PR_NUMBER="${PR_NUMBER:?PR_NUMBER is required}"
HEAD_SHA="${HEAD_SHA:?HEAD_SHA is required}"
RUN_URL="${RUN_URL:?RUN_URL is required}"
GH_TOKEN="${GH_TOKEN:?GH_TOKEN is required}"

SUMMARY=$(node - "$RESULTS_FILE" <<'NODE'
const fs = require('fs');
const file = process.argv[2];
if (!fs.existsSync(file)) {
  process.stdout.write('0/0 passed');
  process.exit(0);
}
const results = JSON.parse(fs.readFileSync(file, 'utf8'));
let passed = 0;
let failed = 0;
const visit = (suite) => {
  if (suite.specs) {
    for (const spec of suite.specs) {
      for (const test of spec.tests || []) {
        const outcome = test.results?.at(-1)?.status;
        if (outcome === 'passed') passed += 1;
        if (outcome === 'failed' || outcome === 'timedOut' || outcome === 'interrupted') failed += 1;
      }
    }
  }
  for (const child of suite.suites || []) visit(child);
};
for (const suite of results.suites || []) visit(suite);
process.stdout.write(`${passed}/${passed + failed} passed`);
NODE
)

PROOF_DIR_ABSOLUTE="$(pwd)/proof-results/artifacts"
TEMP_PROOF_DIR=$(mktemp -d)
if [ -d "${PROOF_DIR_ABSOLUTE}" ]; then
  cp -R "${PROOF_DIR_ABSOLUTE}/." "${TEMP_PROOF_DIR}/"
fi
cp "${RESULTS_FILE}" "${TEMP_PROOF_DIR}/results.json"
BRANCH_PREFIX="${HEAD_SHA}"

git fetch origin pr-proof:pr-proof 2>/dev/null || true
if git show-ref --verify --quiet refs/heads/pr-proof; then
  git switch pr-proof
  git pull --ff-only origin pr-proof 2>/dev/null || true
else
  git switch --orphan pr-proof
  git rm -rf . 2>/dev/null || true
fi

mkdir -p "${BRANCH_PREFIX}"
rm -rf "${BRANCH_PREFIX:?}"
mkdir -p "${BRANCH_PREFIX}"

if [ -d "${TEMP_PROOF_DIR}" ]; then
  cp -R "${TEMP_PROOF_DIR}/." "${BRANCH_PREFIX}/"
fi
rm -rf "${TEMP_PROOF_DIR}"

git add "${BRANCH_PREFIX}"
git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
  commit -m "proof ${HEAD_SHA} for PR ${PR_NUMBER}" >/dev/null
git push --force origin pr-proof

BASE_URL="https://github.com/${REPO}/raw/pr-proof/${BRANCH_PREFIX}"
TRACE_URL=""
VIDEO_URL=""

while IFS= read -r -d '' file; do
  relative="${file#${BRANCH_PREFIX}/}"
  if [[ "${relative}" == *"trace.zip" ]]; then
    encoded=$(node -e "process.stdout.write(encodeURIComponent(process.argv[1]))" "${BASE_URL}/${relative}")
    TRACE_URL="https://trace.playwright.dev/?trace=${encoded}"
  fi
done < <(find "${BRANCH_PREFIX}" -type f -print0)

while IFS= read -r -d '' file; do
  relative="${file#${BRANCH_PREFIX}/}"
  if [[ "${relative}" == *.webm || "${relative}" == *.mp4 ]]; then
    VIDEO_URL="${BASE_URL}/${relative}"
    break
  fi
done < <(find "${BRANCH_PREFIX}" -type f -print0)

MARKER="<!-- agent-proof:${PR_NUMBER} -->"
BODY="${MARKER}
## 🎥 Verification proof

- Result: ${SUMMARY}
- [Workflow run](${RUN_URL})
"

if [ -n "${VIDEO_URL}" ]; then
  BODY="${BODY}- [MP4/video proof](${VIDEO_URL})
"
fi
if [ -n "${TRACE_URL}" ]; then
  BODY="${BODY}- [Playwright trace](${TRACE_URL})
"
fi

COMMENT_ID=$(gh api "repos/${REPO}/issues/${PR_NUMBER}/comments" --paginate \
  --jq ".[] | select(.body | contains(\"${MARKER}\")) | .id" \
  | head -n 1)

if [ -n "${COMMENT_ID}" ]; then
  gh api --method PATCH "repos/${REPO}/issues/comments/${COMMENT_ID}" -f body="${BODY}" >/dev/null
else
  gh pr comment "${PR_NUMBER}" --body "${BODY}" >/dev/null
fi
