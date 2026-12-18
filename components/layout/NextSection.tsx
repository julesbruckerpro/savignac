import { Link } from '@/i18n/navigation';

/**
 * Ordre de lecture du site (brief V2) : chaque page se termine par un lien vers la rubrique suivante,
 * pour qu'on puisse parcourir le site sans repasser par le menu.
 */
export const PAGE_ORDER: { label: string; href: string }[] = [
  { label: 'Pliants', href: '/couteaux/poche' },
  { label: 'Tables', href: '/couteaux/table' },
  { label: 'Cuisines', href: '/couteaux/cuisine' },
  { label: 'Fixes', href: '/couteaux/fixes' },
  { label: 'Accessoires', href: '/couteaux/accessoires' },
  { label: 'Idées cadeaux', href: '/idees-cadeaux' },
  { label: 'Notre histoire', href: '/la-maison/histoire' },
  { label: 'L’atelier', href: '/la-maison/latelier' },
  { label: 'La fabrication', href: '/la-maison/la-fabrication' },
  { label: 'Gamme & brevets', href: '/la-maison/notre-gamme' },
  { label: 'Friction ou système', href: '/friction-ou-systeme' },
  { label: 'Aciers & entretien', href: '/guide-des-aciers' },
  { label: 'Nos revendeurs', href: '/revendeurs' },
  { label: 'Presse', href: '/presse' },
  { label: 'Contact', href: '/contact' },
];

/** Lien de fin de page vers la rubrique suivante. `current` = chemin de la page (sans langue). */
export function NextSection({ current }: { current: string }) {
  const i = PAGE_ORDER.findIndex((p) => p.href === current);
  const next = PAGE_ORDER[(i + 1) % PAGE_ORDER.length];
  if (i < 0 || !next) return null;
  return (
    <nav aria-label="Rubrique suivante" className="wrap section-bottom">
      <Link href={next.href} className="group flex items-end justify-between gap-6 border-t border-rule-strong pt-8">
        <span>
          <span className="label block text-mute">Rubrique suivante</span>
          <span className="title is-46 mt-3 block">
            <span className="lu lu-group">{next.label}</span>
          </span>
        </span>
        <span aria-hidden="true" className="title is-46 transition-transform duration-500 group-hover:translate-x-2">
          →
        </span>
      </Link>
    </nav>
  );
}
