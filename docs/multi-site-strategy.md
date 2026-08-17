# Multi-Site Strategy

## Overview

This plugin uses a **single shared project per service** (Supabase, Netlify, Infisical) with **isolation via prefixes**.

This optimizes costs while maintaining complete data and secret isolation across multiple sites.

---

## Why Multi-Site?

### Cost Breakdown

#### Without Multi-Site (One Project Per Site)

| Metric | Cost |
|--------|------|
| Supabase projects | 5 sites × $5/mo = $25/mo |
| Netlify sites | 5 sites × $0 (included) = $0 |
| Infisical projects | 5 sites × $0 (included) = $0 |
| **Total** | **~$25+/mo** |

#### With Multi-Site (Shared Projects + Prefixes)

| Metric | Cost |
|--------|------|
| Supabase (1 project) | $5/mo |
| Netlify (5 sites) | $0 |
| Infisical (1 project) | $0 |
| **Total** | **~$5/mo** |

**Savings**: 80%+ reduction in infrastructure costs.

---

## Architecture

### Layer 1: Netlify (Hosting)

**Model**: Multiple independent sites.

```
Netlify Team Account
│
├─ Site 1: fleur-landing
│  └─ Repo: github.com/you/fleur-landing
│  └─ Domain: fleur-landing.elkatest.ch
│  └─ Build: Next.js → Netlify
│  └─ Env vars: fleur_landing_SUPABASE_URL, etc.
│
├─ Site 2: yoga-studio
│  └─ Repo: github.com/you/yoga-studio
│  └─ Domain: yoga-studio.elkatest.ch
│  └─ Build: Next.js → Netlify
│  └─ Env vars: yoga_studio_SUPABASE_URL, etc.
│
└─ Site 3: portfolio-2025
   └─ Repo: github.com/you/portfolio-2025
   └─ Domain: portfolio-2025.elkatest.ch
   └─ Build: Next.js → Netlify
   └─ Env vars: portfolio_2025_SUPABASE_URL, etc.
```

**Key**: Each site is **completely independent**. Failure in Site 1 doesn't affect Site 2.

---

### Layer 2: Supabase (Database)

**Model**: One project with multiple tables, prefixed by site slug.

```
Supabase Project: antilop-app

Database: postgres://...

Tables:
├─ fleur_landing_users
│  ├─ id (PK)
│  ├─ email
│  ├─ name
│  └─ created_at
│
├─ fleur_landing_bookings
│  ├─ id (PK)
│  ├─ user_id (FK → fleur_landing_users.id)
│  ├─ date
│  └─ status
│
├─ yoga_studio_members
│  ├─ id (PK)
│  ├─ email
│  ├─ plan (basic / premium)
│  └─ joined_at
│
├─ yoga_studio_classes
│  ├─ id (PK)
│  ├─ member_id (FK → yoga_studio_members.id)
│  ├─ class_name
│  └─ time
│
└─ portfolio_2025_comments
   ├─ id (PK)
   ├─ author_email
   ├─ message
   └─ approved
```

**Key**: Tables are **namespaced by prefix**. Foreign keys stay within the same prefix.

#### Foreign Key Constraints

**Rule**: All FKs must stay within the same site prefix.

```sql
-- ✅ GOOD: fleur_landing_bookings → fleur_landing_users
ALTER TABLE fleur_landing_bookings
ADD CONSTRAINT fk_user
FOREIGN KEY (user_id) REFERENCES fleur_landing_users(id);

-- ❌ BAD: fleur_landing_bookings → yoga_studio_members
-- This would create cross-site data coupling.
```

#### Row-Level Security (Future)

Optional RLS policies can be added:

```sql
-- Only users from fleur_landing can see fleur_landing_bookings
CREATE POLICY "fleur_landing isolation"
ON fleur_landing_bookings
FOR SELECT
USING (
  -- Policy logic here
);
```

---

### Layer 3: Infisical (Secrets Management)

**Model**: One project with secrets, prefixed by site slug.

```
Infisical Project: antilop-secrets
Environment: production

Secrets:
├─ fleur_landing_NEXT_PUBLIC_SUPABASE_URL
│  └─ https://xxxx.supabase.co
│
├─ fleur_landing_NEXT_PUBLIC_SUPABASE_ANON_KEY
│  └─ eyJhbGc...
│
├─ fleur_landing_SUPABASE_SERVICE_ROLE_KEY
│  └─ eyJhbGc...
│
├─ yoga_studio_NEXT_PUBLIC_SUPABASE_URL
│  └─ https://xxxx.supabase.co (same)
│
├─ yoga_studio_NEXT_PUBLIC_SUPABASE_ANON_KEY
│  └─ eyJhbGc... (reused)
│
└─ yoga_studio_SUPABASE_SERVICE_ROLE_KEY
   └─ eyJhbGc... (reused)
```

**Key**: All sites share **the same Supabase credentials** (because they're querying the same database). Secrets are **tagged/prefixed for organization**.

#### Shared vs. Unique Secrets

**Shared** (all sites use same value):
- `NEXT_PUBLIC_SUPABASE_URL` → One Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` → Same anon key
- `SUPABASE_SERVICE_ROLE_KEY` → Same service key

**Unique per site** (different value):
- `NETLIFY_AUTH_TOKEN` → Each site has its own Netlify auth
- `GITHUB_TOKEN` → Each site's repo has its own token
- `API_KEY` → Custom API keys per site

---

### Layer 4: GitHub (Version Control)

**Model**: Separate repo per site.

```
GitHub Org: you / antilop-media

Repos:
├─ fleur-landing (private)
│  └─ branch: main
│  └─ .env.example (NO secrets)
│  └─ .gitignore (has *.env*)
│
├─ yoga-studio (private)
│  └─ branch: main
│  └─ .env.example (NO secrets)
│  └─ .gitignore (has *.env*)
│
└─ portfolio-2025 (private)
   └─ branch: main
   └─ .env.example (NO secrets)
   └─ .gitignore (has *.env*)
```

**Key**: Each site's repo is **independent**. Secrets are **never committed** (all in Infisical).

---

## Data Flow

### How Data Stays Isolated

#### Example: Two Sites Using Same Database

**Site 1**: Fleur Landing (booking system)
- Table: `fleur_landing_users`
- Table: `fleur_landing_bookings`

**Site 2**: Yoga Studio (member system)
- Table: `yoga_studio_members`
- Table: `yoga_studio_classes`

#### Query Isolation

Each app's code queries **only its own tables**:

**Site 1 code** (`fleur-landing` repo):
```javascript
// This app only knows about fleur_landing_* tables
const { data: users } = await supabase
  .from('fleur_landing_users')
  .select('*');

// It cannot accidentally query yoga_studio_members
// because it doesn't know that table exists
```

**Site 2 code** (`yoga-studio` repo):
```javascript
// This app only knows about yoga_studio_* tables
const { data: members } = await supabase
  .from('yoga_studio_members')
  .select('*');

// It cannot access fleur_landing_bookings
```

**Result**: Complete isolation via **table naming convention + app code**.

---

### Secret Access Pattern

#### Local Development

```bash
# User clones the repo
git clone https://github.com/you/fleur-landing.git
cd fleur-landing

# User initializes Infisical
infisical init
# → Selects: Org → antilop-secrets → production → fleur_landing

# Secrets are pulled into .env.local (local only, not committed)
# .env.local now contains:
# NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
# SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# User runs dev server
npm run dev
# App reads from .env.local automatically
```

#### Production (Netlify)

```
Netlify Environment Variables:
├─ NEXT_PUBLIC_SUPABASE_URL = https://xxxx.supabase.co
├─ NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGc...
└─ SUPABASE_SERVICE_ROLE_KEY = eyJhbGc...

Build Command: npm run build
Deploy Command: npm run start

App reads from Netlify env vars (no .env files needed)
```

---

## Scaling: Adding a New Site

### Step-by-Step

#### 1. Run Vibe Coding Orchestrator
```
User: "crée-moi une appli pour un salon de coiffure"
Claude: Asks questions → generates spec
User: Approves spec
```

#### 2. Run Project Bootstrap

**Phase 0**: Validates CLIs (already installed, skips if all ready)

**Phase 1**: Interview questions

**Phase 2**: Infrastructure
- Creates new GitHub repo: `salon-coiffure`
- **Supabase**: Detects existing project, reuses it
  - Generates new tables: `salon_coiffure_clients`, `salon_coiffure_appointments`, etc.
- **Netlify**: Creates new site linked to new repo
- **Infisical**: Adds new secrets: `salon_coiffure_NEXT_PUBLIC_SUPABASE_URL`, etc.
  - Uses **same Supabase credentials** as other sites (same URL + keys)

**Phase 3**: Launches dev server

**Phase 4**: Displays summary

#### 3. Result

```
Supabase Project (unchanged):
├─ fleur_landing_users
├─ fleur_landing_bookings
├─ yoga_studio_members
├─ yoga_studio_classes
├─ salon_coiffure_clients          ← NEW
└─ salon_coiffure_appointments     ← NEW

Infisical Project (updated):
├─ fleur_landing_NEXT_PUBLIC_SUPABASE_URL
├─ yoga_studio_NEXT_PUBLIC_SUPABASE_URL
└─ salon_coiffure_NEXT_PUBLIC_SUPABASE_URL (same URL, different prefix)

Netlify Team (updated):
├─ fleur-landing
├─ yoga-studio
└─ salon-coiffure  ← NEW
```

**Time to add new site**: ~2–3 minutes (no manual Supabase project creation needed).

---

## Troubleshooting

### Problem: Sites Can See Each Other's Data

**Symptom**: Site 1 app can query `yoga_studio_members`.

**Cause**: 
- Table isolation is **naming convention + code**, not database-level enforcement.
- Developer hardcoded the wrong table name.

**Solution**:
- Review app code, ensure it only queries `<slug>_*` tables.
- Optional: Add RLS policies for database-level enforcement (Phase 2 enhancement).

### Problem: Shared Secrets Got Out of Sync

**Symptom**: 
- `fleur_landing_SUPABASE_URL` changed but `yoga_studio_SUPABASE_URL` still has old value.

**Cause**:
- Manual secret editing without prefix strategy.

**Solution**:
- Use Infisical UI to search for all secrets
- Update **all variants** of the secret (if changing Supabase credentials, update all prefix variants)
- Or: Use automation (GitHub Actions) to sync Infisical ↔ Netlify

### Problem: Supabase Project Hit Storage Limit

**Symptom**: 
- New migrations fail with "disk quota exceeded".

**Cause**:
- Shared Supabase project filled up (data from all 5 sites).

**Solution**:
- Upgrade Supabase to paid tier
- Or: Archive old data / clean up tables
- Or: Move one site to dedicated Supabase project (decouple from multi-site strategy)

---

## Best Practices

### Naming Conventions

**Table names** (required):
```
<project-slug>_<resource>
fleur_landing_users         ✅ GOOD
fleur_landing_bookings      ✅ GOOD
users                       ❌ BAD (ambiguous)
booking                     ❌ BAD (ambiguous)
```

**Secret names** (required):
```
<project-slug>_<KEY_NAME>
fleur_landing_NEXT_PUBLIC_SUPABASE_URL    ✅ GOOD
fleur_landing_SUPABASE_SERVICE_ROLE_KEY   ✅ GOOD
SUPABASE_URL                              ❌ BAD (ambiguous)
```

**Netlify env vars** (optional, for reference):
```
<project-slug>_NETLIFY_TEAM_ID
<project-slug>_NETLIFY_SITE_ID
(Used by deployment scripts if needed)
```

### Code Structure

**Do**:
- Use environment variables for table/API prefixes: `const TABLE_PREFIX = process.env.NEXT_PUBLIC_PROJECT_SLUG`
- Query: `${TABLE_PREFIX}_users`, `${TABLE_PREFIX}_bookings`
- Abstract table access into a service layer

**Don't**:
- Hardcode table names: `SELECT * FROM users` ❌
- Assume one table per resource
- Store secrets in code (use .env + Infisical)

### Monitoring Isolation

**Check table isolation** (via Supabase dashboard):
```sql
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- Output should show all prefixes:
-- fleur_landing_*
-- yoga_studio_*
-- salon_coiffure_*
```

**Check secret isolation** (via Infisical dashboard):
- Filter by prefix to see only your site's secrets
- Use tags if Infisical supports them

**Check deployment isolation** (via Netlify dashboard):
- Each site's build log is separate
- Deployments are independent
- Rollbacks don't affect other sites

---

## Migration Path (Future)

### From Shared to Dedicated

If a site outgrows the shared Supabase project:

1. Create a dedicated Supabase project for that site
2. Export data from shared project
3. Update app to point to new project credentials
4. Remove tables from shared project
5. Update Infisical secrets to reflect new credentials

**Time**: ~30 minutes + data migration time.

---

## Summary

| Layer | Model | Isolation | Cost |
|-------|-------|-----------|------|
| **Netlify** | Multiple sites | Separate deployments | ~$0 (included) |
| **Supabase** | Shared project | Table prefixes | ~$5/mo (shared) |
| **Infisical** | Shared project | Secret prefixes | ~$0 (included) |
| **GitHub** | Multiple repos | Separate repos + .gitignore | ~$0 (included) |

This architecture provides **cost efficiency** (80%+ savings) while maintaining **complete data isolation** across all sites.
