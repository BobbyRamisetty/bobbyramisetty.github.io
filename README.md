# Bobby Ramisetty: portfolio

The portfolio of Bobby Ramisetty, a Python Full-Stack & GenAI Engineer who builds RAG chatbots, LangGraph agents and computer-vision systems.

**Live site:** https://bobby820004.github.io/portfolio/

![The hero section in the dark theme, with a graph of LangGraph tools highlighted](docs/screenshot.png)

Built with React, Vite, TypeScript, Tailwind CSS and Framer Motion. It has light and dark themes, three accent colours, a command palette (Ctrl+K or ⌘K) and reduced-motion support.

## Run it locally

Needs Node 22.12 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:5173/portfolio/. `npm run build` type-checks and builds the site into `dist/`.

## Edit it

- Text, links, skills and projects: `src/content.ts` (search for `TODO` to find what is still missing)
- Colours and fonts: `src/index.css`

Every push to `main` deploys to GitHub Pages. If you rename the repository, change `base` in `vite.config.ts` to match.
