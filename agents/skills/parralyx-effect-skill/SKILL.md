---
name: parralyx-effect-skill
description: Designs and implements premium scroll-based experiences using parallax effects, sticky storytelling, motion design, and cinematic transitions for modern websites.
---

# Premium Parallax & Scroll-Based Experience Design Skill

Use this skill whenever:
* Creating landing pages
* Building premium brand experiences
* Designing storytelling websites
* Creating automotive, luxury, SaaS, travel, or portfolio websites
* Adding scroll-triggered animations

---

## 1. Core Philosophy

*   **Parallax should support the story.** Never add motion for decoration alone.
*   Every effect must answer:
    *   *What content is being emphasized?*
    *   *Why is movement helping the user understand it?*
    *   *Does the effect improve immersion?*
*   **Avoid excessive animation.** Prefer premium and subtle interactions over flashy effects.

---

## 2. Workflow

For every section, execute the following steps in sequence:
1.  **Identify the section goal**: Clarify what message, product, or visual needs emphasis.
2.  **Choose the appropriate parallax pattern**: Select from the recommended effects table based on the section type.
3.  **Determine whether sticky behavior is required**: Assess if pinning the viewport helps guide attention through multi-stage animations.
4.  **Determine whether depth should be created**: Plan multi-layer speed differentials (Background, Midground, Foreground).
5.  **Evaluate performance impact**: Identify potential layout thrashing, repaint zones, or asset constraints.
6.  **Provide implementation suggestions**: Detail the CSS/JS architecture best suited to the task.

---

## 3. Recommended Effects By Section

### Hero
*   **Preferred**: Background Parallax, Zoom Parallax, Fade Parallax
*   **Avoid**: Horizontal Parallax, Tilt Effects
*   **Goal**: Create a cinematic first impression.

### Storytelling Sections
*   **Preferred**: Sticky Scroll Storytelling, Fade Parallax, Vertical Parallax
*   **Goal**: Guide the user through content.

### Galleries
*   **Preferred**: Multi-Layer Parallax, Vertical Parallax
*   **Goal**: Create visual depth.

### Product Showcases
*   **Preferred**: Sticky Storytelling, Zoom Parallax
*   **Goal**: Highlight product features.

### Statistics Sections
*   **Preferred**: Scroll-triggered reveals, Number counters
*   **Goal**: Draw attention to key metrics.

### CTA Sections
*   **Preferred**: Zoom Parallax, Fade Parallax
*   **Goal**: Increase visual focus.

---

## 4. Implementation Guide: The Performance & Style Library

Use these technical strategies and CSS structures as canonical implementation formats.

### A. The CSS Custom Properties & JS Bridge
Write normalized scroll values directly to CSS variables to offload layout operations to the GPU.

#### Scroll Interpolator Hook:
```javascript
import { useEffect, useRef } from 'react';

export function useScrollProgress() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frameId;
    
    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      const totalScrollable = rect.height - viewportHeight;
      const currentScroll = -rect.top;
      const progress = Math.min(Math.max(currentScroll / totalScrollable, 0), 1);
      
      container.style.setProperty('--scroll-progress', progress);
      container.style.setProperty('--scroll-y', `${Math.max(0, currentScroll)}px`);
    };

    const onScrollThrottled = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScrollThrottled, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScrollThrottled);
    };
  }, []);

  return containerRef;
}
```

### B. CSS Layer & Zoom Patterns
```css
/* Multi-Layer Parallax Structure */
.parallax-hero {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background-color: var(--color-canvas, #000);
}

.parallax-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  pointer-events: none;
  will-change: transform;
}

.parallax-bg {
  transform: translate3d(0, calc(var(--scroll-y, 0px) * 0.35), 0) scale(1.05);
  z-index: 1;
}

.parallax-mid {
  position: relative;
  z-index: 2;
  height: 100%;
  transform: translate3d(0, calc(var(--scroll-y, 0px) * 0.1), 0);
}

.parallax-fg {
  z-index: 3;
  transform: translate3d(0, calc(var(--scroll-y, 0px) * -0.2), 0);
}

/* Sticky Cinematic Zoom */
.reveal-container {
  height: 300vh;
  position: relative;
}

.reveal-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.reveal-media-wrapper {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  clip-path: inset(
    calc((1 - var(--scroll-progress, 0)) * 25vh) 
    calc((1 - var(--scroll-progress, 0)) * 25vw) 
    calc((1 - var(--scroll-progress, 0)) * 25vh) 
    calc((1 - var(--scroll-progress, 0)) * 25vw) 
    round calc((1 - var(--scroll-progress, 0)) * 12px)
  );
  transition: clip-path 0.05s ease-out;
  will-change: clip-path;
}

.reveal-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(calc(1.15 - (var(--scroll-progress, 0) * 0.15)));
  transition: transform 0.05s ease-out;
  will-change: transform;
}
```

---

## 5. Performance Rules

### Always:
*   **Use transform properties**: Stick to GPU-bound properties (`translate3d`, `scale3d`, `rotate3d`).
*   **Use translate3d when appropriate**: Trigger hardware acceleration layer promotion.
*   **Avoid animating layout properties**: Never animate `top`, `left`, `margin`, `padding`, `width`, or `height`.
*   **Lazy load media**: Use `loading="lazy"` or dynamic imports for heavy photos and videos not immediately in view.
*   **Respect reduced motion preferences**: Deactivate intensive animations dynamically when requested by the OS.

### Avoid:
*   **Scroll listeners when CSS or motion libraries can be used**: Prefer CSS Scroll-driven animations (`animation-timeline`) where supported, or performant tools.
*   **Excessive blur effects**: Filters (especially `blur()` and `backdrop-filter`) are extremely expensive on mobile GPUs.
*   **Multiple videos in viewport simultaneously**: Pause background videos when scrolled out of view.

---

## 6. Accessibility Rules

If `prefers-reduced-motion` is enabled:
*   **Disable parallax**: Turn off spatial offset shifts.
*   **Reduce motion intensity**: Keep transition durations standard and linear, or fade elements in-place.
*   **Preserve readability**: Make sure text is fully legible and interactive components function perfectly without scroll transitions.
*   **Content must remain usable without animation**.

---

## 7. Output Requirements

When implementing or proposing a scroll experience, you must output:
1.  **Recommended parallax type**.
2.  **Why it was chosen**.
3.  **Motion intensity (Low, Medium, High)**.
4.  **Performance considerations**.
5.  **Suggested implementation approach**.

Always prioritize storytelling, clarity, and performance.
