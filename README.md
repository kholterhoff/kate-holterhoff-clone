# kateholterhoff.com

Personal site of Kate Holterhoff: writer, scholar, and RedMonk analyst. Built with Next.js and Tailwind CSS, deployed on Netlify.

## Develop

```bash
npm install
npm run dev
```

## Where things live

| What | File |
|---|---|
| Publications (feeds both `/writing` and `/cv`) | `src/content/writing.ts` |
| Book covers, descriptions, reviews and blurbs | `src/content/books.ts` (covers in `public/books/`) |
| CV appointments, education, courses | `src/content/cv.ts` |
| Podcast and speaking appearances outside The MonkCast | `src/content/podcasts.ts` (images in `public/speaking/`) |
| Site name, description, nav, newsletter settings | `src/lib/site.ts` |
| Social links | `src/lib/social-platforms.ts` |
| Colors and type | `src/app/globals.css`, `tailwind.config.ts` |

To add a publication, add an entry to `src/content/writing.ts`. Wrap text in `*asterisks*` for italics. Set `cv` to list it on the CV too.

## Live feeds

`src/lib/feeds.ts` reads two RSS feeds on the server and caches them for an hour:

- Kate's RedMonk blog, shown on `/writing` and the home page.
- The MonkCast, filtered to episodes that mention Kate, shown on `/speaking` and the home page.

If a feed is down, its section falls back to a link instead of breaking the page.

## Newsletter

The signup boxes use Buttondown. The form address lives in `newsletter` in `src/lib/site.ts`. Set `action` to an empty string to hide the boxes.
