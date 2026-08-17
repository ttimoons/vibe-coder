# Vibe Coding Orchestrator Plugin

**Turn rough app ideas into live multi-site projects in minutes — no technical knowledge needed.**

This plugin combines conversational discovery with automated infrastructure setup. Designed for Lovable/Bolt users who want full control over their projects.

---

## What It Does

### In 5 Minutes
1. **You describe** your app idea casually (no jargon)
2. **Claude asks 7 clarifying questions** about your app, business, and design
3. **Claude generates a detailed spec** including your business info + design palette
4. **You validate the spec**
5. **Infrastructure is created automatically**:
   - GitHub repo (private)
   - Netlify site (for publishing)
   - Supabase database (if needed, multi-site)
   - Infisical secrets (for team access)
6. **Dev server launches** on localhost with live preview
7. **You start building** — app already has your colors & branding!

### What You Get
✅ Private GitHub repo with your code  
✅ Live Netlify preview (+ custom domain support)  
✅ Database (Supabase) if your app needs persistence  
✅ Secure secrets management (Infisical)  
✅ Local dev environment with hot reload  
✅ **App styled with YOUR colors & fonts** (not generic)  
✅ Business info (name, address, phone) auto-populated  
✅ SEO protection (no-index by default for safety)  

---

## Installation

### Prerequisites
- **Windows** (Git for Windows installed)
- **Node.js 18+** + npm 9+
- **Claude Desktop** (with Code tab enabled)
- **CLIs**: `gh`, `netlify`, `supabase`, `infisical` (or install via plugin)

### Install the Plugin
1. Download `vibe-coder.plugin`
2. In Claude Desktop → Settings → Manage Skills
3. Click "Install Plugin" → select the `.plugin` file
4. Restart Claude Desktop

### First Time Setup: Welcome Message

When you open Claude Code after installing the plugin, you'll see a stylish welcome message and the plugin initializes automatically. On your first project, Phase 0 will validate all required CLIs.

---

## Quick Start: 5 Minutes to Live Preview

### Step 1: Open Claude Code

Click on the **Code tab** in Claude Desktop. You'll see the welcome message.

---

### Step 2: Describe Your App Idea + Business

**Just say what you need** — Claude will ask 7 conversational questions:

#### Part A: Your App (3 questions)

**Q1: "When someone opens this, what's the first thing they'd do?"**
```
You: "They'd see our flower arrangements and book an appointment"
```

**Q2: "Who uses it? (just you, your team, customers, public?)"**
```
You: "Customers will sign up and book appointments"
```

**Q3: "How do you want it to feel?"**
```
You: "Professional but warm, like a local flower shop"
```

#### Part B: Your Business (2 questions)

**Q4: "Tell me about your business — name, what you do?"**
```
You: "Fleur Landing — we sell flowers and do events"
```

**Q5: "Address, phone, or Google Maps link?"** (optional)

Choose one:
- **Option A**: Direct text
  ```
  You: "123 Rue de la Paix, Lausanne. +41 21 123 4567"
  ```

- **Option B**: Google Maps link
  ```
  You: [shares Google Maps link]
  → Claude fetches: business name, address, phone, hours, photos (for design inspiration)
  ```

- **Option C**: Image (website / logo / brochure)
  ```
  You: [uploads current website screenshot]
  → Claude analyzes: color palette, fonts, design style, mood
  ```

#### Part C: Design & Tech (2 questions)

**Q6: "Show me your preferred look"** (optional but helpful)

Send one of:
- **Image**: Website screenshot, logo, mood board
  ```
  Claude extracts:
  - Colors: Rose Gold, Sage Green, Blush, Cream
  - Fonts: Playfair Display (headings), Lato (body)
  - Mood: Warm, professional, botanical luxury
  ```

- **Reference link**: Website you love
  ```
  Claude analyzes design and extracts color palette & typography
  ```

- **Text description**: "Luxury and elegant with warm tones"
  ```
  Claude interprets and suggests color palette
  ```

**Q7: "Any tech preferences?"** (optional)
```
You: "No, just make it fast and pretty"
```

---

### Step 3: Review the Spec

Claude generates a detailed spec:

```markdown
## Spec: Fleur Landing — Flower Shop Booking Platform

**Business**: Fleur Landing
- Location: 123 Rue de la Paix, Lausanne
- Phone: +41 21 123 4567

### Design Direction
**Colors**: Rose Gold (#E8B4C4), Sage Green (#9CAF88), 
          Blush (#FFD4E5), Cream (#FFFBF7)
**Fonts**: Playfair Display (headings), Lato (body)
**Mood**: Warm, professional, botanical luxury

### Key Features
- Browse flower arrangements
- Check availability & book appointments
- Customer sign-up with confirmation
- Shop owner dashboard

### Data Tables
- fleur_landing_customers
- fleur_landing_appointments
- fleur_landing_arrangements
```

**You say:** "Yes, that's perfect!" (or make adjustments)

---

### Step 4: Infrastructure Auto-Setup (2-3 minutes)

**Phase 0**: 🎛️ CLI Validation
```
✅ Node.js & npm      | 18.2.0 / 9.6.4
✅ Git                | 2.40.1
✅ GitHub CLI         | 2.45.0 (TTimOOns)
✅ Netlify CLI        | 17.14.2
✅ Supabase CLI       | 1.188.3
✅ Infisical CLI      | 0.8.2
🚀 All systems ready
```

**Phase 1**: Interview (personalizes with your business name)

**Phase 2**: Infrastructure setup
- ✅ GitHub private repo
- ✅ Supabase database (pre-created tables)
- ✅ Netlify site link
- ✅ Infisical secrets backup

**Phase 3**: Dev server launch (with port conflict detection)

**Phase 4**: Summary with links

---

### Step 5: See Your App Live

Dev server starts at `http://localhost:3000`

**What you see:**
- App title: "Fleur Landing" (from your business name)
- Colors: Rose Gold, Sage Green, Blush, Cream (from your design)
- Fonts: Playfair Display & Lato (from your design)
- Footer: Address, phone, hours (from your business info)
- Database tables ready for bookings/customers/arrangements
- **NOT** a generic template — your brand is already applied!

---

## Start Building

Your app is now running locally with your colors, fonts, and business info already applied.

### Add Features

```javascript
// Example: Add booking functionality
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

async function bookAppointment(customerEmail, date) {
  const { data, error } = await supabase
    .from('fleur_landing_appointments')
    .insert({ customer_email: customerEmail, date: date })
  
  if (error) console.error(error)
  else console.log('Appointment booked!', data)
}
```

All infrastructure is wired up and ready!

### Publish Live

1. Push code to GitHub
2. Go to Netlify dashboard
3. Click "Deploy"
4. Wait for build (1-2 minutes)
5. Your app is live!

**Before publishing to production**, remove the no-index meta tag so search engines can find you (see docs for instructions).

---

## Quick Commands

After the plugin is initialized, you can use quick commands:

```
/help              View full documentation
/skills            List available skills
/troubleshoot      Common issues & solutions
/status            Check CLI validation
/settings          Configure plugin options
/clear             Clear welcome message
/version           Show plugin version
```

---

## Key Features

✅ **Conversational Discovery** — 7 plain-language questions, no technical jargon  
✅ **Business Context Capture** — name, address, phone, website  
✅ **Design Extraction** — analyzes images to extract colors & fonts  
✅ **Multi-Site Architecture** — one Supabase & Infisical for all projects (80%+ cost savings)  
✅ **Pre-Styled App** — your colors & fonts already applied (not generic)  
✅ **Google Maps Integration** — auto-fetch business info from link  
✅ **Pre-Flight CLI Checklist** — cockpit-style validation before setup  
✅ **Fully Automated** — GitHub + Netlify + Supabase + Infisical in 2-3 minutes  
✅ **SEO Protection** — no-index by default (remove when ready to publish)  
✅ **Hot Reload** — instant code updates while developing  

---

## Advanced Topics

### Using Independent Skills

You don't have to use both skills together:

**Just `project-bootstrap`** (if you already have a spec):
- Skip discovery, go straight to infrastructure
- Useful for experienced developers

**Just `vibe-coding-orchestrator`** (if you only need a spec):
- Get a validated spec
- Decide later on infrastructure
- Share spec with your team

### Multi-Site Cost Optimization

All your projects share:
- **One Supabase project** (tables prefixed with project name)
- **One Infisical project** (secrets prefixed with project name)
- **Multiple Netlify sites** (one per project)

**Cost**: ~$5/month (Supabase) + free Netlify/Infisical  
**Without this strategy**: ~$25+/month (one project per service)

**Isolation**: Complete data isolation via prefixes — your projects never see each other's data.

### Customizing Design

Generated colors are Tailwind CSS variables:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    colors: {
      primary: '#E8B4C4',      // Rose Gold
      secondary: '#9CAF88',     // Sage Green
      accent: '#FFD4E5',        // Blush
      neutral: '#FFFBF7',       // Cream
    },
  },
}
```

Change colors by editing the hex values — instant update!

---

## Troubleshooting

See `docs/troubleshooting.md` for:
- Port conflicts
- Authentication errors
- Database issues
- Netlify deployment problems
- Secrets management
- And 20+ other common issues

---

## Documentation

📖 **README.md** — This file (quick start)  
📖 **QUICKSTART.md** — Detailed walkthrough with flower shop example  
📖 **docs/architecture.md** — Technical architecture (phases 0-4)  
📖 **docs/multi-site-strategy.md** — Data isolation & cost optimization  
📖 **docs/BUSINESS_CONTEXT_EXTRACTION.md** — How design extraction works  
📖 **docs/troubleshooting.md** — 25+ solutions  

---

## System Requirements

| Requirement | Version | Notes |
|-----------|---------|-------|
| Windows | Any | Git for Windows required |
| Node.js | 18+ | LTS recommended |
| npm | 9+ | Comes with Node.js |
| Git | 2.30+ | Installed via "Git for Windows" |
| Claude Desktop | Latest | Code tab enabled |

### CLIs (auto-installed if missing)
- `gh` (GitHub CLI)
- `netlify` (Netlify CLI)
- `supabase` (Supabase CLI)
- `infisical` (Infisical CLI)

---

## Support & Feedback

- **Issues**: See `docs/troubleshooting.md`
- **Documentation**: All `.md` files in plugin folder
- **Contact**: TTimOOns via Antilop Media

---

**Happy building!** 🚀

*Questions? See `/help` command or open any `.md` file in the plugin folder.*
