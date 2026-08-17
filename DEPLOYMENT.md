# Deployment Guide

How to package, distribute, and install the Vibe Coding Orchestrator Plugin.

---

## Package Contents

```
vibe-coder/
├── PLUGIN.md                          # Plugin manifest
├── README.md                          # User guide
├── DEPLOYMENT.md                      # This file
├── package.json                       # Plugin metadata
├── .gitignore                         # Git ignore rules
│
├── skills/                            # Embedded skills
│   ├── vibe-coding-orchestrator.skill
│   └── project-bootstrap.skill
│
└── docs/                              # Complete documentation
    ├── architecture.md                # Technical deep dive
    ├── multi-site-strategy.md         # Data/secret isolation
    └── troubleshooting.md             # Common issues & fixes
```

---

## Installation Methods

### Method 1: Install from Plugin File (End Users)

1. Download `vibe-coder.zip` or `.plugin` file
2. In Claude Desktop:
   - Settings → Manage Skills
   - Click "Install Plugin"
   - Select the plugin file
3. Restart Claude Desktop

---

### Method 2: Install from GitHub (Developers)

```bash
# Clone the repo
git clone https://github.com/antilop/vibe-coding-plugin.git

# Enter directory
cd vibe-coding-plugin

# Install skills in Claude Desktop
# Copy skills/ folder contents to Claude Skills directory
# (Instructions in Claude Desktop settings)

# Or: Direct file installation
# Open plugin folder in Claude Desktop Code tab
```

---

## Building Distributable Package

### For End Users (.zip)

```bash
# Create a clean dist folder
mkdir -p dist

# Copy plugin folder
cp -r vibe-coder dist/

# Create README for distribution
cat > dist/README.txt << 'EOF'
INSTALLATION:
1. Extract this folder
2. In Claude Desktop: Settings → Manage Skills
3. Click "Install Plugin"
4. Select the vibe-coder folder
5. Restart Claude Desktop

FIRST TIME:
Open Claude Code and say:
"crée-moi une appli pour..."

Need help? See README.md inside the plugin folder.
EOF

# Zip it
cd dist
zip -r vibe-coder.zip vibe-coder/
cd ..

# Result: dist/vibe-coder.zip (ready to share)
```

---

### For GitHub Release

1. Tag the release:
   ```bash
   git tag -a v1.0.0 -m "Initial release: Vibe Coding Orchestrator Plugin"
   git push origin v1.0.0
   ```

2. Create GitHub Release:
   - Go to Releases → Create New Release
   - Select tag: v1.0.0
   - Title: "Vibe Coding Orchestrator Plugin v1.0.0"
   - Description: (copy from README.md)
   - Attach `.zip` file

3. Release notes template:
   ```markdown
   # Vibe Coding Orchestrator Plugin v1.0.0

   **Full-stack workflow for multi-site app creation.**

   ## What's New
   - Conversational discovery (no technical jargon)
   - Pre-flight CLI validation (cockpit checklist)
   - Multi-site Supabase + Infisical strategies
   - Automated GitHub + Netlify setup
   - Local preview with port conflict detection

   ## Installation
   1. Download `vibe-coder.zip`
   2. In Claude Desktop: Settings → Manage Skills
   3. Click "Install Plugin"
   4. Restart

   ## Quick Start
   Open Claude Code (Code tab) and describe your app idea:
   "crée-moi une appli pour un magasin de fleurs"

   See README.md for full documentation.

   ## System Requirements
   - Windows (Git for Windows)
   - Node.js 18+, npm 9+
   - CLIs: gh, netlify, supabase, infisical
   ```

---

## Version Management

### Versioning Scheme

Use **Semantic Versioning**: `MAJOR.MINOR.PATCH`

- `1.0.0` → Initial release
- `1.1.0` → New features (backwards compatible)
- `1.1.1` → Bug fixes (patch)
- `2.0.0` → Breaking changes

### Updating the Plugin

1. **Update `package.json`**:
   ```json
   "version": "1.1.0"
   ```

2. **Update `PLUGIN.md`**:
   ```yaml
   version: 1.1.0
   ```

3. **Add changelog entry** (create `CHANGELOG.md`):
   ```markdown
   ## v1.1.0 (2026-08-18)

   ### Added
   - Feature X
   - Feature Y

   ### Fixed
   - Bug Z
   ```

4. **Tag and release**:
   ```bash
   git tag -a v1.1.0 -m "Add feature X and Y"
   git push origin v1.1.0
   ```

---

## Distribution Channels

### Primary: GitHub Releases
- Most reliable for developers
- Auto-updates (if integration enabled)
- Full version history

### Secondary: Website/Landing Page
- Link to latest `.zip` file
- Installation instructions
- Quick start guide

### Tertiary: Claude Plugin Directory (Future)
- If Claude adds official plugin marketplace
- Automatic discovery in Claude Desktop

---

## QA Checklist Before Release

- [ ] All skills included and working
- [ ] Documentation complete and accurate
- [ ] README.md tested for clarity
- [ ] Troubleshooting guide covers common issues
- [ ] Package.json metadata correct
- [ ] .gitignore prevents accidental commits
- [ ] Skills tested on Windows with Claude Desktop
- [ ] Pre-flight checklist (Phase 0) validates all CLIs
- [ ] Multi-site Supabase/Infisical strategy verified
- [ ] No hardcoded credentials in any file

---

## Post-Release Support

### Monitor Issues
- GitHub Issues tracker
- Discord/Community feedback
- User support requests

### Patch Releases (v1.0.1, v1.0.2, etc.)
- Bug fixes
- Minor documentation updates
- CLI compatibility fixes
- No new features

### Minor Releases (v1.1.0, v1.2.0, etc.)
- New features (backwards compatible)
- Enhanced discovery questions
- Additional infrastructure support
- UI/UX improvements

### Major Releases (v2.0.0, etc.)
- Breaking changes
- New architecture
- Removed features
- Significant UI overhaul

---

## Maintenance Schedule

- **Weekly**: Monitor GitHub issues, user feedback
- **Monthly**: Bug fix releases (v1.0.1, etc.)
- **Quarterly**: Feature releases (v1.1.0, etc.)
- **Annually**: Major updates (v2.0.0, etc.)

---

## Success Metrics

Track plugin adoption:
- Downloads per month
- GitHub stars
- Active installations
- Support tickets
- User feedback/reviews

---

## Contact & Support

**Plugin Repository**: https://github.com/antilop/vibe-coding-plugin

**Author**: TTimOOns / Antilop Media

**Email**: [contact email]

**Discord**: [community server, if exists]

---

## License

This plugin is released under the **MIT License**.

See LICENSE file for full terms.
