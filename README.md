# fidget

Expert knowledge for [Claude Code](https://code.claude.com/docs/en/plugins), and the tools to use it.

This repo is the **marketplace catalog** and the fidget.io site — it doesn't contain the
plugins themselves. They live in [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins),
one folder each, and each is listed here by its folder. The catalog is just the index;
installing a plugin pulls its folder from that repo.

## Use it

```
/plugin marketplace add https://fidget.io/marketplace.json
/plugin install agent-harness@fidget
```

## Plugins

**Expertise** — cited, fact-checked references that give Claude Code a specialist's knowledge.

| Plugin | Source repo | What it gives you |
|---|---|---|
| `agent-harness` | [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins/tree/main/plugins/agent-harness) (`plugins/agent-harness/`) | Building agent harnesses: the agentic loop, tool design, context and memory, permissions and sandboxing, subagents, resilience, observability, and evals. |
| `technical-seo` | [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins/tree/main/plugins/technical-seo) (`plugins/technical-seo/`) | Technical SEO: crawling and indexing, rendering and Core Web Vitals, site architecture, structured data, migrations and hreflang, and Search Console diagnostics. |
| `web-accessibility` | [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins/tree/main/plugins/web-accessibility) (`plugins/web-accessibility/`) | Building to WCAG 2.2 AA: conformance and the law, semantic HTML, ARIA, keyboard and focus, forms, contrast and motion, media, and testing. |
| `ai-search` | [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins/tree/main/plugins/ai-search) (`plugins/ai-search/`) | How AI crawlers, AI search features and assistants find and cite a site, and how to control that. |

**Tools** — put the expertise to work, or make more of it.

| Plugin | Source repo | What it gives you |
|---|---|---|
| `autonomous-developer` | [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins/tree/main/plugins/autonomous-developer) (`plugins/autonomous-developer/`) | Plans, builds and ships new projects: a gameplan and one approval, then a walking skeleton, proven commits, an independent review and a written report. |
| `context-skill-builder` | [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins/tree/main/plugins/context-skill-builder) (`plugins/context-skill-builder/`) | Researches a field, has three skeptics fact-check every claim, and packages the survivors as a new reference plugin. |
| `design-clone` | [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins/tree/main/plugins/design-clone) (`plugins/design-clone/`) | Rebuilds a website's look and feel, visually only: its design tokens, components and pages, checked against the original side by side. |
| `image-scout` | [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins/tree/main/plugins/image-scout) (`plugins/image-scout/`) | Goes and gets the images you ask for from Google and Bing Images, skips watermarked and stock-agency ones, and lists where each came from. |

## Website

The public marketplace site (deployed to [fidget.io](https://fidget.io)) lives in
[`site/`](site/). It's a static site whose build step compiles this catalog into
HTML — add a plugin to `marketplace.json`, run `npm run build` in `site/`, and it
shows up on the site. See [`site/README.md`](site/README.md) for details.

## Adding a plugin

1. Add a folder for it to [`blixxurd/fidget-plugins`](https://github.com/blixxurd/fidget-plugins),
   `plugins/<plugin-name>/`, that meets that repo's folder contract (see its
   [`CLAUDE.md`](https://github.com/blixxurd/fidget-plugins/blob/main/CLAUDE.md)).
2. Push it to GitHub.
3. Add an entry to [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) with a
   `git-subdir` source pointing at that folder:
   ```json
   {
     "name": "<plugin-name>",
     "source": { "source": "git-subdir", "url": "blixxurd/fidget-plugins", "path": "plugins/<plugin-name>" },
     "description": "<one-line storefront>",
     "category": "Expertise",
     "tags": ["websites", "search"]
   }
   ```
   `category` says what kind of plugin it is: `Expertise` for a reference, `Tools` for anything
   that does work. `tags` say what it's for: one to three areas of work, from the list in
   [`site/tags.json`](site/tags.json). A tag names something a person would browse for, never a
   feature, a vendor, a file format or the plugin's own name. Add a tag to that list only when a
   plugin fits none of them and other plugins could share it. The site build fails on a tag
   that isn't listed. Both become filters on fidget.io. `keywords`, if you add them, are free
   search terms for Claude Code; the site doesn't show them.
   Keep the `name` the same as the `name` in that folder's `plugin.json` where you can. People
   install by the catalog `name`, but the plugin's commands are prefixed with its `plugin.json`
   name: `autonomous-developer` installs a plugin named `dev`, so its commands read `/dev:plan`.
   To rename an entry later, add the old name to the top-level `renames` map so existing
   installs follow it.
