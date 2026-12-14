# 🌋 Alchemy Docs

The documentation site for [Alchemy](https://github.com/PascalPixel/alchemy),
[alchemy.pascalpixel.com](https://alchemy.pascalpixel.com), built with
[Fumadocs](https://fumadocs.dev) on [Next.js](https://nextjs.org). Its pages are
written from Alchemy's own READMEs and the comments in its C, and its recordings
of the game are kept in a Vercel Blob store.

![The Interface page: Isaac talks to Garet's sister in Vale above the page's map of what each button opens, beside the guide's sidebar](.github/screenshot.png)

## Build

With [Bun](https://bun.sh), and Alchemy checked out beside this folder (or set
`ALCHEMY=/path/to/alchemy`):

```bash
bun install
bun run build    # the site, in out/
bun run dev      # serve it while you edit
```

Vercel publishes the site on every push here, built from Alchemy's main branch
as it is then. To pick up a change in Alchemy alone, redeploy it in Vercel.

The app is Fumadocs' Next.js template, exported as a static site, with the docs
at the site's root. So that it builds on 4 cores and 8 GB, each page is compiled
as it's written (`source.config.ts`, `patches/`, `next.config.mjs`), the sidebar
is written once (`scripts/sidebar.ts`), and search loads one file of the pages'
text (`src/app/search.json`).

## Credits

The site documents Alchemy, whose
[acknowledgements](https://github.com/PascalPixel/alchemy#acknowledgements) name
the work it builds on.
