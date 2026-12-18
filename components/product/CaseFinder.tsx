'use client';

import { useId, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { formatPriceShort } from '@/lib/format';

export interface CaseModel {
  handle: string;
  name: string;
  href: string;
  cases: { label: string; price: number; buyHref?: string }[];
}

/**
 * Trouver l'étui de son couteau (brief V2) : on choisit le modèle, on voit les étuis et fourreaux qui lui vont,
 * leur taille et leur prix, tels que proposés sur la fiche du couteau.
 */
export function CaseFinder({ models }: { models: CaseModel[] }) {
  const [handle, setHandle] = useState(models[0]?.handle ?? '');
  const id = useId();
  const model = models.find((m) => m.handle === handle) ?? models[0];
  if (!model) return null;
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <label htmlFor={id} className="label">
          Votre couteau
        </label>
        <select id={id} value={model.handle} onChange={(e) => setHandle(e.target.value)} className="field mt-2 w-full">
          {models.map((m) => (
            <option key={m.handle} value={m.handle}>
              {m.name}
            </option>
          ))}
        </select>
        <p className="text-s mt-4">Avec un couteau neuf, l’étui se choisit directement sur sa fiche, au moment de l’achat.</p>
      </div>
      <ul className="border-t border-rule-strong lg:col-span-7 lg:col-start-6" aria-live="polite">
        {model.cases.map((c) => (
          <li key={c.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule py-5">
            <span className="text-[17px]">{c.label}</span>
            <span className="flex items-baseline gap-6">
              <span className="price text-[15px] text-soft">{c.price ? `+ ${formatPriceShort(c.price)} avec le couteau` : 'inclus avec le couteau'}</span>
              {c.buyHref ? (
                <Link href={c.buyHref} className="label inline-flex min-h-11 items-center">
                  <span className="lu is-on">Acheter seul</span>
                </Link>
              ) : null}
            </span>
          </li>
        ))}
        <li className="pt-6">
          <Link href={model.href} className="label inline-flex min-h-11 items-center">
            <span className="lu is-on">Voir {model.name}</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
