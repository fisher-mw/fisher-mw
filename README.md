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
