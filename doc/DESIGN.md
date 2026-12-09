# DESIGN.md (v2 Editorial Industrial Poster System)

## Design Read

Reading this as: Multi-view interactive industrial automation and IoT engineering portfolio for Muhammad Kholish, S.T. Styled as an editorial industrial poster deck combining a giant pixel `PORTFOLIO` opening over a live edgeless isometric 3D factory floor, top-right expanding icon navigation (zero long-page scroll on desktop), drafting corner ticks, horizontal desktop career timeline, and LOKU-style minimalist flat vector character framing.

- **Dials**: `ENERGY 3 (Bold Poster)` / `RHYTHM 3 (Varied Multi-View Editorial)` / `MOTION 3 (Fast 3D Automation Choreography + Crisp View Transitions)`

## Color Palette (Industrial Drafting Light)

| Token | Hex | Role | WCAG AA Contrast |
|-------|-----|------|------------------|
| `--bg-canvas` | `#ECEFF3` | Drafting studio canvas background | Base surface |
| `--bg-surface` | `#F8F9FB` | Primary editorial panels and cards | Neutral surface |
| `--bg-card` | `#FFFFFF` | High-clarity content cards and modals | Pure surface |
| `--ink-primary` | `#0B1220` | Primary typography, active ink pills, drafting rules | `> 16:1` on canvas (PASS) |
| `--ink-secondary` | `#475569` | Metadata, descriptions, inactive icon strokes | `> 6.2:1` on canvas (PASS) |
| `--accent-cobalt` | `#2F4CE6` | Primary CTAs, active navigation tab, key tags | `6.37:1` with `#FFFFFF` (PASS) |
| `--accent-orange` | `#C2410C` / `#EA580C` | Selective industrial accent (3D parcels, safety highlights) | `#C2410C` > `5.1:1` with `#FFFFFF` |

## Typography

- **Pixel Hero Display**: `Pixelify Sans` (weight 700) for the full-width `PORTFOLIO` poster centerpiece, honoring the owner's previous portfolio identity.
- **Editorial Sans**: `Plus Jakarta Sans` (weights 400-800) for crisp poster headlines and readable body copy.
- **Instrumentation Mono**: `IBM Plex Mono` (weights 400-600) for numbered indices (`01`-`04`), dates, hardware specs, and status readouts.

## Design Decisions Log (R-31 Rationale)

- **Why multi-view icon navigation at top-right**: Eliminates tedious long scrolling on desktop; inactive icons keep the chrome minimal while the active tab expands to show Icon + Text in distinct active color.
- **Why giant pixel `PORTFOLIO` over edgeless 3D**: Creates an unmistakable industrial-design poster silhouette where fast-moving automation machinery animates behind bold typographic structure.
- **Why horizontal timeline on desktop**: Allows recruiters to scan Experience and Academic chronology left-to-right at a glance with prominent timestamps, reflowing cleanly to vertical on tablet/mobile.
- **Why hybrid cutout photo + LOKU-style characters**: Pairs verified human identity (`profile-cutout.webp`) with editorial flat-vector character poses that reinforce visual character across views.
- **Why zero emojis and zero em dashes**: Strictly SVG iconography (`lucide-react` + custom geometric SVGs) and clean technical prose.
