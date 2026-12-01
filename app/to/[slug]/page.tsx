import type { Metadata } from 'next';
import Invitation from '@/components/Invitation';
import { wedding } from '@/content/wedding';
import { listSlots, musicSrc } from '@/lib/assets';
import { loadGuests, ogImageFor } from '@/lib/guests';

// One static page per row of content/guests.csv. Unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return loadGuests().map(({ slug }) => ({ slug }));
}

const guestFor = (slug: string) => loadGuests().find((g) => g.slug === slug)!;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const title = `${guestFor(slug).shareTitle} · ${wedding.site.title.en}`;
  return {
    title,
    openGraph: {
      title,
      description: wedding.site.description.en,
      url: `/to/${slug}/`,
      images: [{ url: ogImageFor(slug), width: 1200, height: 630 }],
    },
  };
}

export default async function GuestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { name, nameLocal, events, lang } = guestFor(slug);
  return <Invitation guest={{ name, nameLocal, events, lang }} env={{ slots: listSlots(), music: musicSrc() }} />;
}
