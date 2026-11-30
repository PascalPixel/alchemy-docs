# Contributing

Issues and pull requests are welcome. If something on
[alchemy.pascalpixel.com](https://alchemy.pascalpixel.com) is wrong, broken or
hard to follow,
[open an issue](https://github.com/PascalPixel/alchemy-docs/issues); if you know
the fix, send a PR.

First, find where the fix belongs. The pages are built from Alchemy itself: its
READMEs, its `docs/` folder and the comments in its C. So a wrong sentence, name
or explanation is fixed in [Alchemy](https://github.com/PascalPixel/alchemy),
following its guide to
[writing the docs](https://github.com/PascalPixel/alchemy/blob/main/CONTRIBUTING.md#documentation),
and the site picks it up on its next build. How the site works and looks, its
search, sidebar, links, pictures and layout, is fixed here.

## Setting up

You need [Bun](https://bun.sh) and an Alchemy checkout beside this folder, or
set `ALCHEMY=/path/to/alchemy` to read one somewhere else. The first step of
every build also downloads the list of the game's recordings, so you need a
network connection.

```bash
bun install
bun run dev      # serve the site while you edit
bun run build    # write the site to out/ and check its links
```

## How a page gets here

1. `bun run content`, which both `dev` and `build` run first, downloads the list
   of recordings, builds the story index (below) and then writes the whole of
   `content/docs` from the Alchemy checkout (`scripts/content.ts`). The guide
   comes from Alchemy's Markdown, arranged by the links between its pages, and
   the reference from the games' C, read with tree-sitter; comments are read as
   clang-format leaves them (`scripts/comments.ts`). Git ignores everything it
   writes, so change the generator, never the generated pages.
2. `scripts/sidebar.ts` writes the sidebar's page tree once, rather than into
   every page.
3. The build ends with `scripts/links.ts`, which fails it when a link leads to a
   page or a heading that doesn't exist, so a page that moves or a heading
   that's renamed can't leave a dead link behind. When a page moves for good,
   add a redirect from its old address in `vercel.json`.
4. Vercel builds and publishes the site on every push here, and once a day at
   midnight UTC when Alchemy's main branch changed that day.

The app is Fumadocs' Next.js template, exported as a static site, with the
site's colours, logo, robots and sitemap; keep it close to the template. The
[README](README.md) lists the three places it differs so that the build fits a
machine of 4 cores and 8 GB.

## Pictures and recordings

The recordings and screenshots of the game live in the Vercel Blob store
`alchemy-renders`, not in git, and `vercel.json` routes their addresses to it.
Every picture shows the game itself, with no text baked in.

- The ability casts are recorded over `render/backdrop.png`, a 256x120 battle
  background, the size of the game's own backdrops, which the renderer loads in
  place of the battle's background so that the game draws, scrolls and blends it
  itself. From an Alchemy checkout with a built `out/tbs-en`, and
  [alchemy-devtools](https://github.com/PascalPixel/alchemy-devtools) built with
  `--features render` (it needs libmgba), run
  `alchemy-devtools render psynergy --all --backdrop ../alchemy-docs/render/backdrop.png --out ../renders/abilities`,
  then publish the folder with
  `bun scripts/renders.ts publish ../renders/abilities abilities --prune`, which
  uploads its `index.tsv` beside the pictures. The ROM never leaves the Alchemy
  checkout.
- `bun scripts/renders.ts publish FOLDER PREFIX` uploads a folder of recordings,
  and `bun scripts/renders.ts check out` compares a built site's pictures with
  what the store holds; the top of `scripts/renders.ts` explains each command.
- Publishing needs the store's token, so the maintainer publishes. If you've
  made a recording the site should have, attach it to an issue.

`bun scripts/story.ts` writes a story index of The Broken Seal, its places,
people and events, to `build/story` (or the folder you name) from an Alchemy
checkout, so that a page can name things from the game's own text instead of
guessing.
