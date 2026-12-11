#!/usr/bin/env bash
# Regenerates src/data/lastmod.ts from git history.
# Run before deploy: bash scripts/update-lastmod.sh
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

OUT=src/data/lastmod.ts

get_date() {
  git log -1 --format='%as' -- "$@" 2>/dev/null || true
}

cat > "$OUT" <<'HEADER'
/**
 * Last-modified dates per page, sourced from git history.
 * Run `scripts/update-lastmod.sh` to regenerate before a deploy.
 * Pages not listed here will omit lastmod from the sitemap.
 */
export const PAGE_LASTMOD: Record<string, string> = {
HEADER

emit() {
  local path="$1"; shift
  local d; d=$(get_date "$@")
  [ -n "$d" ] && printf "  '%s': '%s',\n" "$path" "$d" >> "$OUT"
}

emit "/" src/app/page.tsx src/data/site.ts src/data/courses.ts
emit "/courses" src/app/courses/page.tsx src/data/courses.ts
emit "/how-to-become-a-pilot" src/app/how-to-become-a-pilot/page.tsx
emit "/fee-structure" src/app/fee-structure/page.tsx src/data/courses.ts
emit "/education-loan" src/app/education-loan/page.tsx
emit "/about" src/app/about/page.tsx
emit "/contact" src/app/contact/page.tsx src/data/site.ts
emit "/scholarship-quiz" src/app/scholarship-quiz/page.tsx src/data/quiz.ts
emit "/blog" src/app/blog/page.tsx src/data/blog.tsx
emit "/privacy" src/app/privacy/page.tsx
emit "/terms" src/app/terms/page.tsx
emit "/cpss" src/app/cpss/page.tsx src/data/coursePages.ts

# Course detail pages all share coursePages.ts + courses.ts
for slug in commercial-pilot a320-cadet-pilot cabin-crew ground-staff airline-pilot-selection-adapt cadet-pilot-preparation; do
  emit "/courses/$slug" src/data/coursePages.ts src/data/courses.ts
done

echo "};" >> "$OUT"
echo "✓ Updated $OUT"
