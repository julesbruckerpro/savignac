import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Link } from '@/i18n/navigation';

export const metadata: Metadata = { title: 'À propos', description: 'L’histoire de la Coutellerie Savignac, l’atelier, la fabrication, nos couteaux, et où nous trouver.' };

/** À propos : les trois groupes du menu (brief V2). */
const GROUPS = [
  {
    title: 'Notre histoire',
    entries: [
      { title: 'Histoire', text: 'Quatre familles alliées, des Roques aux Montariol.', href: '/la-maison/histoire', image: '/images/archives/archive-facade-1920.jpg' },
      { title: 'L’atelier', text: 'L’atelier historique, Peysales, la boutique.', href: '/la-maison/latelier', image: '/images/atelier/atelier-17-etabli.jpg' },
      { title: 'La fabrication', text: 'Les étapes, les gestes, la production locale.', href: '/la-maison/la-fabrication', image: '/images/atelier/atelier-1.jpg' },
    ],
  },
  {
    title: 'Nos couteaux',
    entries: [
      { title: 'Gamme & brevets', text: 'Chaque modèle, son mécanisme, ses dépôts.', href: '/la-maison/notre-gamme', image: '/images/atelier/atelier-5.jpg' },
      { title: 'Friction ou système', text: 'Deux clous, ou un ressort : les plans.', href: '/friction-ou-systeme', image: '/images/produits/ariegeois-corne-noire.jpg' },
      { title: 'Aciers & entretien', text: 'Cinq aciers, et les gestes pour les garder.', href: '/guide-des-aciers', image: '/images/atelier/atelier-4.jpg' },
    ],
  },
  {
    title: 'Nous trouver',
    entries: [
      { title: 'Nos revendeurs', text: 'Plus d’une centaine de boutiques, en France et en Belgique.', href: '/revendeurs', image: '/images/boutique/boutique-15-angle.jpg' },
      { title: 'Presse', text: 'Articles, film, visite virtuelle.', href: '/presse', image: '/images/boutique/boutique-15-interieur.jpg' },
      { title: 'Contact', text: '15 rue des Marchands, Foix.', href: '/contact', image: '/images/boutique/savignac-maison-14.jpg' },
    ],
  },
];

export default async function HousePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Breadcrumb items={[{ label: 'À propos' }]} />
      <PageIntro title="À propos." text="Une échoppe du vieux Foix, quatre familles, deux ateliers et le même métier depuis le XVIIIᵉ siècle." />
      {GROUPS.map((g) => (
        <section key={g.title} className="wrap section-bottom" aria-label={g.title}>
          <h2 className="label border-b border-rule-strong pb-5">{g.title}</h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 pt-10 sm:grid-cols-3">
            {g.entries.map((e, i) => (
              <Link key={e.href} href={e.href} className="group block" data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span className="relative block aspect-[3/2] w-full overflow-hidden">
                  <Image src={e.image} alt="" fill sizes="(min-width: 640px) 31vw, 92vw" className={e.image.includes('/produits/') ? 'knife object-contain' : 'bw object-cover'} />
                </span>
                <span className="h3 mt-6 block">
                  <span className="lu lu-group">{e.title}</span>
                </span>
                <span className="text-s mt-2 block">{e.text}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
