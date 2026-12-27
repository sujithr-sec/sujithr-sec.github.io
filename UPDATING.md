# How to update the site

You can do everything on github.com, with nothing installed.

## Where things are

| To change | Edit | Template |
|---|---|---|
| A post | a file in `src/content/posts/` | `templates/post.md` |
| Everything on About: books, problems, expertise, certifications, courses, awards | `src/content/about.md` | `templates/about-entries.md` |
| Name, quote, links, topics | `src/site.config.ts` | the comments in the file |

## Add a book, problem, certification or award

1. On GitHub, open `src/content/about.md` and press the pencil icon.
2. Copy the matching line from `templates/about-entries.md`, paste it under the right heading, and fill it in.
3. Press **Commit changes**. The site updates by itself in a minute or two.

## Add a post

1. Open [templates/post.md](templates/post.md), press **Copy raw file**.
2. [Create a new file in the posts folder](https://github.com/sujithr-sec/sujithr-sec.github.io/new/main/src/content/posts).
3. Name it with small letters and dashes, ending in `.md`, for example `how-stars-form.md`. This becomes the web address.
4. Paste the template. Fill in the top part (table below), then replace every line marked `REPLACE` and delete any you don't need.
5. Press **Commit changes**. The post is live in a minute or two.

Leave `templates/post.md` itself as it is, so it is ready for the next post.

| Field | What to write |
|---|---|
| `title` | The title, in quotes: `"How stars form"` |
| `summary` | One line in quotes, up to 140 characters |
| `topic` | `Hacking`, `Space`, `Physics`, `Computing` or `Books` |
| `path` | Sub-topic and series, such as `[Atoms, Electrons]`. Leave `[]` if there is none |
| `date` | Year-month-day: `2027-01-15` |
| `draft` | `false` to publish normally, `true` to show a Draft label |

Add these lines only when you need them:

| Line | When |
|---|---|
| `ownLab: true` | Every Hacking post. It confirms the post covers only your own lab or legal practice platforms |
| `order: 2` | The post is part of a series: its place in that series |
| `updated: 2027-02-01` | You changed the post later |

Home always shows the five newest posts. If you forget a `REPLACE` line or a required field, nothing is published and the old site stays up.

## Check that it published

Every change saved to `main` is published automatically. To follow it, open the **Actions** tab: a green tick means it is live.

A red cross means nothing was published and the old site is still up. Open the run to read the message. It is usually a missing field at the top of a post, or a `REPLACE` line left in.

## Or work on your computer

```
git pull
npm run new post "My title"
npm run dev
npm run build
npm run check
git add -A
git commit -m "Add a post"
git push
```

`npm run new` makes the file for you, `npm run dev` shows a live preview, and `npm run check` finds broken links and unsafe text. After `git push`, the site publishes itself.

## Before every change

The site is public, and so is its history: deleting something later does not remove it from old versions.

- No employer, client or colleague names.
- No internal systems, addresses, findings or incidents.
- No passwords, keys, phone numbers or home address.
