import Link from 'fumadocs-core/link';
import { CodeBlock, Pre } from 'fumadocs-ui/components/codeblock';
import { File, Files, Folder } from 'fumadocs-ui/components/files';
import { BookA, BookOpen, Braces, MapPin, Music, Terminal } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface HomeRender {
  src: string;
  width: number;
  height: number;
}

export interface HomeRenders {
  tbsTitle: HomeRender;
  tlaTitle: HomeRender;
  engineTick: HomeRender;
  fieldLayers: HomeRender;
  assetsCredits: HomeRender;
  battleCameraOrbit: HomeRender;
  battleUnleash: HomeRender;
  worldMapTilt: HomeRender;
  windowsZoom: HomeRender;
  tlaForge: HomeRender;
  fieldPsynergy: HomeRender;
  debugMapSelect: HomeRender;
  tlaZagan: HomeRender;
  djinnStandby: HomeRender;
  placeSolSanctum: HomeRender;
  placeVenusAerie: HomeRender;
  placeCrossbone: HomeRender;
  placeLemuria: HomeRender;
  placeAirsRock: HomeRender;
  placeMarsAerie: HomeRender;
  srcBattleAbility: HomeRender;
  srcEnemyAi: HomeRender;
  srcGameClasses: HomeRender;
  srcWorldMap: HomeRender;
  srcEffectCanvas: HomeRender;
  srcSound: HomeRender;
}

interface FeatureEntry {
  href: string;
  title: string;
  tag: string;
  description: string;
  renderKey: keyof HomeRenders;
  alt: string;
  contain?: boolean;
  eager?: boolean;
  monoTitle?: boolean;
}

const GAMES: FeatureEntry[] = [
  {
    href: '/tbs',
    title: 'Golden Sun: The Broken Seal',
    tag: '2001 · 8 MB · 201 scenes · 6 languages',
    description:
      'The 2001 original, from the storm in Vale to Venus Lighthouse. Start here to see Camelot’s core architecture at its clearest.',
    renderKey: 'tbsTitle',
    alt: 'Title screen of Golden Sun: The Broken Seal with the golden sun rising over Mt. Aleph',
    eager: true,
  },
  {
    href: '/tla',
    title: 'Golden Sun: The Lost Age',
    tag: '2002 · 16 MB · 325 scenes · 6 languages',
    description:
      'The 2002 sequel on the same code, expanding to an eight-member party, 3D summons, the Lemurian Ship, and Sunshine’s Forge.',
    renderKey: 'tlaTitle',
    alt: 'Title opening of Golden Sun: The Lost Age dropping through clouds onto Venus Lighthouse as a gull crosses the valley and revealing the full logo',
    eager: true,
  },
];

const ENTRIES: FeatureEntry[] = [
  {
    href: '/tbs/engine',
    title: 'How the game ticks',
    tag: 'The system library',
    description: 'One blocking tick call and the main routine’s engines keep cutscenes, battles, and menus reading as plain C.',
    renderKey: 'engineTick',
    alt: 'Isaac waiting on a town conversation while animations keep running behind the scenes',
  },
  {
    href: '/tbs/world',
    title: 'Towns, maps, and stacked layers',
    tag: 'World, Scenes & Maps',
    description: 'Four flat 2D hardware tile layers sorted by height let characters walk behind roofs and under bridges.',
    renderKey: 'fieldLayers',
    alt: 'Exploded 3D view of Game Boy Advance background layers and sprites forming a town',
    contain: true,
  },
  {
    href: '/tbs/assets',
    title: 'Graphics, palettes, and MIDI audio',
    tag: 'Graphics & Sound',
    description: 'Indexed PNGs, shared tilesets, hardware palette fades, and MusicPlayer2000 MIDI tracks.',
    renderKey: 'assetsCredits',
    alt: 'Ending credits scenes crossfading with hardware palette blends in Golden Sun',
  },
  {
    href: '/tbs/battle',
    title: 'Swinging 3D battle camera',
    tag: 'Battle & Effects',
    description: 'Fixed-point math projects heroes, monsters, and spells onto scaled 2D sprites and a zoomed backdrop.',
    renderKey: 'battleCameraOrbit',
    alt: 'Camelot’s 3D battle camera orbiting 360 degrees around heroes and monsters on the Game Boy Advance',
  },
  {
    href: '/tbs/battle/battle_effect',
    title: 'Summons and battle effects',
    tag: 'Battle Effects',
    description: 'How weapon unleashes, brightness canvases, screen shakes, and summons play out frame by frame.',
    renderKey: 'battleUnleash',
    alt: 'A weapon unleash playing out in a Golden Sun battle',
  },
  {
    href: '/tla/world',
    title: 'Tilted perspective World Map',
    tag: 'The Lost Age · World',
    description: 'Per-scanline affine interrupts bend a flat continent and the open ocean into a curving horizon.',
    renderKey: 'worldMapTilt',
    alt: 'The Lost Age World Map tilting live between flat 2D overhead and per-scanline horizon perspective',
  },
  {
    href: '/tbs/ui/window',
    title: 'Animated windows and compressed text',
    tag: 'Dialogue & UI',
    description: 'Zooming dialogue boxes, voice blips, Huffman-compressed scripts, and grammar rules across six languages.',
    renderKey: 'windowsZoom',
    alt: 'Dialogue windows zooming open in Golden Sun',
  },
  {
    href: '/tla/ui/shop',
    title: 'Shops, sanctums, and Sunshine’s Forge',
    tag: 'The Lost Age · Shops',
    description: 'Artifact restocking, inns, sanctum revivals, and forging rare materials into equipment in Yallam.',
    renderKey: 'tlaForge',
    alt: 'Sunshine forging an item in Yallam in Golden Sun: The Lost Age',
  },
  {
    href: '/tbs/world/field',
    title: 'Field Psynergy and puzzles',
    tag: 'Field Engine',
    description: 'Moving pillars, climbing ladders, casting field Psynergy, and height-based collision across every map.',
    renderKey: 'fieldPsynergy',
    alt: 'Isaac using Move Psynergy to push a stone pillar in Golden Sun',
  },
  {
    href: '/tbs/debug/debug',
    title: 'Camelot’s hidden debug rooms',
    tag: 'Debug Mode',
    description: 'Hidden scene selectors, flag editors, sound tests, and developer test rooms preserved on retail cartridges.',
    renderKey: 'debugMapSelect',
    alt: 'Camelot’s hidden map select debug menu in Golden Sun',
  },
  {
    href: '/tla/sequel',
    title: 'How The Lost Age evolved',
    tag: 'Sequel Comparison',
    description: 'A code-level comparison of everything the 16 MB sequel changed, scaled up, and carried over.',
    renderKey: 'tlaZagan',
    alt: 'The multi-element summon Zagan in Golden Sun: The Lost Age',
  },
  {
    href: '/tbs/rpg-data',
    title: 'Djinn, classes, and RPG rules',
    tag: 'RPG Data & Rules',
    description: 'Unified fighter structs, from-scratch stat recalculation, Djinn class tables, and 4,096 story flags.',
    renderKey: 'djinnStandby',
    alt: 'Setting a Djinni to Standby in Golden Sun’s party menu',
  },
];

const LOCATIONS: FeatureEntry[] = [
  {
    href: '/tbs/places/sol-sanctum-elemental-star-room',
    title: 'Sol Sanctum Elemental Star Room',
    tag: 'The Broken Seal · Sol Sanctum',
    description:
      'The four Elemental Star statues, rising stepping-stone pillars, and the ambush that sets both games in motion.',
    renderKey: 'placeSolSanctum',
    alt: 'Isaac hopping across stepping pillars inside Sol Sanctum’s Elemental Star Room',
  },
  {
    href: '/tbs/places/venus-lighthouse-aerie',
    title: 'Venus Lighthouse Aerie',
    tag: 'The Broken Seal · Climax',
    description:
      'Bobbing floating platforms, the Shaman’s Rod standoff, and the chained scripts running the first game’s finale.',
    renderKey: 'placeVenusAerie',
    alt: 'The golden beacon beam rising from Venus Lighthouse Aerie',
  },
  {
    href: '/tbs/places/crossbone-isle',
    title: 'Crossbone Isle',
    tag: 'The Broken Seal · Optional',
    description: 'The hidden island off the Tolbi-bound ship, its Growth vines, waterfall Nut, and the cave beneath.',
    renderKey: 'placeCrossbone',
    alt: 'Casting Whirlwind to blow ivy away from the cave entrance on Crossbone Isle',
  },
  {
    href: '/tla/places/lemuria',
    title: 'Lemuria',
    tag: 'The Lost Age · Ancient City',
    description:
      'The hidden city beyond the Sea of Time, King Hydros’s palace, the Spring of Lemuria, and Lunpa’s tower.',
    renderKey: 'placeLemuria',
    alt: 'Tossing a Lucky Medal into the shimmering Spring of Lemuria',
  },
  {
    href: '/tla/places/airs-rock-entrance',
    title: 'Air’s Rock',
    tag: 'The Lost Age · Dungeon',
    description:
      'The purple monolith south of Yampi Desert, Wind Stones, whirlwind statues, and the climb to the Reveal tablet.',
    renderKey: 'placeAirsRock',
    alt: 'Riding a whirlwind statue’s updraft up the purple cliffs of Air’s Rock',
  },
  {
    href: '/tla/places/mars-lighthouse-aerie',
    title: 'Mars Lighthouse Aerie',
    tag: 'The Lost Age · Finale',
    description: 'The stormy summit of the final lighthouse, facing the Doom Dragon, and lighting the last beacon.',
    renderKey: 'placeMarsAerie',
    alt: 'Snow blowing across the summit aerie atop Mars Lighthouse in Golden Sun: The Lost Age',
  },
];

const SOURCE_ENTRIES: FeatureEntry[] = [
  {
    href: '/tbs/source/src/battle/battle_ability-c',
    title: 'battle_ability.c',
    tag: 'TBS Source · Combat Math',
    description:
      'Exact damage, healing, elemental power and resistance math, status turn counts, and the Djinn bonus roll.',
    renderKey: 'srcBattleAbility',
    alt: 'A critical hit landing in a Golden Sun battle',
    monoTitle: true,
  },
  {
    href: '/tbs/source/src/battle/battle_enemy_ai-c',
    title: 'battle_enemy_ai.c',
    tag: 'TBS Source · Battle AI',
    description:
      'How every enemy picks among its eight actions by strategy, falling back to defend after 16 failed choices.',
    renderKey: 'srcEnemyAi',
    alt: 'A scripted boss battle under the Venus Lighthouse storm in Golden Sun',
    monoTitle: true,
  },
  {
    href: '/tbs/source/src/game/game_classes-c',
    title: 'game_classes.c',
    tag: 'TBS Source · RPG Logic',
    description:
      'Counts element levels in tenths from set Djinn to choose each character’s class series, stat multipliers, and Psynergy.',
    renderKey: 'srcGameClasses',
    alt: 'Inspecting character class, elemental levels, and stats in the party summary screen',
    monoTitle: true,
  },
  {
    href: '/tbs/source/src/field/field_world_map-c',
    title: 'field_world_map.c',
    tag: 'TBS Source · World Map',
    description:
      'The 16×16 wrapping metatile grid, per-scanline perspective view, and the frozen BG1 backdrop held behind menus.',
    renderKey: 'srcWorldMap',
    alt: 'Zooming into the tilted World Map in Golden Sun',
    monoTitle: true,
  },
  {
    href: '/tla/source/src/battle_effect/battle_effect_canvas-c',
    title: 'battle_effect_canvas.c',
    tag: 'TLA Source · Battle Effects',
    description:
      'The 128×128 brightness canvas, VBlank transfer and trail decay, background darkening, Eclipse, and the Doom Dragon.',
    renderKey: 'srcEffectCanvas',
    alt: 'Jenna casting Fire with fading additive trails in Golden Sun: The Lost Age',
    monoTitle: true,
  },
  {
    href: '/tbs/source/src/sound/sound-c',
    title: 'sound.c',
    tag: 'TBS Source · Audio',
    description:
      'Music and SFX dispatch, volume and tempo ramps, resuming tracks after a jingle, and an uncalled sound test.',
    renderKey: 'srcSound',
    alt: 'Staying at an inn while the rest fanfare pauses and resumes town music',
    monoTitle: true,
  },
];

const inlineLink = 'font-medium text-fd-primary underline underline-offset-4 hover:opacity-80';

function ArchiveCard({ entry, img }: { entry: FeatureEntry; img: HomeRender }) {
  return (
    <Link
      href={entry.href}
      className="group flex flex-col overflow-hidden rounded-xl border bg-fd-card text-fd-card-foreground no-underline transition-colors hover:border-fd-primary/50 hover:bg-fd-accent/50"
    >
      <div
        className={cn(
          'aspect-[3/2] w-full overflow-hidden border-b',
          entry.contain ? 'bg-[#0c0907]' : 'bg-fd-muted',
        )}
      >
        <img
          src={img.src}
          width={img.width}
          height={img.height}
          alt={entry.alt}
          loading={entry.eager ? 'eager' : 'lazy'}
          className={cn(
            'block h-full w-full [image-rendering:pixelated]',
            entry.contain ? 'object-contain' : 'object-cover',
          )}
          style={{ filter: 'url(#alchemy-lit)' }}
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-xs font-medium text-fd-primary">{entry.tag}</span>
        <h3
          className={cn(
            'm-0 text-base font-semibold tracking-tight text-fd-card-foreground group-hover:text-fd-primary',
            entry.monoTitle && 'font-mono text-[15px]',
          )}
        >
          {entry.title}
        </h3>
        <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">{entry.description}</p>
      </div>
    </Link>
  );
}

export function HomePage({ renders }: { renders: HomeRenders }) {
  return (
    <div className="not-prose flex flex-col gap-14 pb-14">
      {/* Spacious opening + both game cards in the same card layout */}
      <header className="flex flex-col gap-8 pt-2">
        <div className="flex flex-col gap-4">
          <h1 className="m-0 text-4xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
            The Alchemy Project
          </h1>
          <p className="m-0 max-w-3xl text-lg leading-relaxed text-fd-muted-foreground">
            A study of <strong className="font-medium text-fd-foreground">Golden Sun</strong> (2001) and{' '}
            <strong className="font-medium text-fd-foreground">Golden Sun: The Lost Age</strong> (2002) for Nintendo’s
            Game Boy Advance, written from their reconstructed source code. The source is a clean-room matching
            decompilation, reconstructed with LLMs from the retail cartridges alone, for study and preservation.
          </p>
          <p className="m-0 max-w-3xl text-base leading-relaxed text-fd-muted-foreground">
            Camelot’s original source code was never released. With readable C and assets reconstructed from all
            twelve regional cartridges, every page here explains how both games work from facts in the code, not from
            playtesting, illustrated with recordings of every town, room, cutscene, battle, and ability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => (
            <ArchiveCard key={game.href} entry={game} img={renders[game.renderKey]} />
          ))}
        </div>
      </header>

      {/* Guide */}
      <section className="flex flex-col gap-5 border-t pt-10">
        <div className="flex flex-col gap-1.5">
          <h2 className="m-0 flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-fd-foreground">
            <BookOpen className="size-5 shrink-0 text-fd-primary" aria-hidden="true" />
            Guide
          </h2>
          <p className="m-0 max-w-3xl text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
            How both games work under the hood, division by division. Start in{' '}
            <Link href="/tbs" className={inlineLink}>
              The Broken Seal
            </Link>{' '}
            or{' '}
            <Link href="/tla" className={inlineLink}>
              The Lost Age
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ENTRIES.map((entry) => (
            <ArchiveCard key={entry.href} entry={entry} img={renders[entry.renderKey]} />
          ))}
        </div>
      </section>

      {/* Places */}
      <section className="flex flex-col gap-5 border-t pt-10">
        <div className="flex flex-col gap-1.5">
          <h2 className="m-0 flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-fd-foreground">
            <MapPin className="size-5 shrink-0 text-fd-primary" aria-hidden="true" />
            Places
          </h2>
          <p className="m-0 max-w-3xl text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
            Rendered maps, story flags, and recorded cutscenes for every playable room. Browse the full atlas for{' '}
            <Link href="/tbs/places" className={inlineLink}>
              The Broken Seal
            </Link>{' '}
            or{' '}
            <Link href="/tla/places" className={inlineLink}>
              The Lost Age
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((entry) => (
            <ArchiveCard key={entry.href} entry={entry} img={renders[entry.renderKey]} />
          ))}
        </div>
      </section>

      {/* Source */}
      <section className="flex flex-col gap-5 border-t pt-10">
        <div className="flex flex-col gap-1.5">
          <h2 className="m-0 flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-fd-foreground">
            <Braces className="size-5 shrink-0 text-fd-primary" aria-hidden="true" />
            Source
          </h2>
          <p className="m-0 max-w-3xl text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
            Every function, struct, macro, and table cross-linked from the decompiled code. Browse every file in{' '}
            <Link href="/tbs/source" className={inlineLink}>
              The Broken Seal
            </Link>{' '}
            or{' '}
            <Link href="/tla/source" className={inlineLink}>
              The Lost Age
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOURCE_ENTRIES.map((entry) => (
            <ArchiveCard key={entry.href} entry={entry} img={renders[entry.renderKey]} />
          ))}
        </div>
      </section>

      {/* Compact local build footer */}
      <section className="flex flex-col gap-5 border-t pt-10">
        <div className="flex flex-col gap-1.5">
          <h2 className="m-0 flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-fd-foreground">
            <Terminal className="size-5 shrink-0 text-fd-primary" aria-hidden="true" />
            Verify the source
          </h2>
          <p className="m-0 max-w-3xl text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
            Building the source checks it. Every C file, indexed PNG, MIDI track, WAV sample, and{' '}
            <code className="text-xs">.po</code> dialogue catalog has to come out identical to the original cartridge,
            compared by checksum, in each of the twelve editions across Japanese, English, German, Spanish, French,
            and Italian. No original game ROMs are distributed in the repository.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start">
          <div className="flex flex-col gap-3">
            <CodeBlock title="Terminal" icon={<Terminal className="size-3.5" />} className="my-0">
              <Pre className="px-4 font-mono text-[13px] text-fd-foreground">
                <code>
                  {'git clone https://github.com/PascalPixel/alchemy\n'}
                  {'git clone https://github.com/PascalPixel/alchemy-gcc\n'}
                  {'make -C alchemy-gcc install\n'}
                  {'cd alchemy\n'}
                  {'make'}
                </code>
              </Pre>
            </CodeBlock>
            <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">
              See the{' '}
              <a
                href="https://github.com/PascalPixel/alchemy#build"
                target="_blank"
                rel="noreferrer noopener"
                className={inlineLink}
              >
                build guide on GitHub
              </a>{' '}
              for macOS, Linux, and Windows prerequisites, or browse the{' '}
              <Link href="/tbs/source" className={inlineLink}>
                C reference
              </Link>
              ,{' '}
              <Link href="/tbs/glossary" className={inlineLink}>
                glossary
              </Link>
              , and{' '}
              <a
                href="https://github.com/PascalPixel/alchemy/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noreferrer noopener"
                className={inlineLink}
              >
                contributing guide
              </a>
              .
            </p>
          </div>

          <Files>
            <Folder name="games" defaultOpen>
              <Folder name="tbs (The Broken Seal)" defaultOpen>
                <Folder name="src" defaultOpen>
                  <File name="system/ (boot, ticks, memory, saves)" />
                  <File name="field/ (walking, Psynergy, World Map)" />
                  <File name="battle/ (turns, AI, effects, summons)" />
                  <File name="scene/ (201 towns, dungeons & cutscenes)" />
                  <File name="graphics/ (~2,100 editable PNGs)" />
                </Folder>
                <File name="sound/ (MIDI music & WAV samples)" icon={<Music />} />
                <File name="text/ (6 language .po files)" icon={<BookA />} />
              </Folder>
              <Folder name="tla (The Lost Age)">
                <File name="src/ (325 scenes, 3D summons, Lemurian Ship)" />
                <File name="sound/ (sequel MIDI tracks & WAV samples)" icon={<Music />} />
                <File name="text/ (6 language .po files)" icon={<BookA />} />
              </Folder>
              <Folder name="common">
                <File name="sdk/ (reconstructed flash & audio routines)" />
              </Folder>
            </Folder>
          </Files>
        </div>
      </section>
    </div>
  );
}
