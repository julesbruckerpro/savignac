/**
 * Plans d'Olivier (PDF vectoriels convertis en SVG, pivotés lame à gauche, trait noir) avec repères numérotés.
 * Le dessin est une image ; les numéros sont posés par-dessus, dans le même repère (viewBox identique).
 */
type Callout = { n: number; x: number; y: number; side: 'top' | 'bottom' };
type SchemaDef = { src: string; box: [number, number, number, number]; label: string; callouts: Callout[]; legend: string[] };

export const SCHEMAS: Record<'friction' | 'systeme', SchemaDef> = {
  friction: {
    src: '/images/schemas/ariegeois-friction.svg',
    box: [111.6, -359.6, 590.0, 110.3],
    label: 'Plan de L’Ariégeois à friction : la lame, le clou de rotation, le clou de butée et le manche',
    callouts: [
      { n: 1, x: 240, y: -300, side: 'top' },
      { n: 2, x: 403.8, y: -310.3, side: 'top' },
      { n: 3, x: 425.4, y: -323.2, side: 'bottom' },
      { n: 4, x: 576, y: -300, side: 'bottom' },
    ],
    legend: ['La lame', 'Le clou de rotation', 'Le clou de butée', 'Le manche'],
  },
  systeme: {
    src: '/images/schemas/roques-systeme.svg',
    box: [135.2, -362.7, 565.7, 120.5],
    label: 'Plan du Roques à système : la lame, le ressort, les platines, l’axe et les goupilles',
    callouts: [
      { n: 1, x: 248, y: -304.7, side: 'top' },
      { n: 2, x: 502.3, y: -328.7, side: 'top' },
      { n: 3, x: 538.3, y: -292.7, side: 'bottom' },
      { n: 4, x: 408.7, y: -313.4, side: 'top' },
      { n: 5, x: 634.9, y: -294.1, side: 'bottom' },
    ],
    legend: ['La lame', 'Le ressort', 'Les platines', 'L’axe', 'Les goupilles'],
  },
};

const M = 34;

export function Schema({ kind }: { kind: keyof typeof SCHEMAS }) {
  const s = SCHEMAS[kind];
  const [x, y, w, h] = s.box;
  return (
    <figure>
      <svg viewBox={`${x} ${y - M} ${w} ${h + 2 * M}`} className="h-auto w-full text-fg" role="img" aria-label={s.label}>
        <image href={s.src} x={x} y={y} width={w} height={h} />
        {s.callouts.map((c) => {
          const ly = c.side === 'top' ? y - M + 11 : y + h + M - 11;
          return (
            <g key={c.n}>
              <line x1={c.x} y1={c.y} x2={c.x} y2={c.side === 'top' ? ly + 8 : ly - 8} stroke="currentColor" strokeWidth="0.6" strokeDasharray="1.5 2.5" />
              <circle cx={c.x} cy={c.y} r="1.8" fill="currentColor" />
              <circle cx={c.x} cy={ly} r="8" fill="none" stroke="currentColor" strokeWidth="0.7" />
              <text x={c.x} y={ly + 3.4} textAnchor="middle" fill="currentColor" className="font-sans text-[9.5px]">
                {c.n}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        <ol className="mt-6 grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2">
          {s.legend.map((l, i) => (
            <li key={l} className="flex items-baseline gap-3 text-[15px] text-soft">
              <span className="label-sm w-5 flex-none text-fg">{i + 1}</span>
              {l}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
