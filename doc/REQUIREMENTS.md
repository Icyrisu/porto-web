# Portfolio Requirements Specification (`icy-porto`)

## 1. Project Overview

A modern, interactive personal engineering portfolio for **Muhammad Kholish, S.T.** hosted in a standalone Docker container (`porto`). The site merges verified career, academic, and project records from:
- Legacy portfolio (`D:\10-Learning\15_Portofolio_Web\portofolio-website`)
- Latest CV (`D:\00-MK\CV_Muhammad_Kholish.pdf`)
- Visual identity reference (editorial off-white canvas, ink black typography, cobalt blue accent, pill tags, directional `↘` markers, and isometric technical line-art)
- 3D isometric technical line-art style from `D:\10-Learning\20_REA_Dobot`

## 2. Core Functional Requirements

| ID | Area | Requirement |
|----|------|-------------|
| FR-01 | Hero & 3D Stage | Asymmetric hero with an interactive Three.js isometric technical viewport on the left (DOBOT MG400 + interactive 3-button industrial control box) and editorial identity stack on the right (`Muhammad Kholish`, `find me @ icyris.my.id`, `Bachelor of Electrical Engineering`, stacked `Engineer`, `Automation`, `Internet of Things`). |
| FR-02 | Modular 3D Registry | 3D scene must use a modular model registry (`src/three/models/registry.ts`) so future hardware models (PLC cabinet, ESP32 node, HMI panel, smart building diorama, etc.) can be added without modifying the rendering pipeline. |
| FR-03 | About & Skills Matrix | Updated CV summary, portrait photo (`profile.webp`), downloadable latest CV PDF (`CV_Muhammad_Kholish.pdf`), and category-filterable Hard Skills & Engineering Tools (`All`, `Automation & PLC`, `Embedded & IoT`, `Smart Building & Robotics`). |
| FR-04 | Experience & Education | Chronological career timeline (PT Sinergi Generasi Mandiri Nov 2025 - Present, PT Performa Bisnis Utama Freelance Jan 2025 - Oct 2025 & Intern Sep 2024 - Dec 2024, IMM organizational roles) paired with University of Muhammadiyah Jakarta S1 Electrical Engineering (GPA 3.69/4.00, MQTT Smart Building Thesis, ML seminar speaker) and SMAN 12 Bekasi. |
| FR-05 | Projects & Certificates | Interactive showcase of hardware/IoT projects (DHT22 Temp & Humidity, Automatic Watering System, HC-SR04 Water Level Indicator, plus Smart Building MQTT Thesis) and verified certificates (RevoU Software Engineering, NPH Siemens S7-300 PLC Training) with accessible `<dialog>` inspection modals. |
| FR-06 | Contact Channels | Direct links to Email (`kholish2511@gmail.com`), LinkedIn, GitHub (`Icyrisu`), and Instagram (`ri.su___`). Phone number remains exclusively inside the downloadable CV PDF. |
| FR-07 | Iconography | Strictly SVG icons (`lucide-react` + custom geometric SVGs). Zero emojis in UI text or code. |

## 3. Non-Functional Requirements

- **Language**: English across all UI copy.
- **Theme**: Light mode only, faithfully matching the editorial off-white and cobalt reference.
- **Accessibility**: WCAG AA contrast (4.5:1 normal text, 3.0:1 large text), full keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`), visible focus rings, `prefers-reduced-motion` support, and pause control for 3D motion.
- **Responsiveness**: Zero horizontal overflow across desktop (`1440px`), tablet (`768px`), and mobile (`375px`), with minimum `44px x 44px` interactive tap targets.
- **Deployment**: Containerized via multi-stage Docker build (`node:22-alpine` -> `nginx:stable-alpine`), container name `porto`, image name `icy-porto:latest`, exposed strictly on host port `8080` (`127.0.0.1:8080:80`).

## 4. Reused Assets Inventory

| Asset | Source | Destination in App |
|-------|--------|--------------------|
| `profile.webp`, `avatar.webp`, `favicon.png` | `15_Portofolio_Web/portofolio-website/assets/image/` | `public/assets/image/` |
| `dht-thumb.webp`, `dht-full.webp` | `15_Portofolio_Web/portofolio-website/assets/image/` | `public/assets/image/` |
| `soil-thumb.webp`, `soil-full.webp` | `15_Portofolio_Web/portofolio-website/assets/image/` | `public/assets/image/` |
| `hcsr-thumb.webp`, `hcsr-full.webp` | `15_Portofolio_Web/portofolio-website/assets/image/` | `public/assets/image/` |
| `revou.webp`, `nph.webp` | `15_Portofolio_Web/portofolio-website/assets/image/` | `public/assets/image/` |
| `CV_Muhammad_Kholish.pdf` | `D:\00-MK\CV_Muhammad_Kholish.pdf` | `public/files/CV_Muhammad_Kholish.pdf` |
| `1Draco.glb` - `5Draco.glb`, `draco/*` | `20_REA_Dobot/frontend/public/` | `public/models/mg400_glb/`, `public/draco/` |
