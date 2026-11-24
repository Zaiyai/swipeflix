# Swipeflix — Design Document & Design System Specification

**Product:** Swipeflix (Tinder-style Movie Matchmaking App)  
**Design System:** Cinematic Immersive  
**Theme:** Dark Mode, High Contrast Cinematic (#121414, #e50914)  
**Typography:** Bebas Neue (Headings / Display) & Inter (UI / Body / Metadata)  
**Target Form Factor:** Mobile App (React Native / Expo — iOS, Android, Mobile Web)  
**Version:** 1.1  
**Status:** Living Specification  

---

## 1. Visual Language & Creative Direction

### 1.1 Brand Philosophy & Mood
Swipeflix brings the thrilling, communal excitement of the cinema box office right into a group swiping experience. The aesthetic is heavily inspired by premium streaming services (Netflix, HBO, MUBI) and modern cinema interfaces:
- **Atmosphere:** Pitch-black theater vibe. Deep charcoal backgrounds (`#121414`, `#0d0e0f`) that let vibrant movie key art, actor photography, and colorful poster art pop forward.
- **Accent:** Vivid Netflix Crimson Red (`#e50914`) reserved strictly for high-urgency interactive states, primary CTAs, live match indicators, and brand identity marks.
- **Rhythm & Spacing:** Sharp, decisive touch targets with consistent `8px` grid cadence. Cards use generous padding (`16px` to `24px`), while text maintains high legibility in low-light environments.
- **Restraint:** No neon rainbows or distracting secondary palettes. Secondary feedback uses neutral slate grays (`text-white/70`, `text-white/40`) to maintain focus on the film media.

---

## 2. Color Palette & Token Architecture

The color system is organized into semantic layers ensuring strict dark mode accessibility, high contrast, and cohesive styling across all screens.

### 2.1 Surfaces & Canvas (Dark Cinematic)
| Token Name | Hex Code | Semantic Role & Usage |
|---|---|---|
| `surface` | `#121414` | Global root page backdrop, main viewport fill |
| `surface-dim` | `#121414` | Recessed screen backgrounds |
| `surface-bright` | `#383939` | High-contrast divider borders, active selection strokes |
| `surface-container-lowest` | `#0d0e0f` | Deepest recessed wells (input field backgrounds, dark card wells) |
| `surface-container-low` | `#1b1c1c` | Secondary cards, subtle backdrops, inactive seat shells |
| `surface-container` | `#222425` | Default card surfaces, modal sheets, drawer containers |
| `surface-container-high` | `#2c2e30` | Elevated hover states, active pill backgrounds, bottom docks |
| `surface-container-highest` | `#36383b` | Floating popovers, tooltips, drag highlights |

### 2.2 Brand & Accents
| Token Name | Hex Code | Semantic Role & Usage |
|---|---|---|
| `primary` / `brand-red` | `#e50914` | Netflix signature crimson: Primary CTA buttons ("Start Swiping", "Match >"), brand wordmark, active match banners |
| `primary-hover` | `#b80710` | Pressed / active state for primary red actions |
| `primary-container` | `rgba(229, 9, 20, 0.15)` | Crimson tinted badge backgrounds, active selection glows |
| `on-primary` | `#ffffff` | Text and icons sitting directly on crimson buttons |

### 2.3 Typography & Content Contrast
| Token Name | Color Value | Usage |
|---|---|---|
| `text-primary` | `#ffffff` (100% White) | Display headlines, movie titles, active values, button labels |
| `text-secondary` | `rgba(255, 255, 255, 0.70)` | Body descriptions, synopsis, room code labels, cast names |
| `text-muted` | `rgba(255, 255, 255, 0.40)` | Helper hints, legal TMDB attribution, inactive metadata |
| `border-subtle` | `rgba(255, 255, 255, 0.08)` | Subtle card perimeter borders, horizontal separators |
| `border-prominent` | `rgba(255, 255, 255, 0.18)` | Input focus rings, cinema armchair outlines, modal borders |

### 2.4 Status & Feedback Tokens
| Status | Hex / Class | Semantic Meaning |
|---|---|---|
| **Consensus / Match** | `#e50914` | Group agreement celebration, pulse indicators |
| **Pass / Dismiss** | `#ffffff` with `border-white/20` | Clean outlined negative swipe affordance |
| **System Info** | `#383939` / `text-white/70` | Neutral notification banners, player counters (`5/8`) |
| **Warning / Exit** | `#e50914` | Destructive room exit confirmation dialog |

---

## 3. Typography Hierarchy & Rules

The typography pairs an authoritative, film-poster display face (**Bebas Neue**) with a hyper-readable, versatile UI workhorse (**Inter**).

### 3.1 Font Families
- **Display & Headings:** `font-family: 'Bebas Neue', sans-serif`
  - *Attributes:* Bold, condensed, all-caps, cinematic authority, letter spacing `+0.5px` to `+1.5px`.
- **UI, Body & Metadata:** `font-family: 'Inter', -apple-system, sans-serif`
  - *Attributes:* Clean proportions, open counters, weights 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold).

### 3.2 Type Scale Specification
| Style Level | Font Family | Size | Weight | Tracking / Transform | Applied UI Elements |
|---|---|---|---|---|---|
| **Display XL** | Bebas Neue | `40px` – `48px` | 700 | Uppercase (+1px) | Winner celebration headline ("IT'S A MATCH!") |
| **Display L** | Bebas Neue | `32px` – `36px` | 700 | Uppercase (+1px) | Room Access Code (`FLIX-8429`), Movie Title on Poster Card |
| **Brand Wordmark** | Bebas Neue | `24px` | 700 | Uppercase (+1.5px) | Top Navigation Bar Brand Wordmark (`SWIPEFLIX`) |
| **Heading M** | Bebas Neue | `20px` – `22px` | 700 | Uppercase (+0.8px) | Section Headers ("WATCH PARTY", "OR HOST A PARTY", "HOW SWIPEFLIX WORKS"), Primary Button Labels ("START SWIPING →", "CREATE A ROOM", "GOT IT, LET'S WATCH") |
| **Title S** | Inter | `16px` | 600 | Normal | Modal titles ("Leave Room?"), Runner-up film titles |
| **Body M** | Inter | `14px` | 400 | Normal (1.5 line-height) | Card back synopsis, settings descriptive helper text, modal step descriptions |
| **Button / Action** | Inter | `13px` | 600 | Normal | Secondary action chips ("Tap to Copy Link", "Host Controls", "Flip ℹ") |
| **Badge / Caption** | Inter | `12px` | 600 | Uppercase (+0.5px) | Header pills (`#FLIX-8429`, `5/8`), Player names under cinema seats |
| **Overline / Micro** | Inter | `10px` – `11px` | 600 / 500 | Uppercase (+1px) | Field category labels ("ROOM ACCESS CODE", "NICKNAME"), TMDB legal attribution disclaimer |

---

## 4. Layout, Grids & Spatial Geometry

### 4.1 Viewport Container & Shell
- **Max Width:** `390px` to `430px` (optimized for modern iPhone & Android mobile viewports, centered with subtle outer glow when rendered in responsive desktop shells).
- **Global Page Padding:** Horizontal `16px` to `20px` gutter; top safe area `12px` to `16px`; bottom dock safe area `20px` to `24px`.
- **Corner Radii (`roundness`):**
  - **Cards & Posters:** `rounded-2xl` (`16px`) to `rounded-3xl` (`24px`).
  - **Inputs & Modal Containers:** `rounded-2xl` (`16px`).
  - **Pills, Chips & Action Buttons:** `rounded-full` (`9999px`) or `rounded-xl` (`12px`).

### 4.2 Elevation & Shadows
- **Card Poster Drop Shadow:** `box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.08)`.
- **Winner Celebration Glow:** Radial red halo `radial-gradient(circle, rgba(229, 9, 20, 0.25) 0%, transparent 70%)`.
- **Bottom Dock Floating Blur:** `backdrop-filter: blur(16px); background: rgba(18, 20, 20, 0.85)`.

---

## 5. UI Component Catalog

### 5.1 Standardized Top Navigation Bar
Every active flow screen features a persistent, synchronized top bar:
```
+-------------------------------------------------------------+
|  SWIPEFLIX           [ #FLIX-8429 ]    [ 5/8 👤 ]   [ ✕ ]  |
+-------------------------------------------------------------+
```
- **Brand Wordmark:** Left-aligned `SWIPEFLIX` in Bebas Neue `24px` crimson (`#e50914`).
- **Room Code Pill:** Neutral charcoal pill (`bg-surface-container-high`) displaying uppercase alphanumeric code.
- **Participant Pill:** Active count (`5/8`) with subtle user silhouette icon in neutral gray.
- **Exit Action:** Minimal close/leave button (`close` icon) triggering destructive leave confirmation modal.

### 5.2 Room Access Code Hero Card
- High-contrast charcoal card (`bg-surface-container`).
- Category overline in uppercase `11px` Inter (`text-white/40`).
- Prominent `36px` Bebas Neue room code in crisp white.
- Dual-action button dock:
  - **Tap to Copy Link:** Compact button with link icon and feedback state.
  - **Host Controls:** Gear trigger navigating to host configuration drawer.

### 5.3 Cinema Theater Armchair Seating Row (Watch Party)
A distinctive visual signature of Swipeflix representing the group watch party:
- **Layout:** Horizontally scrollable row of cinema armchairs.
- **Seat Structure:** Dark plush armchair silhouette (`#222425`) with deep red fabric highlights (`#e50914`) for connected players.
- **Anonymous Initials Badge:** Crisp bold initial (**A**, **J**, **S**, **M**) centered inside the seat headrest.
- **Player Label:** Nickname and ready indicator centered directly beneath each armchair.

### 5.4 Swiping Movie Card (Front & Back)
- **Dimensions:** Full-width mobile hero card with 3:4 portrait aspect ratio.
- **Card Front (Poster):**
  - High-res TMDB poster art fill with subtle bottom gradient scrim (`rgba(0, 0, 0, 0.95)` to `transparent`).
  - Floating movie title (Bebas Neue `32px`), release year, runtime, and TMDB star score badge.
- **Card Back (Details):**
  - Flips smoothly in-place with identical dimensions and border radius.
  - Deep dark container (`bg-surface-container`) featuring synopsis, director, full genres, cast chips, and TMDB vote counts.
  - Can be swiped left or right directly from the details view.

### 5.5 Swipe Action Dock
Positioned floating or anchored at the viewport bottom:
- **Pass Button:** `< PASS` (Ghost / white border with subtle crimson hover feedback).
- **Flip Info Button:** `FLIP ℹ` (Subtle dark pill with white/neutral icon).
- **Match Button:** `MATCH >` (Solid Netflix Red `#e50914` with white bold typography).

### 5.6 Group Results Winner Card & Leaderboard
- **Winner Hero Showcase:**
  - "IT'S A MATCH!" crimson banner with confetti / glow effect.
  - Winning movie poster showcase with `100% Group Consensus (5/5 Votes)` badge.
- **Ranked Runner-Up Cards:**
  - Compact horizontal cards sorted by vote count (e.g., `#2 Dune: Part Two — 4/5 votes`).
  - Progress bar visualizing relative group favorability.

### 5.7 Help & Info Modal (Join Room)
An interactive onboarding and rules modal triggered from the Join Room screen header:
- **Trigger:** Circular `?` icon button positioned in the top-left header of the Join Room screen.
- **Container:** Centered dark charcoal modal card (`bg-surface-container`, `rounded-2xl`, `border-subtle`) over a backdrop-blurred scrim (`backdrop-filter: blur(8px)`, `rgba(0, 0, 0, 0.75)`).
- **Header:** `"HOW SWIPEFLIX WORKS"` in Bebas Neue (`22px`, uppercase) paired with a top-right `✕` close button.
- **Content (3-Step Guide):**
  1. **Join or Create a Room:** Enter a shared room code and nickname, or host a new party.
  2. **Swipe Movie Posters:** Swipe right to match, left to pass, or tap to flip for details.
  3. **Instant Match Party:** When everyone swipes right on the same movie, it's a match.
- **Primary CTA:** Full-width crimson button (`#e50914`) labeled `"GOT IT, LET'S WATCH"` in Bebas Neue.
- **Dismissal:** Closes via the `✕` button, the primary CTA button, or tapping outside the modal card on the backdrop.

---

## 6. Interaction, Gestures & Motion Principles

### 6.1 Swiping Dynamics
- **Gestures:** Smooth spring physics powered by `react-native-gesture-handler` and `react-native-reanimated`.
- **Card Rotation:** Proportional angular tilt ($\pm 12^\circ$) tied to horizontal drag distance.
- **Thresholds:**
  - Drag $> 120\text{px}$ or velocity $> 800\text{px/s}$ triggers commit.
  - Incomplete drag springs back to center ($0\text{px}, 0^\circ$) with zero oscillation.
- **Visual Overlays:**
  - Right Drag: Green/Red translucent "MATCH" stamp fades in on top right.
  - Left Drag: Translucent "PASS" stamp fades in on top left.

### 6.2 3D Card Flip
- Tap anywhere on card poster or click `FLIP ℹ` executes a $180^\circ$ Y-axis 3D flip transform (`perspective: 1000px`, duration `300ms`, cubic-bezier `(0.4, 0, 0.2, 1)`).

### 6.3 Exit Confirmation Dialog & Help Modal Transitions
- **Exit Confirmation Dialog:** Backdrop blur overlay (`backdrop-filter: blur(8px)` over `rgba(0, 0, 0, 0.75)`). Modal sheet sliding up from bottom with destructive crimson "Leave Room" action and neutral "Stay" cancel option.
- **Help & Info Modal:** Centered fade and subtle scale-in transition (`opacity: 0 → 1`, `scale: 0.95 → 1`, `200ms` ease-out) over the same backdrop blur scrim.

---

## 7. Attribution & Legal Requirements

- **TMDB API Compliance:**
  - Mandatory disclaimer: *"This product uses the TMDB API but is not endorsed or certified by TMDB."*
  - TMDB official logo / badge rendered at `11px` height with `opacity-50` in footers of Join Room, Swiping, and Results screens.

---

## 8. Summary Checklist for Engineering Implementation

- [x] **Tokens Loaded:** Surface hex values (`#121414`, `#1b1c1c`, `#222425`), Crimson Red (`#e50914`).
- [x] **Fonts Integrated:** Bebas Neue (`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&display=swap')`).
- [x] **Component Library:** Top navigation bar, cinema armchair seating row, dual-sided flip swipe card, modal sheet, Help & Info onboarding modal.
- [x] **Accessibility:** All body copy exceeds WCAG AA contrast against dark surfaces (`text-white` or `text-white/70`).
- [x] **Zero Green Rule:** Replaced all extraneous green accent badges with neutral slate grays, reserving crimson `#e50914` for matches and identity.
