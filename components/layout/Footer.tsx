import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Logo } from '@/components/ui/Logo';
import type { NavItem } from '@/lib/nav';
import { site } from '@/lib/site';
import { CookieSettingsLink } from './Analytics';
import { LocaleSwitcher } from './LocaleSwitcher';

/**
 * Une seule barre en bas de page (brief V2) : la réassurance, les mêmes rubriques que le menu du haut,
 * puis une ligne discrète (livraison et retours, mentions légales, CGV, confidentialité, adresse, téléphone).
 */
export async function Footer({ nav }: { nav: NavItem[] }) {
  const t = await getTranslations('footer');
  const tc = await getTranslations('commitments');
  const reassurance = [tc('local'), tc('delivery'), tc('french'), tc('payment')];
  const shop = nav.filter((n) => n.side !== 'house');
  const house = nav.find((n) => n.side === 'house');

  return (
    <footer className="theme-light border-t border-rule-strong bg-bg text-fg">
      <div className="wrap">
        <ul className="label grid grid-cols-2 gap-y-3 border-b border-rule py-7 text-center md:grid-cols-4" aria-label={tc('title')}>
          {reassurance.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href="/" aria-label="Savignac" className="block w-[210px] text-center">
              <Logo />
              <span className="brand-sub mt-[8px] block text-[11px]">Coutellerie</span>
            </Link>
            <p className="mt-6 text-[15px] leading-relaxed text-soft">
              Fabriqués à Foix, en Ariège,
              <br />
              depuis le XVIII<sup>e</sup> siècle.
            </p>
          </div>
          <nav aria-label={t('menu')} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6">
            {shop.map((item) => (
              <div key={item.id}>
                <Link href={item.href} className="label inline-flex min-h-9 items-center">
                  <span className="lu">{item.label}</span>
                </Link>
                {item.columns ? (
                  <ul className="mt-2">
                    {item.columns
                      .flatMap((c) => c.links)
                      .filter((l) => !l.href.startsWith('/idees-cadeaux'))
                      .slice(0, 6)
                      .map((l) => (
                        <li key={l.href + l.label}>
                          <Link href={l.href} className="inline-flex min-h-8 items-center text-[14px] leading-snug text-soft">
                            <span className="lu">{l.label}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                ) : null}
              </div>
            ))}
            {house ? (
              <div className="sm:col-span-3 lg:col-span-1 lg:border-l lg:border-rule lg:pl-6">
                <Link href={house.href} className="label inline-flex min-h-9 items-center">
                  <span className="lu">{house.label}</span>
                </Link>
                <ul className="mt-2 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-1">
                  {house.columns?.flatMap((c) => c.links).map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex min-h-8 items-center text-[14px] leading-snug text-soft">
                        <span className="lu">{l.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </nav>
        </div>

        <div className="label-sm flex flex-col gap-4 border-t border-rule py-6 text-mute lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              [t('shipping'), '/livraison-retours'],
              [t('legal'), '/mentions-legales'],
              [t('cgvShort'), '/cgv'],
              [t('privacy'), '/confidentialite'],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-9 items-center">
                  <span className="lu">{label}</span>
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsLink />
            </li>
          </ul>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              {site.address.street}, {site.address.postalCode} {site.address.city}
            </li>
            <li>
              <a href={`tel:${site.phoneIntl}`} className="inline-flex min-h-9 items-center">
                <span className="lu">{site.phone}</span>
              </a>
            </li>
            {(['instagram', 'facebook'] as const).map((n) => (
              <li key={n}>
                <a href={site.social[n]} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center">
                  <span className="lu">{n}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="label-sm flex flex-wrap items-center justify-between gap-4 pb-8 text-mute">
          <p>{t('rights')}</p>
          <LocaleSwitcher />
        </div>
      </div>
    </footer>
  );
}
