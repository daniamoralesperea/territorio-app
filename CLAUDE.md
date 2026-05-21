# Territorio App - Mobile Field Work Platform

## Project Overview

**Territorio App** is a mobile-first Next.js application designed for promotoras and brigadistas (field workers) to manage and track their assigned territories, visit households, and record activity.

### Key Features
- **Territory View**: Map-based view of assigned sector with household locations
- **Visit Tracking**: Record visits to households with status updates
- **Activity Log**: Track all interactions and activities
- **Offline Support**: Work even without connectivity
- **User Profile**: Personal information and performance metrics

### Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Mobile-First**: Responsive design for 375px+ screens
- **Fonts**: System fonts (-apple-system, Segoe UI)

---

## Project Structure

```
Territorio App/
├── src/
│   ├── app/
│   │   ├── layout.tsx        (Root layout with viewport meta)
│   │   ├── page.tsx          (Home: Territory map view)
│   │   └── globals.css       (Global styles)
│   ├── components/
│   │   ├── layout/           (Header, Navigation, StatusBar)
│   │   ├── sections/         (MapSection, ActivitySection, etc.)
│   │   └── ui/               (Base components: Button, Badge, etc.)
│   └── lib/
│       ├── utils.ts          (Utility functions)
│       └── constants.ts      (API endpoints, mock data)
├── design-system/            (Design tokens and guidelines)
├── tailwind.config.js        (Tailwind configuration)
├── next.config.js            (Next.js configuration)
└── tsconfig.json
```

---

## Phase 1: Foundation & Home Screen (CURRENT)

### ✅ Completed
- Next.js project initialization
- Tailwind CSS setup with semantic colors
- Mobile viewport configuration
- Home screen (map territory view) with:
  - Status bar (online/offline indicator)
  - Header with sector info and progress
  - Map placeholder with household toggle
  - Bottom navigation (mobile-optimized)

### ⏳ In Progress
- Component library refinement
- UX writing documentation
- Accessibility audit

### 📋 Todo
- Visit flow (tap house → record visit)
- Activity log screen
- Profile screen
- Offline data sync
- Backend API integration

---

## Design System Rules

### Colors (Semantic)
- **Primary**: Blue (#3b82f6) - CTAs, active states
- **Success**: Green (#22c55e) - Completed actions
- **Warning**: Amber (#f59e0b) - Pending, caution
- **Danger**: Red (#ef4444) - Destructive actions
- **Neutral**: Grayscale - Text, borders, backgrounds

### Typography
- **Font**: System default (-apple-system, Segoe UI, etc.)
- **Base**: 16px body (avoids iOS auto-zoom)
- **Headings**: Bold (600/700 weight) with clear hierarchy
- **Labels**: 12-14px, secondary text

### Spacing & Touch
- **Base**: 4px/8px system
- **Touch Targets**: Minimum 44×44pt (iOS) / 48×48dp (Android)
- **Safe Areas**: Respect notch and gesture areas (viewport-fit=cover)
- **Bottom Spacing**: Add safe-area-inset-bottom for fixed bottom elements

### Key UX Writing Principles
1. **Clear Actions**: Every button has an obvious purpose
2. **Feedback**: Show what happened after each action
3. **Progressive Disclosure**: Don't overwhelm with information
4. **Accessibility**: Labels on all interactive elements
5. **Minimal Jargon**: Language for field workers, not tech users

---

## Development Notes

### Running the App

```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Mobile Testing
- Test on 375px (iPhone SE) - smallest viewport
- Test on 812px (iPhone 11 Pro Max) - larger phone
- Test in portrait and landscape
- Test with safe areas (notch, gesture bar)

### Color Contrast
- Body text: 4.5:1 (WCAG AA)
- Large text/icons: 3:1 minimum
- Test with both light and dark backgrounds

### Keyboard & Screen Reader
- All buttons have aria-labels
- Tab order follows visual order
- Interactive elements are 44×44pt minimum

---

## Component Status

### Layout
- [x] StatusBar (online/offline)
- [x] Header (sector info, progress)
- [x] BottomNav (5 main sections)
- [ ] Sidebar (if tablet layout needed)

### Main Screens
- [x] Home/Territory Map
- [ ] Visit Detail Screen
- [ ] Activity Log
- [ ] Profile Screen
- [ ] Settings

### UI Components
- [ ] Button (primary, secondary, danger variants)
- [ ] Badge/Tag
- [ ] Card
- [ ] Input Fields
- [ ] Modal/Dialog
- [ ] Toast/Alert

---

## Quick Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Lint code
npm run lint
```

---

## Important Notes

### Mobile-First Approach
- Design for smallest screens first (375px)
- Expand to larger breakpoints (768px, 1024px)
- Test on actual mobile devices

### Offline Support (Future)
- Store sector data locally
- Queue activities for sync
- Show sync status in header

### Performance
- Lazy load maps (when integrated)
- Optimize images for mobile
- Use Next.js Image component

---

## Design System Version

- **v1.0** (Current): Foundation + Home screen
- **v1.1** (Next): Visit flow + Activity screen
- **v1.2**: Full app with offline support
