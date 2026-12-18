import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { Dealers, type DealerPoint } from '@/components/map/Dealers';
import { NextSection } from '@/components/layout/NextSection';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import dealersData from '@/content/dealers.json';

export const metadata: Metadata = { title: 'Nos revendeurs', description: 'Plus d’une centaine de couteliers, de caves et de boutiques en France et en Belgique présentent les couteaux Savignac. Trouvez le revendeur le plus proche.' };

/** Les restaurants partenaires (« Ils nous font confiance ») restent dans les données mais ne sont pas affichés tant que la liste n'est pas validée. */
type Entry = DealerPoint & { kind: string; note?: string };

export default async function DealersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const all = dealersData as Entry[];
  const dealers = all.filter((d) => d.kind === 'revendeur');
  return (
    <>
      <Breadcrumb items={[{ label: 'À propos', href: '/la-maison' }, { label: 'Nos revendeurs' }]} />
      <PageIntro title="Nos revendeurs." text="Plus d’une centaine de couteliers, de caves et de boutiques en France et en Belgique présentent nos couteaux." />
      <section className="wrap section-bottom">
        <Dealers dealers={dealers} />
      </section>
      <NextSection current="/revendeurs" />
    </>
  );
}
