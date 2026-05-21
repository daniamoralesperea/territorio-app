# Dark Dashboard — Design System
> **Status**: PENDING IMPLEMENTATION — Do NOT apply to Dashboard 1 or Dashboard 2.
> Reference screenshots: Relatelwise Tasks, Fleet Tracker, Health Metrics.
> Style: Dark Pro / Minimal Dark / Data-Dense Ops.

---

## 1. Visual Identity

### Style Classification
- **Category**: Dark Pro SaaS / Operational Dashboard
- **Pattern**: Data-dense, high-contrast on black, status-driven color
- **Tone**: Serious, precise, efficient — zero decorative noise
- **References**: Linear, Vercel, Grafana, Superhuman

### Anti-Patterns (Never Use)
- No white/light backgrounds anywhere in this theme
- No shadows that use color — black-only, low opacity
- No gradients on UI surfaces (only on charts if needed)
- No rounded-full cards (use subtle radius only)
- No emoji icons — Lucide SVG only
- No gray-on-gray text combinations (must pass 4.5:1 contrast)

---

## 2. Color Tokens

### Background Scale (darkest → elevated)
```
dark-bg-base      #0c0c0e   /* Page background — near black            */
dark-bg-sidebar   #111113   /* Sidebar / nav rail                       */
dark-bg-card      #18181b   /* Default card surface                     */
dark-bg-elevated  #1f1f23   /* Hovered card, dropdown, popover surface  */
dark-bg-overlay   #27272c   /* Modal, tooltip, context menu             */
dark-bg-input     #1c1c20   /* Form inputs, selects                     */
```

### Border / Divider Scale
```
dark-border-subtle    rgba(255,255,255,0.06)   /* Section dividers, card edges     */
dark-border-default   rgba(255,255,255,0.10)   /* Inputs, focused areas            */
dark-border-strong    rgba(255,255,255,0.18)   /* Active state, selected           */
```

### Text Scale
```
dark-text-primary    #f2f2f5   /* Headings, numbers, labels — 95% white   */
dark-text-secondary  #9494a0   /* Supporting text, table cells            */
dark-text-muted      #5a5a68   /* Timestamps, disabled, placeholders      */
dark-text-inverse    #0c0c0e   /* Text on colored badges/buttons          */
```

### Accent — Primary (Orange / Amber)
> Extracted from Fleet + Health screenshots. Used for CTAs, active nav, key data.
```
accent-500   #f97316   /* Primary buttons, active state, KPI highlight  */
accent-400   #fb923c   /* Hover state                                   */
accent-300   #fdba74   /* Lighter tint, chart fill                      */
accent-100   rgba(249,115,22,0.12)   /* Badge background, row highlight   */
```

### Accent — Secondary (Violet / Purple)
> Extracted from Relatelwise chart and kanban column accents.
```
violet-500   #7c3aed   /* Secondary charts, progress bars               */
violet-400   #8b5cf6   /* Hover                                         */
violet-200   rgba(139,92,246,0.15)   /* Badge, tag background             */
```

### Accent — Blue
```
blue-500   #3b82f6
blue-400   #60a5fa
blue-100   rgba(59,130,246,0.12)
```

### Semantic / Status Colors
```
success-500   #22c55e    /* Done, resolved, online       */
success-100   rgba(34,197,94,0.12)

warning-500   #f59e0b    /* In progress, warning, late   */
warning-100   rgba(245,158,11,0.12)

danger-500    #ef4444    /* Urgent, error, offline       */
danger-100    rgba(239,68,68,0.12)

info-500      #38bdf8    /* Info, neutral status         */
info-100      rgba(56,189,248,0.12)

neutral-500   #6b7280    /* Pending, unknown             */
neutral-100   rgba(107,114,128,0.12)
```

### Tailwind CSS Variable Mapping
```css
/* globals.css — dark theme root */
:root {
  --dark-bg-base:      #0c0c0e;
  --dark-bg-sidebar:   #111113;
  --dark-bg-card:      #18181b;
  --dark-bg-elevated:  #1f1f23;
  --dark-bg-overlay:   #27272c;
  --dark-text-1:       #f2f2f5;
  --dark-text-2:       #9494a0;
  --dark-text-3:       #5a5a68;
  --dark-accent:       #f97316;
  --dark-accent-hover: #fb923c;
}
```

---

## 3. Typography

### Font Family
```
Primary:    "Inter", system-ui, sans-serif
Monospace:  "JetBrains Mono", "Geist Mono", monospace  /* Numbers, code, IDs */
```
> Inter for all UI text. Monospace for KPI numbers, IDs (e.g. "DV-1220", "MDS-39"), timestamps, and chart axis labels. This creates the "data precision" feel seen in the reference screenshots.

### Type Scale
| Token          | Size  | Weight | Line-height | Usage                              |
|----------------|-------|--------|-------------|------------------------------------|
| `display`      | 48px  | 700    | 1.1         | Full-screen KPI (never used small) |
| `h1`           | 32px  | 700    | 1.2         | Page titles                        |
| `h2`           | 24px  | 600    | 1.25        | Section headers                    |
| `h3`           | 20px  | 600    | 1.3         | Card titles                        |
| `h4`           | 16px  | 600    | 1.4         | Sub-section, widget title          |
| `body`         | 14px  | 400    | 1.5         | Default content text               |
| `body-sm`      | 13px  | 400    | 1.5         | Table rows, form fields            |
| `label`        | 12px  | 500    | 1.4         | Form labels, tags                  |
| `label-sm`     | 11px  | 500    | 1.3         | Timestamps, status chips           |
| `label-xs`     | 10px  | 600    | 1.2         | Overline labels (ALL CAPS)         |
| `mono-lg`      | 32px  | 700    | 1.0         | KPI metric values (tabular)        |
| `mono-md`      | 20px  | 600    | 1.0         | Secondary metrics                  |
| `mono-sm`      | 13px  | 400    | 1.0         | IDs, codes, coordinates            |

### Overline Pattern (section labels)
```
ALL CAPS · font-size: 10–11px · font-weight: 600 · letter-spacing: 0.08–0.12em · color: dark-text-muted
```
> Used in reference screenshots for section headers like "LEYENDA", "ACCIONES", column names.

### Tabular Numbers Rule
All KPI values, counters, distances, percentages, and timestamps **must** use `font-variant-numeric: tabular-nums` (Tailwind: `tabular-nums`) to prevent layout shift as values update.

---

## 4. Spacing System

Base unit: **4px**

| Token    | Value  | Usage                                  |
|----------|--------|----------------------------------------|
| `space-1` | 4px   | Icon padding, fine tuning              |
| `space-2` | 8px   | Gap between inline elements            |
| `space-3` | 12px  | Button padding (vertical)              |
| `space-4` | 16px  | Card internal padding, form fields     |
| `space-5` | 20px  | Card padding (comfortable)             |
| `space-6` | 24px  | Section gap                            |
| `space-8` | 32px  | Large section gap                      |
| `space-10`| 40px  | Page-level vertical rhythm             |
| `space-12`| 48px  | Hero / full bleed padding              |

### Layout Grid
- **Sidebar**: 240px (expanded) / 56px (collapsed icon-only)
- **Content**: `calc(100vw - sidebar)` fluid
- **Card grid**: 12-column with 16–24px gap
- **Max content width**: 1440px
- **Page padding**: 24px (sides), 24px (top)

---

## 5. Border Radius

| Token        | Value  | Usage                                    |
|--------------|--------|------------------------------------------|
| `radius-xs`  | 3px    | Badges, status dots, tiny chips         |
| `radius-sm`  | 6px    | Buttons, inputs, small cards            |
| `radius-md`  | 8px    | Default cards, dropdowns                |
| `radius-lg`  | 12px   | Large cards, panels, modals             |
| `radius-xl`  | 16px   | Full panels, sidesheets                 |
| `radius-full`| 9999px | Avatars, pill tags, status indicators   |

---

## 6. Elevation / Shadows (Dark Mode)

> On dark backgrounds, shadows use black (not colored) at varying opacity. No white-glow shadows.

```css
shadow-dark-xs:  0 1px 2px  rgba(0,0,0,0.40)   /* Badges, chips          */
shadow-dark-sm:  0 2px 6px  rgba(0,0,0,0.50)   /* Cards default          */
shadow-dark-md:  0 4px 16px rgba(0,0,0,0.55)   /* Dropdowns, tooltips    */
shadow-dark-lg:  0 8px 32px rgba(0,0,0,0.65)   /* Modals, drawers        */
shadow-dark-xl:  0 16px 48px rgba(0,0,0,0.75)  /* Full-screen overlays   */
```

---

## 7. Component Specs

### Navigation Sidebar
```
Width:          240px expanded / 56px collapsed
Background:     dark-bg-sidebar (#111113)
Border-right:   1px solid dark-border-subtle
Item height:    36px
Item radius:    radius-sm (6px)
Active item:    bg accent-100, text accent-400, left border 2px accent-500
Hover item:     bg dark-bg-elevated
Icon size:      16px, strokeWidth 1.75
Label:          body-sm (13px), font-weight 500
Section label:  label-xs (10px), ALL CAPS, dark-text-muted, tracking-widest
Avatar (bottom): 32px, rounded-full, margin-top auto
```

### Cards
```
Background:   dark-bg-card (#18181b)
Border:       1px solid dark-border-subtle
Radius:       radius-md (8px)
Padding:      20px
Hover:        border-color → dark-border-default, bg → dark-bg-elevated
Shadow:       shadow-dark-sm
```

### KPI Metric Card
```
Layout:       Title row (icon + label + period) → Big number → Delta → Sub-metrics
Number font:  mono-lg (32–48px), tabular, dark-text-primary
Delta up:     success-500 + TrendingUp icon
Delta down:   danger-500 + TrendingDown icon
Sub-metrics:  3-col grid, body-sm, dark-text-secondary
Border-top:   1px solid dark-border-subtle separating sub-metrics
```

### Status Badges / Tags
```
Structure:    dot (6px rounded-full) + text label, or text-only pill
Padding:      2px 8px
Radius:       radius-full
Font:         label-sm (11px), font-weight 600
Variants:
  Urgent →    bg danger-100,   text danger-400
  In progress→ bg warning-100, text warning-400
  Low →       bg success-100,  text success-500
  Normal →    bg neutral-100,  text neutral-400
  Done →      bg success-100,  text success-500
```

### Data Table Row
```
Height:       44px (meets touch target minimum)
Font:         body-sm (13px), dark-text-secondary
ID column:    mono-sm (13px), dark-text-muted
Name column:  body-sm (13px), font-weight 500, dark-text-primary
Divider:      1px border-b dark-border-subtle
Hover:        bg dark-bg-elevated
Selected:     bg accent-100, border-l 2px accent-500
```

### Kanban Card
```
Background:   dark-bg-elevated (#1f1f23)
Border:       1px solid dark-border-subtle
Radius:       radius-md (8px)
Padding:      12px 14px
Title:        body-sm (13–14px), font-weight 500, dark-text-primary
Sub-label:    label-sm (11px), dark-text-muted
Due date:     label-sm, icon (Calendar 12px), dark-text-secondary
Avatar strip: 20px avatars, -4px overlap, max 3 + count badge
Column header: h4 (16px), font-weight 600, count badge neutral-100
```

### Chart Widget
```
Container:    Card + padding 20px
Title row:    h4 left + controls right (period picker, expand icon)
Chart area:   No border, no background separation
Grid lines:   dark-border-subtle, 1px, horizontal only
Axis labels:  label-xs (10px), dark-text-muted, tabular-nums
Data colors:  accent-500, violet-500, blue-500, success-500 (in order)
Tooltip:      dark-bg-overlay, radius-md, shadow-dark-md, 12px padding
              Title: label font-weight 600 / Value: mono-md accent-400
Empty state:  dark-text-muted centered, no broken axis
```

### Buttons
```
Primary:
  bg: accent-500 (#f97316)
  text: dark-text-inverse (#0c0c0e)
  hover: accent-400
  radius: radius-sm (6px)
  padding: 8px 16px
  font: body-sm (13px), font-weight 600

Secondary / Ghost:
  bg: transparent
  border: 1px dark-border-default
  text: dark-text-primary
  hover: bg dark-bg-elevated
  radius: radius-sm

Danger:
  bg: danger-100
  text: danger-400
  border: 1px danger-500/30
  hover: bg danger-500, text white

Icon-only:
  36×36px minimum, radius-sm
  bg: transparent, hover bg dark-bg-elevated
  aria-label REQUIRED
```

### Inputs / Selects
```
Height:       36px
Background:   dark-bg-input (#1c1c20)
Border:       1px solid dark-border-subtle
Radius:       radius-sm (6px)
Font:         body-sm (13px), dark-text-primary
Placeholder:  dark-text-muted
Focus ring:   2px accent-500/50 (outline-offset: 0)
Error state:  border danger-500, focus ring danger-500/40
```

### Modal / Overlay
```
Backdrop:       rgba(0,0,0,0.70) — stronger than light mode (70% not 50%)
                backdrop-blur-sm
Modal surface:  dark-bg-overlay (#27272c)
Border:         1px dark-border-default
Radius:         radius-lg (12px)
Shadow:         shadow-dark-xl
z-index:        1200 (modal), 1100 (backdrop)
Max-width:      560px (standard), 720px (wide), 400px (confirm)
```

---

## 8. Chart Guidelines (Dark Mode Specific)

### Chart Color Order (Data Series)
```
1st series:   #f97316  (accent orange)
2nd series:   #8b5cf6  (violet)
3rd series:   #3b82f6  (blue)
4th series:   #22c55e  (green)
5th series:   #f59e0b  (amber)
6th series:   #38bdf8  (sky blue)
```
> Always use this order for multi-series charts. Never use red (#ef4444) as a primary data series — reserve it for anomaly/error states only.

### Bar Chart (as seen in Health screenshot)
- Bar fill: accent-500 default, danger-500 for anomaly threshold exceeded
- Bar radius: 3px top corners only
- Background bars (ghost): dark-bg-elevated at 40% opacity
- No bar border
- GridLines: Horizontal only, `dark-border-subtle`

### Burndown / Line Chart (as seen in Task screenshot)
- Line width: 2px
- Point radius: 3px (visible on hover only)
- Area fill: 8% opacity of line color
- Dashed reference line: `dark-border-default`, 1px, dashed

### Candlestick / Range Chart (Heart Rate)
- Range bar: dark-text-muted, 1px wide
- Min-max tick: 2px wide, 6px tall
- Anomaly dot: danger-500, 6px filled circle

---

## 9. Navigation Patterns

### Primary: Left Sidebar (Desktop)
- 240px wide expanded, collapses to 56px icon-rail
- Logo + brand name top-left
- Nav items grouped into sections (overline labels)
- Active item: filled accent background (not just color change)
- Footer: Help, Settings, Invite, Avatar+email

### Top Bar (if used)
- Breadcrumb navigation: overline-style, chevron separator
- Search: center-aligned, 320px min-width
- Actions right: icon buttons + primary CTA
- Height: 52px, border-bottom dark-border-subtle

### Tabs (sub-navigation within page)
- Style: Text-only with underline indicator (not pill)
- Active: accent-500 2px bottom border + dark-text-primary
- Inactive: dark-text-muted, hover dark-text-secondary
- Height: 40px, gap: 24px between tabs

---

## 10. Motion & Animation

> Follow UI/UX Pro Max guidelines: 150–300ms micro-interactions, ease-out enter, ease-in exit.

```
duration-fast:    150ms   /* Hover states, button press            */
duration-base:    200ms   /* Dropdowns, tooltips, badge changes    */
duration-slow:    300ms   /* Modals, panel slides                  */
duration-xslow:   400ms   /* Chart entrance animations             */

easing-enter:   cubic-bezier(0, 0, 0.2, 1)    /* ease-out */
easing-exit:    cubic-bezier(0.4, 0, 1, 1)    /* ease-in  */
easing-spring:  cubic-bezier(0.34, 1.56, 0.64, 1)  /* slight bounce */
```

### Skeleton / Loading (dark mode)
```css
/* Shimmer on dark */
background: linear-gradient(
  90deg,
  #1c1c20 25%,
  #27272c 50%,
  #1c1c20 75%
);
background-size: 200% 100%;
animation: shimmer 1.5s infinite;
```

---

## 11. Accessibility (Dark Mode Specific)

Based on UI/UX Pro Max rule `color-dark-mode` and `color-accessible-pairs`:

| Pair                              | Contrast Ratio | Pass/Fail |
|-----------------------------------|---------------|-----------|
| dark-text-primary on dark-bg-card | ~13.5:1        | AAA       |
| dark-text-secondary on dark-bg-card | ~5.2:1       | AA        |
| accent-500 on dark-bg-card        | ~4.6:1         | AA        |
| success-500 on dark-bg-card       | ~5.8:1         | AA        |
| danger-500 on dark-bg-card        | ~4.9:1         | AA        |
| dark-text-muted on dark-bg-card   | ~2.8:1         | FAIL — use only for decorative/non-essential text |

> Rule: `dark-text-muted` (#5a5a68) must never be used for body text or interactive labels. Only for timestamps and metadata.

---

## 12. Tailwind Config Extension

```js
// tailwind.config.js — dark dashboard theme extension
theme: {
  extend: {
    colors: {
      'dark': {
        'bg-base':     '#0c0c0e',
        'bg-sidebar':  '#111113',
        'bg-card':     '#18181b',
        'bg-elevated': '#1f1f23',
        'bg-overlay':  '#27272c',
        'bg-input':    '#1c1c20',
        'text-1':      '#f2f2f5',
        'text-2':      '#9494a0',
        'text-3':      '#5a5a68',
        'border-subtle':  'rgba(255,255,255,0.06)',
        'border-default': 'rgba(255,255,255,0.10)',
        'border-strong':  'rgba(255,255,255,0.18)',
      },
      'dk-accent': {
        '100': 'rgba(249,115,22,0.12)',
        '300': '#fdba74',
        '400': '#fb923c',
        '500': '#f97316',
      },
      'dk-violet': {
        '100': 'rgba(139,92,246,0.15)',
        '400': '#8b5cf6',
        '500': '#7c3aed',
      },
    },
    fontFamily: {
      'mono-dk': ['"JetBrains Mono"', '"Geist Mono"', 'monospace'],
    },
    boxShadow: {
      'dark-xs': '0 1px 2px rgba(0,0,0,0.40)',
      'dark-sm': '0 2px 6px rgba(0,0,0,0.50)',
      'dark-md': '0 4px 16px rgba(0,0,0,0.55)',
      'dark-lg': '0 8px 32px rgba(0,0,0,0.65)',
      'dark-xl': '0 16px 48px rgba(0,0,0,0.75)',
    },
  },
}
```

---

## 13. Page Layout Template

```
┌─────────────────────────────────────────────────────────────────┐
│  SIDEBAR (240px)          │  TOP BAR (52px, sticky)             │
│  #111113                  │  breadcrumb · search · actions       │
│  ─────────────────────    │─────────────────────────────────────│
│  Logo                     │                                     │
│  ─ OVERVIEW ──────────    │  PAGE TITLE                         │
│    Dashboard (active)     │  subtitle                           │
│    Calendar               │                                     │
│  ─ TOOLS ─────────────    │  TOOLBAR: filters · period · CTA    │
│    Tasks ›                │─────────────────────────────────────│
│    Notifications  (7)     │                                     │
│  ─ METRICS ────────────   │  ┌────┐  ┌────┐  ┌────┐  ┌────┐   │
│    Active           !     │  │KPI │  │KPI │  │KPI │  │KPI │   │
│    Past                   │  └────┘  └────┘  └────┘  └────┘   │
│  ─────────────────────    │                                     │
│  Help Center ↗            │  ┌──────────────┐  ┌───────────┐   │
│  Settings                 │  │  CHART       │  │ LIST/FEED │   │
│  Invite teams             │  │  (col-span-2)│  │ (col-1)   │   │
│  ─────────────────────    │  └──────────────┘  └───────────┘   │
│  [avatar] Name            │                                     │
│           email           │  ┌──────────────────────────────┐  │
└───────────────────────────┘  │  DATA TABLE (full width)      │  │
                               └──────────────────────────────┘  │
```

---

## 14. Implementation Notes

- **Stack**: Next.js 14 App Router, Tailwind CSS, `'use client'`
- **Font loading**: Add `JetBrains Mono` from Google Fonts alongside Inter
- **Dark baseline**: Set `class="dark"` on `<html>` or wrap with a dark-themed layout wrapper — do NOT use `dark:` Tailwind variants (this is a standalone dark-only theme)
- **Map tiles**: Use Mapbox `mapbox://styles/mapbox/dark-v11` or equivalent dark tile style
- **Charts**: Recharts with `stroke="#18181b"` for CartesianGrid, custom dark tooltips
- **Icon set**: Lucide Icons, consistent `strokeWidth={1.75}`, size 16px default

---

*Generated from reference screenshots: Relatelwise (task management), Fleet Tracker, Health Metrics dashboard.*
*Applied: UI/UX Pro Max guidelines — Style, Color, Typography domains.*
*Version: 1.0 — Ready for Dashboard 3 implementation.*
