# bread-docs — Agent Instructions

> **This file is the single source of truth for all AI agents working on this project.** It applies to OpenCode, Claude Code, Cursor, GitHub Copilot, and any other AI coding tool.

Documentation website for Bread Cooperative. Built with **Astro + Starlight**, deployed to `docs.bread.coop` via Netlify with static pre-rendering and on-demand SSR for CMS API routes.

---

## Quick Start for AI Agents

> **Use this section as a reliable recipe.** Point any AI coding agent at this repo and start here.

**When a user asks you to edit content via Keystatic:**

1. **Verify prerequisites** — All four Keystatic secrets must exist in `.env` (gitignored):
   ```
   KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET,
   KEYSTATIC_SECRET, PUBLIC_KEYSTATIC_GITHUB_APP_SLUG
   ```
   Also verify the "Bread Docs Editor" GitHub App is installed on `BreadchainCoop/bread-docs`.

2. **Create a branch** — Always create a branch before starting the dev server. The `keystatic/` prefix ensures Keystatic's branch dropdown shows it:
   ```bash
   git checkout -b keystatic/<username>/<description>
   ```

3. **Launch Keystatic** — Start the dev server on the new branch:
   ```bash
   npm run dev
   ```

4. **Direct the user** to `http://127.0.0.1:4321/keystatic` — they log in with their GitHub account. Their `keystatic/<username>/*` branch is selected in the branch dropdown.

5. **Manage the PR** — After the user saves (Keystatic commits to the branch):
   ```bash
   gh pr create --base main --head keystatic/<branch> \
     --title "Content update: <description>" \
     --body "Edited via Keystatic by @<username>"
   ```
   Optionally add reviewers: `gh pr create --reviewer <handle>`

6. **Clean up** — After the PR is merged:
   ```bash
   git checkout main && git pull && git branch -d keystatic/<branch>
   ```

**What the agent should NEVER do:**
- Edit files directly in `src/content/docs/` — changes must go through Keystatic or a PR
- Push directly to `main` — it's protected
- Commit `.env` or any secrets
- Modify `node_modules/`, `dist/`, or `.astro/`

---

## Stack

| Layer | Tool |
|-------|------|
| Framework | Astro (`astro.config.mjs`) |
| Docs theme | `@astrojs/starlight` |
| CMS | Keystatic (`@keystatic/astro`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + `@astrojs/starlight-tailwind` |
| Content | Astro Content Collections (`src/content/docs/`) |
| Markdown | Sätteri, Astro's default processor (`@astrojs/markdown-satteri`) |
| Plugins | `starlight-auto-sidebar` |

---

## Project Layout

```
bread-docs/
├── astro.config.mjs              # Starlight config, sidebar, plugins, component overrides
├── keystatic.config.tsx          # CMS collections, schema, storage (GitHub mode)
├── src/
│   ├── content.config.ts         # Astro content collection (docsLoader + docsSchema)
│   ├── content/docs/             # All markdown content — one file = one page
│   │   ├── manifesto.md          # Top-level page: Our Manifesto
│   │   ├── contact.md            # Top-level page: Contact & Links
│   │   ├── cooperative/          # Bread Cooperative (currency, governance)
│   │   ├── get-involved/         # Contributors and member projects
│   │   ├── tools/                # Solidarity Fund and Stacks
│   │   └── portfolio/            # Portfolio: one page per project (see "Portfolio")
│   ├── content/member-projects/  # Member project profiles (MDX, separate collection)
│   ├── assets/fonts/             # Pogaca woff2 files (Bread Display, Bread Body), loaded via the Astro Fonts API
│   ├── lib/docsIndex.ts          # Builds the Markdown site index (/index.md, /llms.txt)
│   ├── integrations/ogMaker.ts   # Adds the Card Maker route in `astro dev` only
│   ├── lib/og/                   # Social cards: template, card rules, picture normalising, renderers, WOFF fonts
│   ├── lib/updates/              # Updates: Paragraph API client, content loader, HTML cleaner, image helpers
│   ├── overrides/
│   │   ├── Head.astro            # Adds Astro Fonts API <Font /> tags (preload + @font-face)
│   │   ├── MarkdownContent.astro # Appends project galleries to pages that set `gallery`
│   │   ├── PageTitle.astro       # Adds the page actions (Copy Markdown / Open / Share)
│   │   └── SiteTitle.astro       # Bread logomark + BREAD COOPERATIVE wordmark
│   ├── pages/
│   │   ├── index.astro           # Home page
│   │   ├── [...slug].md.ts       # Markdown copy of every docs page (<page>.md)
│   │   ├── index.md.ts           # Markdown site index
│   │   ├── og/[...slug].png.ts   # Social card for every page (/og/<page>.png)
│   │   └── updates/              # Updates index and one page per Paragraph post
│   ├── plugins/
│   │   ├── draftBlocks.ts                  # `:::draft` Markdown plugin (dev only)
│   │   ├── starlightFilesBeforeFolders.ts  # Sidebar ordering plugin
│   │   └── filesBeforeFolders.ts           # Shared utility
│   ├── routeData.ts              # Starlight route middleware: per-page og:image tags
│   ├── tools/og-maker.astro      # Card Maker page (dev only, injected by integrations/ogMaker.ts)
│   └── styles/
│       └── global.css            # Theme: tokens, Starlight mapping and overrides
├── public/
│   └── images/                   # Static images referenced in markdown

```

---

## Adding & Editing Content

**All content lives in `src/content/docs/`.** Files map directly to URL routes. Directory structure drives both routing and the autogenerated sidebar.

### Frontmatter

```yaml
---
title: Page Title           # required
description: One or two sentences  # page lede, meta description, link-preview text
og:                         # optional: social card
  description: "One short sentence."  # line printed on the card (see Social cards)
slug: "custom-slug"         # optional: overrides path-based slug
sidebar:
  order: 0                  # optional: controls ordering within section
---
```

### Admonitions (custom blocks)

```markdown
:::note[Title]
Content here
:::

:::caution[Title]
Content here
:::

:::draft
Work-in-progress content (rendered by `src/plugins/draftBlocks.ts` — shown in `astro dev`, hidden in production)
:::
```

### Images

Place images in `public/images/` and reference them with absolute paths:

```markdown
![alt text](/images/filename.webp)
```

### Links

Use slug-based absolute paths. Custom slugs take precedence over directory paths:

```markdown
[BREAD Token](/cooperative/currency/bread-token/)
[Governance](/cooperative/governance/)
[Current Member Projects](/tools/solidarity-fund/member-projects/)
```

Moving or renaming a page changes its URL. Add a rule to `public/_redirects` whenever you do, and retarget any existing rule that pointed at the old path — the file is ordered most-specific-first and every generation of the site's URLs is still mapped there.

---

## Home page and Markdown routes

- **`src/pages/index.astro`** is the home page (an Astro page, not a content file). It routes visitors by intent ("Start here"), explains the BREAD bake → earn → vote → distribute loop, and lists quick-reference facts (contract address, apps, community call). Facts on it must match the docs pages they link to. Update it when those pages change.
- **`/<page>.md`** (`src/pages/[...slug].md.ts`): a Markdown copy of every published docs page, used by the page actions' "Copy Markdown" / "View in Markdown" and by AI tools. Draft pages and `:::draft` blocks are left out.
- **`/index.md`** (`src/lib/docsIndex.ts`): a Markdown index of every page with its description, grouped like the sidebar. The home page's Markdown actions point here.
- **`/llms.txt`** (`src/pages/llms.txt.ts`): the same index at the conventional [llms.txt](https://llmstxt.org/) location for AI tools.

---

## Social cards (Open Graph images)

Every page gets its own 1200×630 card at `/og/<page-id>.png` (home: `/og/index.png`), rendered at build time. `src/pages/og/[...slug].png.ts` runs the template in `src/lib/og/template.ts` through Satori and sharp, and `src/routeData.ts` (Starlight route middleware) points each page's `og:image`, `twitter:image` and their alt text at it. The deployed site serves static PNGs.

- **Headline:** the page title in orange. A leading "Bread" prints in black on its own line. Overview pages use their section's sidebar label. Titles prefer two lines and shrink to fit; a third line is used only when two would need very small type.
- **Card line:** `og.description` (Keystatic: *Social card → Card line*). It is one short, plainly worded sentence of about 40 characters that fits on one line, and it is not a copy of `description`. Without it, the card uses `description` only if that fits on one line; otherwise the card has no line. The build lists pages that have no card line.
- **Metadata:** an eyebrow shows the sections above the page (e.g. "Solidarity Tools — Stacks"). Top-level pages and top-level overviews have none, and an overview leaves out its own section, which is already its headline. The lockup reads "BREAD COOPERATIVE | DOCS". `CARD_VARIANT` in `src/lib/og/card.ts` switches the metadata off.
- **Overrides:** `og.title` replaces the headline. `og.image` replaces the generated card with a custom 1200×630 PNG in `public/og/custom/`, and `og.alt` gives its alt text.
- **Fonts:** Satori can't read WOFF2, so `src/lib/og/fonts/` holds WOFF copies of Pogaca Display Black, Body Bold and Body Regular, converted from `src/assets/fonts/`. Regenerate them if those fonts change.
- **Colours:** design-system tokens only: paper `#F6F3EB`, ink `#1B201A`, orange `#EA6023`. The loaf outline is orange at 50% over paper, or 25% for the underlay behind custom-card art.
- **Code layout:** `card.ts` turns frontmatter into card content (pure, shared by everything below). `template.ts` lays out the card. `render.ts` renders it at build time (Satori → sharp); `browser.ts` renders it in the Card Maker (Satori → canvas). `art.ts` normalises pictures for both the Card Maker and the script.

### Custom cards

A custom card is a page's own card with a picture added. The words always come from the page's frontmatter (`title` / `og.title` and `og.description`). Neither tool takes text, so a custom card can only say what the page has approved. To change the words, edit the page.

Both tools prepare the picture the same way (`src/lib/og/art.ts`):
1. Decode any raster format: PNG, JPEG, WebP, AVIF or GIF (the script also takes TIFF). SVG is refused. EXIF rotation is applied, and metadata is dropped.
2. Scale large pictures down to a 1040×1760 working size.
3. Remove a plain background if the picture is opaque and its edges are one even colour.
4. Turn the picture greyscale and trim its empty edges.
5. Fit it to the 260×440 slot, anchored bottom-right.

The output is `public/og/custom/<page-id with / → ->.png`.

**Agent-made (no browser).** Given a page and a picture:

```bash
npm run og:custom -- --page tools/solidarity-fund/how-it-works --image path/to/picture.png
```

The script writes the PNG and prints the `image` and `alt` lines to add under the page's existing `og:` key. Keep `og.description`. Replace the alt placeholder with a short description of the picture. Look at the PNG before committing it, then open a PR with the image and the frontmatter change. Add `--keep-background` if the background removal ate into the subject. The home page has no custom card.

**Human-made (Card Maker).** The Card Maker is a page at `/og/maker/` that exists only in the dev server. `src/integrations/ogMaker.ts` injects it when `command === 'dev'`, so it is never built or deployed. It has a page picker, a picture input with a "Remove a plain background" switch, a live preview, a PNG download and the publishing steps. The picture is processed in the browser and never uploaded.
- An agent on the user's machine can start `npm run dev` and give the user `http://localhost:4321/og/maker/` to finish in their browser. Then add the downloaded file and frontmatter for them, or let them do it through Keystatic.
- An agent in a cloud session can't hand out a localhost link, so it uses the script instead.

---

## Updates (imported from Paragraph)

`/updates/` lists every post from [paragraph.com/@breadcoop](https://paragraph.com/@breadcoop), and `/updates/<post-slug>/` shows each one in the docs layout. Posts are written and edited on Paragraph only; nothing about them lives in this repo or in Keystatic.

- **Import:** `src/lib/updates/loader.ts` is an Astro build-time content loader (the `updates` collection in `src/content.config.ts`). It calls Paragraph's public API (`public.api.paragraph.com`, no key) once per build, cleans each post's HTML (`src/lib/updates/html.ts`) and skips posts whose digest hasn't changed. If Paragraph is down, the build keeps the posts from the last load and logs a warning; it never fails the deploy.
- **HTML cleaning:** sanitised (no scripts, styles, classes, inline SVG). YouTube, X and link-preview embeds become plain links so pages make no third-party requests. Subscribe, share and paywall buttons are dropped. Links to other @breadcoop posts point at `/updates/`. If you change the cleaner's output, bump `CLEANER_VERSION` in the loader.
- **Images** go through the image service (the Netlify Image CDN in production and in `astro dev`). `image.remotePatterns` in `astro.config.mjs` allows Paragraph's storage bucket. Nothing is downloaded at build time.
- **SEO:** each update's canonical URL is the Paragraph post, so search engines credit the original.
- **Social cards:** each update uses its Paragraph cover image, cropped to 1200×630 by the image CDN. The `/updates/` index has a generated card (`updatesCard()` in `src/lib/og/card.ts`).
- **Freshness:** posts are fetched when the site builds, so a new Paragraph post appears after the next deploy. Nothing triggers a build automatically.
- **Local builds:** the loader needs network access to `public.api.paragraph.com`. On Node 22, Node's `fetch` ignores `HTTPS_PROXY`; behind a proxy, run with `NODE_USE_ENV_PROXY=1`.

---

## Portfolio

`src/content/docs/portfolio/` holds one page per project Bread has built, for clients or in-house. bread.coop/services links here instead of describing past work in its own copy.

- **Frontmatter** (on top of the usual docs fields): `client` (omit for in-house), `year`, `status` (`active` / `completed` / `archived`), `role` (list), `services` (list of service category slugs shared with bread.coop/services/<slug>: `software-smart-contracts`, `community-finance`, `websites-apps-content`, `advisory-education-support`; the page's CreativeWork JSON-LD links each one with `about`), and `links` (list of `{ label, url }`).
- **Index:** `portfolio/index.md` sets `gallery: portfolio`, which renders `src/components/PortfolioSection.astro`: one card grid ordered by `sidebar.order`, with each entry's `status` as a tag on its card.
- **Structured data:** `src/routeData.ts` adds schema.org `CreativeWork` JSON-LD to each entry, with `creator` pointing at bread.coop's Organization (`https://bread.coop/#organization`).
- **CMS:** edited through the Keystatic "Portfolio" collection.
- To retire a project, change its `status`. Don't delete the page.

---

## Sidebar Structure

Defined in `astro.config.mjs` via `autogenerate`. Adding a directory under one of these roots automatically includes it:

| Sidebar Entry | Source |
|----------------|--------|
| Our Manifesto (page) | `src/content/docs/manifesto.md` |
| Bread Cooperative | `src/content/docs/cooperative/` |
| Get Involved | `src/content/docs/get-involved/` |
| Solidarity Tools | `src/content/docs/tools/` |
| Portfolio | `src/content/docs/portfolio/` |
| Updates (page) | `src/pages/updates/` (imported from Paragraph, see below) |
| Contact & Links (page) | `src/content/docs/contact.md` |

Within each autogenerated section, subdirectories become sub-sections and their `_meta.yml` sets the label and order. A directory's `index.md` becomes a link inside its own section (this is how the "Overview" entries work).

To add a new top-level section, add an entry to the `sidebar` array in `astro.config.mjs`, and a matching Keystatic collection in `keystatic.config.tsx`.

---

## Component Overrides

Starlight components are overridden via the `components` key in `astro.config.mjs`:

```js
components: {
  SiteTitle: './src/overrides/SiteTitle.astro',
}
```

To override additional Starlight components, create a `.astro` file in `src/overrides/` and register it here. See the [Starlight component override docs](https://starlight.astro.build/guides/overriding-components/) for the full list of overrideable components.

---

## Design System

### Fonts

- **Bread Display** (`PogacaDisplay*.woff2`) — page titles and h2
- **Bread Body** (`PogacaBody*.woff2`) — body text, navigation, h3–h6

Fonts are registered with the [Astro Fonts API](https://docs.astro.build/en/guides/fonts/) (`fonts` in `astro.config.mjs`), which generates the `@font-face` rules, size-matched fallbacks and preload links. `src/overrides/Head.astro` renders them and preloads only Bread Display Black and Bread Body Regular. Don't add `@font-face` rules to `global.css`. CSS variables: `--font-breadDisplay`, `--font-breadBody`.

### Color Tokens

`global.css` has two token tiers. **Use the semantic tier in components** — never raw hex or palette values — so light and dark mode both work without per-component `[data-theme='dark']` overrides.

**Brand palette** (mirrors `@breadcoop/ui` `theme.css`): `--color-primary-orange` `#ea6023`, `--color-orange-2` `#b83c08`, `--color-paper-main` `#f6f3eb`, `--color-paper-0` `#fdfcf9`, `--color-surface-ink` `#1b201a`, etc.

**Semantic tokens** (redefined per theme):

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `--bread-bg` | paper-main | `#1b201a` (ink) | Page, header, sidebar |
| `--bread-bg-raised` | paper-0 | `#222821` | Cards, search, menus |
| `--bread-bg-sunken` | paper-1 | `#161a15` | Inline code, hover, table head |
| `--bread-border` / `--bread-border-strong` | paper-2 / `#d6ccbb` | `#2d342c` / `#424a40` | Hairlines / control outlines |
| `--bread-heading` / `--bread-text` / `--bread-text-muted` | ink / `#2b2f29` / grey-2 | paper-main / `#dcd7cb` / `#a49f93` | Text hierarchy |
| `--bread-link` | orange-2 `#b83c08` | `#f08a52` | Link text (AA contrast) |
| `--bread-accent` | primary-orange | primary-orange | Rules, markers, focus, fills |

Starlight's `--sl-color-*` variables are mapped from these tokens in one place.

### Visual rules

- **Square corners** everywhere (DS: 0px radius) — cards, buttons, search, asides, code.
- **Orange is an accent, not a fill** — active nav uses an orange rule, not an orange pill. Brand orange `#ea6023` is only 3.3:1 on paper, so body-size link text uses `--bread-link`.
- **Lifted offset shadow** (from `<LiftedButton>`) is the hover signature for cards and pagination.
- **Typography**: page title = Bread Display Black, uppercase; h2 = Bread Display Black; h3–h6 = Bread Body Bold (DS Header/3 is the body face).
- **Sub-brand colour** marks product content: Solidarity Fund = orange, Stacks = blue, Safety Net = jade.

### Dark Mode

Starlight sets `data-theme` (`dark` or `light`) on `<html>`. Following Starlight's convention, `global.css` defines dark values on `:root` and light values on `:root[data-theme='light']`. The dark theme is a single ink ramp derived from `#1B201A` (the colour bread.coop uses for its dark sections) with paper-tinted text. To change either theme, edit the `--bread-*` tokens; don't add per-component dark overrides.

### CSS Layers

`global.css` follows the [Starlight Tailwind setup](https://starlight.astro.build/guides/css-and-tailwind/#tailwind-css): layer order `base, starlight, theme, components, utilities`, then `@astrojs/starlight-tailwind`, Tailwind's theme and utilities. It deliberately does **not** `@import "tailwindcss"`, which would add Tailwind's Preflight reset on top of Starlight's. Theme rules outside a layer override Starlight's layered defaults; reusable utility classes go in `@layer components {}`.

---

## Plugins

### Page actions (`src/components/page-actions/`)

Not a plugin: a first-party component rendered under every page title by the `PageTitle` override (`src/overrides/PageTitle.astro`).
- "Copy Markdown" and "View in Markdown" use the site's own `/<page>.md` routes, so they only appear on docs pages and the home page (which uses `/index.md`)
- "Open" menu: ChatGPT, Claude, T3 Chat, v0, with the prompt `Please read and summarize the following documentation page: {url}`
- "Share" menu: LinkedIn, X, Threads, Bluesky, Facebook, Reddit, Hacker News, email, WhatsApp, Telegram
- To add or remove an action, edit the option lists at the top of `PageActions.astro`

### `draftBlocks` (`src/plugins/draftBlocks.ts`)

A Sätteri mdast plugin, registered under `markdown.processor` in `astro.config.mjs`:
- `:::draft` — work-in-progress content, shown in `astro dev` and left out of production builds

### `starlightFilesBeforeFolders`

Custom plugin that reorders sidebar entries so files appear before folders. Ensures links appear before groups at all nesting levels. Uses route data middleware with `await next()` to run after `starlight-auto-sidebar`.

### `starlight-auto-sidebar`

Reads `_meta.yml` files in each directory to configure sidebar labels, ordering, and collapsed states. See [_meta.yml section](#sidebar-structure) above.

---

## Keystatic CMS

[Keystatic](https://keystatic.com) provides a web-based interface for managing content. It runs in **GitHub mode**, authenticating via a custom [GitHub App](https://keystatic.com/docs/github-mode) so anyone with `write` access to the repo can edit content through the admin UI. No user limits — unlimited team members.

### Prerequisites

A GitHub App named **"Bread Docs Editor"** must be installed on the `BreadchainCoop/bread-docs` repository. This is created automatically by Keystatic's setup wizard on first login. The app grants:
- **Contents:** Read & write
- **Metadata:** Read-only

Required environment variables (stored in `.env`, gitignored):
- `KEYSTATIC_GITHUB_CLIENT_ID` — GitHub App client ID
- `KEYSTATIC_GITHUB_CLIENT_SECRET` — GitHub App client secret
- `KEYSTATIC_SECRET` — Random session secret
- `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` — GitHub App slug

### OAuth Callback URLs

GitHub OAuth requires the "Bread Docs Editor" app to know which URLs may exchange an authorization code for an access token. The dev server is bound to `127.0.0.1` (not `localhost`) because GitHub's OAuth provider treats the two as different hosts. Register both callback URLs on the app at [github.com/organizations/BreadchainCoop/settings/apps/bread-docs-editor](https://github.com/organizations/BreadchainCoop/settings/apps/bread-docs-editor):

| Environment | Callback URL |
|-------------|--------------|
| Development | `http://127.0.0.1:4321/api/keystatic/github/oauth/callback` |
| Production | `https://docs.bread.coop/api/keystatic/github/oauth/callback` |
| Deploy Previews | `https://deploy-preview-N--bread-docs.netlify.app/api/keystatic/github/oauth/callback` |

Deploy preview URLs must be added per-PR (each preview gets its own subdomain `deploy-preview-N`).

Without these, the GitHub login flow returns a `redirect_uri_mismatch` error after the user authorizes the app.

### Documentation Links
- [Keystatic Official Docs](https://keystatic.com/docs)
- [GitHub Mode Guide](https://keystatic.com/docs/github-mode)
- [Collections & Fields](https://keystatic.com/docs/collections)

### Usage

| Environment | CMS Status | URL |
|-------------|------------|-----|
| Development (`npm run dev`) | Enabled (GitHub Mode) | `http://127.0.0.1:4321/keystatic` |
| Production | Enabled (GitHub Mode) | `https://docs.bread.coop/keystatic` |

### Branch & Pull Request Workflow

The `main` branch is **protected** — direct pushes are blocked. All content edits go through pull requests. Keystatic works with `branchPrefix: 'keystatic/'` (set in `keystatic.config.tsx`) to scope its branch dropdown to only show CMS-created branches.

**How saving works:**

1. **On `main`**: Saving is blocked by branch protection. Keystatic shows a dialog: *"Create a new branch to save changes."* Enter a branch name and click **Create branch and save**.
2. **On a `keystatic/*` branch**: Saving commits directly to that branch.
3. **After saving**: Create a pull request via `gh pr create` (see [Workflow (Local Agent Users)](#workflow-local-agent-users)) or use Keystatic's header menu to open a pre-filled PR form.
4. **Review**: Request review, discuss, and merge. Netlify deploys on merge.

### Workflow (Local Agent Users)

For users running Keystatic locally with an AI agent:

1. **Agent verifies prerequisites** — All four `.env` vars must be set (see [Prerequisites](#prerequisites)) and the "Bread Docs Editor" GitHub App must be installed on the repo. The agent must also have `gh` CLI authenticated.
2. **Agent creates branch** — Always create a branch before starting the dev server. The `keystatic/` prefix ensures Keystatic's branch dropdown recognizes it:
   ```bash
   git checkout -b keystatic/<username>/<description>
   ```
3. **Agent launches server** — Start the dev server. Keystatic reads the current git branch, so the agent must already be on the `keystatic/*` branch:
   ```bash
   npm run dev
   ```
4. **User edits** at `http://127.0.0.1:4321/keystatic` — they log in with their GitHub account. Since the agent is on a `keystatic/*` branch, that branch appears as the current branch in Keystatic's dropdown.
5. **Agent creates PR** — After the user saves in Keystatic (commits are pushed to the branch):
   ```bash
   gh pr create --base main --head keystatic/<branch> \
     --title "Content update: <description>" \
     --body "Edited via Keystatic by @<username>"
   ```
6. **Agent can add reviewers**: `gh pr create --reviewer <handle>`
7. **After merge** — Agent cleans up the local branch:
   ```bash
   git checkout main && git pull && git branch -d keystatic/<branch>
   ```

CMS configuration is located in `keystatic.config.tsx`. It is integrated into Astro via `@keystatic/astro` (registered after Starlight in `astro.config.mjs`):

```js
keystatic(),
```

The `@astrojs/netlify` adapter handles SSR for Keystatic API routes (`/api/keystatic/*`) while all docs pages remain statically pre-rendered.

### Fallback to Local Mode

For offline or quick local edits, temporarily switch to local mode in `keystatic.config.tsx`:

```tsx
storage: { kind: 'local' },  // Direct file writes, no GitHub API
```

Remember to switch back to `github` before committing, as GitHub mode is the team standard.

---

## Dev Commands

```bash
npm run dev       # dev server at 127.0.0.1:4321
npm run build     # static build to ./dist/
npm run preview   # preview production build
```

---

## Conventions

- **TypeScript** for all `.ts` / `.astro` config files
- **Markdown** (not MDX) for all content — `.md` files only
- Conventional commits: `docs:`, `feat:`, `fix:`, `chore:` — applies to manual commits; Keystatic auto-generates its own messages (e.g. `Update src/content/docs/about/index`) which are fine as-is
- Do not modify `node_modules/`, `dist/`, or `.astro/`

## Review process

Reviews follow a documented checklist and role model — see [.github/GOVERNANCE.md](.github/GOVERNANCE.md) ("Review process") and [.github/CONTRIBUTING.md](.github/CONTRIBUTING.md).

- The **Approver** role reviews, approves, and merges. `.github/CODEOWNERS` auto-requests the Approver on every PR.
- The assistant is a **Helper**: when asked to review a PR, run the GOVERNANCE reviewer checklist (content, Keystatic/schema, routing/redirects, **branch current with base + mergeable**, build/preview, linked issue) and post findings as a comment. The assistant **never approves or merges** — it opens PRs and hands them to the Approver.
