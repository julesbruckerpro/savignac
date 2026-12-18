import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Configurator, type UpsellLine } from '@/components/product/Configurator';
import { ProductCard, ProductGrid } from '@/components/product/ProductCard';
import { HouseStrip } from '@/components/editorial/HouseStrip';
import { commerce, type Product } from '@/lib/commerce';
import { formatPriceShort } from '@/lib/format';
import { site } from '@/lib/site';
import { Link } from '@/i18n/navigation';

const CATEGORY: Record<string, { label: string; href: string; back: string }> = {
  poche: { label: 'Pliants', href: '/couteaux/poche', back: 'Tous les pliants' },
  table: { label: 'Tables', href: '/couteaux/table', back: 'Tous les couteaux de table' },
  cuisine: { label: 'Cuisines', href: '/couteaux/cuisine', back: 'Tous les couteaux de cuisine' },
  fixes: { label: 'Fixes', href: '/couteaux/fixes', back: 'Toutes les lames fixes' },
  accessoires: { label: 'Accessoires', href: '/couteaux/accessoires', back: 'Tous les accessoires' },
};

export function productMetadata(product: Product): Metadata {
  const path = `${product.template === 'modele' ? '/modele' : '/produit'}/${product.handle}`;
  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: path },
    openGraph: { title: product.seo.title, description: product.seo.description, images: product.listings[0]?.image ? [product.listings[0].image] : undefined },
  };
}

/** Gabarit commun aux fiches modèle (configurateur complet) et aux fiches simples. */
export async function ProductPage({ product, locale }: { product: Product; locale: string }) {
  const t = await getTranslations('config');
  const all = await commerce.getAllProducts(locale);
  const listings = await commerce.getListings(locale);

  const upsells: UpsellLine[] = (product.upsells ?? [])
    .map((h) => all.find((p) => p.handle === h))
    .filter((p): p is Product => !!p)
    .map((p) => {
      const min = Math.min(...p.variants.map((v) => v.price));
      const max = Math.max(...p.variants.map((v) => v.price));
      return { name: p.name, href: `/produit/${p.handle}`, price: min === max ? formatPriceShort(min) : `dès ${formatPriceShort(min)}` };
    });
  if (product.category !== 'accessoires') upsells.push({ name: 'Aciers & entretien', href: '/guide-des-aciers', price: 'Lire' });

  const related = listings.filter((l) => l.productHandle !== product.handle && l.category === product.category && !l.id.endsWith('cran-plat')).slice(0, 3);
  const fallback = related.length < 3 ? listings.filter((l) => l.category === 'poche' && l.productHandle !== product.handle && !related.includes(l)).slice(0, 3 - related.length) : [];
  const cat = CATEGORY[product.category];
  const prices = product.variants.map((v) => v.price);
  const path = `${product.template === 'modele' ? '/modele' : '/produit'}/${product.handle}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.seo.description,
    brand: { '@type': 'Brand', name: 'Savignac' },
    image: product.listings[0]?.image ? site.url + product.listings[0].image : undefined,
    url: site.url + path,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: (Math.min(...prices) / 100).toFixed(2),
      highPrice: (Math.max(...prices) / 100).toFixed(2),
      offerCount: product.variants.length,
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <Breadcrumb items={product.handle === 'bon-cadeau' ? [{ label: 'Idées cadeaux', href: '/idees-cadeaux' }, { label: product.name }] : [{ label: cat.label, href: cat.href }, { label: product.name }]} />
      <div className="wrap -mt-1">
        <Link href={product.handle === 'bon-cadeau' ? '/idees-cadeaux' : cat.href} className="label-sm inline-flex min-h-11 items-center gap-2 text-mute hover:text-fg">
          <span aria-hidden="true">←</span>
          <span className="lu">{product.handle === 'bon-cadeau' ? 'Toutes les idées cadeaux' : cat.back}</span>
        </Link>
      </div>
      <Configurator product={product} upsells={upsells} />
      {product.category !== 'accessoires' ? <HouseStrip /> : null}
      <section className="wrap section">
        <h2 className="label border-b border-rule-strong pb-5">{product.category === 'accessoires' ? 'À voir aussi' : t('sameWorkshop')}</h2>
        <ProductGrid className="pt-10">
          {[...related, ...fallback].map((l, i) => (
            <ProductCard key={l.id} listing={l} index={i} />
          ))}
        </ProductGrid>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
