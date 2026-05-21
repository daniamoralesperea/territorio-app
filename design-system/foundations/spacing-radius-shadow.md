# Spacing, Border Radius & Shadows

## Spacing Scale (4px base)

```
0px   → px-0
4px   → px-1
8px   → px-2
12px  → px-3
16px  → px-4
24px  → px-6
32px  → px-8
48px  → px-12
64px  → px-16
```

### Layout Grid

```tailwind
// Tailwind spacing already covers 4px increments
// Use these for semantic layouts:

space-xs: 4px    (px-1)    → Tight spacing between elements
space-sm: 8px    (px-2)    → Default spacing
space-md: 12px   (px-3)    → Medium separation
space-lg: 16px   (px-4)    → Section spacing
space-xl: 24px   (px-6)    → Large separation
space-2xl: 32px  (px-8)    → Component margins
space-3xl: 48px  (px-12)   → Page margins
space-4xl: 64px  (px-16)   → Large page gaps
```

### Component Spacing Guidelines

| Component | Padding | Gap Between Items |
|-----------|---------|-------------------|
| **Button** | `px-4 py-2` (16px × 8px) | N/A |
| **Button Large** | `px-6 py-3` (24px × 12px) | N/A |
| **Input** | `px-3 py-2` (12px × 8px) | N/A |
| **Card** | `p-4` (16px) or `p-6` (24px) | `gap-4` |
| **Modal** | `p-6` (24px) | `gap-4` |
| **Sidebar Item** | `px-4 py-2` | `gap-3` |
| **Data Table Row** | `px-4 py-3` (16px × 12px) | `gap-4` |

### Margin Utilities

**Within components:**
```
mb-1 (4px)   → Tight spacing
mb-2 (8px)   → Default spacing
mb-3 (12px)  → Medium spacing
mb-4 (16px)  → Section spacing
mb-6 (24px)  → Large spacing
```

**Between sections:**
```
py-6 (24px)  → Section separator
py-8 (32px)  → Large section separator
```

---

## Border Radius

```
rounded-xs: 2px     → Sharp, minimal (rarely used)
rounded-sm: 4px     → Input, button (secondary)
rounded-md: 6px     → Buttons, cards, inputs (default)
rounded-lg: 8px     → Cards, modals, larger components
rounded-xl: 12px    → Drawer, sheet
rounded-full: 9999px → Badges, avatars, pills
```

### Component Border Radius

| Component | Radius | Tailwind |
|-----------|--------|----------|
| **Button** | 6px | `rounded-md` |
| **Input** | 6px | `rounded-md` |
| **Card** | 8px | `rounded-lg` |
| **Modal/Drawer** | 12px | `rounded-xl` |
| **Badge** | Full circle | `rounded-full` |
| **Avatar** | Full circle | `rounded-full` |
| **Tooltip** | 4px | `rounded-sm` |
| **Alert** | 8px | `rounded-lg` |

---

## Shadow Scale

**Principle:** Minimal shadows, functional only (no decorative blur/blur effects).

```
shadow-none: none

shadow-sm: 
  0 1px 2px rgba(0,0,0,0.05)
  → Subtle separation, light hover state

shadow-md:
  0 4px 6px rgba(0,0,0,0.07),
  0 2px 4px rgba(0,0,0,0.06)
  → Default card, button hover

shadow-lg:
  0 10px 15px rgba(0,0,0,0.1),
  0 4px 6px rgba(0,0,0,0.05)
  → Modal, dropdown, elevated cards

shadow-xl:
  0 20px 25px rgba(0,0,0,0.15),
  0 10px 10px rgba(0,0,0,0.04)
  → Top-level modals, floating action
```

### Component Shadows

| Component | Shadow | Use Case |
|-----------|--------|----------|
| **Card** | `shadow-sm` | Default card state |
| **Card Hover** | `shadow-md` | Interactive hover |
| **Floating Button** | `shadow-lg` | Floating action button |
| **Modal** | `shadow-xl` | Modal overlay |
| **Dropdown** | `shadow-md` | Dropdown menu |
| **Tooltip** | `shadow-md` | Tooltip popup |
| **Input Focus** | `shadow-sm` + border | Focus state |

### No Decorative Shadows
❌ Avoid: Thick blurs, gradients in shadows, or purely decorative elevation  
✅ Use: Minimal, functional shadows for depth/hierarchy only

---

## Z-Index Scale

```javascript
// tailwind.config.js
zIndex: {
  0: '0',
  auto: 'auto',
  dropdown: '1000',      // Dropdown menus
  sticky: '20',          // Sticky headers
  fixed: '40',           // Fixed nav bars
  backdrop: '900',       // Modal backdrops (scrim)
  modal: '1000',         // Modals, dialogs
  popover: '1100',       // Popovers, tooltips
  toast: '1200',         // Toast notifications
}
```

### Z-Index Usage

| Layer | Z-Index | Component | Tailwind |
|-------|---------|-----------|----------|
| **Base Content** | 0 | Page content, cards | `z-0` |
| **Sticky Elements** | 20 | Sticky header, sidebar | `z-sticky` |
| **Fixed Navigation** | 40 | Fixed navbar, footer | `z-fixed` |
| **Dropdown Menu** | 1000 | Select, dropdown | `z-dropdown` |
| **Modal Backdrop** | 900 | Scrim/overlay | `z-backdrop` |
| **Modal Dialog** | 1000 | Modal, dialog | `z-modal` |
| **Popover/Tooltip** | 1100 | Tooltip, popover | `z-popover` |
| **Toast** | 1200 | Toast notification | `z-toast` |

### Nesting Rule
If element A is `z-modal` and element B is inside it and needs to be above A, use `z-popover` (1100 > 1000).

---

## Implementation in Tailwind Config

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
        '3xl': '48px',
        '4xl': '64px',
      },
      borderRadius: {
        xs: '2px',
        sm: '4px',
        md: '6px',
        lg: '8px',
        xl: '12px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)',
        lg: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
        xl: '0 20px 25px rgba(0,0,0,0.15), 0 10px 10px rgba(0,0,0,0.04)',
      },
      zIndex: {
        dropdown: '1000',
        sticky: '20',
        fixed: '40',
        backdrop: '900',
        modal: '1000',
        popover: '1100',
        toast: '1200',
      },
    },
  },
};
```
