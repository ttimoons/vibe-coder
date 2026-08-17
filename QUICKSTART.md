# Quick Start: Building Your First App

**5–10 minute walkthrough from idea to live preview.**

---

## Step 1: Install & Open Claude Code

1. Download and extract `vibe-coder.zip`
2. In **Claude Desktop** → Settings → Manage Skills
3. Click "Install Plugin" → select the plugin folder
4. **Restart Claude Desktop**
5. Open the **Code tab**

You'll see the welcome message:

```
🎛️ VIBE CODING ORCHESTRATOR v1.0.0 — Initialized ✨

Ready to build?
```

---

## Step 2: Describe Your App Idea

**Just describe it casually — no technical jargon needed.**

### Example 1: Flower Shop (French)

```
crée-moi une landing page pour un salon de fleurs
où les clients peuvent prendre rendez-vous
```

### Example 2: Fitness Studio (English)

```
build me an app for a fitness studio where members can book classes
```

### Example 3: Portfolio (French)

```
crée un site portfolio où je peux montrer mes projets
et les gens peuvent me contacter
```

---

## Step 3: Claude Asks Clarifying Questions

**Watch the plugin in action (7 questions total, ~8–10 minutes):**

### Part A: App Idea (3 questions)

**Q1: "When someone opens this app, what's the first thing they'd do?"**

You: "They'd see the flower shop info and available appointment times"

**Q2: "Is this just for you, or will other people sign up and book?"**

You: "Other people will sign up and book appointments"

**Q3: "How do you want it to feel?"**

You: "Professional but warm, like a local flower shop — calm colors, flowers"

### Part B: Business Context (2 questions)

**Q4: "Tell me about your business — what's it called, what do you do?"**

You: "Fleur Landing — we sell flower arrangements and do events. Small team of 3."

**Q5: "Do you have an address, phone number, or Google Maps link?"** (optional)

You: "123 Rue de la Paix, Lausanne. Phone: +41 21 123 4567"

*Or alternatively:*
- "Here's our Google Maps link: [maps.google.com/...]"
  → Claude fetches: business info, photos (for color analysis)
- "Here's our current website screenshot" [image upload]
  → Claude extracts: color palette, typography, design style

### Part C: Design & Tech (2 questions)

**Q6: "Show me your preferred look"** (optional but helpful)

You send one of:
- **Image**: "Here's our current website / logo / mood board" [uploads image]
  → Claude analyzes: colors, fonts, overall aesthetic
- **Reference**: "I love this website's look: [link]"
  → Claude analyzes the design
- **Description**: "Luxury but approachable, use roses and pastels"

Claude extracts:
```
Color Palette (from flower shop aesthetic):
- Primary: Rose Gold #E8B4C4
- Secondary: Sage Green #9CAF88
- Accent: Blush #FFD4E5
- Neutral: Cream #FFFBF7

Typography: Elegant serif fonts (like Playfair Display)
Mood: Warm, professional, botanical
Style: Luxury minimal with floral imagery
```

**Q7: "Any tech preferences?"** (optional)

You: "I don't know much about tech, just make it fast and nice-looking"

---

## Step 4: Review the Generated Spec

Claude generates a short spec you validate:

```markdown
## Spec: Fleur Landing — Flower Shop Booking Platform

**Business**: Fleur Landing
- Location: 123 Rue de la Paix, Lausanne
- Phone: +41 21 123 4567
- Small team of 3

### Purpose & Users
An elegant online booking platform for a flower shop to accept appointments,
showcase arrangements, and manage customer orders.
- Primary users: Customers booking appointments
- Shop owner: Manages bookings, availability, services

### Key Features
- Browse flower arrangements with images
- Check availability & book appointments by date/time
- Customer sign-up with email confirmation
- Shop owner dashboard to see/manage bookings
- Contact form for event inquiries
- Mobile-friendly & responsive

### Design Direction
**Color Palette**: Rose Gold (#E8B4C4), Sage Green (#9CAF88), 
                 Blush (#FFD4E5), Cream (#FFFBF7)
**Typography**: Elegant serif fonts (Playfair Display)
**Mood**: Warm, professional, botanical luxury
**Style**: Minimal with floral imagery — soft, inviting

### Technology
- Database: stores customers, appointments, arrangements
- Secure login/signup, email notifications
- Mobile-responsive design
- Published online (accessible anytime)

### Timeline
- Setup: 5–10 minutes (automated infrastructure)
- Building: Start editing immediately
- Publishing: When ready, goes live

### Data Tables
- `fleur_landing_customers` (name, email, phone)
- `fleur_landing_appointments` (date, time, customer_id, status)
- `fleur_landing_arrangements` (name, price, image_url)
```

**You say:** "Yes, that's perfect!"

---

## Step 5: Infrastructure Is Created Automatically

Now the plugin runs 4 phases in the background:

### Phase 0: 🎛️ Pre-Flight Checklist

Plugin validates all required tools:

```
╔════════════════════════════════════════════════════════════════╗
║                 🎛️  PRE-FLIGHT CHECKLIST                      ║
╠════════════════╦═════════╦═══════════════════╦════════════════╣
║ Tool           ║ Status  ║ Version           ║ User/Auth      ║
╠════════════════╬═════════╬═══════════════════╬════════════════╣
║ ✅ Node.js npm ║ Ready   ║ 18.2.0 / 9.6.4    ║ —              ║
║ ✅ Git         ║ Ready   ║ 2.40.1            ║ TTimOOns       ║
║ ✅ GitHub CLI  ║ Ready   ║ 2.45.0            ║ TTimOOns       ║
║ ✅ Netlify CLI ║ Ready   ║ 17.14.2           ║ user@ex.com    ║
║ ✅ Supabase    ║ Ready   ║ 1.188.3           ║ (deferred)     ║
║ ✅ Infisical   ║ Ready   ║ 0.8.2             ║ (deferred)     ║
╚════════════════╩═════════╩═══════════════════╩════════════════╝

🚀 All systems ready. Proceeding to Phase 1...
```

If anything fails, Claude guides you through setup.

### Phase 1: 💬 Interview

Claude asks 4 simple questions about your project:

- Project name? → "fleur-landing"
- One-line description? → "Beautiful flower shop booking site"
- Should we use a database? → "Yes, to store bookings"
- Custom domain? → "No, default is fine"

### Phase 2: ⚙️ Infrastructure Setup

**Behind the scenes:**

1. **GitHub** ✅ Creates private repo: `github.com/you/fleur-landing`
2. **Supabase** ✅ Sets up database for bookings + customers
3. **Netlify** ✅ Links repo for automatic publishing
4. **Infisical** ✅ Stores all secrets (API keys) securely
5. **Code skeleton** ✅ Generates Next.js template with database tables

**What gets created:**
```
Supabase Database:
├─ fleur_landing_customers (name, email, phone)
└─ fleur_landing_appointments (date, time, customer_id)

GitHub Repo:
├─ package.json (dependencies)
├─ src/ (your app code)
├─ public/ (images, styling)
├─ .env.example (what env vars you need)
└─ .gitignore (protects .env files)

Netlify Site:
└─ fleur-landing.antilop.dev (accessible online)

Infisical Secrets:
├─ fleur_landing_SUPABASE_URL
├─ fleur_landing_SUPABASE_ANON_KEY
└─ fleur_landing_NETLIFY_TOKEN
```

### Phase 3: 🚀 Launch Preview

```
✅ Checking for port conflicts...
✅ Installing dependencies...
✅ Starting dev server...

🎯 Dev server running at:
   http://localhost:3000

Open in browser → See your app live!
```

### Phase 4: 📊 Summary with Links

```
✅ Projet créé avec succès!

🚀 Développer en local:
   Run: npm run dev
   See: http://localhost:3000

💾 Sauvegarder ton code:
   GitHub: https://github.com/you/fleur-landing

📤 Publier en live:
   Netlify: https://app.netlify.com/sites/fleur-landing

🗄️ Données (Supabase):
   Dashboard: https://supabase.com/dashboard/...

🔐 Secrets (Infisical):
   Stored securely at: https://secrets.antilop.dev
```

---

## Step 6: Start Building!

Your dev server is now running at `http://localhost:3000`.

**You see the skeleton app in your browser:**

```
Fleur Landing

Welcome to Fleur Landing!

[Show Flowers] [Book Appointment] [Contact]
```

**You can edit the code** and changes appear instantly (hot reload).

### Edit Your Code

Open `src/app/page.tsx` and change the welcome message:

```javascript
// Before:
export default function Home() {
  return <h1>Welcome to Fleur Landing!</h1>
}

// After:
export default function Home() {
  return (
    <div>
      <h1>🌹 Fleur Landing 🌹</h1>
      <p>Discover beautiful flower arrangements</p>
      <button>Book Now</button>
    </div>
  )
}
```

**Instant update** → Browser refreshes automatically with your changes!

---

## Step 7: Add Database Features

**Example: Add a "Book Appointment" form**

The database tables are ready:
- `fleur_landing_customers` (for customer info)
- `fleur_landing_appointments` (for bookings)

You can start using them immediately:

```javascript
// In your Next.js app
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

// Add a new appointment
async function bookAppointment(customerEmail, date) {
  const { data, error } = await supabase
    .from('fleur_landing_appointments')
    .insert({ customer_email: customerEmail, date: date })
  
  if (error) console.error(error)
  else console.log('Appointment booked!', data)
}
```

All the infrastructure is already wired up!

---

## Step 8: Push to GitHub & Publish

### Save Your Changes to GitHub

```bash
git add .
git commit -m "feat: add appointment booking"
git push
```

### Publish to Netlify

1. Go to **Netlify dashboard**: https://app.netlify.com/sites/fleur-landing
2. Click **"Deploy"** (automatic from GitHub)
3. Wait ~2 minutes for build to complete
4. Your app is **live** at: `fleur-landing.antilop.dev`

**Before publishing to production**, remove the no-index meta tag so search engines can find you:

```
// Find and remove this line in your layout:
<meta name="robots" content="noindex, nofollow" />

// Also update robots.txt:
User-agent: *
Disallow: 
```

---

## Summary: What You've Accomplished

| Step | What Happened | Time |
|------|---------------|------|
| 1 | Install plugin, open Claude Code | 1 min |
| 2 | Describe your app idea | 30 sec |
| 3 | Review spec, say "yes" | 1 min |
| 4 | Plugin creates all infrastructure | 2 min |
| 5 | Dev server launches | 30 sec |
| 6 | Start editing your code | Ongoing |
| 7 | Add database features (optional) | Variable |
| 8 | Push to GitHub & publish | 3 min |
| **Total** | **From idea to live app** | **~10 minutes** |

---

## What's Running Behind the Scenes

### Your Project Structure

```
fleur-landing/
├─ GitHub (code storage)
│  └─ Private repo with your app code
│
├─ Netlify (hosting)
│  └─ Auto-deploys when you push to GitHub
│
├─ Supabase (database)
│  ├─ Stores customer info
│  ├─ Stores appointments
│  └─ Isolated within shared project (table prefix: fleur_landing_)
│
├─ Infisical (secrets)
│  └─ Stores API keys securely (prefixed: fleur_landing_*)
│
└─ Local Dev Environment
   ├─ Node.js (runs your app)
   ├─ npm (manages dependencies)
   └─ Hot reload (instant code updates)
```

### Multi-Site Benefits

If you create a **2nd app** (e.g., yoga studio):

```
Same Supabase Project:
├─ fleur_landing_customers
├─ fleur_landing_appointments
├─ yoga_studio_members          ← NEW app uses same project
└─ yoga_studio_classes           ← (different tables via prefix)

Same Infisical Project:
├─ fleur_landing_SUPABASE_URL
├─ yoga_studio_SUPABASE_URL     ← NEW app reuses credentials
└─ (other secrets prefixed)      ← (cost optimization!)
```

**You save money** (one Supabase project for all sites) while keeping data completely isolated!

---

## Troubleshooting Quick Links

- **Port 3000 in use?** → `/status` to see running processes
- **Can't push to GitHub?** → Check GitHub CLI auth: `gh auth status`
- **Database not working?** → Check Supabase dashboard for table names
- **Netlify deploy failed?** → Check build logs in Netlify dashboard
- **Lost your secrets?** → Retrieve from Infisical: `infisical init`

**See full guide:** `docs/troubleshooting.md`

---

## Next Steps

- **Customize styling** → Edit `src/styles/` files
- **Add more pages** → Create new routes in `src/app/`
- **Connect forms to database** → Use Supabase client library
- **Add authentication** → Enable login/signup via Supabase
- **Set up emails** → Integrate SendGrid or Resend
- **Add analytics** → Track user behavior

Everything is already set up for these — just add your code!

---

**Happy building!** 🚀

*Questions? See `/help` or `docs/README.md`*
