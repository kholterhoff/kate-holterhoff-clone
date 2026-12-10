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
| Talks and appearances RedMonk doesn't list | `src/content/podcasts.ts` (images in `public/speaking/`) |
| RedMonk videos and appearances (generated) | `src/content/redmonk-videos.json` |
| Citations of Kate's work ("Cited by" tab on /publications) | `src/content/citations.ts` |
| Site name, description, nav, newsletter settings | `src/lib/site.ts` |
| Social links | `src/lib/social-platforms.ts` |
| Colors and type | `src/app/globals.css`, `tailwind.config.ts` |

To add a publication, add an entry to `src/content/writing.ts`. Wrap text in `*asterisks*` for italics. Set `cv` to list it on the CV too.

## Live feeds

`src/lib/feeds.ts` reads two RSS feeds on the server and caches them for an hour:

- Kate's RedMonk blog, shown on `/publications` and the home page.
- The MonkCast, filtered to episodes that mention Kate, shown on `/speaking` and the home page.

If a feed is down, its section falls back to a link instead of breaking the page.

## Cited by

The "Cited by" tab under All writing lists work by other scholars that cites Kate. `src/content/citations.ts` merges three sources:

- `src/content/citations-scholar.json`: a snapshot of the "Cited by" lists on [Kate's Google Scholar profile](https://scholar.google.com/citations?user=4HNN1QgAAAAJ). Scholar blocks automated access, so this is collected by hand; the file notes when.
- `src/content/citations.json`: citations from [OpenAlex](https://openalex.org), which also supplies full author names and DOI links. Regenerate it with:

  ```bash
  node scripts/update-citations.mjs
  ```

- `manualCitations` in `src/content/citations.ts`: arXiv papers that cite Kate's RedMonk posts ([full-text search](https://search.arxiv.org/?query=Holterhoff); most hits there are other Holterhoffs), plus anything new on Scholar since the snapshot.

Kate's own papers, bibliography listings, and duplicates are left out.

## Public Speaking page

`/speaking` combines three sources:

- The MonkCast, read live from its feed, with covers from each episode's show-notes page.
- `src/content/redmonk-videos.json`: every video on [redmonk.com/video](https://redmonk.com/video/) Kate appears in (named in the abstract, or speaking in the transcript) (The Docs Are In, RedMonk Conversations, Quick Takes, and more), plus her guest spots from [RedMonk's appearances page](https://redmonk.com/blog/category/appearances/). Regenerate it with:

  ```bash
  node scripts/update-redmonk-videos.mjs
  ```

- `src/content/podcasts.ts`: talks and appearances RedMonk doesn't list. Add these by hand.

## Newsletter

The signup boxes use Buttondown. The form address lives in `newsletter` in `src/lib/site.ts`. Set `action` to an empty string to hide the boxes.
