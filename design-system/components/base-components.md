# Base Components

## Button

### Variants & States

```
Primary (CTA)
├─ Default: bg-primary-500, text-white
├─ Hover: bg-primary-600
├─ Active: bg-primary-700
├─ Disabled: bg-neutral-200, text-neutral-400

Secondary (Alternative)
├─ Default: bg-neutral-100, text-neutral-900, border border-neutral-300
├─ Hover: bg-neutral-200
├─ Active: bg-neutral-300
├─ Disabled: bg-neutral-100, text-neutral-400

Ghost (Minimal)
├─ Default: transparent, text-neutral-700
├─ Hover: bg-neutral-100
├─ Active: bg-neutral-200
├─ Disabled: text-neutral-400

Danger (Destructive)
├─ Default: bg-danger-500, text-white
├─ Hover: bg-danger-600
├─ Active: bg-danger-700
├─ Disabled: bg-neutral-200, text-neutral-400

Loading
├─ Disabled state + spinner icon
├─ Text hidden, icon visible
```

### Sizes
- **SM**: `px-3 py-1 text-label-sm` (height: 32px)
- **MD**: `px-4 py-2 text-label` (height: 40px) — default
- **LG**: `px-6 py-3 text-body` (height: 48px)

### Code Example
```tsx
<Button variant="primary" size="md" disabled={isLoading}>
  {isLoading ? <Spinner /> : 'Save Changes'}
</Button>
```

---

## Badge / Tag

### Variants
```
Neutral: bg-neutral-100, text-neutral-700
Primary: bg-primary-100, text-primary-700
Success: bg-success-100, text-success-700
Warning: bg-warning-100, text-warning-700
Danger: bg-danger-100, text-danger-700
Info: bg-info-100, text-info-700
```

### Sizes
- **SM**: `px-2 py-1 text-label-sm` — small badge
- **MD**: `px-3 py-1.5 text-label` — default

### Usage
- Status indicators (Open, In Progress, Closed)
- Category labels (Feature, Bug, Enhancement)
- Semantic tags (Success, Error, Warning)

---

## Avatar

### States
```
Normal: bg-primary-100, border-2 border-white

Online: avatar + green dot (bottom-right)
├─ Dot size: 12px
├─ Position: 4px from edge

Offline: avatar + gray dot (bottom-right)

In Field: avatar + orange/warning dot

Status Indicator
├─ Size: 8px, positioned bottom-right
└─ Colors: success-500, danger-500, warning-500
```

### Sizes
- **XS**: 28px (initials text-label-sm)
- **SM**: 32px (initials text-label)
- **MD**: 40px (initials text-body-sm) — default
- **LG**: 48px (initials text-body)
- **XL**: 64px (initials text-h4)

### Image Fallback
Use initials when image fails or doesn't exist.

---

## Tooltip

### Behavior
- Show on hover (desktop) or tap (mobile)
- Appear after 300ms delay
- Auto-position: top, bottom, left, right (avoid edges)
- Max width: 240px
- Padding: `px-3 py-2`

### Styling
- Background: `bg-neutral-900`
- Text: `text-white text-label-sm`
- Border Radius: `rounded-sm`
- Shadow: `shadow-md`
- Arrow: 6px triangle pointing to trigger

---

## Divider

### Horizontal (Default)
- Height: 1px
- Color: `border-neutral-200`
- Margin: `my-4` (standard), `my-2` (compact)

### Vertical
- Width: 1px
- Height: varies by context
- Color: `border-neutral-200`

### With Label
```
Divider + centered text label
├─ Text: `text-label-sm text-neutral-500`
├─ Padding: 0 12px
└─ Usage: Section separator
```

---

## Input (Text, Search)

### States
```
Normal: border-neutral-300, bg-white
├─ Placeholder: text-neutral-400

Focus: border-primary-500, ring-2 ring-primary-100
├─ Box-shadow: 0 0 0 3px rgba(91, 158, 255, 0.1)

Error: border-danger-500, ring-2 ring-danger-100
├─ Error text below: text-danger-600 text-label-sm

Disabled: bg-neutral-100, border-neutral-200
├─ Text: text-neutral-400
└─ Cursor: not-allowed

Filled/Success: border-success-500, bg-success-50
```

### Sizes
- **SM**: `px-3 py-1.5 text-label-sm` (height: 32px)
- **MD**: `px-3 py-2 text-body` (height: 40px) — default
- **LG**: `px-4 py-3 text-body` (height: 48px)

### Search Input (Variant)
- Icon (magnifying glass) on left
- Clear button (X) on right when has text
- Placeholder: "Search..."

---

## Checkbox

### States
```
Unchecked: border-2 border-neutral-300, bg-white
Checked: bg-primary-500, border-primary-500, white checkmark
Indeterminate: bg-primary-500, horizontal line
Disabled (unchecked): bg-neutral-100, border-neutral-200
Disabled (checked): bg-neutral-300, border-neutral-300
```

### Size
- 18px × 18px (standard)
- Check icon: 12px × 12px (white, SVG)

---

## Toggle / Switch

### States
```
Off: bg-neutral-300, circle on left
│   └─ Circle: white, size 16px

On: bg-primary-500, circle on right
│   └─ Circle: white, size 16px

Disabled (off): bg-neutral-200, circle neutral-400
Disabled (on): bg-neutral-300, circle white
```

### Size
- Width: 40px
- Height: 24px
- Circle diameter: 20px
- Transition: 200ms ease-out

---

## Date Picker

### Trigger
- Text input with calendar icon
- Format: "DD/MM/YYYY" or "Jan 05, 2025"
- Placeholder: "Select date"

### Calendar View
- Month/year header with prev/next arrows
- 7-day grid (Sun–Sat)
- Current date: `bg-primary-500, text-white`
- Selected date: `bg-primary-100, text-primary-700, rounded-md`
- Hover date: `bg-neutral-100`
- Outside month: `text-neutral-400`

### Modal Behavior
- Click outside closes picker
- ESC key closes picker
- Enter/Space confirms selection

---

## Form Field Wrapper

### Layout
```
Label (above)
├─ Font: text-label (14px, 500)
├─ Color: text-neutral-700
└─ Optional badge: "(Optional)" in text-neutral-500

Input / Select / etc
├─ Full width
├─ Padding: px-3 py-2 (MD size)
└─ Margin: mt-1

Helper Text (below)
├─ Font: text-label-sm (12px, 400)
├─ Color: text-neutral-500
└─ Margin: mt-1

Error Message (below, replaces helper text)
├─ Font: text-label-sm
├─ Color: text-danger-600
├─ Icon: ⚠️ (or error SVG icon)
└─ Margin: mt-1
```

### Example
```tsx
<FormField>
  <Label htmlFor="email">Email Address</Label>
  <Input
    id="email"
    type="email"
    placeholder="you@example.com"
    aria-describedby="email-error"
  />
  <HelperText id="email-helper">We'll never share your email.</HelperText>
  {error && (
    <ErrorMessage id="email-error">{error}</ErrorMessage>
  )}
</FormField>
```

---

## Select / Dropdown

### Trigger Button
- Same as Input (border, focus state)
- Chevron icon on right (rotates on open)
- Arrow icon: 16px, text-neutral-600

### Dropdown Menu
- Position: below input (or above if space)
- Width: match trigger
- Max-height: 300px (scrollable)
- Shadow: `shadow-md`
- Margin-top: 4px

### Options
```
Option (default): px-3 py-2.5, text-body, text-neutral-900
Option (hover): bg-neutral-100
Option (selected): bg-primary-100, text-primary-700, checkmark icon
Option (disabled): text-neutral-400, cursor-not-allowed
```

### Groups
- Section label: text-label-sm, text-neutral-500, px-3, py-2
- Divider between groups: border-neutral-200

---

## Next Steps

These components are the foundation. In the next phase, we'll build:
- Navigation components (Sidebar, Top nav, Tabs, Breadcrumb)
- Data display (KPI card, Data table, Empty state, Skeleton)
- Feedback (Alert, Toast, Modal, Confirmation)
- Specialized components (Map markers, Agent cards, Activity feed, Charts)
