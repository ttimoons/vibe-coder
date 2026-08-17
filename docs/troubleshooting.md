# Troubleshooting Guide

Common issues and solutions when using the Vibe Coding Orchestrator Plugin.

---

## Phase 0: CLI Validation Issues

### Issue: "Command not found: gh"

**Symptom**:
```
Phase 0 Checklist
❌ GitHub CLI (gh)    | Missing  | —          | —
```

**Cause**: GitHub CLI not installed.

**Solution**:
```bash
# Install GitHub CLI
npm install -g gh

# Verify
gh --version
```

---

### Issue: "gh auth status" Shows "Not Logged In"

**Symptom**:
```
⚠️ GitHub CLI (gh)    | Auth needed | 2.45.0 | Not logged in
```

**Cause**: GitHub CLI installed but not authenticated.

**Solution**:
```bash
# Authenticate
gh auth login

# Choose: GitHub.com → HTTPS → Paste auth token

# Verify
gh auth status
# Expected: "Logged in to github.com as <YOUR_USERNAME>"
```

---

### Issue: "netlify status" Shows "Not Logged In"

**Symptom**:
```
⚠️ Netlify CLI      | Auth needed | 17.14.2   | Not logged in
```

**Cause**: Netlify CLI installed but not authenticated.

**Solution**:
```bash
# Authenticate
netlify login

# Browser will open for OAuth

# Verify
netlify status
# Expected: "You are logged in as user@example.com"
```

---

### Issue: "Node.js 16" Shows "Below Minimum"

**Symptom**:
```
❌ Node.js & npm   | Below min  | 16.0.0 / 8.0.0 | —
```

**Cause**: Node.js version too old. Need 18+.

**Solution**:
```bash
# Uninstall Node.js 16
# Download Node.js 18+ from https://nodejs.org/

# Verify
node --version  # Should be 18+
npm --version   # Should be 9+
```

---

### Issue: "Git 2.20" Shows "Below Minimum"

**Symptom**:
```
❌ Git             | Below min  | 2.20.0     | —
```

**Cause**: Git version too old.

**Solution** (Windows):
```bash
# Download Git for Windows from https://git-scm.com/
# Run installer, accept defaults

# Verify
git --version  # Should be 2.30+
```

---

## Phase 1: Discovery Interview Issues

### Issue: Claude Asks Too Many Questions

**Symptom**: Claude asks 5+ follow-up questions, user gets tired.

**Cause**: Conversational discovery is checking clarity, but overdoing it.

**Solution**: 
- Answer straightforwardly: "Just ask your 3-4 main questions, please"
- Claude will adjust and be more concise

---

### Issue: Generated Spec Doesn't Match My Idea

**Symptom**: Spec focuses on wrong feature or misses key requirement.

**Cause**: Discovery questions didn't capture intent clearly.

**Solution**:
- Say: "This isn't quite right. Let me add: [clarification]"
- Claude regenerates spec based on your feedback
- Approve when correct

---

## Phase 2: Infrastructure Issues

### Issue: "Repository Already Exists"

**Symptom**:
```
Error: Repository <project-slug> already exists
```

**Cause**: GitHub repo with that name already exists in your account.

**Solution**:
- Use a different project slug (more unique)
- Or delete the old repo if you don't need it

---

### Issue: "GitHub CLI Not Authenticated"

**Symptom**:
```
Error: You are not authenticated. Run 'gh auth login'
```

**Cause**: Auth expired or not set.

**Solution**:
```bash
gh auth logout
gh auth login
# Follow prompts
```

---

### Issue: "Netlify Site Creation Failed"

**Symptom**:
```
Error: Netlify token invalid or expired
```

**Cause**: Netlify auth expired.

**Solution**:
```bash
netlify logout
netlify login
# Browser opens for OAuth
```

---

### Issue: "Supabase Project Creation Failed"

**Symptom**:
```
Error: Unable to create Supabase project. Quota exceeded?
```

**Cause**: You've hit Supabase project limit (free tier: 2 projects).

**Solution**:

**Option A** (Recommended): Use multi-site strategy
- Don't create new Supabase project
- Reuse existing project
- Tables will be prefixed with new site slug
- Much cheaper

**Option B**: Upgrade Supabase plan
- Paid tier allows 10+ projects

**Option C**: Delete unused Supabase project
- Free up quota for new projects

---

### Issue: "Infisical Secret Creation Failed"

**Symptom**:
```
Error: Project not found in Infisical
```

**Cause**: Infisical project `antilop-secrets` doesn't exist.

**Solution**:
1. Go to Infisical dashboard: https://secrets.antilop.dev
2. Create project manually: `antilop-secrets`
3. Create environment: `production`
4. Retry project bootstrap

---

### Issue: ".env File Not Created"

**Symptom**:
```
Error: No .env.local found in project directory
```

**Cause**: Step 3 didn't complete successfully.

**Solution**:
```bash
# Manually create .env.local
touch .env.local

# Add required vars (from Supabase dashboard + Netlify)
echo "NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co" >> .env.local
echo "NEXT_PUBLIC_SUPABASE_ANON_KEY=..." >> .env.local
```

---

### Issue: "Netlify env:import Failed"

**Symptom**:
```
Error: Failed to sync environment variables to Netlify
```

**Cause**: Netlify site not linked to repo properly.

**Solution**:
```bash
# Re-link Netlify site
netlify unlink
netlify init
# Follow prompts to link to GitHub repo

# Retry env import
netlify env:import .env.local
```

---

## Phase 3: Launch Preview Issues

### Issue: "Port 3000 Already in Use"

**Symptom**:
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Cause**: Another process is already using port 3000.

**Solution**:
1. Claude automatically suggests: `/local-instances`
2. View running dev servers
3. Choose which one to stop
4. Retry `npm run dev`

---

### Issue: "npm install Failed"

**Symptom**:
```
Error: npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Cause**: Dependency conflict in `package.json`.

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Retry install with legacy flag
npm install --legacy-peer-deps

# Retry dev server
npm run dev
```

---

### Issue: "Dev Server Won't Start"

**Symptom**:
```
error - ReferenceError: Cannot find module 'next'
```

**Cause**: Dependencies not installed properly.

**Solution**:
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Retry
npm run dev
```

---

### Issue: "Connection Refused on localhost:3000"

**Symptom**: Dev server starts but page won't load.

**Cause**: 
- Firewall blocking localhost
- Dev server process crashed silently

**Solution**:
```bash
# Check if process is running
lsof -i :3000

# If not running:
npm run dev

# Check logs for errors
# Look for "Ready in X.XXs" message
```

---

## Phase 4: Summary Issues

### Issue: Links in Summary Are Wrong

**Symptom**: GitHub link points to wrong repo, Netlify link is broken.

**Cause**: Project slug wasn't saved correctly.

**Solution**:
- Check GitHub: https://github.com/your-username/
- Verify Netlify: https://app.netlify.com/sites
- Copy correct links manually

---

### Issue: No-Index Removal Instructions Unclear

**Symptom**: Can't find where to remove no-index tag.

**Cause**: Meta tag location unclear, or multiple places need updating.

**Solution**:

**Step 1**: Find and remove meta tag
```bash
# Search in your project
grep -r "noindex" .

# Output should show:
# ./src/app/layout.tsx:  <meta name="robots" content="noindex, nofollow" />
```

**Step 2**: Open file and remove the line
```
// Before:
<meta name="robots" content="noindex, nofollow" />

// After:
(line deleted entirely)
```

**Step 3**: Update robots.txt
```
// Before:
User-agent: *
Disallow: /

// After:
User-agent: *
Disallow: 
```

**Step 4**: Commit and push
```bash
git add .
git commit -m "chore: remove no-index before production"
git push
```

**Step 5**: Wait for Netlify redeploy (automatic)

---

## General Issues

### Issue: "Claude Keeps Asking Me the Same Questions"

**Symptom**: After approving spec, Claude asks discovery questions again.

**Cause**: Skills didn't hand off properly.

**Solution**:
- Say: "Let's skip discovery, I have my spec. Proceed with bootstrap"
- Claude will jump to `project-bootstrap` Phase 0

---

### Issue: "My Supabase Tables Aren't Being Created"

**Symptom**: Project runs but database queries fail: `relation "fleur_landing_users" does not exist`.

**Cause**: Code generation didn't create tables in Supabase.

**Solution**:

**Option A**: Create tables manually
1. Go to Supabase dashboard
2. Create tables with correct names: `<slug>_users`, `<slug>_bookings`, etc.
3. Restart dev server

**Option B**: Check migrations
```bash
# Verify migrations exist
ls -la supabase/migrations/

# Run migrations
supabase db push
```

---

### Issue: "Infisical Secrets Not Syncing to Netlify"

**Symptom**: App works locally but fails on Netlify: `SUPABASE_URL is undefined`.

**Cause**: Env vars not imported into Netlify from Infisical.

**Solution**:
```bash
# Manually sync from Infisical
infisical export --format=env > .env.temp

# Import into Netlify
netlify env:import .env.temp

# Redeploy Netlify
netlify deploy --prod

# Clean up temp file
rm .env.temp
```

---

### Issue: "Can't Clone Repo on New Machine"

**Symptom**: `Permission denied` when cloning private GitHub repo.

**Cause**: GitHub SSH key not set up.

**Solution**:
```bash
# Option A: Use HTTPS (easier)
git clone https://github.com/your-username/project-slug.git

# Option B: Set up SSH key
# https://docs.github.com/en/authentication/connecting-to-github-with-ssh

# Then:
git clone git@github.com:your-username/project-slug.git
```

---

### Issue: ".env File Accidentally Committed to GitHub"

**Symptom**: GitHub shows `.env` in repo, secrets exposed.

**Cause**: `.gitignore` not updated before first commit.

**Solution** (immediately):
1. **Rotate all secrets** (assume compromise)
   - New Supabase service role key
   - New Netlify token
   - New GitHub token
2. **Remove .env from Git history**
   ```bash
   git rm --cached .env.local
   git commit -m "chore: remove .env from history"
   git push
   ```
3. **Update .gitignore**
   ```
   *.env
   *.env.local
   .env.example (no secrets here)
   ```
4. **Update Infisical** with new secrets

---

## Getting Help

### Still Stuck?

1. **Check the logs**:
   ```bash
   # Dev server logs
   npm run dev 2>&1 | tee dev.log
   
   # Git logs
   git log --oneline -5
   ```

2. **Search docs**:
   - `architecture.md` — System design
   - `multi-site-strategy.md` — Data isolation
   - `README.md` — Quick start

3. **Minimal reproduction**:
   - Create a new site with the plugin from scratch
   - Does it work? → Issue is site-specific
   - Doesn't work? → Likely system-wide (CLI/auth issue)

4. **Check CLI versions**:
   ```bash
   gh --version
   netlify --version
   supabase --version
   infisical --version
   node --version
   npm --version
   git --version
   ```

5. **Clear caches**:
   ```bash
   npm cache clean --force
   git gc --aggressive
   ```

---

## Contact

**For plugin bugs or enhancement requests**:
- GitHub Issues: https://github.com/antilop/vibe-coding-plugin/issues
- Email: TTimOOns via Antilop Media

**For Supabase issues**:
- https://supabase.com/docs
- https://discord.gg/Xn3xNxKxKt

**For Netlify issues**:
- https://netlify.com/docs
- https://answers.netlify.com

**For Infisical issues**:
- https://infisical.com/docs
- https://github.com/Infisical/infisical/discussions
