---
name: "Telemetry Monograph"
direction: "Direction A — Swiss-Technical Light Paper with Inverted Telemetry Bands"
target: "Abhinay Kalkhanday Backend & Performance Engineering Portfolio"
palette:
  canvas-light: "#F6F8FA"
  surface-white: "#FFFFFF"
  surface-tint: "#EBF0F5"
  surface-wash: "#E2EAF2"
  canvas-dark: "#0B111A"
  surface-dark-elevated: "#111A27"
  ink-primary: "#0F172A"
  ink-secondary: "#475569"
  ink-muted: "#64748B"
  ink-on-dark: "#F1F5F9"
  ink-on-dark-muted: "#94A3B8"
  accent-light: "#0284C7"
  accent-light-hover: "#0369A1"
  accent-dark: "#38BDF8"
  status-pass: "#15803D"
  status-pass-dark: "#34D399"
  border-hairline: "#CBD5E1"
  border-dark: "#1E293B"
typography:
  display: "Plus Jakarta Sans"
  body: "IBM Plex Sans"
  mono: "IBM Plex Mono"
  display-scale-max: "4.5rem"
  display-tracking: "-0.025em"
  body-measure: "45ch to 68ch"
shapes:
  radius-card: "8px"
  radius-control: "6px"
  radius-pill: "9999px"
---

# DESIGN.md — Telemetry Monograph (Direction A)

## Overview

**Telemetry Monograph** frames Abhinay Kalkhanday’s portfolio as an architectural performance monograph: calm, high-legibility daylight reading (`#F6F8FA` / `#FFFFFF`) for system narratives and decisions, interrupted by deep slate-navy instrumentation (`#0B111A`) for verified telemetry and pipeline traces.

### Audience & Goal
- **Primary Audience:** Backend, Infrastructure, and SDE-1 hiring managers, staff engineers, and technical recruiters scanning on desktop or mobile (LinkedIn referral) within **5–15 seconds**.
- **Core Job:** Qualify stack & availability immediately (`Python · TypeScript · Redis · Immediate ’26`), prove production impact with hard numbers (`4.0s → 0.3s` TTFB, `45s → 5.6s` load, `244` verified REST APIs, `514` feeds), demonstrate debugging maturity (`BatchScoreResponse`), and provide zero-friction conversion (`Open résumé`, `Copy email`, `GitHub`, `LinkedIn`).

### Preserved Contracts (Non-Negotiable)
- **URLs & Anchors:** `#hero`, `#proof`, `#systems`, `#api-everything`, `#pipeline`, `#experience`, `#faq`, `#contact`, `ide.html`, `Abhinay_Kalkhanday_Resume.pdf`, `https://matrixedu.in` (`rel="nofollow noopener noreferrer"`), GitHub, LinkedIn, PyPI (`v0.8.0`), and MCP Registry (`io.github.Abhinay-kal/api-everything`).
- **Verified Metrics Only:** `4.0s → 0.3s` TTFB, `45s → 5.6s` page load, `244` verified REST endpoints (`248` recipes in repo), `514` news feeds, `9` local Docker Compose services, `BatchScoreResponse` bug diff. Never reintroduce unverified `LCP 9.6s → 0.9s`, `under 200ms`, or `8–10ms`.

---

## Colors

Use an OKLCH-calibrated cool mineral neutral ramp paired with **one** primary signal accent (`#0284C7` on light, `#38BDF8` on dark). Avoid warm cream/sand backgrounds, multi-color gradients, and purple/indigo AI defaults.

| Role | Hex | Usage |
| :--- | :--- | :--- |
| **Light Canvas** | `#F6F8FA` | Primary page background (`#hero`, `#systems`, `#pipeline`, `#faq`) |
| **Elevated White** | `#FFFFFF` | Cards, interactive specimens, trace containers |
| **Surface Tint** | `#EBF0F5` | `#api-everything` showcase band |
| **Sky Wash** | `#E2EAF2` | `#experience` credentials & stack band |
| **Dark Telemetry Band** | `#0B111A` | `#proof` section + `#pipeline` diff/trace surface |
| **Dark Elevated** | `#111A27` | Cards/bars inside `#proof` |
| **Primary Ink (Light)** | `#0F172A` | Headings & primary copy (≥ 14:1 on `#F6F8FA`) |
| **Secondary Ink (Light)** | `#475569` | Body copy & descriptions (≥ 6.5:1) |
| **Primary Ink (Dark)** | `#F1F5F9` | Telemetry values & headings on `#0B111A` |
| **Secondary Ink (Dark)** | `#94A3B8` | Captions & axis labels on `#0B111A` |
| **Signal Accent (Light)** | `#0284C7` | Primary buttons, active tab indicators, links, 3D hero cursor pulse |
| **Signal Accent (Dark)** | `#38BDF8` | Telemetry bar fills, active trace highlights on `#0B111A` |
| **Verified Pass** | `#15803D` / `#34D399` | Diff additions (`+`) and cache-hit pass indicators only |
| **Hairline Border** | `#CBD5E1` / `#1E293B` | `1px` structural dividers on light / dark surfaces |

### Light ↔ Dark Section Rhythm
Avoid mechanical zebra striping. Cluster light bands around a decisive dark telemetry event:
1. `#hero` — `#F6F8FA` (Light Daylight + 3D Telemetry Mesh)
2. `#proof` — `#0B111A` (High-Contrast Dark Telemetry Cut)
3. `#systems` — `#F6F8FA` (Light Architectural Cards)
4. `#api-everything` — `#EBF0F5` (Cool Tint Split Showcase)
5. `#pipeline` — `#F6F8FA` with `#0B111A` interactive trace/diff specimen
6. `#experience` — `#E2EAF2` (Sky Wash Credentials & Stack Ribbon)
7. `#faq` & `#contact` — `#F6F8FA` (Clean Typographic Close)

---

## Typography

Three roles across two complementary families (`Plus Jakarta Sans` + `IBM Plex Sans/Mono`). Drop `Instrument Serif` (previously used for a single word) and avoid reflex-reject faces (`Inter`, `Space Grotesk`, `DM Sans`, `Fraunces`).

- **Display (`--font-display`):** `Plus Jakarta Sans` (`600`, `700`).
  - Hero `h1`: `clamp(2.25rem, 1.5rem + 3vw, 4.25rem)`, `letter-spacing: -0.025em`, `line-height: 1.04`.
  - Section `h2`: `clamp(1.625rem, 1.25rem + 1.5vw, 2.5rem)`, `letter-spacing: -0.02em`, `line-height: 1.15`.
- **Body (`--font-body`):** `IBM Plex Sans` (`400`, `500`, `600`).
  - Base size `1rem` (`16px`), line-height `1.6`, measure `45ch–68ch`.
- **Telemetry & Code (`--font-mono`):** `IBM Plex Mono` (`400`, `500`).
  - Used for all metrics (`0.3s`, `5.6s`, `244`, `514`), tabular numerals (`font-variant-numeric: tabular-nums`), CLI/MCP badges, pipeline stages, and `BatchScoreResponse` code diffs.

---

## Layout

- **Grid & Container:** Max-width `1200px` centered container with `clamp(20px, 4vw, 48px)` horizontal padding.
- **No Synthetic Window Chrome:** Remove macOS 3-dot traffic lights (`ui-win`, `ui-notify`) and generic rounded UI kit boxes. Replace them with **engineering-native specimens**:
  - `#systems`: Crisp `1px`-bordered request-lifecycle / cache-lane diagrams and SQLite FSM lease state transitions.
  - `#api-everything`: Split showcase pairing the real playground screenshot (`assets/api-everything-playground-*.webp`) with PyPI/MCP links and GCRA/SSRF callouts.
  - `#pipeline`: Interactive 4-stage pipeline switcher (`Collect`, `Validate`, `Score`, `Fix bug`) feeding a structured `#0B111A` diff/trace inspector.
  - `#experience`: Compact work rows + 3 open-source modules + horizontal `.stack-ribbon` (`id="stack"`).
  - `#faq`: Compact auto-height `2×2` grid (`Availability`, `Relocation`, `Stack`, `Code`) leading cleanly into `#contact`.
- **Sticky Navigation (`header.nav`):** Appears cleanly after scrolling past 55% of `#hero`; contains section anchors, `Résumé`, and `Copy email` (`aria-live` feedback).
- **Mobile (`≤ 768px`):** Single-column stack, zero horizontal overflow, `Open résumé ↗` and quick links always reachable on screen 1.

---

## Elevation & Depth

- **Zero Ghost Cards:** Never combine a `1px` border with a `≥ 16px` blurred `box-shadow` on the same card.
- **Surface Separation:** Rely on surface value shifts (`#F6F8FA` vs. `#FFFFFF` vs. `#0B111A`) and crisp `1px solid` hairlines (`#CBD5E1` on light, `#1E293B` on dark).
- **Sticky Header & Modals Only:** Subtle backdrop blur (`backdrop-filter: blur(12px)`) reserved strictly for the scrolled sticky header.

---

## Shapes

- **Cards & Diagrams:** `8px` (`--radius-card`) — crisp, technical, never over-rounded (`32px+` forbidden).
- **Buttons, Code Tabs & Inputs:** `6px` (`--radius-control`).
- **Status / Stack Tags:** `4px`–`6px` rectangular chips or `9999px` only for compact interactive action pills (`Open résumé`, `Copy email`).

---

## Components

1. **Hero 3D Telemetry Mesh (`#hero`):**
   - Replace `assets/hero-bust.glb` human bust with a **procedural 66,000-dot 3D Latency Terrain / Topology Mesh** in Three.js `0.170.0` (zero external `.glb` network bottleneck, instant progressive assembly).
   - Cool slate dots (`#334155` / `#64748B`) on `#F6F8FA` with a `#0284C7` Cobalt Signal cursor-light + periodic packet-sweep glint.
   - Clean layout: top-left `Abhinay Kalkhanday` wordmark (in `Plus Jakarta Sans 700`), crisp value proposition + `Python · TypeScript · Redis · Immediate ’26`, primary `Explore systems ↓` + `Open résumé ↗` + GitHub/LinkedIn links.
   - **No eyebrow pill chip** above the hero `h1`.
2. **Telemetry Proof Band (`#proof`):**
   - Full-bleed `#0B111A` band with 4 `tabular-nums` stat columns (`0.3s`, `5.6s`, `244`, `514`) and `#38BDF8` horizontal latency comparison bars.
3. **Interactive Pipeline Specimen (`#pipeline`):**
   - 4-stage horizontal stepper (`Collect` → `Validate` → `Score` → `Fix bug`) updating a `#0B111A` technical trace/diff panel (`BatchScoreResponse` unified diff with line numbers and `+`/`-` highlights).
4. **Compact Recruiter Q&A & Footer (`#faq`, `#contact`):**
   - `2×2` grid with concise scannable answers, followed by the closing CTA (`Copy email`, `Open résumé ↗`, `GitHub ↗`, `LinkedIn ↗`) and 4-column footer sitemap.

---

## Do's and Don'ts

### Do
- Keep `prefers-reduced-motion: reduce` intact (instant final state on hero mesh, no continuous wave loop or bar animations).
- Keep all external links safe (`target="_blank" rel="noopener noreferrer"`, and `rel="nofollow noopener noreferrer"` on `matrixedu.in`).
- Verify desktop (`1440×900`) and mobile (`375×812`) rendered screenshots after implementation.

### Don't
- **Don't** use `Inter`, `Space Grotesk`, `DM Sans`, `Fraunces`, or `Instrument Serif`.
- **Don't** render fake macOS 3-dot window headers (`#ff5f56`, `#ffbd2e`, `#27c93f`) on architecture diagrams.
- **Don't** place decorative `01 / 02 / 03` numbers or pill chips above every section title.
- **Don't** alter any verified metric, URL, or `ide.html` / `Abhinay_Kalkhanday_Resume.pdf` link.
