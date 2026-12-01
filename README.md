# 🔍 Unsolved Puzzles

A community investigation board for tracking hidden puzzles in games.  
Live site: **[unsolved-puzzles.github.io/unsolved-puzzles](https://unsolved-puzzles.github.io/unsolved-puzzles/)**

> **Archive notice:** This site is no longer actively updated. Existing puzzle pages, live votes, and [GitHub Discussions](https://github.com/unsolved-puzzles/unsolved-puzzles/discussions) remain open.

---

## How to Participate

You don't need to be a programmer to take part! You'll just need a free [GitHub account](https://github.com/signup).

### 🗳️ Vote & discuss

Every sticky note on the site shows **👍 / 👎** reaction counts and a **"Discuss on GitHub"** link.  
The counts are pulled live from GitHub. Click the link to add your reaction or join the conversation. You can also use the **comment section at the bottom of each puzzle page** for general discussion.

### 💬 Share new findings or theories

Because the site is no longer actively updated, structured issue submissions are closed. If you spot something new or want to share a theory, post it in **[GitHub Discussions](https://github.com/unsolved-puzzles/unsolved-puzzles/discussions)** so other players can see it and follow up.

---

## Maintaining page metadata

Enable automatic date updates for local commits once per clone:

```sh
git config core.hooksPath .githooks
```

The [pre-commit hook](.githooks/pre-commit) requires Node.js and synchronizes
the bottom-right **Last updated** date, JSON-LD `dateModified`, and
[sitemap](sitemap.xml) `lastmod` when staged page text, evidence links, finding
statuses, or content screenshots change. Updates to the Activity Log, roles,
and room-coordinate data refresh their consuming pages too. Dates use the
local commit day. Partially staged affected pages or sitemap edits must be fully
staged before the hook can safely update them.

Hooks are local: contributors must enable them, and edits made directly on
GitHub or with hooks bypassed still need manual date updates. New pages need
the existing date markup and a sitemap entry. Substantive changes to content
generated only by JavaScript also need a manual date update.

Formatting, favicon changes, live votes, and metadata-only edits do not make
the puzzle evidence newly reviewed. Existing dates were established from
content changes in Git history; publication dates are omitted where unverified.

Declare measured `width` and `height` attributes on images, preserving their
aspect ratios. The shared stylesheet keeps content images responsive and hero
images cropped. Generated avatars and enlarged lightbox images also declare
dimensions.

Every page uses the shared [magnifying-glass favicon](assets/img/favicon.png),
rendered from the same symbol as the header logo, with
[ICO variants](assets/img/favicon.ico) for 16, 32, and 48 pixel sizes.
When replacing the icon assets, bump their `?v=` references across every page
so browsers do not keep displaying a cached icon.

Validate metadata, sitemap dates, image dimensions, and icon assets with:

```sh
node --test tools/site-metadata.test.cjs tools/update-page-dates.test.cjs
```

---

*Made with ☕ by the community.*
