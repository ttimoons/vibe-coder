#!/bin/bash

# push-to-github.sh — Automated GitHub push for vibe-coder plugin
# Run this on your Mac after creating the GitHub repository

set -e

echo "🚀 Pushing vibe-coder to GitHub..."
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
GITHUB_USERNAME="${GITHUB_USERNAME:-TTimOOns}"
REPO_NAME="vibe-coder"
GITHUB_URL="https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

echo -e "${BLUE}Configuration:${NC}"
echo "  Username: $GITHUB_USERNAME"
echo "  Repo: $REPO_NAME"
echo "  URL: $GITHUB_URL"
echo ""

# Check if we're in the vibe-coder directory
if [ ! -f "PLUGIN.md" ]; then
    echo "❌ Error: This script must be run from the vibe-coder directory"
    echo "   (where PLUGIN.md exists)"
    exit 1
fi

# Check if .git exists
if [ ! -d ".git" ]; then
    echo "❌ Error: No .git directory found"
    echo "   Run 'git init' first"
    exit 1
fi

# Step 1: Configure git (if not already configured)
echo -e "${YELLOW}Step 1/5: Configuring git...${NC}"
git config user.name "TTimOOns" 2>/dev/null || true
git config user.email "patrice@antilop.dev" 2>/dev/null || true
echo -e "${GREEN}✅ Git configured${NC}"
echo ""

# Step 2: Add remote
echo -e "${YELLOW}Step 2/5: Adding GitHub remote...${NC}"
if git remote | grep -q origin; then
    echo "   Remote 'origin' already exists"
    git remote set-url origin "$GITHUB_URL"
    echo -e "${GREEN}✅ Remote URL updated${NC}"
else
    git remote add origin "$GITHUB_URL"
    echo -e "${GREEN}✅ Remote 'origin' added${NC}"
fi
echo ""

# Step 3: Ensure main branch
echo -e "${YELLOW}Step 3/5: Configuring main branch...${NC}"
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "main" ]; then
    git branch -M main
    echo -e "${GREEN}✅ Branch renamed to 'main'${NC}"
else
    echo "   Already on 'main' branch"
fi
echo ""

# Step 4: Check if there are commits
echo -e "${YELLOW}Step 4/5: Checking commits...${NC}"
COMMIT_COUNT=$(git rev-list --count HEAD)
if [ "$COMMIT_COUNT" -eq 0 ]; then
    echo "❌ No commits found. Run 'git add .' and 'git commit -m \"...\"' first"
    exit 1
else
    echo -e "${GREEN}✅ Found $COMMIT_COUNT commit(s)${NC}"
fi
echo ""

# Step 5: Push to GitHub
echo -e "${YELLOW}Step 5/5: Pushing to GitHub...${NC}"
git push -u origin main

echo ""
echo -e "${GREEN}✅ SUCCESS!${NC}"
echo ""
echo "Your repository is now live at:"
echo -e "${BLUE}$GITHUB_URL${NC}"
echo ""
echo "Next steps:"
echo "  1. Go to: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo "  2. Verify all files are there"
echo "  3. Create a Release (optional): https://github.com/$GITHUB_USERNAME/$REPO_NAME/releases"
echo "  4. Share with team!"
echo ""
