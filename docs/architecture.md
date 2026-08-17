# Architecture

## Plugin Structure

```
vibe-coder/
├── PLUGIN.md                              # Plugin manifest
├── README.md                              # User guide (quick start)
├── skills/
│   ├── vibe-coding-orchestrator.skill     # Skill 1: Discovery
│   └── project-bootstrap.skill            # Skill 2: Infrastructure
└── docs/
    ├── architecture.md                    # This file
    ├── multi-site-strategy.md             # Deep dive on isolation
    └── troubleshooting.md                 # Common issues
```

## Workflow Architecture

### Discovery → Infrastructure → Code → Preview

```
┌──────────────────────────────────────────────────────────────────┐
│  vibe-coding-orchestrator                                        │
│  Part A: App Idea (3 questions)                                  │
│  ├─ Q1: Primary action?                                          │
│  ├─ Q2: Who uses it? (single / multi-user)                      │
│  └─ Q3: Vibe/aesthetic?                                          │
│  Part B: Business Context (2 questions)                          │
│  ├─ Q4: Business name & what you do?                             │
│  └─ Q5: Address/phone OR Google Maps link OR image?              │
│       → Extract: name, address, phone, hours                     │
│       → Extract: color palette, fonts (from image/photo)         │
│  Part C: Design & Tech (2 questions)                             │
│  ├─ Q6: Show me your preferred look (image/link/description)    │
│  │     → Extract: colors, typography, design style, mood         │
│  └─ Q7: Tech preferences? (optional)                             │
│  Output: Detailed spec with business context + design palette    │
└────────────────────────────┬─────────────────────────────────────┘
                             ↓
                  User validates & approves spec
                             ↓
         Handoff package (businessContext + design) 
                             ↓
┌──────────────────────────────────────────────────────────────────┐
│  project-bootstrap                                               │
│  ├─ Phase 0: CLI validation (cockpit checklist)                 │
│  ├─ Phase 1: Interview (personalized with business context)     │
│  ├─ Phase 2: Infrastructure                                     │
│  │  ├─ Step 1: GitHub repo                                      │
│  │  ├─ Step 2: Supabase (check / create)                        │
│  │  ├─ Step 3–5: Netlify + Env files + Infisical                │
│  │  ├─ Step 6: Initial commit                                   │
│  │  └─ Step 7: Code gen (design tokens + business branding)     │
│  ├─ Phase 3: Launch preview (port check)                        │
│  └─ Phase 4: Summary (links + design applied)                   │
└──────────────────────────────────────────────────────────────────┘
```

## Phase 0 — CLI Validation Cockpit

**Purpose**: Ensure all required tools are installed and authenticated before proceeding.

**Checks**:
1. Node.js & npm (version check)
2. Git (version check, get username)
3. GitHub CLI (`gh auth status` → extract username)
4. Netlify CLI (`netlify status` → extract email)
5. Supabase CLI (installed, auth deferred to Phase 2)
6. Infisical CLI (installed, auth deferred to Phase 2)

**Display**: ASCII art cockpit table with:
- Tool name
- Status (✅ Ready, ⚠️ Auth needed, ❌ Missing)
- Version
- User/Auth info

**Behavior**:
- If any check fails: **Stop and guide installation/auth**
- If all pass: **Proceed to Phase 1**

---

## Phase 1 — Discovery Interview (7 Questions)

**Purpose**: Gather user intent + business context + design inspiration without technical jargon.

**Tone**: Conversational, friendly, no CLI/code language.

**Questions** (asked one-by-one, conversational flow):

### Part A: App Idea (3 questions)
1. **Primary action**: "When someone opens this app, what's the first thing they'd do?"
2. **Users**: "Is this just for you and your team, or do other people sign up?"
3. **Vibe**: "How do you want it to feel? (calm, energetic, professional, playful)"

### Part B: Business Context (2 questions)
4. **Business name**: "Tell me about your business — what's it called, what do you do?"
5. **Business contact info** (optional, multiple options):
   - **Option A**: Direct text "Address + phone?"
   - **Option B**: Google Maps link → Claude fetches name, address, phone, hours, photos
   - **Option C**: Image upload (website/logo/brochure) → Claude extracts colors, fonts, style

### Part C: Design & Tech (2 questions)
6. **Design inspiration** (optional but helpful):
   - Image: website screenshot, logo, mood board → extract color palette, typography
   - Link: reference website → analyze design
   - Description: "luxury, warm tones" → interpret and suggest colors
7. **Tech** (optional): "Any framework preferences? Next.js is our default."

**Extracted Data** (used in handoff package):
```json
{
  "businessContext": { "name", "address", "phone", "hours", "website" },
  "designContext": {
    "colorPalette": { "primary", "secondary", "accent", "neutral" },
    "typography": { "headings", "body" },
    "mood": "...",
    "style": "..."
  }
}
```

**Output**: Collected answers + extracted design data → feeds into spec + handoff package.

---

## Phase 2 — Infrastructure (Steps 1–7)

### Step 1: GitHub Private Repo
```bash
gh repo create <project-slug> --private --clone
```
Creates and clones the repo locally.

### Step 2: Supabase (Multi-Site Strategy)
```bash
supabase projects list
# If empty → create first Supabase project
# If exists → reuse same project
```

**Key**: One Supabase project for all sites. Tables prefixed with `<project-slug>_`.

Auth persists across all sites via `supabase` CLI.

### Step 3–5: Environment Files & Netlify
- Create `.env.local` with Supabase + Netlify keys
- Create `.env.example` (for GitHub, no sensitive values)
- Add `*.env*` to `.gitignore`
- Run `netlify init` to link repo to Netlify site
- Run `netlify env:import .env.local` to sync vars

### Step 5.5: Infisical Secrets Backup
```bash
infisical init
infisical secrets set \
  <project-slug>_NEXT_PUBLIC_SUPABASE_URL="..." \
  <project-slug>_SUPABASE_ANON_KEY="..."
```

**Key**: One Infisical project for all sites. Secrets prefixed with `<project-slug>_`.

### Step 6: Initial Commit
```bash
git add .
git commit -m "chore: project bootstrap"
git push -u origin main
```

### Step 7: Code Generation & Design Integration

#### Design Integration (if handoff package received)

If design context was extracted from images/Google Maps/references:

**Tailwind Config**:
```javascript
module.exports = {
  theme: {
    colors: {
      primary: '#E8B4C4',      // extracted color (e.g., Rose Gold)
      secondary: '#9CAF88',    // extracted color (e.g., Sage Green)
      accent: '#FFD4E5',       // extracted color (e.g., Blush)
      neutral: '#FFFBF7',      // extracted color (e.g., Cream)
    },
    fontFamily: {
      serif: ['Playfair Display', 'serif'],  // extracted font
      sans: ['Lato', 'system-ui', 'sans-serif'],  // extracted font
    },
  },
}
```

**Generated Components** (with business branding):
- App title: Business name (not generic "My App")
- Footer: Business name, address, phone, hours
- Colors: All components use extracted color palette
- Fonts: Typography pre-configured
- Styling: Layout patterns matching extracted mood (spacious/compact, etc.)

#### Standard Code Generation
- Generate Next.js skeleton (or other framework)
- Add `robots.txt` with `Disallow: /`
- Add `<meta name="robots" content="noindex, nofollow" />` in layout
- Add comment: `{/* 🛡️ SEO Protection: Remove no-index before publishing */}`
- Generate Supabase tables with prefixes if DB needed

---

## Phase 3 — Launch Preview

**Purpose**: Start dev server with port conflict detection.

**Steps**:
1. Detect dev server port (Next.js: 3000, Vite: 5173)
2. Check if port is occupied: `lsof -ti :$port`
3. If occupied: Trigger `/local-instances` skill to let user manage processes
4. If free: Launch `npm run dev`
5. Display: "Dev server running at http://localhost:3000"

---

## Phase 4 — Summary (Plain Language)

Displays links and instructions:

```
✅ Projet créé !

🚀 Développer en local :
- Lance `npm run dev` pour voir sur http://localhost:3000

💾 Sauvegarder :
- Ton code est sur GitHub → GitHub.com/your/repo
- Modifie et sauvegarde (push) quand tu veux

📤 Publier en live :
- Quand prêt, clique "Publish" sur Netlify
- Lien : app.netlify.com/sites/your-project
```

Plus:
- Supabase dashboard link (if DB created)
- Infisical secrets link
- Instructions for removing no-index before production

---

## Decision Points

### Supabase Needed?

**YES** if:
- App stores persistent data (users, bookings, messages, etc.)
- Multi-user (sign-ups required)
- Real-time sync needed

**NO** if:
- Landing page only
- Static content
- Form submission to email
- Single-user tools

### Infisical Needed?

**YES** if:
- Team needs to access secrets
- Portability (multiple machines)
- Audit trail required

**NO** if:
- Solo developer
- Local-only dev

**Default**: Always back up to Infisical (safety + portability).

---

## Isolation Strategy

### Data Isolation (Supabase)

**Problem**: One Supabase project with multiple sites' tables mixing data.

**Solution**: Table prefix naming.

```
Shared Supabase Project
├─ fleur_landing_users           # App 1 users
├─ fleur_landing_bookings        # App 1 bookings
├─ yoga_studio_members           # App 2 members
└─ yoga_studio_classes           # App 2 classes
```

**Implementation**:
- Claude Code generates tables with prefix in Supabase migration
- App queries tables by prefix: `SELECT * FROM ${PROJECT_SLUG}_users`
- Row-level security (RLS) can be added for extra protection (future)

### Secret Isolation (Infisical)

**Problem**: One Infisical project with all apps' secrets.

**Solution**: Secret prefix naming.

```
Shared Infisical Project (antilop-secrets)
├─ fleur_landing_SUPABASE_URL
├─ fleur_landing_NETLIFY_TOKEN
├─ yoga_studio_SUPABASE_URL
└─ yoga_studio_NETLIFY_TOKEN
```

**Implementation**:
- Claude Code generates secret names with prefix
- App loads from `.env.local` (or Infisical CLI pull)
- Infisical UI lets team see all secrets (filtered by prefix tag)

### Deploy Isolation (Netlify)

**Problem**: One Netlify team with multiple sites.

**Solution**: Separate Netlify sites per project.

```
Netlify Team (antilop)
├─ Site: fleur-landing
│  └─ Domain: fleur-landing.elkatest.ch
├─ Site: yoga-studio
│  └─ Domain: yoga-studio.elkatest.ch
```

**Implementation**:
- Each site is independent
- Custom domain via `elkatest.ch` DNS
- Deploy pipelines isolated (one fails, others unaffected)

---

## Error Handling

### Phase 0 Failures
- Missing CLI → Guide install + auth
- Auth expired → Guide re-authentication
- Network issue → Suggest offline setup

### Phase 2 Failures
- GitHub repo exists → Ask user: overwrite or new slug
- Supabase quota exceeded → Suggest manual project creation
- Netlify limits reached → Suggest team plan upgrade

### Phase 3 Failures
- Port in use → Show `/local-instances` skill
- npm install fails → Suggest dependency audit
- Dev server won't start → Check Node.js version + logs

---

## Dependencies

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | 18+ | Runtime |
| npm | 9+ | Package manager |
| Git | 2.30+ | Version control |
| gh | Latest | GitHub CLI |
| netlify | Latest | Netlify CLI |
| supabase | Latest | Database |
| infisical | Latest | Secrets |

All CLIs installed via npm except Git (native installer for Windows).

---

## Future Enhancements

- [ ] Custom domain automation via Netlify API
- [ ] Supabase Edge Functions pre-setup
- [ ] Row-level security (RLS) templates
- [ ] CI/CD templates (GitHub Actions)
- [ ] Email service integration (SendGrid, Resend)
- [ ] Analytics setup (Posthog, Mixpanel)
- [ ] Error tracking (Sentry)
- [ ] Monitoring & alerting
- [ ] Staging/prod environment separation
