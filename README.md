# Sujith's site

A static site built with Astro and Markdown. No trackers, accounts or comments.

**To add or change content, follow [UPDATING.md](UPDATING.md).** Templates are in `templates/`.

## Everyday commands

| Command | What it does |
|---|---|
| `npm install` | Sets up the project (first time only) |
| `npm run dev` | Live preview |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Shows the built site |
| `npm run check` | After a build: finds broken links and unsafe text |

## Settings

Name, links, quote and topics are in `src/site.config.ts`.

- **Add a topic:** add one line to `TOPICS`.
- **Hide drafts:** set `showDrafts` to `false`.

## Keep private things private

Create a file called `.private-words` with one word per line: employer, client and colleague names. `npm run check` then fails if any of them appear. Git ignores this file, so it stays on your computer.

The check is a safety net. Read each post yourself before you publish.
