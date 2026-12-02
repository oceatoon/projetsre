import { T } from "@/components/language-provider";

const COLLEGES = [
  { label: "Financeurs", sub: "Région, Département, ADEME" },
  { label: "Accompagnateurs", sub: "Technopole, BGE, chambres" },
  { label: "Animateurs", sub: "EPCI, communes, tiers-lieux" },
  { label: "Enseignement & recherche", sub: "Université, formation" },
  { label: "Société civile", sub: "Porteurs, citoyens" },
];

/** Schéma : cinq collèges autour du jumeau numérique commun du territoire. */
export function GovernanceDiagram() {
  const cx = 400, cy = 300, r = 220;
  const nodes = COLLEGES.map((c, i) => {
    const a = (-90 + (i * 360) / COLLEGES.length) * (Math.PI / 180);
    return { ...c, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <figure className="rounded-2xl border border-border bg-card p-4">
      <svg viewBox="0 0 800 600" className="h-auto w-full" role="img" aria-label="Schéma de gouvernance du commun territorial">
        <circle cx={cx} cy={cy} r={r} fill="none" className="stroke-border" strokeDasharray="6 8" />
        {nodes.map((n, i) => {
          const m = nodes[(i + 1) % nodes.length]!;
          return (
            <g key={n.label}>
              <line x1={cx} y1={cy} x2={n.x} y2={n.y} className="stroke-primary/50" strokeWidth={2} />
              <line x1={n.x} y1={n.y} x2={m.x} y2={m.y} className="stroke-primary/20" strokeWidth={1.5} />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={95} className="fill-primary" />
        <text x={cx} y={cy - 18} textAnchor="middle" className="fill-primary-foreground text-[15px] font-semibold"><T>{"Jumeau numérique"}</T></text>
        <text x={cx} y={cy + 2} textAnchor="middle" className="fill-primary-foreground text-[15px] font-semibold"><T>{"commun"}</T></text>
        <text x={cx} y={cy + 26} textAnchor="middle" className="fill-primary-foreground/80 text-[12px]"><T>{"projets · besoins · impact"}</T></text>
        {nodes.map((n) => (
          <g key={n.label}>
            <rect x={n.x - 110} y={n.y - 32} width={220} height={64} rx={14} className="fill-background stroke-primary" strokeWidth={1.5} />
            <text x={n.x} y={n.y - 5} textAnchor="middle" className="fill-foreground text-[14px] font-semibold"><T>{n.label}</T></text>
            <text x={n.x} y={n.y + 15} textAnchor="middle" className="fill-muted-foreground text-[11px]"><T>{n.sub}</T></text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">
        <T>{"Cinq collèges co-gouvernent un même socle ; chaque portail partenaire est un filtre sur ce commun, jamais une copie."}</T>
      </figcaption>
    </figure>
  );
}
