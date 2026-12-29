# Devflow website

Live site: https://uiuxjahid.github.io/devflow-v1/

React 18 + TypeScript + Vite + Tailwind CSS v3. No other packages.

## Run it

1. Install Node.js 18 or newer (nodejs.org).
2. In this folder run:

```
npm install
npm run dev
```

The site opens at http://localhost:5173. On a Mac you can double-click `start.command` instead.
`npm run build` makes the files for hosting in `docs/`. GitHub Pages serves that folder from the `main` branch.

## Pages

- Home: `/`
- About: `/#about`
- 404: `/#404`. Pages that are not built yet (booking, blog, contact, legal) link here; in each section file, change `#404` to the new address once the page exists.
- Services: `/#service-web-design`, `/#service-webflow-development`, `/#service-figma-to-webflow`, `/#service-webflow-migration`, `/#service-seo-aeo`
- Projects: `/#project-earth-security`, `/#project-rosora`, `/#project-actuways`, `/#project-tableside`, `/#project-e-klaz`, `/#project-realsatisfied`

The five service pages share the `Service*.tsx` sections and the six project pages share `ProjectHero`, `ProjectStory` and `MoreProjects`. Each section takes a `slug` and keeps the text for every page at the top of its file.

## Files

- `src/sections/`: one self-contained file per section. To reuse a section elsewhere, copy its file into any React + Tailwind project, copy the images it names, and import it.
- `src/App.tsx`: only stacks the sections and switches between the pages.
- `public/images/`: every image, taken from devflow.co.uk.

## Common changes

- Text, prices, links and image names are at the top of each section file.
- Navigation hiding: `HIDE_WHILE_SCROLLING` at the top of `Navbar.tsx` (`'up'` or `'down'`).
- Animated words in the hero: `SCENES` in `Hero.tsx`.

## Layout

From 768px up, each section is a 1600px-wide frame that scales with the window. Below 768px there is a separate mobile layout.
Animations switch off for visitors who ask their device for reduced motion.
The font (Inter Tight) loads from Google Fonts.
