import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { NextSection } from '@/components/layout/NextSection';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { care, steels } from '@/content/pages/guides';
import { rich } from '@/lib/typo';
import { Link } from '@/i18n/navigation';

export const metadata: Metadata = {
  title: 'Aciers & entretien',
  description: 'Inox 14C28, carbone XC75, N690, RWL34, Damasteel : les aciers de la Coutellerie Savignac ; et comment entretenir la lame, le manche, resserrer et affûter son couteau.',
  alternates: { canonical: '/guide-des-aciers' },
};

export default async function SteelsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Breadcrumb items={[{ label: 'À propos', href: '/la-maison' }, { label: 'Aciers & entretien' }]} />
      <PageIntro label="Nos couteaux" title={steels.title} text={[steels.intro, steels.text]} />
      <section className="wrap section-bottom">
        <div className="scroll-x" tabIndex={0} role="region" aria-label="Tableau des aciers">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <caption className="sr-only">Aciers, origine, famille, dureté Rockwell et usage</caption>
            <thead>
              <tr className="label border-y border-rule-strong text-mute">
                {['Acier', 'Origine', 'Famille', 'Dureté (HRC)', 'Pour qui'].map((h) => (
                  <th key={h} scope="col" className="py-4 pr-6 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {steels.rows.map((r) => (
                <tr key={r.steel} className="border-b border-rule align-top">
                  <th scope="row" className="py-5 pr-6 font-sans text-[15px] font-medium uppercase tracking-[0.1em]">
                    {r.steel}
                  </th>
                  <td className="py-5 pr-6 text-[16px] text-soft">{r.origin}</td>
                  <td className="py-5 pr-6 text-[16px] text-soft">{r.family}</td>
                  <td className="price py-5 pr-6 text-[17px]">{r.hrc}</td>
                  <td className="max-w-[36ch] py-5 text-[15px] leading-snug text-soft">{r.who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section id="entretien" className="wrap section-bottom scroll-mt-24" aria-labelledby="entretien-titre">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 border-t border-rule-strong pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-mute">Entretien</p>
            <h2 id="entretien-titre" className="title is-46 mt-5">
              {care.title}
            </h2>
            <p className="text mt-6">{care.intro}</p>
            <aside className="mt-10 border-y border-rule-strong py-8">
              <p className="label text-mute">À l’atelier</p>
              <p className="lyric mt-4 !text-[22px] md:!text-[24px]">{care.service}</p>
              <Link href="/produit/prestation-atelier" className="btn mt-7">
                <span>Prestation atelier</span>
              </Link>
              <p className="label mt-6">
                <Link href="/couteaux/accessoires#pierres" className="inline-flex min-h-11 items-center">
                  <span className="lu is-on">Pierres à aiguiser</span>
                </Link>
              </p>
            </aside>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Accordion>
              {care.items.map((it, i) => (
                <AccordionItem key={it.title} title={it.title} defaultOpen={i === 0}>
                  {it.text.map((p, k) => (
                    <p key={k} className={`text ${k > 0 ? 'mt-4' : ''}`}>
                      {rich(p)}
                    </p>
                  ))}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
      <NextSection current="/guide-des-aciers" />
    </>
  );
}
