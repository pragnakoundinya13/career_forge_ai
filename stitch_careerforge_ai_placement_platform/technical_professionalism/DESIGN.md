---
name: Technical Professionalism
colors:
  surface: '#031427'
  surface-dim: '#031427'
  surface-bright: '#2a3a4f'
  surface-container-lowest: '#000f21'
  surface-container-low: '#0b1c30'
  surface-container: '#102034'
  surface-container-high: '#1b2b3f'
  surface-container-highest: '#26364a'
  on-surface: '#d3e4fe'
  on-surface-variant: '#bbc9cd'
  inverse-surface: '#d3e4fe'
  inverse-on-surface: '#213145'
  outline: '#859397'
  outline-variant: '#3c494c'
  surface-tint: '#2fd9f4'
  primary: '#8aebff'
  on-primary: '#00363e'
  primary-container: '#22d3ee'
  on-primary-container: '#005763'
  inverse-primary: '#006877'
  secondary: '#bec6e0'
  on-secondary: '#283044'
  secondary-container: '#3f465c'
  on-secondary-container: '#adb4ce'
  tertiary: '#ffd6a7'
  on-tertiary: '#472a00'
  tertiary-container: '#ffb147'
  on-tertiary-container: '#704500'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#a2eeff'
  primary-fixed-dim: '#2fd9f4'
  on-primary-fixed: '#001f25'
  on-primary-fixed-variant: '#004e5a'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#031427'
  on-background: '#d3e4fe'
  surface-variant: '#26364a'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style

The design system is engineered for a high-stakes, technical environment where career outcomes and AI precision intersect. The brand personality is authoritative and focused, avoiding the "softness" of traditional consumer EdTech in favor of a clean, developer-centric aesthetic. 

The visual style utilizes a **Corporate Modern** approach with **Minimalist** influences. It prioritizes data clarity, systematic alignment, and high-contrast legibility. The interface should feel like a high-end IDE or a professional dashboard—reliable, fast, and sophisticated. Whitespace is used strategically to separate complex data sets, ensuring the user remains focused on their career progression and technical assessment.

## Colors

This design system uses a primary **Cyan (#22D3EE)** to represent the AI-driven, forward-thinking nature of the platform. The foundation is built on **Slate/Navy (#0F172A)**, providing a deep, stable environment for technical work. **Amber (#F59E0B)** is reserved strictly for warning states or critical attention-required notices to maintain its impact.

The color system is designed for a native "Dark Mode First" experience, though it maintains a robust light mode. High contrast ratios (meeting WCAG AAA where possible) are mandatory for all text-on-background combinations to ensure accessibility for long technical reading sessions.

## Typography

The typography system relies on **Inter** for all primary communication, chosen for its exceptional legibility and neutral, professional character. For technical data, code snippets, and metadata labels, **JetBrains Mono** is used to reinforce the engineering focus of the platform.

Hierarchy is established through weight and scale rather than decorative shifts. Headlines use tighter letter spacing and heavier weights to feel "anchored." Body text uses generous line heights to facilitate the reading of dense educational content. All labels and technical data are uppercase or monospaced to differentiate them from prose.

## Layout & Spacing

The layout operates on a strict **8px linear grid system**. All padding, margins, and component dimensions must be multiples of 8. This ensures a predictable, rhythmic flow that mirrors the precision of engineering.

A **Fluid Grid** is used for internal dashboard views to maximize data density, while marketing or content-heavy pages follow a **Fixed Grid** with a 1280px max-width container. 

- **Desktop (1024px+):** 12 columns, 24px gutters, 48px+ margins.
- **Tablet (768px - 1023px):** 8 columns, 16px gutters, 24px margins.
- **Mobile (<767px):** 4 columns, 16px gutters, 16px margins.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering** rather than traditional shadows. In dark mode, surfaces "lift" by becoming progressively lighter. 

1. **Level 0 (Base):** #0F172A (Deepest layer).
2. **Level 1 (Card/Surface):** #1E293B (Standard container).
3. **Level 2 (Popovers/Modals):** #334155 (Highest prominence).

For borders, use **Low-Contrast Outlines** (1px solid) in Slate-700 (#334155). Avoid drop shadows unless they are used for high-level modals, in which case they should be tight, dark, and high-opacity to maintain the "solid" feel of the UI. Focus states are the exception: they utilize a 2px outer glow of the Primary Cyan to ensure keyboard navigation is unmistakably clear.

## Shapes

The shape language is **Rounded** but disciplined. A base radius of 8px (0.5rem) is used for standard components like buttons and input fields. Larger containers and cards use 12px (0.75rem) to provide a modern, structural feel. 

Pill shapes are used exclusively for status indicators (chips) and never for primary buttons. This distinction helps users instantly recognize static metadata versus interactive triggers. Interactive elements must never have 0px sharp corners to avoid a "brutalist" tone that might feel unfriendly to students.

## Components

### Buttons
Primary buttons use a solid Cyan background with Navy text. Secondary buttons are outlined with Cyan text. **Focus States** must show a 2px solid offset ring in Cyan when navigated via keyboard.

### Input Fields
Inputs must always have persistent top-aligned labels in JetBrains Mono. Use a subtle Slate-800 background in dark mode. The active state is indicated by a 1px Cyan border. Error states transition the border to Red-500 (standard error) and display an icon.

### Chips & Badges
Used for skills (e.g., "React", "Python"). These are small, 12px font-size containers with a 16px (pill) radius. Use low-contrast background tints of the primary color.

### Cards
Cards are the primary content container. They should have a 1px border (#334155) and no shadow. On hover, the border color may brighten to Slate-500 to indicate interactivity.

### Loading & Empty States
Empty states should use technical illustrations or "wireframe" style iconography. Loading states utilize a shimmering skeleton screen that follows the exact 8px/12px border radius of the final content to prevent layout shifts.

### Navigation
The sidebar should be a solid block of the Base color (#0F172A) to create a clear structural anchor for the application. Active links are indicated by a Cyan vertical "indicator" on the left edge.