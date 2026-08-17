# File Index & Quick Reference

Complete guide to every file in the vibe-coding-orchestrator plugin.

---

## 📋 Root Documentation (Quick Start)

### README.md (Primary guide)
**For**: Users installing the plugin for the first time  
**Contains**:
- What the plugin does (5-minute overview)
- Installation steps
- Complete walkthrough (7 questions → live app)
- Quick commands (/help, /skills, etc.)
- Advanced topics (independent skills, cost optimization)
- Troubleshooting links

**Start here** if you're new to the plugin.

### QUICKSTART.md (Detailed walkthrough)
**For**: Users who want a concrete example with output  
**Contains**:
- Step-by-step with "flower shop booking platform" example
- Actual questions Claude asks
- Spec generated with business context + design
- Infrastructure setup phases
- Expected output (GitHub, Netlify, Supabase links)

**Read this** if you want to see what the plugin actually does with a real example.

### PLUGIN.md (Manifest)
**For**: Plugin installation & metadata  
**Contains**:
- Plugin name, version, author
- Required CLIs
- Trigger words
- Included skills
- Dependencies

**Reference only** (auto-read by Claude Desktop on install).

### CHANGELOG.md (Version history)
**For**: Understanding what changed and when  
**Contains**:
- v1.1.0 changes (business context + design extraction)
- v1.0.0 initial release
- Known limitations
- Roadmap (future features)

**Reference** to see what's new or track version history.

---

## 📚 Root Configuration

### package.json
**Purpose**: NPM metadata for plugin distribution  
**Contains**: name, version, dependencies, scripts

**Edit only if**: You're customizing the plugin for distribution.

### .gitignore
**Purpose**: Prevent accidentally committing sensitive files  
**Contains**: node_modules/, .env, secrets

**Don't edit** unless you know what you're doing.

### bootstrap.js
**Purpose**: Initialize plugin on startup (welcome message, CLI checks)  
**Contains**:
- Welcome message (ASCII art, bilingual)
- Auto-trigger patterns for vibe-coding-orchestrator
- Quick command handlers (/help, /skills, /status, etc.)
- localStorage for welcome message state

**Reference** to understand initialization flow.

---

## 🎯 Core Skills (Executable)

### skills/vibe-coding-orchestrator.skill (18 KB)
**What it does**: Conversational discovery → spec generation  
**For**: Initial brainstorming, turning ideas into specs  

**Workflow**:
- **Phase 1**: 7 questions (Part A: app idea, Part B: business context, Part C: design)
- **Phase 2**: Extract business info + design colors/fonts from images/Google Maps
- **Phase 3**: Generate detailed spec with business context + design palette
- **Phase 4**: Validate spec + hand off to project-bootstrap

**When to use**:
- User says: "crée-moi une appli pour...", "build me an app for...", "j'ai une idée"
- You need to turn vague ideas into detailed specs
- You need to extract design direction from images

**Triggers**: Automatically on app/landing page creation requests

### skills/project-bootstrap.skill (25 KB)
**What it does**: Automated infrastructure setup → code generation → preview  
**For**: Creating GitHub repos, Netlify sites, Supabase databases, live preview  

**Workflow**:
- **Phase 0**: Validate CLIs (cockpit checklist)
- **Phase 1**: Personalized interview (uses handoff package if available)
- **Phase 2**: Infrastructure setup (GitHub, Netlify, Supabase, Infisical)
- **Phase 3**: Launch dev server (with port conflict detection)
- **Phase 4**: Summary with links + design applied message

**When to use**:
- After spec is approved
- If you already have a spec (skip vibe-coding-orchestrator)
- You're ready to start building

**Triggers**: Automatically on project bootstrap requests, or manually via `/project-bootstrap` command

---

## 📖 Technical Documentation (Deep Dive)

### docs/architecture.md (7-phase reference)
**For**: Understanding how the workflow is structured  
**Contains**:
- Plugin structure diagram
- Phase 0: CLI validation (cockpit checklist)
- Phase 1: 7-question discovery
- Phase 2: Infrastructure steps (1-7)
- Phase 3: Launch preview
- Phase 4: Summary
- Handoff package structure
- Design integration details

**Read when**: You want to understand the technical flow or debug issues.

### docs/multi-site-strategy.md (Cost optimization)
**For**: Understanding data isolation & cost savings  
**Contains**:
- Multi-site architecture (one Supabase, one Infisical, multiple Netlify)
- Table naming convention (prefixed isolation)
- Secret naming convention (prefixed isolation)
- Cost comparison (with vs. without multi-site)
- Data isolation guarantees
- Scaling strategy

**Read when**: You're running multiple projects and want to understand isolation.

### docs/BUSINESS_CONTEXT_EXTRACTION.md (Design extraction guide)
**For**: Understanding how Claude analyzes images for design  
**Contains**:
- How to extract business info (text, Google Maps, images)
- Color palette analysis (hex codes, names, harmony)
- Typography detection (serif/sans-serif, weights, hierarchy)
- Design style recognition (aesthetic, mood, layout)
- Accessibility validation (WCAG contrast checking)
- Integration into code generation (Tailwind, CSS variables)
- Fallback strategies (low-quality images)
- Full data flow example

**Read when**: You want to understand design extraction deeply or implement similar features.

### docs/troubleshooting.md (25+ solutions)
**For**: Solving common problems  
**Contains**:
- Port conflicts
- Authentication errors
- GitHub CLI issues
- Netlify deployment problems
- Supabase table creation failures
- Infisical secret management
- Database errors
- SEO protection removal
- And more

**Read when**: Something doesn't work and you need quick solutions.

---

## 🎯 Optional Reference Files

### DEPLOYMENT.md (Distribution guide)
**For**: Plugin maintainers releasing new versions  
**Contains**:
- Versioning strategy
- Release checklist
- QA testing steps
- Distribution process

**Edit/read only if**: You're maintaining the plugin.

### INITIALIZATION.md (Welcome system details)
**For**: Understanding the welcome message & bootstrap flow  
**Contains**:
- Welcome message structure (ASCII art, bilingual)
- Storage strategy (localStorage)
- Auto-trigger patterns
- Quick command handlers

**Reference** for understanding initialization.

---

## 📊 Quick Navigation by Role

### For End Users (You want to build an app)
1. **START**: README.md → "Quick Start" section
2. **THEN**: QUICKSTART.md → flower shop example
3. **IF STUCK**: docs/troubleshooting.md
4. **QUESTIONS**: /help command in Claude Code

### For Plugin Maintainers
1. **UNDERSTAND**: architecture.md (workflow overview)
2. **KNOW COSTS**: multi-site-strategy.md
3. **DEBUG**: troubleshooting.md
4. **RELEASE**: DEPLOYMENT.md
5. **TRACK CHANGES**: CHANGELOG.md

### For Developers Extending the Plugin
1. **UNDERSTAND FLOW**: architecture.md
2. **UNDERSTAND DESIGN EXTRACTION**: BUSINESS_CONTEXT_EXTRACTION.md
3. **UNDERSTAND SKILLS**: vibe-coding-orchestrator.skill + project-bootstrap.skill
4. **UNDERSTAND BOOTSTRAP**: bootstrap.js + INITIALIZATION.md
5. **DEBUG ISSUES**: troubleshooting.md

---

## 📁 File Tree Summary

```
vibe-coder/
│
├─ ROOT FILES (Documentation + Config)
│  ├─ README.md                    ← START HERE (user guide)
│  ├─ QUICKSTART.md                ← Detailed walkthrough
│  ├─ PLUGIN.md                    ← Plugin manifest
│  ├─ CHANGELOG.md                 ← Version history
│  ├─ INDEX.md                     ← This file
│  ├─ INITIALIZATION.md            ← Welcome system
│  ├─ DEPLOYMENT.md                ← Release process
│  ├─ bootstrap.js                 ← Plugin initialization
│  ├─ package.json                 ← NPM metadata
│  └─ .gitignore                   ← Git ignore rules
│
├─ SKILLS (Executable Code)
│  └─ skills/
│     ├─ vibe-coding-orchestrator.skill   (Discovery → Spec)
│     └─ project-bootstrap.skill          (Infrastructure → Code)
│
└─ DOCUMENTATION (Technical Deep Dives)
   └─ docs/
      ├─ architecture.md                  ← 7-phase workflow
      ├─ multi-site-strategy.md           ← Cost optimization
      ├─ BUSINESS_CONTEXT_EXTRACTION.md   ← Design extraction guide
      └─ troubleshooting.md               ← 25+ solutions
```

---

## 📊 File Sizes

| File | Size | Purpose |
|------|------|---------|
| vibe-coding-orchestrator.skill | 18 KB | Discovery skill |
| project-bootstrap.skill | 25 KB | Infrastructure skill |
| BUSINESS_CONTEXT_EXTRACTION.md | 25 KB | Design extraction guide |
| architecture.md | 8 KB | Technical workflow |
| README.md | 15 KB | User guide |
| QUICKSTART.md | 10 KB | Detailed example |
| troubleshooting.md | 12 KB | Solutions |
| **TOTAL** | **~130 KB** | Complete plugin |

---

## 🔄 Common Workflows

### I want to build an app in 5 minutes
1. Open Claude Code
2. Say: "Créer une landing page pour mon restaurant"
3. Answer 7 questions
4. Review spec
5. Click "Start building" → live preview at localhost:3000

**Files involved**: vibe-coding-orchestrator.skill → project-bootstrap.skill

### I have a spec, just need infrastructure
1. Skip vibe-coding-orchestrator
2. Trigger project-bootstrap directly
3. Phase 0 validates CLIs
4. Phase 1 asks basic questions
5. Phase 2-4 auto-setup

**Files involved**: project-bootstrap.skill only

### I'm debugging a port conflict
1. Check docs/troubleshooting.md → "Port conflicts" section
2. Or run `/local-instances` command
3. Kill conflicting process
4. Resume

**Files involved**: docs/troubleshooting.md + /local-instances skill

### I'm releasing a new version
1. Update CHANGELOG.md (new features)
2. Update version in package.json + PLUGIN.md
3. Update skills if needed
4. Follow DEPLOYMENT.md checklist
5. Release to distribution

**Files involved**: CHANGELOG.md, DEPLOYMENT.md, PLUGIN.md, package.json

---

*Last updated: August 17, 2026*  
*For support, see docs/troubleshooting.md or contact TTimOOns*
