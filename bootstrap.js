/**
 * Vibe Coding Orchestrator Plugin Bootstrap
 * 
 * This script runs when Claude Code opens with the plugin installed.
 * It detects plugin activation and displays the welcome message.
 * 
 * Detection:
 * - Both vibe-coding-orchestrator and project-bootstrap skills are available
 * - localStorage flag prevents showing welcome on every launch
 * 
 * Display:
 * - ASCII art welcome message (French/English)
 * - Feature overview
 * - Example usage
 * - Quick help commands
 */

// ============================================================================
// CONFIGURATION
// ============================================================================

const PLUGIN_NAME = 'vibe-coding-orchestrator-plugin';
const PLUGIN_VERSION = '1.0.0';
const STORAGE_KEY = `${PLUGIN_NAME}-welcome-shown`;
const STORAGE_VERSION_KEY = `${PLUGIN_NAME}-version`;

// ============================================================================
// DETECTION
// ============================================================================

/**
 * Check if both required skills are available
 */
function isPluginActive() {
  // This would be implemented by Claude Desktop
  // Returns true if both skills are loaded in the skill registry
  return (
    typeof Claude !== 'undefined' &&
    Claude.skills?.['vibe-coding-orchestrator'] &&
    Claude.skills?.['project-bootstrap']
  );
}

/**
 * Get user's system language
 */
function getUserLanguage() {
  const userLang = navigator?.language || 'en';
  return userLang.startsWith('fr') ? 'fr' : 'en';
}

/**
 * Check if welcome has been shown before
 */
function hasWelcomeBeenShown() {
  try {
    const shown = localStorage.getItem(STORAGE_KEY);
    const version = localStorage.getItem(STORAGE_VERSION_KEY);
    
    // Show welcome if never shown, or if plugin version is different
    return shown === 'true' && version === PLUGIN_VERSION;
  } catch (e) {
    // localStorage not available, always show
    return false;
  }
}

/**
 * Mark welcome as shown
 */
function markWelcomeAsShown() {
  try {
    localStorage.setItem(STORAGE_KEY, 'true');
    localStorage.setItem(STORAGE_VERSION_KEY, PLUGIN_VERSION);
  } catch (e) {
    console.warn('Could not save welcome state:', e);
  }
}

// ============================================================================
// WELCOME MESSAGES
// ============================================================================

const WELCOME_MESSAGES = {
  en: `
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  🎛️  VIBE CODING ORCHESTRATOR v${PLUGIN_VERSION}                          ║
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
║  "crée-moi une appli pour un salon de coiffure"                ║
║                                                                  ║
║  ─────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  📖 Quick Commands:                                             ║
║     /help         View full documentation                       ║
║     /skills       List available skills                         ║
║     /troubleshoot Common issues & solutions                     ║
║     /settings     Configure plugin options                      ║
║     /status       Check CLI validation (Phase 0)                ║
║                                                                  ║
║                    Ready to build? 🚀                           ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
`,

  fr: `
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  🎛️  ORCHESTRATEUR VIBE CODING v${PLUGIN_VERSION}                         ║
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
║  ou en anglais:                                                 ║
║  "build me an app for a fitness studio"                         ║
║                                                                  ║
║  ─────────────────────────────────────────────────────────────  ║
║                                                                  ║
║  📖 Commandes rapides:                                          ║
║     /help         Voir la documentation complète               ║
║     /skills       Lister les skills disponibles                ║
║     /troubleshoot Problèmes et solutions                       ║
║     /settings     Configurer le plugin                         ║
║     /status       Vérifier la validation CLI (Phase 0)          ║
║                                                                  ║
║                  Prêt à créer? 🚀                               ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
`
};

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Main initialization function
 * Call this when Claude Code opens
 */
function initializePlugin() {
  // Check if plugin should be active
  if (!isPluginActive()) {
    console.log('Vibe Coding Orchestrator Plugin: Not active');
    return;
  }

  // Check if welcome has been shown
  if (hasWelcomeBeenShown()) {
    console.log('Vibe Coding Orchestrator Plugin: Already initialized (cached)');
    return;
  }

  // Display welcome message
  const language = getUserLanguage();
  const message = WELCOME_MESSAGES[language] || WELCOME_MESSAGES.en;
  
  console.log(message);
  
  // Also display as styled message if Claude supports it
  if (typeof Claude !== 'undefined' && Claude.displayMessage) {
    Claude.displayMessage({
      type: 'welcome',
      plugin: PLUGIN_NAME,
      version: PLUGIN_VERSION,
      content: message,
      language: language
    });
  }

  // Prepare skills for use
  prepareSkills(language);

  // Mark as shown
  markWelcomeAsShown();

  // Log initialization complete
  console.log(`%c🎛️ Vibe Coding Orchestrator v${PLUGIN_VERSION} initialized`, 'color: #00d084; font-size: 14px; font-weight: bold;');
}

/**
 * Prepare skills for immediate use
 */
function prepareSkills(language) {
  // Set user language preference
  if (typeof Claude !== 'undefined' && Claude.setPreference) {
    Claude.setPreference('language', language);
  }

  // Initialize multi-site configuration context
  const multiSiteConfig = {
    supabaseProject: 'antilop-app',
    infisicalProject: 'antilop-secrets',
    tablePrefix: true,
    secretPrefix: true,
    region: 'eu-central-1'
  };

  if (typeof Claude !== 'undefined' && Claude.setContext) {
    Claude.setContext('vibeCodingConfig', multiSiteConfig);
  }

  // Enable auto-trigger for app descriptions
  if (typeof Claude !== 'undefined' && Claude.registerAutoTrigger) {
    Claude.registerAutoTrigger('vibe-coding-orchestrator', {
      patterns: [
        /crée(-|me )?une (appli|app|application|landing page)/i,
        /créer une (appli|app)/i,
        /build (an|me )(app|application)/i,
        /create (an|me )(app|application)/i,
        /j'ai une idée pour/i,
        /i want to (create|build)/i,
        /nouvelle (appli|app)/i
      ],
      priority: 'high'
    });
  }

  console.log('Skills prepared:', { language, multiSiteConfig });
}

/**
 * Handle quick commands
 */
function handleCommand(cmd) {
  const commands = {
    help: () => {
      console.log('📖 Help: Open docs/README.md inside plugin folder');
      console.log('   Or visit: https://github.com/antilop/vibe-coding-plugin');
    },
    skills: () => {
      console.log('📋 Available skills:');
      console.log('   • vibe-coding-orchestrator (conversational discovery)');
      console.log('   • project-bootstrap (infrastructure automation)');
    },
    troubleshoot: () => {
      console.log('🐛 Troubleshooting: See docs/troubleshooting.md');
      console.log('   Common issues: CLI not found, auth failed, port in use');
    },
    settings: () => {
      console.log('⚙️ Settings: Configure in Claude Desktop → Manage Skills');
      console.log('   Plugin settings: Supabase project, Infisical project, etc.');
    },
    status: () => {
      console.log('🎛️ Running Phase 0 CLI validation...');
      // Would trigger project-bootstrap Phase 0
      if (typeof Claude !== 'undefined' && Claude.triggerSkill) {
        Claude.triggerSkill('project-bootstrap', { phase: 0 });
      }
    },
    clear: () => {
      console.clear();
      console.log('✅ Welcome message cleared. Type /help for commands.');
    },
    version: () => {
      console.log(`🎛️ Vibe Coding Orchestrator v${PLUGIN_VERSION}`);
    }
  };

  const handler = commands[cmd.toLowerCase()];
  if (handler) {
    handler();
  } else {
    console.log(`❓ Unknown command: ${cmd}`);
    console.log('Available commands: /help, /skills, /troubleshoot, /settings, /status, /clear, /version');
  }
}

// ============================================================================
// EXPORT / USAGE
// ============================================================================

// For use in Claude Desktop or Node.js environment
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initializePlugin,
    handleCommand,
    isPluginActive,
    getUserLanguage,
    markWelcomeAsShown,
    PLUGIN_VERSION,
    PLUGIN_NAME
  };
}

// Auto-initialize if running in browser/Claude environment
if (typeof window !== 'undefined' && !window.vibeCodingInitialized) {
  // Delay initialization until Claude is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePlugin);
  } else {
    // DOM already loaded
    setTimeout(initializePlugin, 100);
  }
  
  // Mark as initialized
  window.vibeCodingInitialized = true;
}

// Also export to Claude global if available
if (typeof Claude !== 'undefined') {
  Claude.plugins = Claude.plugins || {};
  Claude.plugins[PLUGIN_NAME] = {
    initialize: initializePlugin,
    handleCommand: handleCommand,
    version: PLUGIN_VERSION
  };
}
