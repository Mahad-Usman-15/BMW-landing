# Implementation Plan: Premium BMW M Scroll Experience (Lenis + GSAP + Framer Motion)

This plan details the implementation of a high-performance, scroll-driven storytelling landing page for BMW M, utilizing **Lenis** (smooth scroll), **GSAP ScrollTrigger** (complex pinning and scroll timelines), and **Framer Motion** (micro-animations, layout transitions).

It conforms to the design details in [DESIGN.md](file:///mnt/c/Users/Techno/Desktop/MahadWorkSpace/parralyxeffect/DESIGN.md) and parallax methodologies in [parralyx-effect-skill](file:///mnt/c/Users/Techno/Desktop/MahadWorkSpace/parralyxeffect/agents/skills/parralyx-effect-skill/SKILL.md).

---

## 1. Technology Stack & Integration

To achieve standard-setting web aesthetics:
- **Lenis Smooth Scroll**: Eliminates standard browser scroll stutter.
- **GSAP & ScrollTrigger**: Handles all scroll-dependent parallax translations, screen pinnings, and timeline steps.
- **Framer Motion**: Controls responsive mobile menu transitions, text fade reveals, hover button scaling, and spring physics metrics.

### Syncing Scroll Engines:
The scroll ticks from Lenis must drive GSAP's ScrollTrigger calculations. In the wrapper layer:
```javascript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);
```

---

## 2. Website Structure & Parallax Design

The landing page features a series of full-bleed content bands, utilizing the assets in `src/assets`:

```mermaid
graph TD
    A[Header] --> B[Hero: Zoom & Video]
    B --> C[Brand Marquee: Infinite Horizontal Scroll]
    C --> D[CEO Message: Sticky Text Pinning]
    D --> E[Vehicle Gallery: Multi-Layer Parallax]
    E --> F[Driver Experience: Sticky Slide Storytelling]
    F --> G[BMW Engineering: Count-Up Telemetry]
    G --> H[Brand Story Timeline: Full-screen Chapters]
    H --> I[Models Showcase: Horizontal Scroll Card Grid]
    I --> J[CTA: Cinematic Zoom Out]
    J --> K[Footer: Black Editorial Sitemap]
```

### A. Header
- **Aesthetic**: Pinned transparent background that transitions to solid canvas black on scroll.
- **Content**: BMW M Wordmark, navigation links, and hamburger menu layout.
- **Motion**: Framer Motion handles hamburger opening overlay with spring physics.

### B. Hero (Video + Zoom + Background Parallax)
- **Asset**: `src/assets/hero.mp4` (video fallback: `src/assets/herobmw.jpg`).
- **Interaction**: ScrollTrigger pins the section for `1.5vh`. As the user scrolls, the video container scales down from `1.2` to `1.0` and its clipping inset reduces to reveal a clean border. Overlaid text slides upward and fades.
- **Motion Intensity**: High.
- **Performance**: Use GPU hardware acceleration with `will-change: transform`.

### C. Brand Marquee
- **Aesthetic**: Continuous horizontal text strip sliding white typography on black.
- **Motion**: Infinite CSS keyframe animation or Framer Motion loop.

### D. CEO Message (Sticky Storytelling)
- **Asset**: `src/assets/group1.jpeg` (background).
- **Interaction**: Screen pins in place. The text paragraph fades in word-by-word or line-by-line based on scroll position using GSAP ScrollTrigger timeline.
- **Motion Intensity**: Medium.

### E. Vehicle Gallery (Multi-Layer Parallax)
- **Assets**: `src/assets/bmw1.jpg`, `bmw2.jpg`, `bmw3.jpg` configured in overlapping cards.
- **Interaction**: Cards translate vertically at different multipliers (Background: `0.1`, Midground: `0.25`, Foreground: `0.4`) as they enter view.
- **Motion Intensity**: Medium.

### F. Benefits / Driver Experience (Sticky Storytelling)
- **Asset**: `src/assets/group2.jpg`.
- **Interaction**: Pinned screen where structural driver features slide in from the side as scroll progresses, highlighting carbon-fiber components, engine feedback, and xDrive technology.
- **Motion Intensity**: High.

### G. BMW Engineering (Counters + Motion)
- **Aesthetic**: Minimal spec-grid cells.
- **Interaction**: GSAP ScrollTrigger detects section entry and triggers count-up metrics (0 to 600 HP, 0 to 3.2s 0-100 km/h) paired with circular visual gauges.
- **Motion Intensity**: Low.

### H. Brand Story Timeline (Full Screen Chapters)
- **Asset**: `src/assets/group3.jpg`.
- **Interaction**: Sticky vertical stack. Cards snap or fade into position one after the other, telling the history of M motorsport chapters.
- **Motion Intensity**: High.

### I. Models Showcase (Horizontal Scroll)
- **Assets**: `src/assets/bmw1.jpg`, `bmw2.jpg`, `bmw3.jpg`.
- **Interaction**: Standard vertical scroll is hijacked to translate a horizontal track of vehicle showcase cards across the viewport.
- **Motion Intensity**: High.

### J. CTA (Cinematic Zoom)
- **Asset**: `src/assets/bmw4.jpg`.
- **Interaction**: Focuses on CTA headline and a primary outline button centered. As it scrolls into view, the background image scales down to create a focusing cinematic window.
- **Motion Intensity**: Medium.

### K. Footer
- **Aesthetic**: Pure black background, minimalist column links.

---

## 3. Step-by-Step Implementation Steps

### Step 1: Install Dependencies
Run command:
```bash
npm install gsap lenis framer-motion
```

### Step 2: Establish Base Theme Settings
Update [src/index.css](file:///mnt/c/Users/Techno/Desktop/MahadWorkSpace/parralyxeffect/src/index.css) to set up custom variables matching the design language. Ensure typography is configured with weight `300` for body text and `700` with uppercase/letter-spacing adjustments for display items.

### Step 3: Implement Lenis and GSAP Sync Wrapper
Create a scroll initialization script or hook inside `src/hooks/useLenisScroll.js` or integrate directly into the layout inside `src/App.jsx`.

### Step 4: Develop Modular Component Files
Create the components under `src/components/`:
1. `Header.jsx`
2. `Hero.jsx`
3. `Marquee.jsx`
4. `CeoMessage.jsx`
5. `VehicleGallery.jsx`
6. `DriverExperience.jsx`
7. `BmwEngineering.jsx`
8. `Timeline.jsx`
9. `ModelsShowcase.jsx`
10. `CTA.jsx`
11. `Footer.jsx`

### Step 5: Assembly & Verification
Import all components into [src/App.jsx](file:///mnt/c/Users/Techno/Desktop/MahadWorkSpace/parralyxeffect/src/App.jsx). Verify responsiveness and perform a mobile-layout review. Add code overrides to ensure `prefers-reduced-motion` skips transitions.
