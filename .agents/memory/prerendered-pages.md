---
name: Prerendered public pages
description: The live site serves build-time HTML; what makes a page get prerendered.
---

Production (Sevalla, Docker) serves finished HTML for each URL in the web sitemap.xml; crawlers without JavaScript only see text for those pages.

**Why:** AI crawlers got an empty app shell when pages were rendered only in the browser.

**How to apply:** add every new public page to sitemap.xml. A lazy-loaded route must also be preloadable before first render, and render code must not touch browser-only globals (the build runs on Node 20).
