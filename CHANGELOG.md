# Changelog — Vibe Coding Orchestrator Plugin

All notable changes to this project are documented here.

---

## [v1.1.0] — August 17, 2026 — Business Context & Design Extraction

### 🎨 Major Features Added

#### Enhanced Discovery Interview (3–4 → 7 Questions)
- **Part A: App Idea** (3 questions) — Primary action, users, vibe
- **Part B: Business Context** (2 questions) — Business name/description + contact info
  - ✅ Direct text input (address, phone)
  - ✅ Google Maps link (auto-fetch business info + photos)
  - ✅ Image upload (website/logo/brochure)
- **Part C: Design & Tech** (2 questions) — Design inspiration + tech preferences

#### Business Context Capture
- Extract business name, address, phone, website, hours
- Google Maps integration (auto-fetch business details + photos)
- Populate in app footer automatically
- Use business name as app title (not generic "My App")

#### Design Extraction System
- **Color Palette Analysis** — Extract primary, secondary, accent, neutral colors with hex codes + names
- **Typography Detection** — Identify font families (serif/sans-serif), weights, hierarchy
- **Design Style Recognition** — Extract aesthetic (luxury/modern/warm/playful), mood, photography style
- **Accessibility Validation** — Check WCAG contrast ratios, suggest alternatives if needed
- **Multi-Format Support**:
  - Image uploads (website screenshots, logos, brochures, mood boards)
  - Google Maps business photos
  - Reference website links
  - Text descriptions (e.g., "luxury and elegant")

#### Spec Generation with Full Context
- Business section (name, location, contact info)
- Design Direction section (colors, fonts, mood, style, inspiration)
- Data Tables section (pre-named with business slug)
- All 200–300 words including business + design context

#### Handoff Package (vibe-coding-orchestrator → project-bootstrap)
```json
{
  "businessContext": { name, address, phone, website, hours },
  "designContext": { colorPalette, typography, mood, style },
  "features": [...],
  "infrastructure": { supabaseNeeded, dataTablesNeeded, multiUser }
}
```

#### Code Generation with Design Integration
- **Tailwind Config** — Auto-generated with extracted colors as CSS variables
- **Components** — Header, footer pre-styled with business info + design colors
- **Typography** — Fonts configured from extraction
- **Layout Patterns** — Spacing and layout match extracted mood (spacious/compact, etc.)
- **Branding** — Business name visible in title + footer, not generic template

### 📚 Documentation Added

- **README.md** — Completely rewritten with 7-question flow + design examples
- **QUICKSTART.md** — Detailed walkthrough with flower shop example
- **BUSINESS_CONTEXT_EXTRACTION.md** — Technical guide (25 KB)
  - How Claude analyzes images for colors, fonts, style
  - Color naming and accessibility validation
  - Fallback strategies for low-quality inputs
  - Full data flow diagram with examples
- **architecture.md** — Updated with 7-question structure + design integration
- **CHANGELOG.md** — This file

### 🔧 Skill Updates

#### vibe-coding-orchestrator.skill (18 KB)
- Expanded from 3-4 to 7 questions
- New Part B: Business Context (name, address, phone, Google Maps, image)
- New Part C: Design extraction (colors, fonts, mood)
- Enhanced Phase 2: Extract business + design → JSON brief
- Enhanced Phase 4: Handoff package with full context
- Improved spec template (includes business + design sections)

#### project-bootstrap.skill (21 KB)
- New Phase 1 section: "Handoff from vibe-coding-orchestrator"
  - Receives businessContext + designContext
  - Personalizes interview with business name
  - Confirms design decisions already made
- New Phase 2 subsection: Design Integration
  - Generates Tailwind config from extracted colors
  - Pre-styles components with business branding
  - Auto-populates business info in footer
- Enhanced Phase 4 Summary
  - Display design applied section (colors, fonts, mood)
  - Instructions for customizing colors via Tailwind

### 🎯 Benefits for Users

✅ **Apps already look branded** — Colors, fonts, business info applied immediately (not generic)  
✅ **Faster customization** — Design direction already set (hours, not days)  
✅ **Business context preserved** — Address, phone, hours auto-populated  
✅ **Professional styling** — Extracted from real examples (competitor sites, own branding)  
✅ **Accessible by default** — Colors validated for WCAG contrast  
✅ **Less decision fatigue** — Design palette extracted from user input  
✅ **Multi-format flexibility** — Text, images, Google Maps, reference links all supported  

---

## [v1.0.0] — August 16, 2026 — Initial Release

### ✨ Features

- **Hybrid Plugin Architecture** — vibe-coding-orchestrator + project-bootstrap skills
- **7-Phase Workflow**:
  1. Conversational discovery (3-4 questions)
  2. Spec generation (150–250 words)
  3. User validation
  4. CLI validation (cockpit checklist)
  5. Infrastructure setup (GitHub, Netlify, Supabase, Infisical)
  6. Code generation (Next.js skeleton + SEO defaults)
  7. Dev preview launch

- **Multi-Site Architecture**
  - One Supabase project (tables prefixed for isolation)
  - One Infisical project (secrets prefixed for isolation)
  - Multiple Netlify sites (one per project)
  - Cost optimization: ~80% savings

- **CLI Validation Cockpit** — ASCII table with version checks + auth status

- **Bootstrap System** — Welcome message + auto-trigger on startup

- **Documentation**
  - README.md (quick start)
  - QUICKSTART.md (detailed walkthrough)
  - architecture.md (technical design)
  - multi-site-strategy.md (cost optimization)
  - troubleshooting.md (25+ solutions)

- **Plain Language** — No technical jargon (never use "repository", "commit", "environment variables", etc.)

- **SEO Protection** — no-index by default

- **Port Conflict Detection** — Integrates with /local-instances skill

---

## Roadmap (Future)

- [ ] Custom domain setup during Phase 2
- [ ] Slack webhook integration for deployment notifications
- [ ] Template library (e-commerce, portfolio, SaaS defaults)
- [ ] GitHub Actions for automated CI/CD
- [ ] Design theme library (preset color palettes + fonts)
- [ ] Multi-language support (full i18n for French/English/German/Italian)
- [ ] Database schema visualization
- [ ] API documentation auto-generation
- [ ] Testing template (Jest, Cypress)
- [ ] Analytics setup guide (GA4, tracking plan)

---

## Known Limitations

- **Windows only** — Requires Git for Windows. Linux/macOS support planned.
- **Manual Infisical project creation** — CLI cannot create projects; must be done in dashboard first.
- **Single region** — Defaults to `eu-central-1` (Frankfurt). Multi-region support planned.
- **No image optimization** — Extracted design colors are raw hex values. Color harmony suggestions in roadmap.
- **Limited font detection** — Works for common fonts; rare fonts may need manual specification.

---

## Contributing

For issues, feature requests, or feedback:
- See `docs/troubleshooting.md` for common solutions
- Check `docs/architecture.md` for technical details
- Contact: TTimOOns via Antilop Media

---

## Version History

| Version | Date | Highlights |
|---------|------|-----------|
| v1.1.0 | Aug 17, 2026 | Business context + design extraction |
| v1.0.0 | Aug 16, 2026 | Initial release |

---

*Last updated: August 17, 2026*
