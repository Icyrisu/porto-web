# DESIGN.md

## Design Read

Reading this as: Personal industrial automation, embedded systems, and IoT engineering portfolio for recruiters, industrial clients, and training partners. Anchored in a crisp Swiss-editorial light theme with an interactive isometric technical line-art 3D showcase, zero visual clutter, and verified engineering credentials.

- **Dials**: `ENERGY 2 (Balanced)` / `RHYTHM 3 (Asymmetric, varied section compositions)` / `MOTION 2 (Purposeful transitions and user-controllable 3D interaction)`

## Identity & Character

- **Owner**: Muhammad Kholish, S.T. (Bachelor of Electrical Engineering, Automation & IoT Engineer at PT Sinergi Generasi Mandiri / JAGO OTOMASI).
- **Domain**: `icyris.my.id`
- **Visual Language**: Crisp editorial technical sheet. Off-white drafting surface, ink-black structural rules and pills, cobalt-blue functional accent, and orthographic 3D technical line-art with uniform outer ink outlines.

## Color Palette (Light Mode Only)

Active palette is restricted to 1 primary ink, 1 cobalt accent, and clean neutrals.

| Token | Hex | Role | WCAG AA Contrast Check |
|-------|-----|------|------------------------|
| `--bg-canvas` | `#FAFAFA` | Page background canvas | Base surface |
| `--bg-surface` | `#FFFFFF` | Elevated cards and modal surface | Base card |
| `--bg-subtle` | `#F1F5F9` | Secondary chip and control surface | Neutral tint |
| `--ink-primary` | `#0B1220` | Primary text, dark pills, structural borders | `17.94:1` on `#FAFAFA` (PASS) |
| `--ink-secondary` | `#475569` | Body descriptions, metadata, timestamps | `7.26:1` on `#FAFAFA` (PASS) |
| `--accent-cobalt` | `#2F4CE6` | Primary CTAs, cobalt pills with white text, active filters | `6.37:1` with `#FFFFFF` (PASS) |
| `--accent-cobalt-bright` | `#4B6BFB` | Large graphic SVG arrows (`↘`), starburst motif, 3D button caps | `4.38:1` large/non-text (PASS >= 3.0:1) |
| `--border-hairline` | `#CBD5E1` | Subtle dividers and card strokes | Non-text structure |

## Typography

- **Display & UI Sans**: `Plus Jakarta Sans` (weights 500, 600, 700, 800). Chosen for its crisp geometric proportions that echo industrial drafting signage while avoiding generic default sans choices.
- **Technical Monospace**: `IBM Plex Mono` (weights 400, 500, 600). Chosen for dates, hardware protocol tags, and CAD/viewport readouts because of its engineered, instrumentation-grade legibility.
- **Fluid Scale**: Uses `clamp()` across headings so typography reflows cleanly from `375px` phones to `1440px` desktops without clipping.

## Design Decisions Log (R-31 Rationale)

- **Why Light Mode only**: Matches the owner's visual reference graphic and maximizes clarity for technical line-art 3D renders and dark-ink editorial rules.
- **Why `#2F4CE6` alongside `#4B6BFB`**: Preserves the vibrant cobalt identity from the reference image for large SVG motifs while guaranteeing WCAG AA (>= 4.5:1) legibility for white text inside cobalt buttons and pills.
- **Why asymmetric section rhythm**: Hero is a 2-column 3D-left / typography-right split; About pairs portrait + bio with a filterable skills matrix; Experience uses a main timeline + side education spotlight; Projects uses a featured hero card + supporting cards; Certificates uses a clean 2-column inspector row; Footer is a single compact bar.
- **Why minimal shadows and zero blur/glow**: Solid surfaces with `1px` to `2px` ink borders and selective flat offset elevation keep the drafting-sheet character sharp and legible without decorative haze.
- **Why custom SVGs + `lucide-react`**: Custom geometric SVGs replicate the signature `↘` arrows and starburst accent from the reference image, while `lucide-react` provides crisp, consistent functional controls (`Download`, `RotateCcw`, `Pause`, `Play`, `X`, `ExternalLink`, `Menu`). Zero emojis are used anywhere.
