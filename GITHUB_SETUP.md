# GitHub Repository Setup — vibe-coder

**Status**: Git repo initialized locally. Ready to push to GitHub.

---

## Step 1: Create Repository on GitHub

Go to https://github.com/new and create a new repository:

**Settings**:
- **Repository name**: `vibe-coder`
- **Description**: "Multi-site project builder in minutes. Describe your app idea → get infrastructure automation."
- **Visibility**: Public ✅
- **Initialize with README**: ❌ (we already have one)
- **Add .gitignore**: ❌ (we already have one)
- **Add license**: MIT ✅

**Then click "Create repository"**

You'll get something like:
```
https://github.com/TTimOOns/vibe-coder
```

---

## Step 2: Push to GitHub (from your Mac)

After creating the repo on GitHub, run these commands **on your Mac**:

```bash
# Navigate to the vibe-coder folder
cd /Users/ttimoon/.claude/plugins/marketplaces/local-desktop-app-uploads/vibe-coder

# OR if you downloaded vibe-coder somewhere else, navigate there first

# Add the GitHub remote
git remote add origin https://github.com/TTimOOns/vibe-coder.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Step 3: Verify on GitHub

Go to https://github.com/TTimOOns/vibe-coder and check:

✅ All files are there (README.md, PLUGIN.md, skills/, docs/, etc.)  
✅ Initial commit shows "chore: initial commit - vibe coder v1.1.0"  
✅ 16 files created in first commit  

---

## Step 4: Update Repository URLs (if needed)

If you created the repo under a different GitHub org, update:

**PLUGIN.md**:
```yaml
repository: https://github.com/YOUR-ORG/vibe-coder
```

**package.json**:
```json
"repository": {
  "url": "https://github.com/YOUR-ORG/vibe-coder"
}
```

Then commit and push:
```bash
git add PLUGIN.md package.json
git commit -m "docs: update repository URLs"
git push
```

---

## Next Steps

### Release a Version
```bash
# Create a release tag
git tag -a v1.1.0 -m "Release v1.1.0 - Business context & design extraction"
git push origin v1.1.0
```

Then go to GitHub Releases and create a release from the tag.

### Continuous Deployment (Optional)
You can set up GitHub Actions to:
- Lint docs on push
- Auto-generate changelog
- Create release artifacts (ZIP, .plugin)

See `.github/workflows/` for examples (if added later).

---

## Quick Reference

**Your repository**: https://github.com/TTimOOns/vibe-coder

**Clone (for others)**:
```bash
git clone https://github.com/TTimOOns/vibe-coder.git
cd vibe-coder
```

**Install latest**:
```bash
# Download ZIP from releases
# Or copy folder from git clone
```

---

## Verification Checklist

After pushing to GitHub:

- ✅ Repository exists at https://github.com/TTimOOns/vibe-coder
- ✅ All 16 files are visible
- ✅ README.md renders correctly
- ✅ PLUGIN.md shows plugin metadata
- ✅ Package.json is valid
- ✅ Initial commit message is clear
- ✅ Repository URL in PLUGIN.md/package.json is correct
- ✅ .gitignore is working (no node_modules, .env, etc.)

---

## Need Help?

If you get stuck during `git push`:

**Common issues**:

1. **"fatal: repository not found"**
   - Make sure the repo exists on GitHub
   - Check URL spelling: `https://github.com/TTimOOns/vibe-coder.git`

2. **"Permission denied"**
   - Make sure GitHub CLI is authenticated: `gh auth login`
   - Or use HTTPS + Personal Access Token

3. **"Branch 'main' set up to track 'origin/main'..."**
   - This is fine! It means it worked.

---

**Once pushed to GitHub, you're done!** 🎉

Your plugin is now:
- ✅ Version controlled
- ✅ Publicly available
- ✅ Easy to share
- ✅ Ready for collaborators

