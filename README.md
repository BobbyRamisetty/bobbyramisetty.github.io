# Bobby Ramisetty: portfolio

The portfolio of Bobby Ramisetty, a Python Full-Stack & GenAI Engineer who builds RAG chatbots, LangGraph agents and computer-vision systems.

**Live site:** https://bobbyramisetty.github.io/

![The hero section in the dark theme, with a 3D graph of LangGraph tools highlighted](docs/screenshot.png)

Built with React, Vite, TypeScript, Tailwind CSS and Framer Motion. It has light and dark themes, three accent colours, a command palette (Ctrl+K or ⌘K) and reduced-motion support.

## Run it locally

Needs Node 22.12 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:5173/. `npm run build` type-checks and builds the site into `dist/`.

## Edit it

- Text, links, skills and projects: `src/content.ts` (search for `TODO` to find what is still missing)
- Colours and fonts: `src/index.css`

Every push to `main` deploys to GitHub Pages. The repository must keep the name `bobbyramisetty.github.io` for the site to stay at this address.

## How changes are made

1. Open an issue for the bug or feature.
2. Create a branch, such as `feature/contact-redesign`.
3. Open a pull request that says `Closes #<issue>`. GitHub builds it automatically.
4. Review and merge it. The site then updates itself.
