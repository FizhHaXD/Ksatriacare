---
name: "KsatriaCare Design System"
description: "Crisp, trustworthy light-mode mobile design system for KsatriaCare, a hyper-local kos cleaning service for ITPLN university students."
---

## Overview

KsatriaCare is built for busy Institut Teknologi PLN (ITPLN) university students living in kos around campus. The interface feels crisp, energetic, and immediately trustworthy: a bright off-white canvas (`#F8FAFC`) paired with pure white rounded cards (`#FFFFFF`), authoritative Electric Navy Blue (`#1E3A8A`) for primary actions, Lightning Amber (`#F59E0B`) for dust alerts and student-value badges, and Clean Teal (`#0D9488`) for verified safety and hygiene indicators.

The design style is **Modern Clean Utility**—structured, high-contrast, scannable between classes, with generous breathing room, `16px` card corners, and subtle `#E2E8F0` hairlines instead of heavy drop shadows.

## Colors

Brand colors are preserved verbatim alongside accessible container and foreground pairs from the tonal spread.

- **Primary (Electric Navy Blue `#1E3A8A`):** Brand authority, primary CTAs, active navigation, and price emphasis.
- **Secondary (Clean Teal `#0D9488`):** Hygiene checklists, ITPLN area verification badges, and active safety supervision banners.
- **Tertiary (Lightning Amber `#F59E0B`):** Busy-schedule dust alerts, "Paling Hemat" / "Favorit Mahasiswa" badges, and star ratings.
- **Surfaces:** Soft off-white `#F8FAFC` page canvas with pure white `#FFFFFF` cards separated by `#E2E8F0` borders.

```yaml
colors:
  electric-navy: "#1E3A8A"
  lightning-amber: "#F59E0B"
  on-lightning-amber: "#2A1700"
  amber-container: "#FEF3C7"
  on-amber-container: "#472A00"
  clean-teal: "#0D9488"
  on-clean-teal: "#00201D"
  teal-container: "#CCFBF1"
  on-teal-container: "#003732"
  whatsapp-green: "#16A34A"
  whatsapp-container: "#F0FDF4"
  on-whatsapp-container: "#14532D"
  outline: "#64748B"
  outline-variant: "#E2E8F0"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#410002"
  light:
    primary: "#1E3A8A"
    on-primary: "#FFFFFF"
    primary-container: "#EFF0FF"
    on-primary-container: "#05297A"
    secondary: "#006A61"
    on-secondary: "#FFFFFF"
    surface: "#F8FAFC"
    surface-card: "#FFFFFF"
    surface-muted: "#F1F5F9"
    on-surface: "#0F172A"
    on-surface-variant: "#475569"
```

## Typography

**Wix Madefor Display** provides a clean geometric sans-serif voice for screen titles, greetings, and Rupiah price tags, paired with **Instrument Sans** for crisp, legible Indonesian UI copy, checklists, and metadata, and **Red Hat Mono** for tabular timestamps and order codes.

```yaml
typography:
  display-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first `390px` viewport with a fluid single-column grid, `16px` horizontal page padding, and `16px` vertical rhythm between major sections. Internal card padding is `16px` with `12px` gaps between stacked rows. Sticky bottom bars and bottom navigation bars sit at `z-30` with matching bottom padding on `<main>` so content never hides behind fixed docks.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 20px
  page-margin: 16px
```

## Elevation & Depth

Flat tonal layering with crisp `1px` `#E2E8F0` borders (`border-outline-variant`) on pure white `#FFFFFF` cards over the `#F8FAFC` background. Sticky bottom action bars and modal sheets use a subtle top border (`border-t border-outline-variant`) and light elevation (`shadow-sm`) rather than heavy drop shadows.

## Shapes

Friendly, approachable geometry anchored by `16px` (`rounded-lg`) cards and banners, `12px` (`rounded-md`) buttons and inner selection rows, `8px` (`rounded`) checkboxes and date chips, and `9999px` (`rounded-full`) status pills and segmented controls.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are snappy and tactile (`150ms` for button presses, radio selections, and checkbox toggles; `240ms` horizontal slide transitions between screens). Only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Ramah, sigap, dan terpercaya—speaks naturally to ITPLN university students in casual-polite Indonesian ("Halo, Fadlan", "Sepulang Kuliah", "Mode Ditunggu Sambil Nugas"). Avoids stiff corporate phrasing.
- **Capitalisation:** Title Case for screen headers, package names, and CTA buttons; sentence case for descriptions, checklists, and safety rules.
- **Currency & numbers:** Always format Indonesian Rupiah with `Rp ` prefix and dot thousand separators (`Rp 55.000`, `Rp 60.000`) using `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
