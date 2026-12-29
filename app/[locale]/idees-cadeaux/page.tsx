import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PageIntro } from '@/components/editorial/PageIntro';
import { ProductCard, ProductGrid } from '@/components/product/ProductCard';
import Image from 'next/image';
import { NextSection } from '@/components/layout/NextSection';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { giftRows } from '@/content/gifts';
import { Link } from '@/i18n/navigation';
import { commerce, matches, productHref } from '@/lib/commerce';
import { finishLabel } from '@/lib/configurator';

export const metadata: Metadata = { title: 'Idées cadeaux', description: 'Offrir un couteau de Foix : nos sélections par budget, de 47 € aux lames damas, et le bon cadeau. Gravure sur la lame, livraison offerte dès 100 € en France.' };

export default async function GiftsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const products = await commerce.getAllProducts(locale);
  const listings = await commerce.getListings(locale);

  return (
    <>
      <Breadcrumb items={[{ label: 'Idées cadeaux' }]} />
      <PageIntro title="Offrir un couteau de Foix." text="Un objet qui dure, qui se transmet, qui garde la trace des mains." />
      <section className="wrap section-bottom" aria-labelledby="bon-cadeau">
        <Link href="/produit/bon-cadeau" className="card group grid grid-cols-1 items-center gap-x-8 gap-y-6 border-y border-rule-strong py-8 md:grid-cols-12">
          <span className="relative block aspect-[16/10] w-full overflow-hidden md:col-span-4">
            <Image src="/images/produits/bon-cadeau.jpg" alt="Le bon cadeau de la Coutellerie Savignac" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
          </span>
          <span className="block md:col-span-7 md:col-start-6">
            <span className="label block text-mute">Le bon cadeau</span>
            <span id="bon-cadeau" className="title is-46 mt-4 block">
              Laisser choisir.
            </span>
            <span className="text mt-4 block max-w-[52ch]">De 50 € à 200 €, envoyé par e-mail avec un code à utiliser sur le site. À offrir quand on hésite entre deux manches.</span>
            <span className="label mt-6 inline-flex min-h-11 items-center">
              <span className="lu lu-group is-on">Offrir un bon cadeau</span>
            </span>
          </span>
        </Link>
      </section>
      {giftRows.map((row) => (
        <section key={row.title} className="wrap section-bottom">
          <h2 className="h3 border-b border-rule-strong pb-5">{row.title}</h2>
          <ProductGrid className="pt-10">
            {row.picks.map((pick, i) => {
              const product = products.find((p) => p.handle === pick.product);
              if (!product) return null;
              const candidates = listings.filter((l) => l.productHandle === product.handle);
              const listing = candidates.find((l) => !l.preset?.mecanisme || l.preset.mecanisme === pick.options?.mecanisme) ?? candidates[0];
              if (pick.whole || !pick.options) return <ProductCard key={i} listing={listing} index={i} />;
              const variant = product.variants.filter((v) => matches(v, pick.options)).sort((a, b) => a.price - b.price)[0];
              if (!variant) return null;
              return (
                <ProductCard
                  key={i}
                  listing={listing}
                  index={i}
                  override={{
                    href: productHref(product, variant.options),
                    image: variant.images.troisQuarts,
                    imageAlt: `${listing.name}, ${finishLabel(product, variant).toLowerCase()}`,
                    price: variant.price,
                    label: finishLabel(product, variant),
                  }}
                />
              );
            })}
          </ProductGrid>
        </section>
      ))}
      <section className="wrap section-bottom">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 border-t border-rule-strong pt-12 md:grid-cols-2">
          <div data-reveal>
            <p className="label text-mute">Gravure sur la lame</p>
            <p className="lyric mt-4 max-w-[22ch]">Faites graver un prénom, une date : + 12 €</p>
            <p className="text mt-4">La gravure se choisit sur la fiche de chaque couteau pliant, avec un aperçu sur la lame. Elle est réalisée à l’atelier de Foix.</p>
            <Link href="/modele/le-roques" className="label mt-6 inline-flex min-h-11 items-center">
              <span className="lu is-on">Composer un Roques</span>
            </Link>
          </div>
          <div data-reveal style={{ ['--d' as string]: '80ms' }}>
            <p className="label text-mute">Livraison</p>
            <p className="lyric mt-4 max-w-[22ch]">Offerte dès 100 € en France.</p>
            <p className="text mt-4">Colissimo suivi, remis contre signature. Couteaux à friction expédiés sous 48 h, autres couteaux sous une semaine.</p>
            <Link href="/livraison-retours" className="label mt-6 inline-flex min-h-11 items-center">
              <span className="lu is-on">Livraison et retours</span>
            </Link>
          </div>
        </div>
      </section>
      <NextSection current="/idees-cadeaux" />
    </>
  );
}
