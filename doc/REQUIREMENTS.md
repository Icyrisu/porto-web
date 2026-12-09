# Portfolio Requirements Specification (v2 Redesign)

## 1. Core Functional Requirements

| ID | Area | Requirement |
|----|------|-------------|
| FR-01 | Hero Poster View | Giant pixel-style `PORTFOLIO` headline (`Pixelify Sans`) in front of a fixed top-left isometric 3D automation floor (no camera rotation, no edge outlines, fast freestyle robot motion, conveyor + moving boxes + sensor gate + pallet stack + PLC/HMI + clickable control box). |
| FR-02 | Top-Right Expanding Icon Nav | Desktop navigation uses top-right icon buttons to switch views without long page scrolling. Active button expands to `[Icon + Label]` in active color; inactive buttons show `[Icon]` only in distinct neutral color. |
| FR-03 | Profile & Skills View | Hybrid visual identity combining background-removed `profile-cutout.webp` (processed via Python `.venv`) and 3 LOKU-style flat vector character poses resembling Muhammad Kholish, plus CV bio, downloadable PDF, and filterable engineering tools. |
| FR-04 | Horizontal Timeline View | Chronological Experience & Academic timeline arranged horizontally left-to-right with visible timestamps on desktop, reflowing cleanly to vertical on tablet and mobile. |
| FR-05 | Extensible Projects & Certificates | Code-first typed registries in `src/content/projects.ts` and `src/content/certificates.ts` with copy-paste templates for adding new items effortlessly, paired with accessible `<dialog>` inspection modals. |
| FR-06 | Credentials & Contact View | Verified certificates gallery + direct SVG contact channels (Email, LinkedIn, GitHub, Instagram; phone remains exclusively inside the CV PDF). |
| FR-07 | Docker & Python `.venv` | Single lightweight static Nginx Docker container (`porto`, image `icy-porto:latest`, port `127.0.0.1:8080:80`). Local Python asset scripts execute strictly inside `.venv`. |
