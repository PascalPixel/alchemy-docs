# Contributing

Issues and pull requests are welcome. If something on
[alchemy.pascalpixel.com](https://alchemy.pascalpixel.com) is wrong, broken or
hard to follow,
[open an issue](https://github.com/PascalPixel/alchemy-docs/issues); if you know
the fix, send a PR.

First, find where the fix belongs. The pages are built from Alchemy itself, its
READMEs, its `docs/` folder and the comments in its C, so a wrong sentence, name
or explanation is fixed in [Alchemy](https://github.com/PascalPixel/alchemy),
following its guide to
[writing the docs](https://github.com/PascalPixel/alchemy/blob/main/CONTRIBUTING.md#documentation).
How the site works and looks is fixed here.

## Working on the site

The [README](README.md) covers building. Every build downloads the list of the
game's recordings first, so you need a network connection.

- `scripts/content.ts` writes `content/docs` from the Alchemy checkout on every
  build, and git ignores what it writes: change the generator, never the
  generated pages.
- The build ends with `scripts/links.ts`, which fails on a link to a page or
  heading that doesn't exist. When a page moves for good, add a redirect for its
  old address to `vercel.json`.
- Keep the app close to Fumadocs' template.

## Pictures and recordings

The game's recordings and screenshots live in the Vercel Blob store
`alchemy-renders`, not in git, and every picture shows the game itself, with no
text baked in. They are made with
[alchemy-devtools](https://github.com/PascalPixel/alchemy-devtools)' `render`
command; the ability casts are recorded over `render/backdrop.png`, a battle
background the size of the game's own:

```sh
alchemy-devtools render psynergy --all --backdrop ../alchemy-docs/render/backdrop.png --out ../renders/abilities
bun scripts/renders.ts publish ../renders/abilities abilities --prune
```

Publishing needs the store's token, so the maintainer publishes; if you've made
a recording the site should have, attach it to an issue. The top of
`scripts/renders.ts` explains its other commands.
