# Duta Integra — Design System MASTER

**Source of truth for all UI/UX decisions across the dutaintegra.my marketing site and React SPA.**

## Product
- **Type**: B2B professional services / SaaS (DutaOS)
- **Audience**: Malaysian SMEs, enterprise IT decision-makers, compliance officers
- **Mood**: Modern, professional, clean, corporate, friendly, approachable
- **Stack**: React 19 + Vite + Tailwind CSS 4 + shadcn/ui + Radix UI

## Pattern: Hero + Features + CTA
- Conversion: Deep CTA placement. Verify 4.5:1 contrast on CTA label text against button fill; 7:1 for AAA normal-text.
- CTA: Hero (sticky) + Bottom
- Sections:
  1. Hero with headline/image
  2. Value prop
  3. Key features (3-5)
  4. CTA section
  5. Footer

## Style: Glassmorphism
- Frosted glass, transparent, blurred background, layered, vibrant background, light source, depth, multi-layer
- Best For: Modern SaaS, financial dashboards, high-end corporate, lifestyle apps, modal overlays, navigation
- Mode Support: Light + Dark
- Key effects: Backdrop blur (10-20px), subtle border (1px solid rgba white 0.2), light reflection, Z-depth
- Avoid: Excessive animation, dark mode by default

## Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | #0a2540 | Primary brand, navy — deep trust |
| `--color-primary-foreground` | #ffffff | Text/icons on primary |
| `--color-secondary` | #f1f5f9 | Secondary surfaces |
| `--color-secondary-foreground` | #0f172a | Text on secondary |
| `--color-accent` | #00d4ff | Electric cyan — brand highlight |
| `--color-accent-foreground` | #0a2540 | Text on accent |
| `--color-cta` | #ea580c | Orange CTA — primary actions, buttons |
| `--color-cta-foreground` | #ffffff | Text on CTA |
| `--color-cta-hover` | #c2410c | CTA hover state |
| `--color-background` | #f8fafc | Page background |
| `--color-foreground` | #0f172a | Body text |
| `--color-card` | #ffffff | Card surfaces |
| `--color-card-foreground` | #0f172a | Card text |
| `--color-muted` | #e9eff8 | Muted backgrounds |
| `--color-muted-foreground` | #475569 | Muted text |
| `--color-border` | #e2e8f0 | Borders, dividers |
| `--color-destructive` | #dc2626 | Delete/danger actions |
| `--color-on-destructive` | #ffffff | Text on destructive |
| `--color-ring` | #00d4ff | Focus rings |

> Brand: Navy (#0a2540) + Electric Cyan (#00d4ff) — existing deployed identity. CTA accent: Orange (#ea580c) from design system.

## Typography
- **Headings**: Poppins (400, 500, 600, 700)
- **Body**: Open Sans (300, 400, 500, 600, 700)
- Mood: Modern, professional, clean, corporate, friendly, approachable
- Google Fonts: `https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap`

## Component Variants (Button)
| Variant | Usage |
|---------|-------|
| `default` | Primary brand action (navy bg) |
| `cta` | Conversion CTA (orange bg) — hero, pricing, contact |
| `glass` | Light-mode glass surface (white/60, backdrop blur) |
| `glass-dark` | Dark-mode glass surface (white/10, backdrop blur) |
| `outline` | Secondary action with border |
| `secondary` | Muted secondary action |
| `ghost` | Minimal action, hover reveal |
| `destructive` | Delete/danger |
| `link` | Text link styled as button |
| `electric` | Gradient cyan (DutaOS showcase) |
| `navy` | Solid navy brand button |

## Accessibility Checklist
- [ ] No emojis as icons (use SVG: Heroicons/Lucide)
- [ ] cursor-pointer on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard nav
- [ ] prefers-reduced-motion respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] Non-text UI contrast >= 3:1
- [ ] Decorative icons: aria-hidden="true"
- [ ] Touch targets >= 44x44px
- [ ] Disabled states visually clear and non-interactive
- [ ] Screen reader focus order matches visual order
- [ ] Form errors announced via role="alert" + aria-live="polite"

## Spacing Rhythm
- 4/8dp base grid (Tailwind: 1px = 0.25rem, standard scale 1-96)
- Section spacing tiers: 16/24/32/48px by hierarchy
- Touch target minimum: 44px
- Container max-width: 1200px (standard), adaptive gutters by breakpoint

## Anti-Patterns
- Excessive animation
- Dark mode by default
- Mixing filled and outline icons at the same hierarchy level
- Hardcoded per-screen hex values (use semantic tokens)
- Low-contrast gray body text
