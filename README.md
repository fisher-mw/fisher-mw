## Hello, I'm Fisher Munson-Warnken!
- I work on digital identity in fraud and cybersecurity, especially how AI agents are identified, and on scaling agentic commerce.
- Please feel free to reach out to me at fishermunsonwarnken@gmail.com for inquiries.

View www.fishermw.com to learn more.

### This repo
The site lives in `site/`. [Eleventy](https://www.11ty.dev/) builds it into `_site/`, and Netlify runs that build on every push (see `netlify.toml`). Every page shares one layout: `site/_includes/base.njk`.

- Preview locally: `npm install`, then `npm start` (opens http://localhost:8080)
- Build once: `npm run build`

### Writing a note
1. Copy `site/notes/_template.md` to a new file in `site/notes/`. The file name becomes the URL: `blonde.md` → `/notes/blonde/`.
2. Fill in the top section (`title`, `subject`, `media`, `date`, `summary`) and write the note below it in Markdown.
3. Pictures go in `site/assets/notes/`, written as `![description](/assets/notes/file.jpg)`.
4. Commit and push (or add the file on GitHub). Netlify publishes it, and `/notes` lists newest first.

### Recent reads and albums
Home shows a "Recently" shelf from `site/_data/recent.json`. It stays hidden while both lists are empty.

```json
{
  "books": [
    { "title": "Book title", "by": "Author", "cover": "/assets/recent/book.jpg", "note": "/notes/book/" }
  ],
  "albums": [
    { "title": "Album title", "by": "Artist", "cover": "/assets/recent/album.jpg", "link": "https://..." }
  ]
}
```

- `cover`: put the image in `site/assets/recent/` (or use a full image URL). Books show at 2:3, albums square.
- `note` (optional): your post about it; the cover links there and shows "My note".
- `link` (optional): an outside page instead, such as the album on a streaming service. Opens in a new tab.
- Order in the file is the order on the page, so put the newest first.

### Life (photos and videos)
`/life` shows everything listed in `site/_data/media.json`, top to bottom, in one column.

1. Put the file in `site/assets/media/` (photos: `.jpg`/`.webp`; videos: `.mp4`).
2. Add a line to `site/_data/media.json`, newest first:

```json
[
  { "src": "/assets/media/ski.jpg", "alt": "Skiing at Whistler in fresh snow", "caption": "Whistler, January", "width": 1600, "height": 2000 },
  { "kind": "video", "src": "/assets/media/climb.mp4", "poster": "/assets/media/climb.jpg", "alt": "Climbing a route at the gym" }
]
```

- `alt` describes the picture for people who can't see it (required).
- `caption` (optional) shows under it.
- `width`/`height` (optional, the file's pixel size) stop the page jumping while it loads.
- Videos play only when tapped; `poster` is the still shown before that.
- Keep photos under about 500 KB (export at around 1600px wide).
