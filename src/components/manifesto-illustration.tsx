import { T } from "@/components/language-provider";

/** Illustration: a narrow top-down funnel vs a living bottom-up network. */
export function ManifestoIllustration() {
  const seeds = [
    [70, 330], [120, 350], [170, 320], [220, 345], [270, 330], [95, 300], [245, 300],
  ];
  const nodes: [number, number][] = [
    [560, 300], [620, 250], [690, 300], [760, 240], [820, 300], [650, 170], [740, 160], [600, 330], [790, 340],
  ];
  const links: [number, number][] = [[0,1],[1,2],[2,3],[3,4],[1,5],[5,6],[6,3],[2,6],[0,7],[4,8],[7,2],[8,2],[5,2]];
  return (
    <figure className="rounded-2xl border border-border bg-card p-4 shadow-sm md:p-8">
      <svg viewBox="0 0 900 420" role="img" aria-labelledby="manifesto-title" className="h-auto w-full">
        <title id="manifesto-title">Appel à projets descendant face à l'écoute à projets ascendante</title>
        {/* Left: top-down funnel */}
        <rect x="160" y="30" width="20" height="40" rx="4" className="fill-foreground" />
        <path d="M60 80 H280 L190 200 V250 H150 V200 Z" className="fill-muted stroke-foreground" strokeWidth="2" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M170 ${90 + i * 30} v18`} className="stroke-foreground" strokeWidth="2" markerEnd="url(#arrow)" />
        ))}
        {seeds.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" className={i === 2 ? "fill-primary" : "fill-muted-foreground/40"} />
        ))}
        <path d="M170 250 V308" className="stroke-primary" strokeWidth="3" strokeDasharray="4 4" />
        {/* divider */}
        <line x1="450" y1="40" x2="450" y2="390" className="stroke-border" strokeWidth="2" strokeDasharray="6 8" />
        {/* Right: bottom-up network rising from ground */}
        <path d="M500 370 Q700 350 880 370" className="fill-none stroke-primary/40" strokeWidth="10" strokeLinecap="round" />
        {links.map(([a, b], i) => { const A = nodes[a]!; const B = nodes[b]!; return (
          <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} className="stroke-primary/60" strokeWidth="2" />);
        })}
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y} x2={x} y2="365" className="stroke-primary/25" strokeWidth="1.5" />
            <circle cx={x} cy={y} r={i > 4 && i < 7 ? 16 : 11} className="fill-primary stroke-background" strokeWidth="3" />
          </g>
        ))}
        <circle cx="695" cy="200" r="150" className="fill-none stroke-primary/20" strokeWidth="1.5" strokeDasharray="2 6" />
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="fill-foreground" />
          </marker>
        </defs>
      </svg>
      <figcaption className="mt-4 grid gap-4 text-sm md:grid-cols-2">
        <div>
          <p className="font-semibold"><T>{"Appel à projets : le tamis"}</T></p>
          <p className="text-muted-foreground"><T>{"Un cadre fixé d'en haut, une date couperet, un seul lauréat sur sept."}</T></p>
        </div>
        <div>
          <p className="font-semibold text-primary"><T>{"Écoute à projets : le terreau"}</T></p>
          <p className="text-muted-foreground"><T>{"Les initiatives poussent du sol, se voient, se relient et attirent plusieurs financeurs."}</T></p>
        </div>
      </figcaption>
    </figure>
  );
}
