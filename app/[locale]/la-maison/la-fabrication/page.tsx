import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { Photo } from '@/components/editorial/Photo';
import { NextSection } from '@/components/layout/NextSection';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { localProduction as local, workshops } from '@/content/pages/house';

export const metadata: Metadata = {
  title: 'La fabrication',
  description: 'Les étapes d’un couteau façonné à l’atelier de Foix, les gestes, et nos partenaires en circuit court : bois d’Ariège, cuirs d’Aveyron, aciers de Thiers.',
  alternates: { canonical: '/la-maison/la-fabrication' },
};

export default async function FabricationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const f = workshops.fabrication;
  return (
    <>
      <Breadcrumb items={[{ label: 'À propos', href: '/la-maison' }, { label: 'La fabrication' }]} />
      <PageIntro label="Notre histoire" title="La fabrication." text="Ce qui se passe à l’établi, geste après geste, et ce que nous confions à des partenaires proches de Foix." />

      <section className="wrap section-bottom" aria-labelledby="etapes">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 border-t border-rule-strong pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-mute">Les étapes</p>
            <h2 id="etapes" className="title is-46 mt-5">
              {f.title}
            </h2>
            <p className="text mt-6">{f.text}</p>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {f.phases.map((ph, i) => (
              <li key={ph.title} className="grid grid-cols-[56px_1fr] gap-x-6 border-b border-rule py-6 first:border-t first:border-t-rule-strong" data-reveal style={{ ['--d' as string]: `${i * 60}ms` }}>
                <span className="price text-[28px] leading-none text-mute">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="name-card !text-[17px]">{ph.title}</h3>
                  <ul className="mt-3 space-y-1">
                    {ph.steps.map((st) => (
                      <li key={st} className="text-s">
                        {st}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section-bottom" aria-labelledby="gestes">
        <h2 id="gestes" className="label border-b border-rule-strong pb-5">
          Les gestes
        </h2>
        <ol className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 lg:grid-cols-5">
          {workshops.gestures.map((g, i) => (
            <li key={g.src} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <Photo src={g.src} alt={g.alt} ratio="4/5" sizes="(min-width: 1024px) 240px, 46vw" reveal={false} />
              <p className="label-sm mt-4 text-mute">{String(i + 1).padStart(2, '0')}</p>
              <p className="mt-1 text-[16px] italic leading-snug">{g.caption}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3">
          {f.materials.map((m) => (
            <div key={m.title} className="border-t border-rule-strong pt-6" data-reveal>
              <h3 className="label">{m.title}</h3>
              <p className="text-s mt-4">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="production-locale" className="wrap section-bottom scroll-mt-24" aria-labelledby="local">
        <div className="border-t border-rule-strong pt-10">
          <p className="label text-mute">Une production locale</p>
          <h2 id="local" className="title is-46 mt-5 max-w-[24ch]">
            {local.title}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
            {local.text.map((p) => (
              <p key={p} className="text">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-rule-strong" role="table" aria-label="Matières et partenaires">
          <div role="row" className="label hidden grid-cols-12 gap-x-8 border-b border-rule py-4 text-mute md:grid">
            <span role="columnheader" className="col-span-4">Matière</span>
            <span role="columnheader" className="col-span-5">Partenaire</span>
            <span role="columnheader" className="col-span-3">Lieu</span>
          </div>
          {local.partners.map((p) => (
            <div role="row" key={p.matter + p.partner} className="grid grid-cols-1 gap-x-8 gap-y-1 border-b border-rule py-5 md:grid-cols-12" data-reveal>
              <span role="cell" className="text-[18px] leading-snug md:col-span-4">{p.matter}</span>
              <span role="cell" className="text-[16px] leading-snug text-soft md:col-span-5">{p.partner}</span>
              <span role="cell" className="text-[16px] italic leading-snug text-mute md:col-span-3">{p.place}</span>
            </div>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
          {local.notes.map((n) => (
            <div key={n.label} className="border-t border-rule-strong pt-6" data-reveal>
              <p className="label text-mute">{n.label}</p>
              <p className="lyric mt-4 !text-[22px] md:!text-[26px]">{n.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3">
          {local.photos.map((p) => (
            <Photo key={p.src} src={p.src} alt={p.alt} caption={p.caption} ratio="3/2" sizes="(min-width: 1024px) 400px, 46vw" />
          ))}
        </div>
      </section>
      <NextSection current="/la-maison/la-fabrication" />
    </>
  );
}
