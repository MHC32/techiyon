# Techiyon — SaaS landing page

![Techiyon hero section](docs/preview.webp)

A landing page for a fictional team dashboard product, built from a Figma Community design.

**Demo project.** Techiyon does not exist, sign-up opens a notice instead of a form.

## Stack

- React 19 + Vite
- Tailwind CSS v4
- [Motion](https://motion.dev) for animation
- Build-time prerendering (`prerender.js`, `renderToString` + `hydrateRoot`)

## What to look at

- Hero dashboard cards enter one after another; the chart line and the wave draw themselves with `pathLength`.
- Employees table: the highlighted row follows the pointer or keyboard focus (`layoutId`).
- Visitors chart: bars grow when they scroll into view, the tooltip slides to the hovered day.
- Pricing: monthly / yearly toggle with a sliding pill and an animated price swap (`AnimatePresence`).
- FAQ accordion animates its height and keeps `aria-expanded` in sync.
- `MotionConfig reducedMotion="user"` turns transforms off when the OS asks for reduced motion.

## Run it

```bash
npm install
npm run dev
npm run build    # production build with prerendering, output in dist/
```

## Credits

Design: SaaS landing page, Figma Community. The Gilroy font from the mockup is replaced by Urbanist.
Development: Hantz Michael Chery.
