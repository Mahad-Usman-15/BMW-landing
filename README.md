# 🏁 BMW Motorsport — Parallax Landing Page

A premium, scroll-driven BMW Motorsport landing page built with cinematic parallax effects, sticky storytelling, and motion design. Inspired by [bmwgroup.com](https://www.bmwgroup.com), this project delivers a high-performance, mobile-responsive experience that showcases the BMW M brand through immersive scroll-based interactions.

---

## ✨ Features

- **Cinematic Hero** — Full-screen video hero with zoom-in parallax and background motion
- **Brand Marquee** — Infinite horizontal scrolling ticker of BMW accolades and taglines
- **CEO Message (Sticky Storytelling)** — Pinned scroll-based narrative section with progressive text reveal
- **Vehicle Gallery (Multi-Layer Parallax)** — Layered image parallax showcasing the BMW lineup
- **Driver Experience (Sticky Storytelling)** — Feature cards that animate in during scroll with pinned backgrounds
- **BMW Engineering (Counters + Motion)** — Animated telemetry counters (horsepower, torque, 0-60, top speed) triggered on scroll
- **Brand Story Timeline (Full-Screen Chapters)** — Snapping vertical timeline of key BMW milestones
- **Models Showcase (Horizontal Scroll)** — GSAP-powered horizontal scroll gallery of BMW M models
- **CTA (Cinematic Zoom)** — Pre-footer call-to-action with zoom parallax and gradient overlays
- **Responsive Navigation** — Fixed header with desktop nav links + mobile hamburger drawer
- **Smooth Scrolling** — Lenis-powered buttery-smooth scroll synchronized with GSAP ScrollTrigger
- **Chatbot & Cookie Consent** — Floating consent banner and interactive chatbot widget

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | Component-based UI framework |
| **Vite 8** | Lightning-fast dev server and build tool |
| **GSAP + ScrollTrigger** | Scroll-driven animations, pinning, and horizontal scroll |
| **Framer Motion** | Component transitions, page entrance animations, AnimatePresence |
| **Lenis** | Ultra-smooth scroll with GSAP ticker synchronization |
| **Vanilla CSS** | Design tokens, custom properties, responsive layout |

---

## 🎨 Design System

The visual language follows the guidelines defined in [`DESIGN.md`](./DESIGN.md):

- **Palette** — Near-black canvas (`#000000`), white-on-dark typography, M-tricolor accents (Blue Light `#0066B1`, Blue Dark `#00349B`, Red `#ED1C24`)
- **Typography** — Bold uppercase headlines, tight letter-spacing, motorsport-engineered feel
- **Layout** — Full-bleed sections, sticky-pinned storytelling, minimal whitespace
- **Motion** — Quartic ease-out curves, staggered reveals, counter animations, scroll-linked transforms

---

## 📁 Project Structure

```
parralyxeffect/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/              # Static images and media
│   ├── components/
│   │   ├── Header.jsx       # Fixed nav with smooth scroll + mobile drawer
│   │   ├── Hero.jsx         # Video hero with zoom parallax
│   │   ├── BrandMarquee.jsx # Infinite scrolling brand ticker
│   │   ├── CeoMessage.jsx   # Sticky storytelling — CEO narrative
│   │   ├── VehicleGallery.jsx # Multi-layer parallax gallery
│   │   ├── Benefits.jsx     # Sticky driver experience cards
│   │   ├── BmwEngineering.jsx # Animated telemetry counters
│   │   ├── Timeline.jsx     # Full-screen brand story chapters
│   │   ├── ModelsShowcase.jsx # Horizontal scroll model cards
│   │   ├── CTA.jsx          # Cinematic zoom call-to-action
│   │   ├── Footer.jsx       # Footer link columns + social
│   │   └── ChatbotConsent.jsx # Cookie consent + chatbot widget
│   ├── App.jsx              # Root — Lenis + GSAP initialization
│   ├── index.css            # Design tokens, resets, global styles
│   └── main.jsx             # React DOM entry point
├── DESIGN.md                # Visual design specification
├── index.html               # HTML shell
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd parralyxeffect

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Opens at [http://localhost:5173](http://localhost:5173) with hot module replacement.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📐 Architecture Notes

- **Scroll Orchestration** — Lenis manages the global scroll state and syncs with GSAP's ticker via `lenis.on('scroll', ScrollTrigger.update)`. This ensures pinned sections, horizontal scrolls, and parallax layers all remain frame-perfect.
- **Section Pinning** — Sticky storytelling sections (CEO Message, Benefits, Timeline, Models) use `ScrollTrigger.create({ pin: true })` with calculated `end` offsets to eliminate layout gaps.
- **Global Lenis Access** — The Lenis instance is exposed on `window.lenis` so any component can trigger programmatic scroll-to-section navigation with consistent easing.
- **Performance** — GPU-accelerated transforms via `will-change: transform`, GSAP's `lagSmoothing(0)`, and Vite's optimized bundling ensure 60fps on scroll-heavy interactions.

---

## 📄 License

This project is for educational and portfolio purposes. BMW branding and assets are property of BMW AG.
