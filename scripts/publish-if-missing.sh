#!/usr/bin/env bash
# Publishes the version in package.json unless npm already has it, retrying a
# few times: provenance needs Sigstore's transparency log, which now and then
# answers with a server error.
set -euo pipefail

name=$(node -p "require('./package.json').name")
version=$(node -p "require('./package.json').version")
attempts=${PUBLISH_ATTEMPTS:-5}
delay=${PUBLISH_RETRY_DELAY:-30}

# After a failed release, only publish a version that got as far as being tagged
# on this commit. Anything that broke earlier must stay a failure.
if [[ ${1:-} == --require-tag ]]; then
  tagged=$(git ls-remote origin "refs/tags/v$version" "refs/tags/v$version^{}" | tail -1 | cut -f1)
  if [[ $tagged != "$(git rev-parse HEAD)" ]]; then
    echo "v$version is not tagged on this commit, so the release failed before publishing." >&2
    exit 1
  fi
  if [[ $(npm view "$name@$version" version 2>/dev/null || true) == "$version" ]]; then
    echo "npm already has $name@$version, so the release failed at a later step." >&2
    exit 1
  fi
fi

for ((attempt = 1; attempt <= attempts; attempt++)); do
  if [[ $(npm view "$name@$version" version 2>/dev/null || true) == "$version" ]]; then
    echo "$name@$version is on npm."
    exit 0
  fi
  if npm publish --provenance --access public; then
    exit 0
  fi
  if ((attempt < attempts)); then
    echo "Publish attempt $attempt of $attempts failed. Retrying in $((delay * attempt))s." >&2
    sleep $((delay * attempt))
  fi
done

echo "Could not publish $name@$version after $attempts attempts." >&2
exit 1
