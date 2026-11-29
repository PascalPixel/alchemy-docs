import { source } from '@/lib/source';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { appName, getPageImageUrl } from '@/lib/shared';
import { card, cardOptions } from '@/lib/og-card';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  const title = page.url === '/' ? 'Golden Sun Decompilation' : page.data.title;
  return new ImageResponse(card(title, page.data.description, appName), cardOptions);
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    lang: page.locale,
    slug: getPageImageUrl(page).segments,
  }));
}
