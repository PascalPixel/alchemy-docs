import Link from 'fumadocs-core/link';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Callout } from 'fumadocs-ui/components/callout';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { CodeBlock, Pre } from 'fumadocs-ui/components/codeblock';
import { File, Files, Folder } from 'fumadocs-ui/components/files';
import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import {
  Anchor,
  AppWindow,
  Archive,
  ArrowRight,
  BookA,
  Braces,
  Cpu,
  FileCode,
  GitCompare,
  Map as MapIcon,
  MapPin,
  Music,
  Palette,
  Scale,
  Sparkles,
  Sun,
  Swords,
  Terminal,
  Wrench,
} from 'lucide-react';
import { cn } from '@/lib/cn';

export interface HomeRender {
  src: string;
  width: number;
  height: number;
}

export interface HomeRenders {
  tbsTitle: HomeRender;
  tlaTitle: HomeRender;
  fieldLayers: HomeRender;
  battleLayers: HomeRender;
  worldMapLayers: HomeRender;
  tbsBattle: HomeRender;
  tlaBattle: HomeRender;
}

const STATS = [
  { value: '2', label: 'Complete GBA RPGs', detail: 'The 2001 original and its 2002 sequel' },
  { value: '12', label: 'Retail editions verified', detail: 'Japanese, English, German, Spanish, French, Italian' },
  { value: '100%', label: 'Byte-for-byte match', detail: 'Compiles back into the original cartridge checksums' },
  { value: '526', label: 'Playable scenes mapped', detail: 'Every town, interior, dungeon, and cutscene documented' },
];

const DIVISIONS = [
  {
    slug: 'engine',
    icon: Cpu,
    title: 'Engine & Runtime',
    tbs: 'Power-on boot, cold-start modes, blocking ticks, scene overlays, and flash saving.',
    tla: 'Five gameplay modes, compressed scene overlays, 24 event slots, and 12 KB atomic saves.',
  },
  {
    slug: 'rpg-data',
    icon: Scale,
    title: 'RPG Data & Rules',
    tbs: 'Items, Psynergy, enemies, classes, 28 Djinn, stat math, and 4,096 story flags.',
    tla: 'Eight-member party rules, 72 named Djinn, item-unlocked classes, and multi-element summons.',
  },
  {
    slug: 'world',
    icon: MapIcon,
    title: 'World, Scenes & Maps',
    tbs: 'Walking, collision, town scripts, field Psynergy, and the tilted perspective World Map.',
    tla: 'Carrier platforms, 12 new field Psynergies, the Lemurian Ship, and Contigo minigames.',
  },
  {
    slug: 'battle',
    icon: Swords,
    title: 'Battle & Effects',
    tbs: '380 formations, turn order, enemy AI, swinging cameras, and elemental summons.',
    tla: '660 formations, reserve party switching, and 29 summons with software-rendered 3D models.',
  },
  {
    slug: 'ui',
    icon: AppWindow,
    title: 'Dialogue, Menus & Shops',
    tbs: 'Animated windows, Huffman-compressed dialogue, field menus, shops, sanctums, and inns.',
    tla: 'Context-Huffman dialogue, eight-member paginated menus, General Stores, and Sunshine’s Forge.',
  },
  {
    slug: 'assets',
    icon: Palette,
    title: 'Graphics & Sound',
    tbs: 'Indexed GBA palettes, 5-direction sprites, shared tilesets, and the custom audio mixer.',
    tla: '3D summon textures, sequel soundtrack, expanded sprite sets, and the upgraded mixer.',
  },
  {
    slug: 'modding',
    icon: Wrench,
    title: 'Debugging & Modding',
    tbs: 'Practical recipes for editing items, text, maps, and music, plus Camelot’s hidden debug rooms.',
    tla: 'Step-by-step modding recipes, forge tables, boot shortcuts, and hidden developer test rooms.',
  },
] as const;

function RenderFigure({
  render,
  alt,
  caption,
  eager = false,
  maxWidth,
  fill = false,
}: {
  render: HomeRender;
  alt: string;
  caption?: string;
  eager?: boolean;
  maxWidth?: number;
  fill?: boolean;
}) {
  return (
    <figure className={cn('m-0 flex flex-col items-center', fill && 'w-full [&_span]:w-full')}>
      <ImageZoom
        src={render.src}
        width={render.width}
        height={render.height}
        alt={alt}
        caption={alt}
        loading={eager ? 'eager' : 'lazy'}
        className="render block h-auto w-full"
        style={maxWidth ? { maxWidth } : undefined}
        zoomInProps={{ className: 'render' }}
      />
      {caption ? (
        <figcaption className="mt-2.5 text-center text-xs leading-relaxed text-fd-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function GameExplorerTab({
  game,
  year,
  romSize,
  summary,
  render,
  renderAlt,
  extraLinks,
}: {
  game: 'tbs' | 'tla';
  year: string;
  romSize: string;
  summary: string;
  render: HomeRender;
  renderAlt: string;
  extraLinks: { href: string; label: string; icon: typeof MapPin }[];
}) {
  const title = game === 'tbs' ? 'Golden Sun: The Broken Seal' : 'Golden Sun: The Lost Age';

  return (
    <div className="flex flex-col gap-6 pt-1">
      <div className="grid gap-5 rounded-xl border bg-fd-card/60 p-4 md:grid-cols-[minmax(0,1fr)_280px] md:items-center md:p-5">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-fd-muted-foreground">
            <span className="rounded-full border bg-fd-background px-2.5 py-0.5">{year}</span>
            <span className="rounded-full border bg-fd-background px-2.5 py-0.5">{romSize}</span>
            <span className="rounded-full border bg-fd-background px-2.5 py-0.5">6 languages</span>
          </div>
          <h3 className="m-0 text-lg font-semibold tracking-tight text-fd-foreground">{title}</h3>
          <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">{summary}</p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href={`/${game}`}
              className={cn(buttonVariants({ variant: 'primary', size: 'sm' }), 'gap-1.5 no-underline')}
            >
              Read the game guide
              <ArrowRight className="size-3.5" />
            </Link>
            {extraLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'gap-1.5 no-underline')}
                >
                  <Icon className="size-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="mx-auto w-full max-w-[280px]">
          <RenderFigure render={render} alt={renderAlt} maxWidth={280} fill />
        </div>
      </div>

      <Cards className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {DIVISIONS.map((div) => {
          const Icon = div.icon;
          return (
            <Card
              key={`${game}-${div.slug}`}
              href={`/${game}/${div.slug}`}
              icon={<Icon />}
              title={div.title}
              description={game === 'tbs' ? div.tbs : div.tla}
            />
          );
        })}
        {game === 'tbs' ? (
          <Card
            href="/tbs/code"
            icon={<FileCode />}
            title="Codebase Map"
            description="Folder-by-folder map of the source tree, build layout, and how to find any routine."
          />
        ) : (
          <Card
            href="/tla/sequel"
            icon={<GitCompare />}
            title="How TLA Evolved"
            description="Side-by-side look at everything The Lost Age added and changed over the original."
          />
        )}
      </Cards>
    </div>
  );
}

export function HomePage({ renders }: { renders: HomeRenders }) {
  return (
    <div className="not-prose flex flex-col gap-16 pb-8">
      {/* Hero */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-5">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-fd-card px-3 py-1 text-xs font-medium text-fd-muted-foreground">
            <Sparkles className="size-3.5 text-fd-primary" />
            <span>Open-source Game Boy Advance decompilation</span>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="m-0 text-4xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
              The Alchemy Project
            </h1>
            <p className="m-0 max-w-3xl text-lg leading-relaxed text-fd-muted-foreground">
              Welcome to the complete reconstructed source code of{' '}
              <span className="font-medium text-fd-foreground">Golden Sun</span> and{' '}
              <span className="font-medium text-fd-foreground">Golden Sun: The Lost Age</span>, two classic Game Boy
              Advance role-playing games from 2001 and 2002. Every C function, town, battle, sprite, song, and line of
              dialogue is now readable, editable, and compiles byte-for-byte back into all twelve original retail
              cartridges.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/tbs"
              className={cn(buttonVariants({ variant: 'primary' }), 'gap-2 px-4 py-2.5 text-sm no-underline')}
            >
              <Sun className="size-4" />
              Start with The Broken Seal
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/tla"
              className={cn(buttonVariants({ variant: 'secondary' }), 'gap-2 px-4 py-2.5 text-sm no-underline')}
            >
              <Anchor className="size-4" />
              Explore The Lost Age
            </Link>
            <a
              href="https://github.com/PascalPixel/alchemy"
              target="_blank"
              rel="noreferrer noopener"
              className={cn(buttonVariants({ variant: 'outline' }), 'gap-2 px-4 py-2.5 text-sm no-underline')}
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-current">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              View source on GitHub
            </a>
          </div>
        </div>

        {/* Dual cartridge showcase */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-3.5 rounded-2xl border bg-fd-card p-4 sm:p-5">
            <RenderFigure
              render={renders.tbsTitle}
              alt="Title screen of Golden Sun: The Broken Seal with the golden sun rising over Mt. Aleph"
              maxWidth={480}
              fill
              eager
            />
            <div className="flex items-start justify-between gap-3 pt-0.5">
              <div>
                <p className="m-0 text-sm font-semibold text-fd-card-foreground">
                  Golden Sun: The Broken Seal (2001)
                </p>
                <p className="m-0 mt-0.5 text-xs text-fd-muted-foreground">
                  8 MB cartridge · 201 scenes · 380 battle formations · 6 languages
                </p>
              </div>
              <Link
                href="/tbs"
                className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'shrink-0 gap-1 no-underline')}
              >
                Explore
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-3.5 rounded-2xl border bg-fd-card p-4 sm:p-5">
            <RenderFigure
              render={renders.tlaTitle}
              alt="Title screen of Golden Sun: The Lost Age fading in over Venus Lighthouse"
              maxWidth={480}
              fill
              eager
            />
            <div className="flex items-start justify-between gap-3 pt-0.5">
              <div>
                <p className="m-0 text-sm font-semibold text-fd-card-foreground">
                  Golden Sun: The Lost Age (2002)
                </p>
                <p className="m-0 mt-0.5 text-xs text-fd-muted-foreground">
                  16 MB sequel · 325 scenes · 660 formations · 29 summons · 6 languages
                </p>
              </div>
              <Link
                href="/tla"
                className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'shrink-0 gap-1 no-underline')}
              >
                Explore
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-xl border bg-fd-card p-4">
              <p className="m-0 text-2xl font-bold tracking-tight text-fd-primary">{stat.value}</p>
              <p className="m-0 mt-1 text-sm font-medium text-fd-card-foreground">{stat.label}</p>
              <p className="m-0 mt-0.5 text-xs leading-relaxed text-fd-muted-foreground">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 1: Meet Golden Sun */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="m-0 text-xs font-semibold uppercase tracking-wider text-fd-primary">
            New to Golden Sun
          </p>
          <h2 className="m-0 text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
            Two ambitious handheld classics
          </h2>
          <p className="m-0 max-w-3xl text-base leading-relaxed text-fd-muted-foreground">
            In 2001 and 2002, Camelot Software Planning pushed Nintendo’s 16.8 MHz Game Boy Advance to its limits with
            two connected fantasy RPGs about young Adepts wielding elemental magic called Psynergy. Both cartridges are
            remembered for technical tricks nobody expected on a tiny 2D screen: sweeping battle cameras, towering
            summons, a tilted horizon World Map, and hundreds of hand-scripted town events.
          </p>
        </div>

        <Tabs items={['Towns & layers', 'Swinging battle camera', 'Tilted World Map']}>
          <Tab value="Towns & layers">
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_1fr] md:items-center">
              <RenderFigure
                render={renders.fieldLayers}
                alt="Exploded 3D view showing how Golden Sun stacks Game Boy Advance background layers and sprites to draw a town"
                maxWidth={460}
              />
              <div className="flex flex-col gap-3">
                <h3 className="m-0 text-lg font-semibold text-fd-foreground">Four hardware layers working in lockstep</h3>
                <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">
                  The Game Boy Advance had no 3D graphics chip. Every village, cliff, rooftop, and character is built by
                  stacking flat 2D tile layers and sorting sprites by height so heroes walk smoothly behind roofs, under
                  bridges, and up stairs.
                </p>
                <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">
                  Every town and dungeon also carries its own scene script overlay describing every villager, puzzle,
                  exit, and cutscene in that room.
                </p>
                <div className="pt-1">
                  <Link
                    href="/tbs/world"
                    className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }), 'gap-1.5 no-underline')}
                  >
                    See how towns & maps work
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Tab>

          <Tab value="Swinging battle camera">
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_1fr] md:items-center">
              <RenderFigure
                render={renders.battleLayers}
                alt="Exploded 3D view showing Golden Sun's battle engine combining zoomed backgrounds, party sprites, and spell effect canvases"
                maxWidth={460}
              />
              <div className="flex flex-col gap-3">
                <h3 className="m-0 text-lg font-semibold text-fd-foreground">Fake 3D cinema on a 2D handheld</h3>
                <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">
                  During combat, Camelot projects heroes, monsters, and spell particles in 3D space using fixed-point
                  math borrowed from their Sega Saturn days, then maps them onto scaled 2D sprites and a swooping
                  perspective floor.
                </p>
                <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">
                  In The Lost Age, they went even further, writing a software 3D polygon rasterizer right on the GBA CPU
                  to power dramatic summon animations.
                </p>
                <div className="pt-1">
                  <Link
                    href="/tbs/battle"
                    className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }), 'gap-1.5 no-underline')}
                  >
                    Read the battle engine guide
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Tab>

          <Tab value="Tilted World Map">
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_1fr] md:items-center">
              <RenderFigure
                render={renders.worldMapLayers}
                alt="Exploded 3D view of The Lost Age's tilted perspective World Map built with per-scanline affine transforms"
                maxWidth={460}
              />
              <div className="flex flex-col gap-3">
                <h3 className="m-0 text-lg font-semibold text-fd-foreground">Bending a flat map into a horizon</h3>
                <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">
                  Whenever you step outside a town onto the continent of Weyard, the game reprograms the GBA’s affine
                  background hardware on every horizontal scanline so the land curves smoothly away toward the sky.
                </p>
                <p className="m-0 text-sm leading-relaxed text-fd-muted-foreground">
                  The Lost Age scales the exact same trick across an entire ocean for sailing and flying the Lemurian
                  Ship.
                </p>
                <div className="pt-1">
                  <Link
                    href="/tla/world"
                    className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }), 'gap-1.5 no-underline')}
                  >
                    Explore The Lost Age’s world engine
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Tab>
        </Tabs>
      </section>

      {/* Section 2: How a matching decompilation works */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="m-0 text-xs font-semibold uppercase tracking-wider text-fd-primary">
            New to decompilation
          </p>
          <h2 className="m-0 text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
            Turning a cartridge back into human code
          </h2>
          <p className="m-0 max-w-3xl text-base leading-relaxed text-fd-muted-foreground">
            When a cartridge leaves the factory, its original source code stays behind at the studio. All that ships on
            the chip is raw machine code: millions of numbers the Game Boy Advance executes directly. A matching
            decompilation reconstructs that entire game by hand into clean, editable files and proves the result is
            faithful down to the last byte.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-start">
          <Steps>
            <Step>
              <h3 className="m-0 mb-1 text-base font-semibold leading-8 text-fd-foreground">
                Study the raw machine code
              </h3>
              <p className="m-0 pb-6 text-sm leading-relaxed text-fd-muted-foreground">
                Inspect how the retail game runs, map out every region of memory, and read the compiled processor
                instructions to understand what every routine and data table does.
              </p>
            </Step>
            <Step>
              <h3 className="m-0 mb-1 text-base font-semibold leading-8 text-fd-foreground">
                Rewrite clean C and unpack every asset
              </h3>
              <p className="m-0 pb-6 text-sm leading-relaxed text-fd-muted-foreground">
                Write clear, commented C functions with meaningful names for characters, spells, and scenes, and convert
                compressed binary blobs into ordinary PNG images, MIDI songs, WAV samples, and text files.
              </p>
            </Step>
            <Step>
              <h3 className="m-0 mb-1 text-base font-semibold leading-8 text-fd-foreground">
                Compile with the original 2001 toolchain
              </h3>
              <p className="m-0 pb-6 text-sm leading-relaxed text-fd-muted-foreground">
                Feed the reconstructed C through the exact historical GCC compilers Camelot used on Game Boy Advance so
                the generated machine instructions line up one for one.
              </p>
            </Step>
            <Step>
              <h3 className="m-0 mb-1 text-base font-semibold leading-8 text-fd-foreground">
                Prove a 100% byte-for-byte match
              </h3>
              <p className="m-0 pb-2 text-sm leading-relaxed text-fd-muted-foreground">
                Compare the compiled ROM’s SHA-1 checksum against the retail cartridge. All twelve editions across six
                languages match without a single stray byte.
              </p>
            </Step>
          </Steps>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="m-0 text-sm font-medium text-fd-foreground">Inside the reconstructed repository</p>
              <p className="m-0 text-xs leading-relaxed text-fd-muted-foreground">
                Instead of raw hex dumps, everything lives in ordinary folders anyone can open and edit.
              </p>
              <Files className="mt-1">
                <Folder name="games" defaultOpen>
                  <Folder name="tbs (Golden Sun: The Broken Seal)" defaultOpen>
                    <Folder name="src" defaultOpen>
                      <File name="system/ (boot, ticks, memory, saves)" />
                      <File name="field/ (walking, Psynergy, World Map)" />
                      <File name="battle/ (turns, AI, effects, summons)" />
                      <File name="scene/ (201 towns, dungeons & cutscenes)" />
                      <File name="graphics/ (~2,100 editable PNGs)" />
                    </Folder>
                    <File name="sound/ (MIDI music & WAV samples)" icon={<Music />} />
                    <File name="text/ (6 language .po dialogue files)" icon={<BookA />} />
                  </Folder>
                  <Folder name="tla (Golden Sun: The Lost Age)">
                    <File name="src/ (325 scenes, 3D summons, Lemurian Ship)" />
                    <File name="sound/ (sequel MIDI tracks & samples)" icon={<Music />} />
                    <File name="text/ (6 language .po dialogue files)" icon={<BookA />} />
                  </Folder>
                  <Folder name="common">
                    <File name="sdk/ (Nintendo flash save & audio driver)" />
                  </Folder>
                </Folder>
              </Files>
            </div>

            <Callout type="idea" title="What readable source unlocks">
              Curious players can finally see how their favorite childhood RPG actually works. Modders can build giant
              mods and ROM hacks in clean C, PNGs, and tables instead of fragile hex patches. And both cartridges are
              preserved in a form anyone can read, study, and build on for decades to come.
            </Callout>
          </div>
        </div>
      </section>

      {/* Section 3: Explore both games */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="m-0 text-xs font-semibold uppercase tracking-wider text-fd-primary">
            The companion guide
          </p>
          <h2 className="m-0 text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
            Explore either cartridge, division by division
          </h2>
          <p className="m-0 max-w-3xl text-base leading-relaxed text-fd-muted-foreground">
            Everything on this site is separated cleanly by game so every file path, function name, and map matches the
            cartridge you are looking at. Switch tabs below to browse all seven engine divisions for either game.
          </p>
        </div>

        <Tabs items={['Golden Sun: The Broken Seal (2001)', 'Golden Sun: The Lost Age (2002)']}>
          <Tab value="Golden Sun: The Broken Seal (2001)">
            <GameExplorerTab
              game="tbs"
              year="2001 original"
              romSize="8 MB ROM"
              summary="Start here if you are new to the codebase. Its smaller scale makes Camelot’s core architecture easiest to see, and every idea you learn here carries straight into the sequel."
              render={renders.tbsBattle}
              renderAlt="Opening of a battle in Golden Sun: The Broken Seal showing the camera sweeping around Isaac's party"
              extraLinks={[
                { href: '/tbs/places', label: 'Places', icon: MapPin },
                { href: '/tbs/unused', label: 'Unused', icon: Archive },
                { href: '/tbs/code', label: 'Codebase Map', icon: FileCode },
                { href: '/tbs/source', label: 'C Source', icon: Braces },
                { href: '/tbs/glossary', label: 'Glossary', icon: BookA },
              ]}
            />
          </Tab>

          <Tab value="Golden Sun: The Lost Age (2002)">
            <GameExplorerTab
              game="tla"
              year="2002 sequel"
              romSize="16 MB ROM"
              summary="Doubles the cartridge size on the exact same engine foundation, adding an eight-member party, 325 scenes, 29 summons with software-rendered 3D models, the Lemurian Ship, and Sunshine’s Forge."
              render={renders.tlaBattle}
              renderAlt="Opening of a battle in Golden Sun: The Lost Age showing Felix's party facing enemies"
              extraLinks={[
                { href: '/tla/sequel', label: 'How TLA Evolved', icon: GitCompare },
                { href: '/tla/places', label: 'Places', icon: MapPin },
                { href: '/tla/code', label: 'Codebase Map', icon: FileCode },
                { href: '/tla/source', label: 'C Source', icon: Braces },
                { href: '/tla/glossary', label: 'Glossary', icon: BookA },
              ]}
            />
          </Tab>
        </Tabs>
      </section>

      {/* Section 4: Pick a starting point */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="m-0 text-xs font-semibold uppercase tracking-wider text-fd-primary">
            Ways to wander
          </p>
          <h2 className="m-0 text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
            Pick a starting point
          </h2>
          <p className="m-0 max-w-3xl text-base leading-relaxed text-fd-muted-foreground">
            You do not need to know C or Game Boy Advance hardware to enjoy this site. Jump straight into whichever
            door matches what brought you here.
          </p>
        </div>

        <Cards className="grid-cols-1 sm:grid-cols-2">
          <Card
            href="/tbs/places"
            icon={<MapPin />}
            title="Tour every town and dungeon"
            description="Walk through Weyard in story order with full rendered maps, room entrances, and live recordings of the events in every location."
          />
          <Card
            href="/tbs/unused"
            icon={<Archive />}
            title="Peek at unused cartridge leftovers"
            description="See hidden debug rooms, cut animations, unreachable table rows, and developer experiments still sitting on the retail ROM."
          />
          <Card
            href="/tbs/modding"
            icon={<Wrench />}
            title="Make your first mod"
            description="Follow practical recipes to change items, rewrite dialogue, swap sprites, edit maps, or replace music directly in readable files."
          />
          <Card
            href="/tbs/source"
            icon={<Braces />}
            title="Browse the cross-linked C reference"
            description="Read every header, struct, table, and function generated directly from the repository’s source comments, linked back to GitHub."
          />
        </Cards>
      </section>

      {/* Section 5: Build it yourself */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="m-0 text-xs font-semibold uppercase tracking-wider text-fd-primary">
            Try it locally
          </p>
          <h2 className="m-0 text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
            Build all twelve ROMs yourself
          </h2>
          <p className="m-0 max-w-3xl text-base leading-relaxed text-fd-muted-foreground">
            The repository builds the historical toolchain from source and compiles every Japanese, English, German,
            Spanish, French, and Italian cartridge, checking every build against the retail SHA-1 hashes.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-stretch">
          <CodeBlock title="Terminal" icon={<Terminal className="size-3.5" />} className="my-0 flex h-full flex-col">
            <Pre className="px-4 font-mono text-fd-foreground">
              <code>
                {'git clone --recurse-submodules https://github.com/PascalPixel/alchemy\n'}
                {'cd alchemy\n'}
                {'make'}
              </code>
            </Pre>
          </CodeBlock>

          <Callout type="info" title="Works on macOS, Linux, and Windows" className="my-0 h-full">
            Install the short list of prerequisite packages from the{' '}
            <a
              href="https://github.com/PascalPixel/alchemy#build"
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-fd-primary underline underline-offset-4"
            >
              repository build guide
            </a>
            , then run <code className="rounded bg-fd-muted px-1.5 py-0.5 text-xs">make compare-tbs-en</code> or{' '}
            <code className="rounded bg-fd-muted px-1.5 py-0.5 text-xs">make compare-tla-en</code> to build and verify
            a single edition in seconds.
          </Callout>
        </div>
      </section>

      {/* Section 6: Good to know */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="m-0 text-xs font-semibold uppercase tracking-wider text-fd-primary">
            Good to know
          </p>
          <h2 className="m-0 text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
            Details for first-time visitors
          </h2>
        </div>

        <Accordions>
          <Accordion title="What “100% matching” actually guarantees">
            <p className="text-fd-muted-foreground">
              A matching decompilation does not just approximate how a game behaves. When compiled, it produces the
              exact same sequence of bytes as the original retail cartridge, verified by cryptographic SHA-1 checksums
              across all twelve regional editions. That proves no game logic, timing quirk, or edge case was missed or
              guessed.
            </p>
          </Accordion>

          <Accordion title="Original game ROMs are not distributed here">
            <p className="text-fd-muted-foreground">
              The Alchemy Project contains reconstructed C code, tools, and editable project assets rather than
              copyrighted retail ROM images. You only need a copy of the original ROM if you want to verify or run a
              comparison check on your own machine, and the build itself produces playable binaries directly from the
              open-source tree.
            </p>
          </Accordion>

          <Accordion title="Two core ideas behind Camelot’s engine">
            <p className="text-fd-muted-foreground">
              Both cartridges stay remarkably tidy inside 8 MB and 16 MB thanks to two clean engineering choices. First,
              a cold-start mode switcher wipes RAM completely between towns, battles, and minigames so modes never leak
              state into one another. Second, a single blocking tick call (<code className="text-xs">sySynch</code>)
              lets cutscenes, menus, and spells read top to bottom as straightforward C while animations run in the
              background.
            </p>
          </Accordion>

          <Accordion title="Contributing, reporting issues, and joining in">
            <p className="text-fd-muted-foreground">
              If you spot a typo, a clearer symbol name, or an open question in the source comments, check out{' '}
              <a
                href="https://github.com/PascalPixel/alchemy/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-fd-primary underline underline-offset-4"
              >
                CONTRIBUTING.md
              </a>{' '}
              or open an issue on{' '}
              <a
                href="https://github.com/PascalPixel/alchemy/issues"
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-fd-primary underline underline-offset-4"
              >
                GitHub
              </a>
              . You can also open the{' '}
              <Link href="/tbs/glossary" className="font-medium text-fd-primary underline underline-offset-4">
                Glossary
              </Link>{' '}
              any time an unfamiliar GBA or engine term pops up.
            </p>
          </Accordion>
        </Accordions>
      </section>
    </div>
  );
}
