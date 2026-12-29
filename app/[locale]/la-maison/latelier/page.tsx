import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { Photo } from '@/components/editorial/Photo';
import { NextSection } from '@/components/layout/NextSection';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { workshops } from '@/content/pages/house';
import { rich } from '@/lib/typo';

export const metadata: Metadata = {
  title: 'L’atelier',
  description: 'L’atelier historique de la place au Beurre, l’atelier de Peysales, la boutique du 15 rue des Marchands et Savignac Maison : les adresses de la Coutellerie Savignac à Foix.',
  alternates: { canonical: '/la-maison/latelier' },
};

export default async function AtelierPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Breadcrumb items={[{ label: 'À propos', href: '/la-maison' }, { label: 'L’atelier' }]} />
      <PageIntro label="Notre histoire" title={workshops.intro.title} text={workshops.intro.text} />
      {workshops.chapters.map((c) => (
        <section key={c.id} id={c.id} className="wrap section-bottom scroll-mt-24">
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 border-t border-rule-strong pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal>
              <p className="name-family">{c.label}</p>
              <h2 className="title is-46 mt-5">{c.title}</h2>
              <p className="text mt-6">{rich(c.text)}</p>
            </div>
            <div className={`grid gap-x-8 gap-y-10 lg:col-span-7 lg:col-start-6 ${c.photos.length > 1 ? 'sm:grid-cols-2' : ''}`}>
              {c.photos.map((p) => (
                <Photo key={p.src} src={p.src} alt={p.alt} caption={p.caption} ratio={'wide' in p && p.wide ? '16/9' : '3/2'} sizes="(min-width: 1024px) 360px, 100vw" />
              ))}
            </div>
          </div>
        </section>
      ))}
      <NextSection current="/la-maison/latelier" />
    </>
  );
}
