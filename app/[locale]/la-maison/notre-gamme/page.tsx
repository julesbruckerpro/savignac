import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { Price } from '@/components/ui/Price';
import { NextSection } from '@/components/layout/NextSection';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Placeholder } from '@/components/ui/Placeholder';
import { patents } from '@/content/pages/house';
import { curated } from '@/content/collections';
import { MECHANISM_LABELS } from '@/content/materials';
import { Link } from '@/i18n/navigation';
import { commerce } from '@/lib/commerce';
import { rich } from '@/lib/typo';

export const metadata: Metadata = {
  title: 'Gamme & brevets',
  description: 'Le Grat, L’Ariégeois, Le Cathare, Le Roques, Le Montagnol, Le Phasme, Le Capi : chaque modèle de la Coutellerie Savignac, son mécanisme, son histoire, et les marques et dessins déposés.',
  alternates: { canonical: '/la-maison/notre-gamme' },
};

export default async function RangePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const listings = await commerce.getListings(locale);
  const products = await commerce.getAllProducts(locale);
  const models = curated.gamme.map((id) => listings.find((l) => l.id === id)!).filter(Boolean);
  const families = [
    { title: 'Tables', text: 'Inspirés de nos modèles historiques ou des formes de la nature. Lame inox 14C28 qui résiste à l’humidité ; manche de bois, de corne ou de Corian.', href: '/couteaux/table', image: listings.find((l) => l.id === 'l-ariegeois-de-table')?.image },
    { title: 'Cuisines', text: 'Le Grat passe en cuisine : l’office pour la précision, le chef pour tout le reste, le couteau à fromage pour finir.', href: '/couteaux/cuisine', image: listings.find((l) => l.id === 'grat-cuisine')?.image },
    { title: 'Fixes', text: 'Pour la chasse, le bushcraft, la randonnée : une lame fixe plus large, plus sûre en main.', href: '/couteaux/fixes', image: listings.find((l) => l.id === 'le-bosc')?.image },
  ];
  return (
    <>
      <Breadcrumb items={[{ label: 'À propos', href: '/la-maison' }, { label: 'Gamme & brevets' }]} />
      <PageIntro label="Nos couteaux" title="Gamme & brevets." text="Voici chaque modèle, son mécanisme et ce qui le distingue ; puis les marques et les dessins que nous avons déposés pour les protéger." />
      <section className="wrap section-bottom">
        {models.map((l) => {
          const product = products.find((p) => p.handle === l.productHandle)!;
          const story = product.stories[0];
          return (
            <article key={l.id} className="grid grid-cols-1 items-center gap-x-8 gap-y-6 border-t border-rule-strong py-12 lg:grid-cols-12" data-reveal>
              <Link href={l.href} className="card block lg:col-span-5" tabIndex={-1} aria-hidden="true">
                <span className="relative block aspect-[3.4/1] w-full overflow-hidden">
                  <Image src={l.image} alt="" fill sizes="(min-width: 1024px) 520px, 100vw" className="knife card-photo" />
                </span>
              </Link>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="label text-mute">{l.facets.mecanisme.map((m) => MECHANISM_LABELS[m]).join(' · ')}</p>
                <h2 className="name-card mt-3 !text-[26px]">{l.name}</h2>
                {story ? <p className="lyric mt-4 !text-[22px] md:!text-[26px]">{rich(story.title)}</p> : null}
                <p className="text mt-4">{rich(story?.paragraphs[0] ?? l.shortLine)}</p>
                <div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                  <Link href={l.href} className="label inline-flex min-h-11 items-center">
                    <span className="lu is-on">Voir {l.name}</span>
                  </Link>
                  <Price cents={l.fromPrice} from={l.fromPrice !== l.toPrice} className="text-soft" />
                </div>
              </div>
            </article>
          );
        })}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 border-t border-rule-strong pt-12 md:grid-cols-3">
          {families.map((f) => (
            <Link key={f.href} href={f.href} className="card group block" data-reveal>
              <span className="relative block aspect-[3.4/1] w-full overflow-hidden">{f.image ? <Image src={f.image} alt="" fill sizes="400px" className="knife card-photo" /> : null}</span>
              <span className="h3 mt-6 block">
                <span className="lu lu-group">{f.title}</span>
              </span>
              <span className="text-s mt-2 block">{f.text}</span>
            </Link>
          ))}
        </div>
      </section>
      <section id="brevets" className="wrap section-bottom scroll-mt-24" aria-labelledby="brevets-titre">
        <div className="border-t border-rule-strong pt-10">
          <p className="label text-mute">Les brevets</p>
          <h2 id="brevets-titre" className="title is-46 mt-5">
            {patents.title}
          </h2>
          <p className="text mt-6 max-w-[64ch]">{patents.text}</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="label border-b border-rule-strong pb-5">Marques déposées</h3>
            <dl>
              {patents.marks.map((m) => (
                <div key={m.number} className="flex items-baseline justify-between gap-6 border-b border-rule py-5">
                  <dt className="name-card !text-[17px]">{m.name}</dt>
                  <dd className="font-sans text-[14px] tracking-[0.08em] text-soft">N° {m.number}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <h3 className="label border-b border-rule-strong pb-5">Dessins déposés</h3>
            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {patents.designs.map((d) => (
                <li key={d.name} className="border-b border-rule py-6" data-reveal>
                  {d.image ? (
                    <span className="relative mb-4 block aspect-[3/2] w-full overflow-hidden bg-white">
                      <Image src={d.image} alt={`Dessin déposé : ${d.name}`} fill sizes="(min-width: 1024px) 340px, 100vw" className="bw object-contain" />
                    </span>
                  ) : null}
                  <p className="text-[18px] leading-snug">{d.name}</p>
                  <p className="mt-1 font-sans text-[14px] tracking-[0.08em] text-soft">{d.number ? `N° ${d.number}` : <Placeholder label={'missing' in d ? (d.missing as string) : 'numéro de dépôt'} fallback={<span className="font-serif italic tracking-normal text-mute">Dessin déposé</span>} />}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <NextSection current="/la-maison/notre-gamme" />
    </>
  );
}
