import { source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/spacious/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import { HomePage, type HomeRender, type HomeRenders } from '@/components/home-page';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { appName, getPageImageUrl } from '@/lib/shared';
import { readManifest, storeUrl, versioned } from '../../../../scripts/store';

function loadHomeRenders(): HomeRenders {
  const manifest = readManifest(process.cwd());
  const store = storeUrl(process.cwd());
  const pick = (path: string): HomeRender => {
    const entry = manifest.get(path);
    if (!entry) throw new Error(`home-page: ${path} is missing from renders-manifest.tsv`);
    return { src: `${store}${versioned(path, entry)}`, width: entry.width, height: entry.height };
  };
  return {
    tbsTitle: pick('story/title.gif'),
    tlaTitle: pick('tla/story/title.gif'),
    engineTick: pick('guides/engine/waiting-talk.gif'),
    fieldLayers: pick('guides/field/layers-3d.gif'),
    assetsCredits: pick('guides/graphics/credits.gif'),
    battleCameraOrbit: pick('tla/guides/battle/camera-orbit.gif'),
    battleUnleash: pick('guides/battle/unleash.gif'),
    worldMapTilt: pick('tla/guides/field/world-map-tilt.gif'),
    windowsZoom: pick('guides/window/windows-zoom.gif'),
    tlaForge: pick('tla/guides/shop/forge.gif'),
    fieldPsynergy: pick('guides/field/push-pillar.gif'),
    debugMapSelect: pick('guides/debug/map-select.gif'),
    tlaZagan: pick('tla/abilities/zagan.gif'),
    djinnStandby: pick('guides/menu/djinn-standby.gif'),
    placeSolSanctum: pick('places/sol-sanctum-elemental-star-room/events/SolSanctumElementalStarRoom_JumpAhead.gif'),
    placeVenusAerie: pick('places/venus-lighthouse-aerie/beam-whole.gif'),
    placeCrossbone: pick('places/crossbone-isle/events/CrossboneIsle_BlowAwayFirstIvy.gif'),
    placeLemuria: pick('tla/places/lemuria/events/Lemuria_OfferSpringLuck.gif'),
    placeAirsRock: pick('tla/places/airs-rock-entrance/events/AirsRock_RideWhirlwind.gif'),
    placeMarsAerie: pick('tla/places/mars-lighthouse-aerie/events/MarsLighthouseAerie_TalkToIvan.gif'),
    srcBattleAbility: pick('guides/battle/critical.gif'),
    srcEnemyAi: pick('guides/battle/storm.gif'),
    srcGameClasses: pick('tla/guides/menu/summary-screen.gif'),
    srcWorldMap: pick('guides/field/world-map-zoom.gif'),
    srcEffectCanvas: pick('tla/abilities/fire.gif'),
    srcSound: pick('guides/sound/inn-fanfare.gif'),
  };
}

export default async function Page(props: PageProps<'/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  if (!params.slug || params.slug.length === 0) {
    return (
      <DocsPage
        full
        tableOfContent={{ enabled: false }}
        tableOfContentPopover={{ enabled: false }}
        breadcrumb={{ enabled: false }}
        footer={{ enabled: false }}
        className="pt-2 md:pt-4 pb-16"
      >
        <HomePage renders={loadHomeRenders()} />
      </DocsPage>
    );
  }

  const { body: MDX, toc } = await page.data.load();
  const markdownUrl = `/llms.mdx${page.url}.md`;

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      {page.data.lead !== 'body' && <DocsDescription className="mb-0">{page.data.description}</DocsDescription>}
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const isHome = !params.slug || params.slug.length === 0;

  return {
    title: isHome ? { absolute: appName } : page.data.title,
    description: page.data.description,
    alternates: { canonical: page.url },
    openGraph: {
      images: getPageImageUrl(page).url,
    },
  };
}
