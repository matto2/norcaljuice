# The Juice: norcaljuice.wiki

The website for *The Juice*, Northern California's surf magazine (Santa Cruz, 1994–2000).
Built with [Astro](https://astro.build). The output is plain HTML and CSS, with no JavaScript.

The full scanned issues live at [EOS Archive](https://www.archive.surf/magazines/the-juice).
This site links to them from every page.

## Run it locally

You need Node.js 22.23.4 or newer.

```sh
npm install      # first time only
npm start        # starts a local server at http://localhost:4321 (same as npm run dev)
```

Edit any file and the browser updates automatically. Press `Ctrl+C` to stop.

## Where things are

| File | What it is |
|---|---|
| `src/pages/index.astro` | The homepage |
| `src/pages/issues/index.astro` | The list of all issues |
| `src/pages/issues/[slug].astro` | The template for each issue page |
| `src/layouts/Base.astro` | The `<head>`, header and footer shared by every page |
| `src/styles/global.css` | The one stylesheet |
| `src/content/issues/` | One Markdown file per issue |
| `src/content.config.ts` | The fields each issue file must have |
| `public/` | Files copied to the site unchanged (favicon, cover images in `public/images/issues/`) |
| `public/archive/2002/index.html` | The "Old Site (2002)" page: the 2002 norcaljuice.com homepage with live surf/weather sources and a banner explaining what changed |
| `public/archive/2002/original/` | The untouched 2002 HTML and images, kept as the record copy. Don't edit these. |

## Add a new issue page

1. Copy one of the files in `src/content/issues/`, e.g. `february-1994.md`, to a new
   file named after the issue, e.g. `summer-1995.md`. The file name becomes the URL:
   `/issues/summer-1995/`.
2. Put the cover image at `public/images/issues/summer-1995.jpg`. About 900px wide works well.
3. Fill in the frontmatter at the top:
   ```yaml
   ---
   volume: 2
   issue: 3
   period: "Summer"            # month or season, as printed on the cover
   year: 1995
   pages: 24                   # optional
   editor: "Eric Mitchell"     # optional
   publisher: "OM Productions" # optional
   cover: "/images/issues/summer-1995.jpg"
   coverAlt: "Cover of The Juice, Summer 1995: describe the photo"
   coverLines:                 # headlines printed on the cover (optional)
     - "Pro-File: Someone"
   archiveUrl: "https://www.archive.surf/magazines/the-juice/the-juice-summer-1995"
   ---
   ```
4. Optional: write notes about the issue below the second `---` in normal Markdown.
   They appear on the issue page.

The issue then shows up on the homepage and the Issues page automatically, sorted by
volume and issue number. If a field is missing or has the wrong type, `npm run build`
stops and tells you which file to fix.

## Build and deploy

```sh
npm run build     # builds the site into dist/
npm run preview   # optional: serve dist/ locally to check it
```

The site is hosted on Netlify, which deploys from GitHub. Pushing to `main` builds and
publishes the site automatically. Netlify reads its settings from `netlify.toml`:
build command `npm run build`, publish folder `dist`.
