# How to update the site

You can do everything on github.com, with nothing installed.

## Where things are

| To change | Edit | Template |
|---|---|---|
| A post | a file in `src/content/posts/` | `templates/post.md` |
| Everything on About: books, problems, skills, certifications, courses, awards | `src/content/about.md` | `templates/about-entries.md` |
| Name, quote, links, topics | `src/site.config.ts` | the comments in the file |

## Add a book, problem, certification or award

1. On GitHub, open `src/content/about.md` and press the pencil icon.
2. Copy the matching line from `templates/about-entries.md`, paste it under the right heading, and fill it in.
3. Press **Commit changes**, then publish (below).

## Add a post

1. Open `templates/post.md` and copy all of it.
2. Go to `src/content/posts/` and press **Add file > Create new file**.
3. Name it with small letters and dashes, ending in `.md`, for example `how-stars-form.md`. This becomes the web address.
4. Paste the template. Change `TITLE` and `DATE` (for example `2027-01-15`), then write your post.
5. Set `draft: false` when it is ready. Hacking posts also need the line `ownLab: true`.
6. Press **Commit changes**, then publish.

Home always shows the five newest posts.

## Publish

1. Open the **Actions** tab, choose **Deploy site**, then **Run workflow**.
2. Wait for the green tick, then reload the site.

A red cross means nothing was published and the old site is still up. Open the run to read the message. It is usually a missing field at the top of a post.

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

`npm run new` makes the file for you, `npm run dev` shows a live preview, and `npm run check` finds broken links and unsafe text. After `git push`, publish as above.

## Before every publish

The site is public, and so is its history: deleting something later does not remove it from old versions.

- No employer, client or colleague names.
- No internal systems, addresses, findings or incidents.
- No passwords, keys, phone numbers or home address.
