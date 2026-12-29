import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { Schema } from '@/components/editorial/Schema';
import { NextSection } from '@/components/layout/NextSection';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Link } from '@/i18n/navigation';
import { commerce } from '@/lib/commerce';
import { formatPriceShort } from '@/lib/format';
import { typo } from '@/lib/typo';

export const metadata: Metadata = { title: 'Friction ou système', description: 'Couteau à friction, dit « deux clous », ou couteau à système à cran plat : comprendre la différence avant de choisir.' };


export default async function MechanismsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const friction = (await commerce.getCollection('friction', locale))!.listings;
  const systeme = (await commerce.getCollection('systeme', locale))!.listings;
  const min = (ls: { fromPrice: number }[]) => formatPriceShort(Math.min(...ls.map((l) => l.fromPrice)));
  const cols = [
    {
      schema: <Schema kind="friction" />,
      label: 'À friction · deux clous · L’Ariégeois',
      title: 'Une lame, un manche, deux clous.',
      text: [
        'Le couteau du berger pyrénéen, héritier du capucin. La lame tourne sur un clou, s’arrête sur l’autre ; rien d’autre. Léger, franc, fidèle.',
        'Un clou de rotation riveté, un clou de butée à l’arrière : c’est le frottement de la lame entre les deux flancs du manche qui la tient. Quand la matière sèche, la friction se relâche ; elle se resserre en quelques coups de marteau.',
        'Le Phasme est monté à friction avec une lentille dite piémontaise : il s’ouvre et se ferme d’une main et reste bloqué en position ouverte.',
      ],
      models: friction,
      href: '/couteaux/friction',
      cta: `Voir les couteaux à friction · dès ${min(friction)}`,
    },
    {
      schema: <Schema kind="systeme" />,
      label: 'À système · cran plat · Le Roques',
      title: 'Un ressort qui retient la lame.',
      text: [
        'Le dos du manche porte un ressort qui s’appuie sur le talon de la lame et la maintient ouverte. Difficile de le refermer par mégarde.',
        'À 90°, la lame marque un arrêt ; il faut prolonger la flexion pour la refermer. C’est ce qui distingue le cran plat du cran forcé classique.',
        'Sur Le Capi, le ressort maintient la lame ouverte, la ramène à 90°, puis l’entraîne en position fermée.',
      ],
      models: systeme,
      href: '/couteaux/systeme',
      cta: `Voir les couteaux à système · dès ${min(systeme)}`,
    },
  ];
  return (
    <>
      <Breadcrumb items={[{ label: 'À propos', href: '/la-maison' }, { label: 'Friction ou système' }]} />
      <PageIntro title="Friction ou système." text="Deux façons de tenir une lame ouverte. La première n’a besoin que de deux clous ; la seconde ajoute un ressort." />
      <section className="wrap section-bottom">
        <div className="grid grid-cols-1 gap-x-16 gap-y-16 border-t border-rule-strong pt-12 md:grid-cols-2">
          {cols.map((c, i) => (
            <article key={c.href} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <div className="border-b border-rule pb-8 text-fg">{c.schema}</div>
              <p className="label mt-8 text-mute">{c.label}</p>
              <h2 className="lyric mt-4">{c.title}</h2>
              {c.text.map((p, j) => (
                <p key={j} className="text mt-5">
                  {typo(p)}
                </p>
              ))}
              <ul className="mt-8 border-t border-rule">
                {c.models.map((l) => (
                  <li key={l.id} className="border-b border-rule">
                    <Link href={l.href} className="group flex min-h-12 items-baseline justify-between gap-4 py-3">
                      <span className="text-[17px]">
                        <span className="lu lu-group">{l.name}</span>
                      </span>
                      <span className="price text-[14px] text-mute">{l.fromPrice === l.toPrice ? formatPriceShort(l.fromPrice) : `dès ${formatPriceShort(l.fromPrice)}`}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={c.href} className="btn mt-8">
                <span>{c.cta}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <NextSection current="/friction-ou-systeme" />
    </>
  );
}
