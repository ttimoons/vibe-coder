# Plugin Initialization & Welcome Message

When the Vibe Coding Orchestrator Plugin is installed and Claude Code opens for the first time, display a stylish welcome message and prepare the workflow.

---

## Detection System

### How to Detect Plugin is Active

The plugin is active when:
1. Skills folder contains `vibe-coding-orchestrator.skill`
2. Skills folder contains `project-bootstrap.skill`
3. Both skills are enabled in Claude Desktop settings

### Implementation (Claude's Side)

When Claude Code starts:

```javascript
// Pseudo-code to detect plugin
const pluginActive = 
  isSkillAvailable('vibe-coding-orchestrator') &&
  isSkillAvailable('project-bootstrap');

if (pluginActive) {
  displayWelcomeMessage();
  prepareSkillsForUse();
}
```

---

## Welcome Message (First Launch)

### If Plugin is ACTIVE

Display this message on first code tab open:

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  🎛️  VIBE CODING ORCHESTRATOR v1.0.0                            ║
║  ═══════════════════════════════════════════════════════════════║
║                                                                  ║
║  ✨ Full-stack workflow for multi-site apps — initialized.      ║
║                                                                  ║
║  You can now:                                                    ║
║  ┌────────────────────────────────────────────────────────────┐ ║
║  │ 💬 Describe your app idea (no technical jargon needed)    │ ║
║  │ 🚀 I'll handle infrastructure setup automatically         │ ║
║  │ 📊 Multi-site strategy (Supabase + Infisical + Netlify)   │ ║
║  │ 🎯 From spec to live preview in 5–10 minutes             │ ║
║  └────────────────────────────────────────────────────────────┘ ║
║                                                                  ║
║  🌍 LANGUAGES: FR / EN                                          ║
║                                                                  ║
║  ▼ Try this right now:                                          ║
║  ────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  "crée-moi une landing page pour un salon de coiffure"         ║
║  where customers can book appointments                         ║
║                                                                  ║
║  or in English:                                                 ║
║                                                                  ║
║  "build me an app for a fitness studio where members book      ║
║  classes"                                                       ║
║                                                                  ║
║  ─────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  📖 Full docs: /docs/README.md (inside plugin folder)           ║
║  🐛 Issues? See troubleshooting.md                              ║
║  🆘 Need help? Type: /help                                      ║
║                                                                  ║
║                    Ready to build? 🚀                           ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

---

## Welcome Message Variants

### Variant A: Minimal (Compact)

```
🎛️ Vibe Coding Orchestrator initialized ✨

Ready to build? Describe your app idea:
"crée-moi une landing page pour..."

Type /help for docs, /skills for available commands.
```

### Variant B: Extended (Full Detail)

```
╔═══════════════════════════════════════════════════════════════╗
║  🎛️  VIBE CODING ORCHESTRATOR v1.0.0 — Initialized          ║
╚═══════════════════════════════════════════════════════════════╝

WORKFLOW:
  1️⃣  You describe your app idea
  2️⃣  I ask 3–4 clarifying questions
  3️⃣  I generate a spec you approve
  4️⃣  Infrastructure is auto-created (GitHub, Netlify, Supabase)
  5️⃣  Dev server launches with live preview
  6️⃣  You start building

WHAT'S INCLUDED:
  ✅ Multi-site Supabase (table isolation via prefixes)
  ✅ Secure secrets in Infisical (never on GitHub)
  ✅ Automatic Netlify deployment setup
  ✅ Pre-flight CLI validation (cockpit checklist)
  ✅ SEO protection (no-index by default)

GET STARTED:
  "crée-moi une appli pour..." (French)
  "I want to build an app for..." (English)

NEED HELP:
  /help — View full documentation
  /settings — Configure plugin options
  /skills — List available skills
  /troubleshoot — Common issues & solutions

---
```

### Variant C: Minimal + Action Button (If UI Supports)

```
🎛️ Vibe Coding Orchestrator — Ready

[Let's Build] [View Docs] [Settings]

Describe your app idea to get started.
```

---

## Message Content Strategy

### What to Include

✅ Plugin name & version  
✅ Visual confirmation ("initialized" message)  
✅ What's possible (brief feature list)  
✅ One concrete example (app idea)  
✅ Quick help commands  
✅ Links to docs  

### What to Avoid

❌ Too much text (overwhelm)  
❌ Technical jargon  
❌ Lengthy feature explanations  
❌ Asking for input immediately (let user read first)  

---

## Timing of Welcome Message

### Display When:
1. Claude Code opens
2. Plugin is first time installed
3. On subsequent opens IF major update released

### Don't Display When:
- User is mid-conversation
- Plugin is disabled
- User already has active projects

### Store User Preference:
```
localStorage.get('vibeCodingWelcomeShown') 
  → If true, skip welcome on subsequent opens
  → If false or unset, show welcome
```

---

## Preparing Skills for Use

After displaying welcome, Claude should:

1. **Load vibe-coding-orchestrator**
   - Make available for conversational discovery
   - Listen for app idea descriptions

2. **Load project-bootstrap**
   - Make available for infrastructure automation
   - Pre-prepare Phase 0 checklist

3. **Set Context**
   - Store user language preference (FR/EN)
   - Store plugin version (for compatibility)
   - Initialize multi-site config (Supabase project, Infisical project)

### Example Context Setup:

```json
{
  "plugin": {
    "name": "vibe-coding-orchestrator",
    "version": "1.0.0",
    "active": true,
    "skills": [
      "vibe-coding-orchestrator",
      "project-bootstrap"
    ]
  },
  "user": {
    "language": "fr",
    "multiSiteConfig": {
      "supabaseProject": "antilop-app",
      "infisicalProject": "antilop-secrets",
      "netlifyTeam": "your-team"
    }
  }
}
```

---

## Localization

### French Welcome (Default if User's System is FR)

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  🎛️  ORCHESTRATEUR VIBE CODING v1.0.0                          ║
║  ═══════════════════════════════════════════════════════════════║
║                                                                  ║
║  ✨ Workflow complet pour créer des apps multi-sites.           ║
║                                                                  ║
║  Vous pouvez maintenant:                                        ║
║  ┌────────────────────────────────────────────────────────────┐ ║
║  │ 💬 Décrivez votre idée d'app (sans jargon technique)      │ ║
║  │ 🚀 Je gère l'infra automatiquement                        │ ║
║  │ 📊 Stratégie multi-site (Supabase + Infisical + Netlify)  │ ║
║  │ 🎯 De l'idée au preview en 5-10 minutes                  │ ║
║  └────────────────────────────────────────────────────────────┘ ║
║                                                                  ║
║  ▼ Essayez maintenant:                                          ║
║  ────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  "crée-moi une landing page pour un salon de coiffure"         ║
║  où les clients peuvent prendre rendez-vous                    ║
║                                                                  ║
║  ─────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  📖 Docs: /docs/README.md                                       ║
║  🐛 Problèmes? /troubleshoot                                    ║
║  🆘 Besoin d'aide? /help                                        ║
║                                                                  ║
║                  Prêt à créer? 🚀                               ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

---

### English Welcome (Default if User's System is EN)

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  🎛️  VIBE CODING ORCHESTRATOR v1.0.0                            ║
║  ═══════════════════════════════════════════════════════════════║
║                                                                  ║
║  ✨ Complete workflow for building multi-site apps.             ║
║                                                                  ║
║  You can now:                                                    ║
║  ┌────────────────────────────────────────────────────────────┐ ║
║  │ 💬 Describe your app idea (no technical jargon needed)    │ ║
║  │ 🚀 I'll handle infrastructure automatically              │ ║
║  │ 📊 Multi-site strategy (Supabase + Infisical + Netlify)   │ ║
║  │ 🎯 From idea to live preview in 5–10 minutes             │ ║
║  └────────────────────────────────────────────────────────────┘ ║
║                                                                  ║
║  ▼ Try this right now:                                          ║
║  ────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  "build me an app for a fitness studio where members can       ║
║  book classes"                                                  ║
║                                                                  ║
║  or in French:                                                  ║
║                                                                  ║
║  "crée-moi une appli pour un salon de coiffure"                ║
║                                                                  ║
║  ─────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  📖 Docs: /docs/README.md                                       ║
║  🐛 Issues? /troubleshoot                                       ║
║  🆘 Need help? /help                                            ║
║                                                                  ║
║                    Ready to build? 🚀                           ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

---

## Commands to Support

After welcome, support these quick commands:

```
/help              → Full documentation
/skills            → List available skills
/troubleshoot      → Common issues
/settings          → Configure plugin (Supabase project, Infisical, etc.)
/status            → Check CLI status (Phase 0 checklist)
/clear             → Clear welcome message
/version           → Show plugin version
```

---

## Implementation Checklist

- [ ] Detect when plugin is active (both skills present)
- [ ] Display welcome message on first Code tab open
- [ ] Detect system language (FR/EN) and display appropriate message
- [ ] Store "welcome shown" flag in localStorage (don't repeat)
- [ ] Load both skills automatically
- [ ] Initialize multi-site config context
- [ ] Support `/help`, `/skills`, `/troubleshoot` commands
- [ ] Link to docs inside plugin folder
- [ ] Test on Windows with Claude Desktop

---

## Welcome Message ASCII Art Tips

### Box Drawing Characters (Unicode)

```
╔ = box corner top-left
╚ = box corner bottom-left
╗ = box corner top-right
╝ = box corner bottom-right
╠ = t-junction left
╣ = t-junction right
╦ = t-junction top
╩ = t-junction bottom
╬ = cross junction
═ = horizontal line
║ = vertical line
```

### Example Table

```
╔════════════╦═════════╗
║ Column 1   ║ Column 2║
╠════════════╬═════════╣
║ Value 1    ║ Value 2 ║
╚════════════╩═════════╝
```

---

## Success Metrics

Track if welcome is effective:

1. **User Opens Code Tab** → Welcome displays
2. **User Reads Message** → ~80%+ engagement
3. **User Describes App Idea** → Progresses to vibe-coding-orchestrator
4. **Avoids Confusion** → Low "what do I do?" questions
5. **Users Re-reference Docs** → Click `/help` or open docs

---

## Future Enhancement

### Add Interactive Setup Wizard (v1.1.0)

If first time installation + no local projects:

```
🎯 Quick Setup Wizard (3 steps)

Step 1: Validate CLIs
  □ Node.js 18+
  □ Git 2.30+
  □ GitHub CLI
  □ Netlify CLI
  □ Supabase CLI
  □ Infisical CLI

Step 2: Configure Multi-Site
  □ Supabase project name
  □ Infisical project name
  □ Netlify team

Step 3: Create First Project
  □ Describe your app idea
  □ I'll handle the rest
```

This would make onboarding even smoother.

---

## Summary

| Aspect | Details |
|--------|---------|
| **Trigger** | Plugin active + first Code tab open |
| **Display** | ASCII art welcome message (French/English) |
| **Duration** | ~30 seconds read time |
| **Action** | Invite user to describe app idea |
| **Context** | Skills loaded + multi-site config ready |
| **Repeat** | Only on first launch (localStorage flag) |

With this system, users know exactly what they can do the moment they open Claude Code. 🎛️✨
