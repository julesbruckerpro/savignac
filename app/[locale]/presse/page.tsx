import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { TourEmbed } from '@/components/editorial/TourEmbed';
import { VideoFilm } from '@/components/editorial/VideoFilm';
import { NextSection } from '@/components/layout/NextSection';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { press } from '@/content/pages/guides';
import { virtualTours } from '@/content/pages/house';
import { Link } from '@/i18n/navigation';
import { formatDateLong } from '@/lib/format';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Presse',
  description: 'La Coutellerie Savignac dans la presse, le film de présentation, la visite virtuelle de la boutique et de l’atelier, la bande dessinée et le contact presse.',
  alternates: { canonical: '/presse' },
};

const ANCHORS = [
  ['Articles', '#articles'],
  ['Le film', '#film'],
  ['Visite virtuelle', '#visite'],
  ['Fabrication illustrée', '#fabrication'],
  ['Catalogue', '#catalogue'],
  ['Contact presse', '#communiques'],
] as const;

/** Presse, film, visite virtuelle, bande dessinée et contact presse réunis sur une seule page (brief V2). */
export default async function PressPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Breadcrumb items={[{ label: 'À propos', href: '/la-maison' }, { label: 'Presse' }]} />
      <PageIntro label="Nous trouver" title="Presse." text="Ce que les journaux ont écrit sur la Maison, le film, la visite de la boutique et de l’atelier, et de quoi préparer un reportage." />
      <nav aria-label="Sur cette page" className="wrap">
        <ul className="label scroll-x flex gap-x-8 border-y border-rule-strong">
          {ANCHORS.map(([label, href]) => (
            <li key={href} className="flex-none">
              <a href={href} className="inline-flex min-h-[52px] items-center text-mute hover:text-fg">
                <span className="lu">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="articles" className="wrap section-bottom scroll-mt-24 pt-4" aria-label="La presse en parle">
        <ol>
          {press.articles.map((a) => (
            <li key={a.date} className="grid grid-cols-1 gap-x-8 gap-y-3 border-b border-rule py-10 lg:grid-cols-12" data-reveal>
              <div className="lg:col-span-3">
                <p className="label">{a.media}</p>
                <p className="caption mt-2">
                  <time dateTime={a.date}>{formatDateLong(a.date)}</time>
                  {'author' in a && a.author ? ` · ${a.author}` : ''}
                </p>
              </div>
              <div className="lg:col-span-8">
                <h2 className="h3">{a.title}</h2>
                <p className="text mt-3">{a.summary}</p>
                {a.quote ? <p className="mt-4 text-[19px] italic leading-snug">{a.quote}</p> : null}
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="label mt-5 inline-flex min-h-11 items-center">
                    <span className="lu is-on">Lire l’article</span>
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="film" className="wrap section-bottom scroll-mt-24" aria-labelledby="film-titre">
        <h2 id="film-titre" className="label border-b border-rule-strong pb-5">
          Le film
        </h2>
        <div className="pt-8">
          <VideoFilm src="/video/savignac-film.mp4" poster="/video/savignac-film-poster.jpg" />
          <p className="caption mt-3">Le film de présentation de la coutellerie.</p>
        </div>
      </section>

      <section id="visite" className="wrap section-bottom scroll-mt-24" aria-labelledby="visite-titre">
        <h2 id="visite-titre" className="label border-b border-rule-strong pb-5">
          Visite virtuelle
        </h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 pt-8 md:grid-cols-2">
          {virtualTours.map((t) => (
            <div key={t.id}>
              <TourEmbed title={t.title} cta={t.cta} poster={t.poster} alt={t.alt} embed={t.embed} />
              <p className="caption mt-3">{t.title}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="fabrication" className="wrap section-bottom scroll-mt-24" aria-labelledby="bd-titre">
        <div className="grid grid-cols-1 items-center gap-x-8 gap-y-8 border-t border-rule-strong pt-10 md:grid-cols-12">
          <a href={press.comic.url} target="_blank" rel="noopener noreferrer" className="block border border-rule md:col-span-3" aria-label="Lire la bande dessinée">
            <span className="relative block aspect-[3/4] w-full bg-white">
              <Image src={press.comic.cover} alt="Couverture de la bande dessinée « Fabrication du couteau de chasse »" fill sizes="(min-width: 768px) 300px, 100vw" className="bw object-contain" />
            </span>
          </a>
          <div className="md:col-span-7 md:col-start-5">
            <p className="label text-mute">Fabrication illustrée</p>
            <h2 id="bd-titre" className="title is-46 mt-4">
              « {press.comic.title} »
            </h2>
            <a href={press.comic.url} target="_blank" rel="noopener noreferrer" className="btn mt-8">
              <span>Lire la bande dessinée</span>
            </a>
            <p className="caption mt-4">La lecture s’ouvre sur Calaméo.</p>
          </div>
        </div>
      </section>

      <section className="wrap section-bottom" aria-label="Catalogue et contact presse">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
          <div id="catalogue" className="scroll-mt-24 border-t border-rule-strong pt-6">
            <p className="label text-mute">Catalogue</p>
            <p className="lyric mt-4 !text-[24px]">Les modèles, les matières, les aciers et l’histoire de la Maison, réunis dans un même document.</p>
            <Link href="/contact" className="btn mt-8">
              <span>Demander le catalogue</span>
            </Link>
          </div>
          <div id="communiques" className="scroll-mt-24 border-t border-rule-strong pt-6">
            <p className="label text-mute">Contact presse</p>
            <p className="text mt-4">Journalistes, rédactions : pour un reportage à l’atelier, des visuels ou un entretien, écrivez-nous.</p>
            <p className="lyric mt-4 !text-[24px]">{site.phone}</p>
            <p className="mt-2">
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
            </p>
            <Link href="/contact?objet=presse" className="btn mt-8">
              <span>Écrire à la Maison</span>
            </Link>
          </div>
        </div>
      </section>
      <NextSection current="/presse" />
    </>
  );
}
