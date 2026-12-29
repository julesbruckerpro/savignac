import type { CaseModel } from '@/components/product/CaseFinder';
import { commerce, productHref } from '@/lib/commerce';

/** Pour chaque pliant, les étuis et fourreaux proposés sur sa fiche (données du site actuel). */
export async function getCaseModels(locale: string): Promise<CaseModel[]> {
  const products = await commerce.getAllProducts(locale);
  const buy = (label: string) =>
    /fourreau en cuir/i.test(label) ? '/produit/fourreaux-en-cuir' : /étui/i.test(label) ? '/produit/etuis-en-cuir-port-horizontal-ou-vertical' : undefined;
  return products
    .filter((p) => p.category === 'poche')
    .map((p) => {
      // prix de la finition de base (la plus courante), complété par les étuis propres à d'autres finitions
      const base = p.variants.find((v) => v.sku === p.defaultVariantSku) ?? p.variants[0];
      const byLabel = new Map<string, number>((base?.cases ?? []).map((c) => [c.label, c.price]));
      for (const v of p.variants) for (const c of v.cases ?? []) if (!byLabel.has(c.label)) byLabel.set(c.label, c.price);
      const cases = [...byLabel.entries()].sort((a, b) => a[1] - b[1]).map(([label, price]) => ({ label, price, buyHref: buy(label) }));
      return { handle: p.handle, name: p.name, href: productHref(p), cases };
    })
    .filter((m) => m.cases.length > 0);
}
