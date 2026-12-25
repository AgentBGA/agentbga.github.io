# AgentBGA website

[English](https://agentbga.github.io/) · [中文](https://agentbga.github.io/?lang=zh) · [Source project](https://github.com/fengrui-z/AgentBGA)

This repository publishes the static introduction from [the original Pages release](https://github.com/fengrui-z/AgentBGA/tree/d5eab739d5d3441e603af4a42be74e34d180dc53/web). GitHub Pages serves the root of `main` directly. Updates to the source project do not deploy here automatically.

## Updating the site

Keep `citation.js` and `citation.css`. Restore the stylesheet link and deferred script for these files in the head of both `index.html` and `arena.html` after replacing the generated files.

Use a clean checkout of the source revision you want to publish. From its `web/` directory, run the following with Node.js 22.13 or newer.

```sh
npm ci
unset NEXT_PUBLIC_BASE_PATH
NEXT_PUBLIC_PAGES_RESULTS=true npm run build
test ! -e dist/client/results
```

Replace the generated site files in this repository with the HTML, RSC, favicon, client manifest, `_next/` and `showcase/` from `dist/client/`. Keep `.nojekyll` so GitHub Pages serves `_next/`. Check both languages and the game screenshots before pushing to `main`. Record the new source revision above.
