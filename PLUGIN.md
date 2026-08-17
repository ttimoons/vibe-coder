---
name: vibe coder
description: Complete end-to-end workflow for creating multi-site projects in minutes. Conversational discovery → infrastructure automation (GitHub, Netlify, Supabase, Infisical). No technical jargon — just describe your app idea. Multi-site cost optimization included.
version: 1.1.0
author: Antilop Media / TTimOOns
license: MIT
compatibility: Claude Desktop (Windows), Claude Code
repository: https://github.com/antilop/vibe-coder
---

# Vibe Coder — Multi-Site Project Builder

**Bundled workflow for full-stack multi-site project creation.**

This plugin includes two complementary skills:

1. **vibe-coding-orchestrator** — Conversational discovery & spec generation
2. **project-bootstrap** — Infrastructure automation & code generation

## What's Included

### Skills
- `vibe-coding-orchestrator.skill` — Lovable/Bolt-style discovery phase
- `project-bootstrap.skill` — Multi-site infrastructure (GitHub, Netlify, Supabase, Infisical)

### Documentation
- `README.md` — Quick start & workflow overview
- `docs/architecture.md` — Technical architecture & design decisions
- `docs/multi-site-strategy.md` — How multi-site isolation works
- `docs/troubleshooting.md` — Common issues & solutions

## Quick Start

1. Install the plugin in Claude Desktop
2. Open Claude Code on Windows
3. Say: "crée-moi une appli pour..."
4. Follow the conversational discovery → infrastructure creation workflow

## Multi-Site Architecture

All projects share:
- **One Supabase project** with table prefixes (`<slug>_tablename`)
- **One Infisical project** with secret prefixes (`<slug>_SECRETNAME`)
- **Multiple Netlify sites** (one per project, separate domains)

This optimizes costs while maintaining complete data isolation.

## System Requirements

- Windows (Git for Windows)
- Node.js 18+
- npm 9+
- CLIs: gh, netlify, supabase, infisical
- Claude Desktop with Code tab

## Key Features

✅ No technical jargon — purely conversational  
✅ Multi-site data isolation via prefixes  
✅ Secrets managed via Infisical (never on GitHub)  
✅ SEO protection (no-index by default)  
✅ Port conflict detection (/local-instances skill)  
✅ Pre-flight CLI validation (cockpit checklist)  
✅ Live preview on localhost  
✅ One-click publish to Netlify

## First Launch Experience

When the plugin is installed and Claude Code opens for the first time, you'll see a styled welcome message:

```
🎛️ VIBE CODING ORCHESTRATOR v1.0.0 — Initialized ✨
```

This message:
- Displays automatically (once)
- Shows available features and workflow overview
- Invites you to describe your app idea
- Provides quick access to help commands

See `INITIALIZATION.md` for technical details.

---

## Quick Commands

After the plugin is active:

- `/help` — Full documentation
- `/skills` — List available skills
- `/troubleshoot` — Common issues & solutions
- `/settings` — Configure plugin options
- `/status` — Check CLI status (Phase 0 checklist)

---

## Support

See `docs/troubleshooting.md` for common issues.

For questions or feedback, contact: TTimOOns via Antilop Media
