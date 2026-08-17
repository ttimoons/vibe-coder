# Business Context & Design Extraction

How the plugin captures business information and extracts design direction from images, Google Maps, and references.

---

## Overview

During the vibe-coding discovery phase, users can provide business context and design inspiration through multiple formats:

1. **Text (direct input)** — business name, address, phone
2. **Google Maps link** — fetches business info + photos
3. **Image uploads** — website screenshot, logo, brochure, mood board
4. **Website reference** — link to site user loves

The plugin analyzes all these inputs and extracts structured design & business data to feed into code generation.

---

## Part 1: Business Context Extraction

### From Direct Text Input (Q4-Q5)

**User provides:**
```
Business Name: Salon de Coiffure Marie
Address: 123 Rue de la Paix, Lausanne
Phone: +41 21 123 4567
Hours: Mon-Fri 9am-6pm, Sat 9am-4pm (if mentioned)
```

**Claude extracts:**
```json
{
  "businessName": "Salon de Coiffure Marie",
  "address": "123 Rue de la Paix, Lausanne",
  "city": "Lausanne",
  "country": "Switzerland",
  "phone": "+41 21 123 4567",
  "hours": {
    "weekday": "9:00 AM - 6:00 PM",
    "saturday": "9:00 AM - 4:00 PM"
  }
}
```

**Use in app:**
- Footer with address + phone
- Contact section
- Google Maps embed (if applicable)
- Hours display for booking system

---

### From Google Maps Link (Q5)

**User provides:**
```
https://maps.google.com/place/Salon+de+Coiffure+Marie/...
```

**Claude fetches from Google Maps API data:**
```json
{
  "businessName": "Salon de Coiffure Marie",
  "address": "123 Rue de la Paix, 1110 Morges, Switzerland",
  "phone": "+41 21 123 4567",
  "website": "https://salon-marie.ch",
  "hours": {
    "monday": "9:00 AM - 6:00 PM",
    "tuesday": "9:00 AM - 6:00 PM",
    "wednesday": "9:00 AM - 6:00 PM",
    "thursday": "9:00 AM - 6:00 PM",
    "friday": "9:00 AM - 6:00 PM",
    "saturday": "9:00 AM - 4:00 PM",
    "sunday": "Closed"
  },
  "rating": 4.8,
  "reviews_count": 47,
  "photos": [
    "https://lh3.googleusercontent.com/...",
    "https://lh3.googleusercontent.com/...",
    "..."
  ]
}
```

**Additional processing:**
- Download business photos for color/aesthetic analysis
- Extract dominant colors from photos (see Part 2)
- Note: rating, review sentiment (additional context)

**Use in app:**
- All business info fields (name, address, phone, hours)
- Embedded Google Maps (for location)
- Business photos as inspiration for design
- Color palette derived from business photos

---

## Part 2: Design Direction Extraction

### From Image Upload (Website/Logo/Brochure/Mood Board)

**User provides:** Image file (PNG, JPG, etc.)

**Claude analyzes image and extracts:**

#### Color Palette Analysis

```json
{
  "colorPalette": {
    "primary": {
      "hex": "#E8B4C4",
      "rgb": "232, 180, 196",
      "name": "Rose Gold",
      "description": "Warm, sophisticated",
      "usage": "Headlines, primary buttons, accents"
    },
    "secondary": {
      "hex": "#9CAF88",
      "rgb": "156, 175, 136",
      "name": "Sage Green",
      "description": "Calm, natural",
      "usage": "Supporting elements, backgrounds"
    },
    "accent": {
      "hex": "#FFD4E5",
      "rgb": "255, 212, 229",
      "name": "Blush",
      "description": "Soft, delicate",
      "usage": "Hover states, highlights"
    },
    "neutral": {
      "hex": "#FFFBF7",
      "rgb": "255, 251, 247",
      "name": "Cream",
      "description": "Warm white, inviting",
      "usage": "Backgrounds, text on colored backgrounds"
    }
  }
}
```

**How extracted:**
- Pixel-level analysis (dominant colors)
- Color harmony detection (complementary, analogous, etc.)
- Contrast measurement (for accessibility)
- Color naming using color naming databases

#### Typography Analysis

```json
{
  "typography": {
    "headings": {
      "fontFamily": "Playfair Display",
      "fontStyle": "Serif",
      "fontWeight": "700 (bold)",
      "characterSet": "Elegant, high contrast",
      "description": "Traditional luxury serif"
    },
    "body": {
      "fontFamily": "Lato",
      "fontStyle": "Sans-serif",
      "fontWeight": "400 (regular)",
      "characterSet": "Clean, modern",
      "description": "Readable, friendly sans-serif"
    },
    "hierarchy": {
      "heading1": "48px, bold, serif",
      "heading2": "32px, bold, serif",
      "body": "16px, regular, sans-serif",
      "small": "14px, regular, sans-serif"
    },
    "spacing": {
      "linHeight": 1.6,
      "letterSpacing": "normal",
      "description": "Generous, readable"
    }
  }
}
```

**How extracted:**
- Font detection via image analysis (serif vs sans-serif, stroke weight)
- Size detection via relative measurements
- Hierarchy inference from visual prominence
- Spacing calculation from pixel measurements

#### Design Style Analysis

```json
{
  "designStyle": {
    "aesthetic": "Luxury Minimal",
    "mood": "Professional, Warm, Botanical",
    "colorTemperature": "Warm (rose/blush/green tones)",
    "saturation": "Muted (sophisticated, not vibrant)",
    "contrast": "Soft (high legibility, low harshness)",
    "layout": {
      "pattern": "Centered with white space",
      "gridStyle": "Aligned, spacious",
      "symmetry": "Symmetric, balanced"
    },
    "imagery": {
      "style": "Botanical, product-focused",
      "photography": "Professional, natural lighting",
      "illustrations": "Minimal, decorative",
      "icons": "Simple, line-based"
    },
    "complexity": "Minimal (few elements, high impact)",
    "formality": "Professional (formal, trustworthy)"
  }
}
```

**How analyzed:**
- Visual hierarchy detection
- Whitespace measurement
- Element count & density
- Photography/illustration presence
- Overall complexity scoring

#### Mood & Vibe

```json
{
  "vibe": {
    "keywords": ["professional", "warm", "approachable", "luxury", "botanical"],
    "comparison": "High-end local salon with modern digital presence",
    "targetAudience": "Affluent, quality-conscious customers seeking premium service",
    "emotionalTone": "Inviting, professional, trustworthy",
    "suggestions": [
      "Use floral imagery sparingly for elegance",
      "Generous whitespace conveys luxury",
      "Serif headlines with sans-serif body (classic+modern)",
      "Soft color transitions, no harsh contrasts"
    ]
  }
}
```

---

### From Website Reference Link (Q6)

**User provides:**
```
"I love this website's look: https://example-flower-shop.com"
```

**Claude fetches webpage and analyzes:**

1. **Screenshot capture** — takes visual of site
2. **CSS inspection** (if accessible) — extracts:
   - Declared colors (hex, RGB, CSS variables)
   - Font families, sizes, weights
   - Spacing (padding, margin, gap)
   - Layout (grid, flexbox, breakpoints)

3. **Visual analysis** — performs same extraction as image analysis above

4. **DOM parsing** (optional) — inspects HTML for:
   - Color definitions
   - Font declarations
   - Semantic structure (heading levels, sections)

**Output:** Full design brief as if image was uploaded

---

### From Color Description (Q6 Alternative)

**User provides:**
```
"Luxury and elegant, like a high-end salon. Use gold, navy, and ivory."
```

**Claude interprets:**

```json
{
  "colorInterpretation": {
    "primary": {
      "userSpecified": "Gold",
      "hex": "#D4AF37",
      "alternatives": ["#C9A961", "#E5C158"]
    },
    "secondary": {
      "userSpecified": "Navy",
      "hex": "#001F3F",
      "alternatives": ["#1a3a52", "#2c3e50"]
    },
    "accent": {
      "userSpecified": "Ivory",
      "hex": "#FFFFF0",
      "alternatives": ["#FFF8DC", "#F0F0F0"]
    }
  },
  "styleInterpretation": {
    "luxury": "Use premium fonts, generous whitespace, high contrast",
    "elegant": "Serif fonts, subtle animations, refined color palette",
    "salon": "Beauty/wellness imagery, professional presentation"
  }
}
```

---

## Part 3: Design Context in Code Generation

### Tailwind Configuration

Extracted colors become CSS variables & Tailwind config:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    colors: {
      primary: '#E8B4C4',      // Rose Gold
      secondary: '#9CAF88',     // Sage Green
      accent: '#FFD4E5',        // Blush
      neutral: '#FFFBF7',       // Cream
      // ... standard colors
    },
    fontFamily: {
      serif: ['Playfair Display', 'serif'],
      sans: ['Lato', 'system-ui', 'sans-serif'],
    },
    spacing: {
      'generous': '2rem',       // from whitespace analysis
      'standard': '1rem',
      'tight': '0.5rem',
    },
  },
}
```

### Generated CSS

```css
/* Global design tokens */
:root {
  --color-primary: #E8B4C4;
  --color-secondary: #9CAF88;
  --color-accent: #FFD4E5;
  --color-neutral: #FFFBF7;
  
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Lato', sans-serif;
  
  --spacing-generous: 2rem;
  --spacing-standard: 1rem;
  --spacing-tight: 0.5rem;
  
  --mood-professional: true;
  --mood-warm: true;
}

/* Component styling follows extracted palette */
.button-primary {
  background-color: var(--color-primary);
  border: none;
  border-radius: 4px;
  padding: var(--spacing-standard) var(--spacing-generous);
}

.heading {
  font-family: var(--font-heading);
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: var(--spacing-generous);
}
```

### Generated Components

```jsx
// BusinessHeader.jsx
export default function BusinessHeader({ business }) {
  return (
    <header className="bg-neutral text-neutral-900">
      <div className="max-w-7xl mx-auto px-standard py-generous">
        <h1 className="font-heading text-primary text-4xl">
          {business.name}
        </h1>
        <p className="font-body text-neutral-700 mt-generous">
          {business.description}
        </p>
      </div>
    </header>
  )
}

// BusinessFooter.jsx
export default function BusinessFooter({ business }) {
  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-standard py-generous">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-heading text-lg mb-standard">
              {business.name}
            </h3>
            <address className="text-sm not-italic">
              {business.address}<br/>
              {business.phone}
            </address>
          </div>
          <div>
            <p className="font-bold text-accent mb-standard">Hours</p>
            <p className="text-sm">{business.hours.weekday}</p>
            <p className="text-sm">{business.hours.saturday}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

---

## Part 4: Quality & Accessibility

### Contrast Checking

```json
{
  "contrastAnalysis": {
    "primary_on_neutral": {
      "ratio": 4.5,
      "wcag_level": "AA (large text)",
      "status": "✅ Passes"
    },
    "secondary_on_neutral": {
      "ratio": 5.2,
      "wcag_level": "AAA (all text)",
      "status": "✅ Passes"
    }
  }
}
```

If contrast fails, Claude suggests adjustments:
- Lighten dark colors
- Darken light colors
- Choose different accent pairs

### Color Blindness Simulation

Generated palette is tested against:
- Protanopia (red-blind)
- Deuteranopia (green-blind)
- Tritanopia (blue-blind)

If critical colors clash, Claude suggests alternatives or warns user.

---

## Part 5: User Feedback Loop

### If User Uploads Image

```
User: [uploads flower shop website screenshot]
      
Claude: "I analyzed your current design. Here's what I found:
        
        Color Palette:
        - Rose Gold (#E8B4C4) — primary brand color
        - Sage Green (#9CAF88) — supporting color
        - Blush (#FFD4E5) — accents
        
        Typography:
        - Playfair Display (headings, elegant serif)
        - Lato (body text, modern sans)
        
        Mood: Professional, warm, botanical luxury
        
        I'll use these colors and fonts in your new app.
        
        Does this feel right, or want adjustments?"

User: "Love it, maybe make the rose gold a bit deeper"

Claude: "Updated! New primary: Deep Rose (#D67B95)
        I've adjusted the palette for more depth while keeping warmth.
        Ready to build!"
```

---

## Part 6: Limitations & Fallbacks

### When image quality is poor:

```
Claude: "The image is a bit blurry. I extracted:
        - Primary colors: Gold, green, cream
        - Style: Formal, professional
        
        But I'd recommend providing:
        1. A screenshot of your actual website
        2. Your logo files
        3. Or a link to your Google Maps profile
        
        Want to upload better reference?"
```

### When no design reference provided:

```
Claude: "You didn't share design inspiration.
        No problem! I'll suggest a palette based on your vibe:
        
        Since you want 'warm and professional' for a salon:
        - Primary: Warm taupe (#C4A69D)
        - Secondary: Soft green (#A4B8A3)
        - Accent: Blush pink (#E8C5D0)
        
        Sound good? Or send a website you like?"
```

---

## Summary: Data Flow

```
User Input (Text/Image/Link)
        ↓
Analysis:
  ├─ Business Info Extraction
  ├─ Color Palette Analysis
  ├─ Typography Detection
  ├─ Design Style Recognition
  └─ Mood/Vibe Interpretation
        ↓
Design Brief (JSON):
  ├─ Business context
  ├─ Color tokens
  ├─ Typography config
  ├─ Layout patterns
  └─ CSS variables
        ↓
Code Generation:
  ├─ tailwind.config.js
  ├─ CSS variables
  ├─ Components (header, footer, etc.)
  ├─ Global styling
  └─ Business info displayed
        ↓
User sees app that already looks & feels
like it's built for their business ✨
```

---

## Technical Implementation

For Claude to implement this:

1. **Image analysis library**
   - Use Claude's vision capabilities
   - Analyze colors, typography, layout

2. **Color naming**
   - Map hex codes to human-readable names
   - Use color naming databases

3. **Contrast checking**
   - WCAG contrast ratio calculation
   - Color blindness simulation (if needed)

4. **Web scraping** (for reference links)
   - Fetch & screenshot webpage
   - Extract CSS if possible
   - Analyze visual appearance

5. **Data structuring**
   - Convert all extractions to JSON
   - Pass to project-bootstrap Phase 2

---

## Example: Full Extraction Flow

### User Input
```
Name: Fleur Landing
Address: 123 Rue de la Paix, Lausanne
Phone: +41 21 123 4567
Google Maps: [link to business profile]
Design: [uploads current website screenshot]
```

### Claude Extraction

```json
{
  "business": {
    "name": "Fleur Landing",
    "address": "123 Rue de la Paix, Lausanne",
    "phone": "+41 21 123 4567",
    "mapsLink": "...",
    "hoursFromMaps": {
      "weekday": "9am-6pm",
      "saturday": "9am-4pm"
    }
  },
  "design": {
    "colors": {
      "primary": "#E8B4C4 (Rose Gold)",
      "secondary": "#9CAF88 (Sage Green)",
      "accent": "#FFD4E5 (Blush)",
      "neutral": "#FFFBF7 (Cream)"
    },
    "fonts": {
      "headings": "Playfair Display (serif)",
      "body": "Lato (sans-serif)"
    },
    "mood": "Professional, warm, botanical luxury"
  },
  "dataNeeded": [
    "customers (name, email, phone)",
    "appointments (date, time, service)",
    "arrangements (name, price, image)"
  ]
}
```

### Code Generation Output

App components use extracted design tokens, business name, colors, fonts, etc.
App footer displays address, phone, hours from extracted business info.
Database tables named with business slug + table name.

**Result**: Fully contextualized app that feels like it's built for Fleur Landing. ✨

