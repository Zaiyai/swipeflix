---
name: Cinematic Immersive
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#383939'
  surface-container-lowest: '#0d0e0f'
  surface-container-low: '#1b1c1c'
  surface-container: '#1f2020'
  surface-container-high: '#292a2a'
  surface-container-highest: '#343535'
  on-surface: '#e3e2e2'
  on-surface-variant: '#e9bcb6'
  inverse-surface: '#e3e2e2'
  inverse-on-surface: '#2f3031'
  outline: '#af8782'
  outline-variant: '#5e3f3b'
  surface-tint: '#ffb4aa'
  primary: '#ffb4aa'
  on-primary: '#690003'
  primary-container: '#e50914'
  on-primary-container: '#fff7f6'
  inverse-primary: '#c0000c'
  secondary: '#c8c6c5'
  on-secondary: '#303030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#a7c8ff'
  on-tertiary: '#003061'
  tertiary-container: '#0072d7'
  on-tertiary-container: '#f8f9ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4aa'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#930007'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#d5e3ff'
  tertiary-fixed-dim: '#a7c8ff'
  on-tertiary-fixed: '#001b3c'
  on-tertiary-fixed-variant: '#004689'
  background: '#121414'
  on-background: '#e3e2e2'
  surface-variant: '#343535'
typography:
  display-hero:
    fontFamily: Bebas Neue
    fontSize: 72px
    fontWeight: '400'
    lineHeight: 72px
    letterSpacing: 0.04em
  display-hero-mobile:
    fontFamily: Bebas Neue
    fontSize: 44px
    fontWeight: '400'
    lineHeight: 46px
    letterSpacing: 0.03em
  headline-lg:
    fontFamily: Bebas Neue
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: 0.03em
  headline-lg-mobile:
    fontFamily: Bebas Neue
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 32px
    letterSpacing: 0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 10px
    fontWeight: '600'
    lineHeight: 12px
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 2rem
  margin-desktop: 3.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system channels the electric, high-stakes drama of theatrical cinema into a modern streaming application. The visual tone is bold, punchy, and atmospheric, placing content-first imagery in tension with stark, deep voids. The brand evokes discovery, momentum, and entertainment gravity. 

Targeted at digital natives and entertainment enthusiasts who value rapid content browsing and high-definition immersion, the aesthetic relies on a refined, high-contrast modernism. It balances pure black negative space against vibrant cinematic artwork and razor-sharp accents, avoiding visual noise to let the media command total emotional engagement.

## Colors

The palette operates in strict discipline to maximize focus and impact:

- **Primary Accent (`#E50914`):** The signature red, reserved strictly for primary actions, playback states, live indicators, and critical focal points. Never dilute its impact through non-essential decorative styling.
- **Deep Void Background (`#0A0A0A` & `#121212`):** Pure, theatrical black canvas that grounds the interface, prevents eye fatigue in low-light environments, and allows vibrant key art to glow.
- **Subtle Charcoal (`#222222`):** Structural borders, card outlines, and inactive surface boundaries that separate modules without disrupting the dark ambiance.
- **Secondary Neutral (`#8C8C8C`):** Muted slate gray for secondary metadata, runtimes, genre tags, and inactive icons, preserving reading hierarchy.
- **Pure White (`#FFFFFF`):** Reserved for primary headlines, content titles, and high-emphasis textual information.

## Typography

The typographical structure balances cinematic poster weight with high-efficiency utility:

- **Display & Large Headlines (Bebas Neue):** Tall, commanding letterforms reserved for title screens, billboarding, category marquees, and dramatic ratings displays. Always rendered in uppercase with deliberate letter-spacing to mirror marquee signage.
- **Section Headers & Action Labels (Space Grotesk):** Provides a tech-forward, punchy transitional layer. Used for track labels, modal headers, navigation toggles, and metadata highlights.
- **Body & Synopsis (Inter):** Highly legible, neutral workhorse type for long-form synopsis, cast listings, accessibility text, and system status information.

## Layout & Spacing

The layout is built upon an edge-to-edge fluid presentation model optimized for visual media scrolling and tactile swiping:

- **Desktop (12 Columns):** 56px canvas margins, 24px gutters. Used for wide-format hero carousels and dense rows of 5–6 items.
- **Tablet (8 Columns):** 32px canvas margins, 16px gutters. Adapts carousel density to 3–4 items.
- **Mobile (4 Columns):** 16px margins, 16px gutters. Features vertically stacked cards with horizontal carousel peek (displaying 1.25 to 2.25 items) to signal sideways gesture interactivity.
- **Section Rhythms:** Generous vertical element separation (`space-xl` to 48px) separates carousels and thematic collections, preventing visual bleed between contrasting video thumbnails.

## Elevation & Depth

Visual hierarchy uses a dark-first philosophy avoiding bright drop shadows:

- **Tonal Layers:** Elevation is primarily achieved by stepping up surface luminosity: Base Canvas (`#0A0A0A`) → Secondary Surface (`#121212`) → Elevated Modal/Overlay (`#1A1A1A`).
- **Low-Contrast Charcoal Borders:** 1px borders using `#222222` outline cards, badges, and segmented controls to provide crisp definition against the background without creating harsh visual cages.
- **Cinematic Backdrop Gradients:** Overlays employ directional linear gradients (from `#0A0A0A` at 100% opacity to `rgba(10, 10, 10, 0)`), ensuring white and red textual layers remain legible atop video preview posters.
- **Focused Bloom (Hover / Active State):** Active elements utilize an ambient glow: `box-shadow: 0 0 20px rgba(229, 9, 20, 0.35)`.

## Shapes

The design system maintains a taut, structured, and modern silhouette. Roundedness level `1` gives UI elements a crisp, slightly softened edge (4px default corner radius, 8px on larger surfaces).

This soft corner geometry retains the structured screen-like feel of physical TVs and cinema framing while remaining tactile on mobile surfaces. Fully rounded pill treatments are strictly reserved for compact status pills and interactive tag filters.

## Components

- **Primary Action Buttons:** Filled with `#E50914`, uppercase `label-md` Space Grotesk text in `#FFFFFF`, with 4px border radius. Hover states brighten the red by 10% with a subtle crimson glow; active states scale down by 2% for tactile feedback.
- **Secondary Buttons:** Translucent slate background (`rgba(255, 255, 255, 0.1)`) with a 1px `#222222` border, white text, and an instant transition to `rgba(255, 255, 255, 0.2)` on interaction.
- **Media Cards & Poster Tiles:** Wrapped in a subtle 1px `#222222` outline. Hovering expands the tile with smooth easing, overlaying a gradient bottom sheet featuring metadata in `label-sm` and synopsis in `body-sm`.
- **Chips & Genre Tags:** Low-profile capsules using `#121212` backgrounds, 1px `#222222` borders, and `#8C8C8C` typography. Selected states flip the border and text to `#FFFFFF` or `#E50914`.
- **Input Fields:** Dark void field (`#121212`) framed in 1px `#222222`, transitioning to `#FFFFFF` or `#E50914` on active focus. Placeholder text uses `#8C8C8C`.
- **Swipe Cards (Product-Specific):** Stackable deck interaction cards featuring a 16:9 or 9:16 aspect ratio, micro-textured charcoal borders, and integrated action triggers (like, pass, watch party).
- **Match / Quality Badges:** Ultra-compact inline badges with a `#222222` fill, 2px corner radius, and uppercase text indicating stream resolution (4K, HDR, 5.1) and percentage match score in `#46D369`.