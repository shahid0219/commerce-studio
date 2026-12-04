## Design system

---
name: "Commerce Studio"
description: "Warm, tactile commercial SaaS and multi-category storefront design system uniting editorial retail with high-craft operational clarity."
---

## Overview

Commerce Studio is a multi-category e-commerce platform and merchant operating system supporting Fashion & Clothing, Sports & Fitness, and Electronics & Gadgets. The design system bridges two worlds that usually feel disjointed: an editorial, warm-toned customer storefront and a precision-engineered SaaS admin and customization studio.

The visual personality is **Modern Commercial Editorial**: warm alabaster grounds (`#FFF8F6`) and crisp white product surfaces (`#FFFFFF`) replace sterile clinical grays, while deep terracotta-ochre (`#903F00` / `#B45309`) and slate ink (`#1E293B`) anchor primary actions and high-contrast typography. Pill-shaped interactive controls and generous 16px card radii soften the operational density of tables, analytics, and live theme inspectors without sacrificing scannability.

## Colors

The palette pairs a rich terracotta primary (`#903F00` for accessible text/button contrast, `#B45309` for primary containers) with cool slate-ink secondary tones (`#545F73` / `#1E293B`) and warm alabaster-tinted neutral surfaces. Semantic status colors (`success`, `warning`, `error`) are reserved strictly for order states, stock thresholds, and validation feedback.

```yaml
colors:
  ink: "#1E293B"
  on-ink: "#FFFFFF"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#903F00"
    on-primary: "#FFFFFF"
    primary-container: "#B45309"
    on-primary-container: "#FFF1EB"
    secondary: "#545F73"
    on-secondary: "#FFFFFF"
    secondary-container: "#D5E0F8"
    on-secondary-container: "#1E293B"
    tertiary: "#005998"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#0072C0"
    on-tertiary-container: "#EEF3FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#231914"
    surface: "#FFF8F6"
    surface-dim: "#EAD6CD"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1EB"
    surface-container: "#FEEAE1"
    surface-container-high: "#F8E4DB"
    surface-container-highest: "#F2DFD6"
    on-surface: "#231914"
    surface-variant: "#FADDCE"
    on-surface-variant: "#564338"
    outline: "#897267"
    outline-variant: "#DDC1B3"
    inverse-surface: "#3A2E28"
    inverse-on-surface: "#FFEDE5"
    inverse-primary: "#FFB68E"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB68E"
    on-primary: "#532200"
    primary-container: "#B45309"
    on-primary-container: "#FFF1EB"
    secondary: "#BCC7DE"
    on-secondary: "#263143"
    secondary-container: "#3E495D"
    on-secondary-container: "#D8E3FB"
    tertiary: "#9FCAFF"
    on-tertiary: "#003259"
    tertiary-container: "#0072C0"
    on-tertiary-container: "#EEF3FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1B110C"
    on-background: "#F2DFD6"
    surface: "#1B110C"
    surface-dim: "#1B110C"
    surface-bright: "#433731"
    surface-container-lowest: "#150C08"
    surface-container-low: "#231914"
    surface-container: "#281D18"
    surface-container-high: "#332822"
    surface-container-highest: "#3E322C"
    on-surface: "#F2DFD6"
    surface-variant: "#564338"
    on-surface-variant: "#DDC1B3"
    outline: "#A48C7F"
    outline-variant: "#564338"
    inverse-surface: "#F2DFD6"
    inverse-on-surface: "#3A2E28"
    inverse-primary: "#9B4500"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-role pairing balances editorial presence with operational precision: **Outfit** gives display and section headlines geometric warmth, **Instrument Sans** keeps navigation, product descriptions, and form controls crisp at every size, and **Spline Sans Mono** handles SKUs, order numbers, and tabular financial figures.

```yaml
typography:
  display-lg:
    fontFamily: "Outfit"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Outfit"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Outfit"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Outfit"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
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
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.35px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Commerce Studio uses a **12-column responsive grid** on desktop (`max-w-7xl` / 1280px storefront container, fluid workspace grid in Admin and Studio) built on a strict **4px/8px base rhythm**. Component internals use `4px`–`16px` steps; section and page gutters use `24px`–`48px`. On mobile viewports (`< 768px`), multi-column product and KPI grids collapse to single or two-column tracks and persistent sidebars move behind a drawer toggle.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** paired with **crisp 1px ghost borders** (`outline-variant`) rather than heavy drop shadows. Primary cards sit on `surface-container-lowest` (`#FFFFFF`) over a warm `surface` (`#FFF8F6`) canvas, while secondary toolbars and studio inspector panels step onto `surface-container-low` (`#FFF1EB`) or `surface-container` (`#FEEAE1`). Floating popovers and sticky action bars use subtle ambient elevation without backdrop blur.

## Shapes

A **Pill-Forward Friendly** shape language pairs generous `16px` (`rounded-lg`) product and metric cards with `9999px` (`rounded-full`) pill buttons, filter chips, and status badges. Form inputs and compact studio controls use `8px` (`rounded-DEFAULT`) or `12px` (`rounded-md`) so nested controls step down cleanly inside padded containers.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and purposeful. Interactive hover and focus transitions complete in `120ms` using `ease-out`, while drawers, category filters, and preview updates settle in `220ms` with a decelerating curve. Only `transform`, `opacity`, and color properties animate—never layout geometry.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone**: Direct, commercial, and assured—like a flagship retail brand and modern merchant toolset. Avoid hype or filler words ("Elevate", "Reimagine", "Seamlessly").
- **Capitalisation**: Title Case for storefront collection titles and navigation categories; Sentence case for admin labels, table headers, and studio controls.
- **Action Labels**: Verb-first and specific (`Publish Theme`, `Add to Bag`, `Export Orders CSV`).
- **Numbers & Currency**: Always `tabular-nums`, two-decimal USD (`$1,284.00`) for totals/prices and compact integers for stock counts (`42 in stock`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`


