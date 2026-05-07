---
name: Apex Elite Performance
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e2bfb0'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#a98a7d'
  outline-variant: '#5a4136'
  surface-tint: '#ffb693'
  primary: '#ffb693'
  on-primary: '#561f00'
  primary-container: '#ff6b00'
  on-primary-container: '#572000'
  inverse-primary: '#a04100'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#9a9898'
  on-tertiary-container: '#313131'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbcc'
  primary-fixed-dim: '#ffb693'
  on-primary-fixed: '#351000'
  on-primary-fixed-variant: '#7a3000'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-xl:
    fontFamily: Lexend
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Lexend
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '700'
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
    lineHeight: '1.6'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-margin: 32px
  gutter: 24px
  section-gap: 80px
  stack-sm: 12px
  stack-md: 24px
---

## Brand & Style

This design system establishes a high-octane, premium identity tailored for elite personal training. The brand personality is aggressive yet disciplined, evoking a sense of "prestige athleticism." It targets high-performance individuals who value intensity and exclusivity.

The visual style is a fusion of **High-Contrast Bold** and **Glassmorphism**. It utilizes a deep, monochromatic base to allow vibrant accents to pop with maximum energy. Atmospheric lighting—achieved through subtle radial gradients and glows—mimics the environment of a high-end, low-light strength studio. The interface must feel fast, responsive, and immovable, emphasizing clarity and power through intentional whitespace and razor-sharp structural alignment.

## Colors

The palette is rooted in a "Triple Black" foundation to ensure an ultra-premium dark mode experience.

*   **Primary (Neon Orange):** Used exclusively for action-oriented elements, progress indicators, and critical motivational cues. It represents energy and heat.
*   **Secondary (Gold):** Reserved for "Elite" status indicators, achievements, and premium tier features. It should be used sparingly to maintain its value.
*   **Backgrounds:** The base layer is `#0A0A0A`. Surface containers use `#1A1A1A` to create subtle depth without losing the "dark" aesthetic.
*   **Accents:** Pure white (#FFFFFF) is used for primary text to ensure maximum readability against the charcoal surfaces.

## Typography

Typography is a primary driver of the brand's athletic energy. 

**Lexend** is chosen for headlines due to its rhythmic, expanded width and "athletic" geometry. It should be used in heavy weights (Bold/ExtraBold) and set with tight letter-spacing to create a "wall of text" impact for motivational quotes and section headers.

**Inter** provides a functional, neutral counter-balance for data-heavy sections like workout logs and nutritional tracking. Use `label-caps` for small metadata to maintain a clean, organized hierarchy. All headings should be treated as structural anchors, often paired with the primary orange accent for emphasis.

## Layout & Spacing

This design system employs a **Fixed Grid** model on desktop (12 columns) and a fluid layout on mobile. 

The rhythm is intentionally spacious. Despite the dark theme, "heavy whitespace" is maintained through large `section-gap` values to prevent the high-contrast elements from feeling cluttered. Elements are grouped into tight "stacks" using `stack-sm` or `stack-md`, which are then isolated by generous margins. This creates a gallery-like feel for fitness content, making every workout or metric feel significant.

## Elevation & Depth

Hierarchy is established through **Glassmorphism** and **Atmospheric Lighting** rather than traditional drop shadows.

*   **Layering:** Floating cards and overlays use a backdrop-blur (minimum 12px) with a semi-transparent charcoal fill.
*   **Borders:** Instead of shadows, use 1px solid borders in a slightly lighter charcoal (#333333) or a subtle gold gradient to define edges.
*   **Glows:** High-priority elements (like an active "Start Workout" button) may feature a soft, neon orange outer glow (spread: 20px, opacity: 0.15) to simulate an emissive light source in a dark room.
*   **Inner Shadows:** Use subtle inner shadows on input fields to create a "carved" or "machined" look, reinforcing the athletic, mechanical theme.

## Shapes

The shape language is "Precision-Engineered." We use **Soft (0.25rem)** rounding to maintain a sharp, aggressive professional edge while avoiding a dated, boxy feel. 

Larger containers or decorative images may use `rounded-lg` (0.5rem) to slightly soften the composition, but primary UI components like buttons, input fields, and tags must remain sharp. This reflects the discipline and "sharpness" of a high-end athlete.

## Components

*   **Buttons:** Primary buttons are solid Neon Orange with black text. Secondary buttons are "Ghost" style with 1px Gold borders and Gold text. All buttons use `label-caps` typography and zero-to-minimal rounding.
*   **Cards:** Use the glassmorphism style—dark semi-transparent backgrounds with a 1px border. Ensure the background blur is strong enough to maintain text legibility over photography.
*   **Input Fields:** Deep black background with a 1px charcoal border. On focus, the border transitions to Neon Orange with a subtle inner glow.
*   **Progress Bars:** Use a thick, 8px stroke. The background track is `#2A2A2A`, and the active fill is a linear gradient from Neon Orange to a slightly deeper red-orange.
*   **Chips/Tags:** Small, rectangular, and high-contrast. Use for "Muscle Group" or "Difficulty Level" labels.
*   **Additional Components:** 
    *   *Metric Hero:* A specialized component for displaying big numbers (e.g., Heart Rate, Weight) using `display-xl` typography.
    *   *Workout Timeline:* A vertical line component using the Gold highlight to indicate the current path through a training session.