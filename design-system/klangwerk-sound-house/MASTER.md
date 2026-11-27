# Design System Master File — Klangwerk Sound House (Awwwards Edition)

> **SOURCE OF TRUTH:** Synthesized via `ui-ux-pro-max` (Variance 9/10 Bold Asymmetric, Motion 8/10 Complex Choreography, Density 3/10 Spacious Editorial) tailored specifically to the **DARK PREMIUM / EXPERIMENTAL / EDITORIAL / CINEMATIC** music production house brief.

---

**Project:** KLANGWERK // LONDON · BERLIN · NEW YORK
**Category:** Music Production House / Sonic Identity / Independent Record & Sound Studio
**Aesthetic:** Dark Premium · Experimental · Editorial · Analog-Digital Hybrid

---

## 1. Global Color Tokens (OLED & Analog Studio Calibrated)

| Role | Hex | CSS Variable | Contrast vs `#080808` | Usage |
|------|-----|--------------|-----------------------|-------|
| **Obsidian Void (Bg Primary)** | `#080808` | `--color-bg` | 1:1 | Main canvas, deep studio darkness |
| **Charcoal Console (Bg Surface)** | `#151515` | `--color-surface` | 1.18:1 | Interactive cards, mixer racks, studio modules |
| **Elevated Rack (Bg Surface 2)** | `#1D1D1D` | `--color-surface-elevated` | 1.35:1 | Hover surface states, modal drawers, active players |
| **Raw Bone (Text Primary)** | `#F2F0EA` | `--color-fg` | **17.4:1 (AAA)** | Primary headlines, editorial copy, active readouts |
| **Warm Ash (Text Secondary)** | `#A3A19A` | `--color-fg-muted` | **7.8:1 (AAA)** | Body copy, technical descriptions |
| **Studio Slate (Text Metadata)** | `#929292` | `--color-fg-subtle` | **6.3:1 (AA)** | Timecodes, serial numbers, dB markers, index tags |
| **Acid Volt (Accent Primary)** | `#C5FF36` | `--color-accent` | **15.8:1 (AAA)** | Primary CTAs, active waveforms, VU peak indicators, focus rings |
| **Electric Signal (Accent Secondary)** | `#FF4D00` | `--color-signal` | **5.6:1 (AA)** | REC indicators, analog saturation badges, error/alert peaks |
| **Hairline Grid (Border)** | `#242424` | `--color-border` | — | 1px exposed structural studio grid lines |

---

## 2. Typography System (Editorial Brutalism + Technical Precision)

- **Display / Headline Font:** `'Syne'`, `'Bebas Neue'`, sans-serif — architectural, experimental, tight leading (`0.88` to `0.94`), uppercase editorial authority.
- **Sans Body Font:** `'Plus Jakarta Sans'`, `'Inter'`, sans-serif — razor-sharp legibility, generous line height (`1.6`), constrained measure (`60ch–68ch`).
- **Technical Monospace:** `'JetBrains Mono'`, `'Space Mono'`, monospace — timecodes (`00:02:41.08`), frequency specs (`48kHz / 24-BIT`), index numbering (`01 — 06`), dB levels (`-0.3 dBFS`).

---

## 3. Spacing & Layout Architecture (Density 3/10 — Spacious)

- **Exposed Architectural Grid:** 12-column asymmetric layout with `1px solid rgba(242, 240, 234, 0.09)` structural hairlines and crosshair intersection markers (`+`).
- **Scroll Offset:** `scroll-padding-top: 5.5rem` so sticky navigation never obscures focused elements (WCAG 2.2 AA `focus-not-obscured`).
- **Touch & Click Targets:** Minimum `44x44px` hit areas on all audio transport controls, navigation links, and filter buttons.

---

## 4. Motion & Accessibility Rules (`ui-ux-pro-max` Verified)

- **Progressive Reveal & Parallax:** Smooth Framer Motion viewport entries and subtle image parallax, automatically disabled or flattened when `prefers-reduced-motion: reduce` is active.
- **Keyboard Focus:** `2px solid #C5FF36` with `2px` offset (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5FF36]`) on all interactive controls.
- **Form Validation (`error summary validation`):** Top-of-form focusable Error Summary (`role="alert" tabindex="-1"`) with anchor links to invalid inputs + inline `aria-describedby` error messages + realistic submission states.
- **Real Web Audio API Engine:** Zero fake/silent buttons. Pure procedural multi-track synthesizer & acoustic DSP generator using Web Audio API (`AudioContext`) so every project in **SELECTED FREQUENCIES** plays a distinct, rich musical stem (Berlin Dub Techno, London UK Garage/Breakbeat, Analog Modular Ambient, Neo-Classical Cinematic Score, Acid Bassline, Vocal Atmos) with real-time `AnalyserNode` FFT frequency visualization and interactive scrubbing!
