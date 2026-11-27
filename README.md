# fidget

Expert knowledge for [Claude Code](https://code.claude.com/docs/en/plugins), and the tools to use it.

This repo is the **marketplace catalog** — it doesn't contain the plugins themselves. Each
plugin lives in its own repo (or a folder of one) and is listed here by its source. The
catalog is just the index; installing a plugin pulls it from that repo.

## Use it

```
/plugin marketplace add https://fidget.io/marketplace.json
/plugin install agent-harness@fidget
```

## Plugins

**Expertise** — cited, fact-checked references that give Claude Code a specialist's knowledge.

| Plugin | Source repo | What it gives you |
|---|---|---|
| `agent-harness` | [`blixxurd/context-agent-harnesses`](https://github.com/blixxurd/context-agent-harnesses) | Building agent harnesses: the agentic loop, tool design, context and memory, permissions and sandboxing, subagents, resilience, observability, and evals. |
| `technical-seo` | [`blixxurd/technical-seo-best-practices`](https://github.com/blixxurd/technical-seo-best-practices) | Technical SEO: crawling and indexing, rendering and Core Web Vitals, site architecture, structured data, migrations and hreflang, and Search Console diagnostics. |
| `web-accessibility` | [`blixxurd/web-accessibility-best-practices`](https://github.com/blixxurd/web-accessibility-best-practices) | Building to WCAG 2.2 AA: conformance and the law, semantic HTML, ARIA, keyboard and focus, forms, contrast and motion, media, and testing. |
| `ai-search` | [`blixxurd/ai-search-best-practices`](https://github.com/blixxurd/ai-search-best-practices) | How AI crawlers, AI search features and assistants find and cite a site, and how to control that. |

**Tools** — put the expertise to work, or make more of it.

| Plugin | Source repo | What it gives you |
|---|---|---|
| `autonomous-developer` | [`blixxurd/dev-suite`](https://github.com/blixxurd/dev-suite) (`plugin/`) | Plans, builds and ships new projects: a gameplan and one approval, then a walking skeleton, proven commits, an independent review and a written report. |
| `context-skill-builder` | [`blixxurd/context-skill-builder`](https://github.com/blixxurd/context-skill-builder) | Researches a field, has three skeptics fact-check every claim, and packages the survivors as a new reference plugin. |

## Website

The public marketplace site (deployed to [fidget.io](https://fidget.io)) lives in
[`site/`](site/). It's a static site whose build step compiles this catalog into
HTML — add a plugin to `marketplace.json`, run `npm run build` in `site/`, and it
shows up on the site. See [`site/README.md`](site/README.md) for details.

## Adding a plugin

1. Create a repo with a `.claude-plugin/plugin.json` and one or more `skills/<name>/SKILL.md`.
2. Push it to GitHub.
3. Add an entry to [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json):
   ```json
   {
     "name": "<plugin-name>",
     "source": { "source": "github", "repo": "<owner>/<repo>" },
     "description": "<one-line storefront>",
     "category": "Expertise"
   }
   ```
   `category` is `Expertise` for a reference and `Tools` for anything that does work; each
   value becomes a filter chip on fidget.io.
   Keep the `name` the same as the `name` in that repo's `plugin.json` where you can. People
   install by the catalog `name`, but the plugin's commands are prefixed with its `plugin.json`
   name: `autonomous-developer` installs a plugin named `dev`, so its commands read `/dev:plan`.
   To rename an entry later, add the old name to the top-level `renames` map so existing
   installs follow it.
