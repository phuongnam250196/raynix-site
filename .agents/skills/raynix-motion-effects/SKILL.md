---
name: raynix-motion-effects
description: Project-specific motion system, Double-Bezel visual language, and alternating section architecture for the Raynix dental imaging workstation site.
---

# Raynix Motion & Visual Effects System

## Available Motion Primitives (`src/components/motion/`)

- `MotionProvider`: Global `<MotionConfig reducedMotion="user">` wrapper mounted in `src/app/[locale]/layout.tsx`.
- `ScrollProgressBar`: Fixed 2px top `#7C9CE6` scroll progress hairline driven by `useScroll` + `useSpring`.
- `Reveal`: Viewport reveal using `opacity: 0 -> 1`, `y: 22 -> 0`, `filter: blur(6px) -> blur(0px)` with `[0.23, 1, 0.32, 1]` easing (`viewport={{ once: true, amount: 0.16 }}`).
- `SpotlightCard`: Double-Bezel container with zero-re-render radial spotlight (`useMotionValue` + `useMotionTemplate`).
- `MagneticButton`: Gentle spring-based magnetic pull (`useMotionValue` + `useSpring`) for primary pill CTAs on fine pointers.

## CSS Helpers (`src/app/globals.css`)

- `.double-bezel-outer` / `.double-bezel-inner`: Machined outer tray + concentric inner panel.
- `.ambient-grain`: Fixed `pointer-events-none` ultra-subtle noise layer (never attached to scrolling containers).
- `@keyframes marquee-scroll` & `@keyframes scanline-sweep`: GPU-only `transform` loops disabled automatically when `prefers-reduced-motion: reduce`.

## Section Layout Rhythm (Never Repeat Consecutive Layouts)

1. **Header**: Detached floating Oxford Navy glass island pill (`fixed top-4`), Button-in-Button CTA, morphing mobile glass drawer.
2. **Hero**: Centered wide editorial headline + Magnetic pill CTAs + full-width scroll-tilting Workstation stage + seamless spec marquee.
3. **16-bit Imaging Lab**: Full-width cinema before/after viewport + floating Oxford Navy glass control dock (`layoutId="imagingPresetPill"`).
4. **4-Module Workflow**: Gapless 12-column asymmetric Bento grid (`7 + 5`, `5 + 7`, `grid-flow-dense`) with interactive FDI chart & drawn SVG Density Profile.
5. **Sensors**: Horizontal expanding machined hardware blades (`flex-[2.4]` active vs `flex-1` inactive) on desktop; accordion cards on mobile.
6. **Clinic Integration**: Zig-zag alternating horizontal editorial bands with animated DICOM packet pulse and interactive `raynix://` terminal card.
7. **FAQ**: Centered single-column reading rhythm with `AnimatePresence` smooth height transitions.
8. **Consultation**: Asymmetric conversion stage with Double-Bezel form shell and Button-in-Button submit action.
