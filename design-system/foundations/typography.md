# Typography Scale

## Font: Inter (Google Fonts)

Import in `layout.tsx`:
```tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});
```

## Type Scale

| Name | Size | Weight | Line Height | Letter Spacing | Usage |
|------|------|--------|-------------|----------------|-------|
| **Display** | 48px | 700 | 1.2 (57.6px) | -0.5px | Page title, hero |
| **Heading 1** | 36px | 700 | 1.2 (43.2px) | -0.3px | Main section title |
| **Heading 2** | 28px | 700 | 1.3 (36.4px) | -0.2px | Subsection title |
| **Heading 3** | 24px | 600 | 1.3 (31.2px) | 0px | Card title, modal title |
| **Heading 4** | 20px | 600 | 1.4 (28px) | 0px | Label, sidebar section |
| **Body Large** | 18px | 400 | 1.6 (28.8px) | 0px | Lead paragraph, intro |
| **Body** | 16px | 400 | 1.6 (25.6px) | 0px | Default body text |
| **Body Small** | 14px | 400 | 1.5 (21px) | 0px | Secondary text, metadata |
| **Label** | 14px | 500 | 1.4 (19.6px) | 0px | Form label, badge |
| **Label Small** | 12px | 500 | 1.4 (16.8px) | 0.5px | Caption, helper text |
| **Code** | 13px | 400 | 1.6 (20.8px) | 0px | Code block, monospace |

## Tailwind Configuration

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    fontSize: {
      'display': ['48px', { lineHeight: '1.2', letterSpacing: '-0.5px', fontWeight: '700' }],
      'h1': ['36px', { lineHeight: '1.2', letterSpacing: '-0.3px', fontWeight: '700' }],
      'h2': ['28px', { lineHeight: '1.3', letterSpacing: '-0.2px', fontWeight: '700' }],
      'h3': ['24px', { lineHeight: '1.3', letterSpacing: '0px', fontWeight: '600' }],
      'h4': ['20px', { lineHeight: '1.4', letterSpacing: '0px', fontWeight: '600' }],
      'body-lg': ['18px', { lineHeight: '1.6', letterSpacing: '0px', fontWeight: '400' }],
      'body': ['16px', { lineHeight: '1.6', letterSpacing: '0px', fontWeight: '400' }],
      'body-sm': ['14px', { lineHeight: '1.5', letterSpacing: '0px', fontWeight: '400' }],
      'label': ['14px', { lineHeight: '1.4', letterSpacing: '0px', fontWeight: '500' }],
      'label-sm': ['12px', { lineHeight: '1.4', letterSpacing: '0.5px', fontWeight: '500' }],
      'code': ['13px', { lineHeight: '1.6', letterSpacing: '0px', fontWeight: '400' }],
    },
    fontWeight: {
      400: '400', // Regular
      500: '500', // Medium
      600: '600', // Semibold
      700: '700', // Bold
    },
  },
};
```

## Usage Examples

### Display (Page Title)
```tsx
<h1 className="text-display font-bold">Dashboard Principal</h1>
```

### Heading 3 (Card Title)
```tsx
<h3 className="text-h3">Métricas Principales</h3>
```

### Body (Default)
```tsx
<p className="text-body">This is normal body text for content.</p>
```

### Label Small (Helper Text)
```tsx
<span className="text-label-sm text-neutral-500">
  Optional field • Max 255 characters
</span>
```

## Font Weight Hierarchy

- **700 (Bold)**: Display, H1, H2 — main titles
- **600 (Semibold)**: H3, H4 — section titles, emphasis
- **500 (Medium)**: Labels, badges, button text, emphasis in body
- **400 (Regular)**: Body text, descriptive content

## Line Height Guidance

- **Short content** (titles, labels): 1.2–1.4
- **Body text**: 1.5–1.6 (readability on screens)
- **Code**: 1.6 (visual clarity)

## Color + Typography Pairing

| Element | Font Style | Color | Example |
|---------|-----------|-------|---------|
| Page Title | Display | `text-neutral-900` | Dashboard title |
| Section Header | H2 | `text-neutral-900` | "Leads Management" |
| Card Title | H3 | `text-neutral-900` | Metric card |
| Label | Label (500) | `text-neutral-700` | "Name" input label |
| Body Text | Body | `text-neutral-900` | Description, content |
| Secondary Text | Body Small | `text-neutral-600` | Metadata, timestamp |
| Disabled Text | Body Small | `text-neutral-400` | Disabled field |
| Helper Text | Label Small | `text-neutral-500` | Field guidance |
| Error Message | Label Small | `text-danger-600` | Validation error |
