#!/bin/bash
# Setup apxfit with https://github.com/surjayanjati/apxfit.git
# Run from apxfit root: ./scripts/setup-github.sh

set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
REPO="https://github.com/surjayanjati/apxfit.git"

# Ensure we're in a git repo (init if not)
if ! git rev-parse --is-inside-work-tree &>/dev/null; then
  echo "Initializing git repository..."
  git init
else
  echo "Existing git repository found."
fi

# Add or update remote
if git remote get-url origin &>/dev/null; then
  echo "Setting origin to $REPO"
  git remote set-url origin "$REPO"
else
  echo "Adding remote origin $REPO"
  git remote add origin "$REPO"
fi

git remote -v
echo ""
echo "Next steps (run these from apxfit/):"
echo "  1. git add ."
echo "  2. git commit -m \"Initial commit\""
echo "  3. git branch -M main"
echo "  4. git push -u origin main"
echo ""
echo "If the remote already has content, pull first:"
echo "  git pull origin main --allow-unrelated-histories"
echo "  # resolve conflicts if any, then: git push -u origin main"
