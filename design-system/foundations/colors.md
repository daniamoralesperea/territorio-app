# Color Tokens

## Semantic Colors

### Primary (Brand Blue)
```
primary-50: #f0f7ff
primary-100: #e0efff
primary-200: #c1deff
primary-300: #a2cdff
primary-400: #82bcff
primary-500: #5b9eff   ← Primary
primary-600: #3b7dd4
primary-700: #2a5ca8
primary-800: #1a3b7c
primary-900: #0a1a50
```

### Secondary (Accent)
```
secondary-50: #faf8ff
secondary-100: #f4f0ff
secondary-200: #e8e1ff
secondary-300: #dcd2ff
secondary-400: #d0c3ff
secondary-500: #b8a7ff
secondary-600: #9b86d9
secondary-700: #7e65b3
secondary-800: #61448d
secondary-900: #442367
```

### Semantic Functional Colors

**Success (Green)**
```
success-50: #f0fdf4
success-100: #dbeee8
success-200: #b7ddd1
success-300: #93ccba
success-400: #6fbba3
success-500: #4baa8c  ← Success
success-600: #3a8a71
success-700: #296a56
success-800: #184a3b
success-900: #082a20
```

**Warning (Amber)**
```
warning-50: #fffbeb
warning-100: #fed7aa
warning-200: #fccb5c
warning-300: #fbab0b
warning-400: #f59e0b  ← Warning
warning-500: #d97706
warning-600: #b45309
warning-700: #92400e
warning-800: #78350f
warning-900: #5d2707
```

**Danger (Red)**
```
danger-50: #fef2f2
danger-100: #fee4e2
danger-200: #feccca
danger-300: #fdb5b0
danger-400: #fb9895
danger-500: #f87171  ← Danger
danger-600: #dc2626
danger-700: #b91c1c
danger-800: #7f1d1d
danger-900: #5f0f0f
```

**Info (Light Blue)**
```
info-50: #f0f9ff
info-100: #e0f2fe
info-200: #bae6fd
info-300: #7dd3fc
info-400: #38bdf8
info-500: #0ea5e9  ← Info
info-600: #0284c7
info-700: #0369a1
info-800: #075985
info-900: #0c3668
```

### Neutral Colors (Grayscale)
```
neutral-50: #fafafa
neutral-100: #f5f5f5
neutral-200: #e5e5e5
neutral-300: #d4d4d4
neutral-400: #a3a3a3
neutral-500: #737373  ← Neutral
neutral-600: #525252
neutral-700: #404040
neutral-800: #262626
neutral-900: #171717
neutral-950: #0a0a0a
```

## Usage in Tailwind

```tailwind.config.js
{
  colors: {
    primary: { /* primary-50 to primary-900 */ },
    secondary: { /* secondary-50 to secondary-900 */ },
    success: { /* success-50 to success-900 */ },
    warning: { /* warning-50 to warning-900 */ },
    danger: { /* danger-50 to danger-900 */ },
    info: { /* info-50 to info-900 */ },
    neutral: { /* neutral-50 to neutral-950 */ }
  }
}
```

## Text Colors (By Context)

| Context | Token | Value |
|---------|-------|-------|
| **Text Primary** | `text-neutral-900` | High contrast on white |
| **Text Secondary** | `text-neutral-600` | Secondary info |
| **Text Tertiary** | `text-neutral-500` | Muted/disabled |
| **Text Inverse** | `text-white` | On dark backgrounds |
| **Text Success** | `text-success-600` | Success messages |
| **Text Warning** | `text-warning-600` | Warning messages |
| **Text Danger** | `text-danger-600` | Error messages |
| **Text Info** | `text-info-600` | Informational |

## Surface Colors (Backgrounds)

| Component | Token | Value |
|-----------|-------|-------|
| **Page Background** | `bg-neutral-50` | Main surface |
| **Card Background** | `bg-white` | Card/panel surface |
| **Input Background** | `bg-white` | Form inputs |
| **Hover Surface** | `bg-neutral-100` | Interactive hover |
| **Selected Surface** | `bg-primary-50` | Selected state |
| **Disabled Surface** | `bg-neutral-100` | Disabled elements |

## Border Colors

| Context | Token | Value |
|---------|-------|-------|
| **Default Border** | `border-neutral-300` | Input, divider |
| **Light Border** | `border-neutral-200` | Subtle separation |
| **Focus Border** | `border-primary-500` | Input focus state |
| **Error Border** | `border-danger-500` | Error input |
| **Success Border** | `border-success-500` | Success input |

## Dark Mode (Future)
Plan: Use CSS variables + Tailwind dark mode class strategy when ready.
