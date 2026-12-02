import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, KeyRound, Repeat, Unlock } from "lucide-react";

import { GovernanceDiagram } from "@/components/governance-diagram";
import { T, useTranslation } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { AI_PACK_PRICE_PER_FILE, SOLIDARITY_SHARE, TIERS, simulate } from "@/lib/economic-model";

export const Route = createFileRoute("/gouvernance")({
  head: () => ({
    meta: [
      { title: "Gouvernance & commun numérique territorial | projets.re" },
      { name: "description", content: "Une gouvernance multi-partenariale et un modèle économique mutualisé qui font de projets.re un jumeau numérique commun du territoire." },
      { property: "og:title", content: "Gouvernance & commun numérique territorial" },
      { property: "og:description", content: "Cinq collèges, un socle partagé, des coûts divisés entre tous les acteurs." },
      { property: "og:url", content: "/gouvernance" },
    ],
    links: [{ rel: "canonical", href: "/gouvernance" }],
  }),
  component: GouvernancePage,
});

const PILOT = { counts: { animateur: 8, accompagnateur: 6, financeur: 4 }, aiFiles: 3000 };

const TWIN = [
  { title: "Cartographie vivante", text: "Quels projets émergent, où, sur quelles thématiques, avec quelles ressources manquantes." },
  { title: "Synergies détectées", text: "Les projets voisins ou complémentaires sont reliés pour mutualiser et co-candidater." },
  { title: "Impact consolidé", text: "Le diagnostic à huit axes agrège l'impact réel des projets sur chaque bassin de vie." },
];

const PILLARS = [
  { icon: Eye, title: "Holoptisme", text: "Chaque acteur voit l'ensemble des projets, besoins et synergies." },
  { icon: KeyRound, title: "Souveraineté", text: "Le porteur reste maître de sa fiche, de ses données et de sa réciprocité." },
  { icon: Repeat, title: "Dites-le-nous une fois", text: "Une fiche unique répond à plusieurs guichets sans réécriture." },
  { icon: Unlock, title: "Anti-captivité", text: "Code et règles partagés : aucun verrou propriétaire pour le territoire." },
];

const eur = (n: number) => `${n.toLocaleString("fr-FR")} €`;

function GouvernancePage() {
  useTranslation();
  const sim = simulate(PILOT);
  return (
    <div className="bg-background text-foreground">
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary"><T>{"Gouvernance"}</T></p>
          <h1 className="mt-4 font-display text-5xl leading-tight md:text-6xl"><T>{"Un commun numérique pour le territoire"}</T></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"><T>{"projets.re n'appartient à aucune institution seule : il est co-gouverné par tous les acteurs qui font naître les projets locaux, et financé ensemble pour coûter moins à chacun."}</T></p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-6 font-display text-3xl"><T>{"Une gouvernance multi-partenariale"}</T></h2>
        <GovernanceDiagram />
        <p className="mt-6 text-muted-foreground"><T>{"Forme envisagée : SCIC ou association multi-collèges. Chaque collège siège à l'assemblée du commun et décide des évolutions du socle."}</T></p>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-3xl"><T>{"Le jumeau numérique du territoire"}</T></h2>
          <p className="mt-3 max-w-2xl text-muted-foreground"><T>{"Il ne modélise pas des bâtiments, mais le métabolisme des initiatives locales."}</T></p>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {TWIN.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-border bg-card p-6">
                <span className="font-display text-4xl text-primary">{i + 1}</span>
                <h3 className="mt-2 font-semibold"><T>{s.title}</T></h3>
                <p className="mt-2 text-sm text-muted-foreground"><T>{s.text}</T></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="font-display text-3xl"><T>{"Un modèle multi-acteurs qui réduit les coûts"}</T></h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-muted p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground"><T>{"En silos"}</T></p>
            <p className="mt-3 font-display text-4xl"><T>{"500 k€ – 1 M€"}</T></p>
            <p className="mt-2 text-sm text-muted-foreground"><T>{"Chaque institution achète et maintient son propre portail ; les porteurs réécrivent leur dossier à chaque guichet. Ordre de grandeur cumulé, illustratif."}</T></p>
          </div>
          <div className="rounded-xl border border-primary/40 bg-primary/5 p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary"><T>{"En commun"}</T></p>
            <p className="mt-3 font-display text-4xl">{eur(sim.expenses)} <span className="text-base text-muted-foreground"><T>{"/ an"}</T></span></p>
            <p className="mt-2 text-sm text-muted-foreground"><T>{"Un seul socle, hébergement, IA, maintenance et animation partagés entre tous les partenaires."}</T></p>
          </div>
        </div>

        <div className="mt-10 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-muted">
              <tr><th className="p-3"><T>{"Rôle"}</T></th><th className="p-3"><T>{"Cotisation annuelle"}</T></th><th className="p-3"><T>{"Crédits IA inclus"}</T></th></tr>
            </thead>
            <tbody>
              {TIERS.map((t) => (
                <tr key={t.id} className="border-t border-border"><td className="p-3 font-medium"><T>{t.name}</T></td><td className="p-3">{eur(t.price)}</td><td className="p-3">{t.aiCredits}</td></tr>
              ))}
              <tr className="border-t border-border"><td className="p-3 font-medium"><T>{"Porteurs de projets & citoyens"}</T></td><td className="p-3"><T>{"Gratuit"}</T></td><td className="p-3"><T>{"Accès libre"}</T></td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          <T>{"Usage de l'IA : pack d'instruction à"}</T> {eur(AI_PACK_PRICE_PER_FILE)} <T>{"par dossier, dont"}</T> {Math.round(SOLIDARITY_SHARE * 100)} % <T>{"versés au fonds solidaire des porteurs sans budget."}</T>
        </p>

        <div className="mt-8 grid gap-4 rounded-xl border border-border bg-card p-6 sm:grid-cols-4">
          <div><p className="text-xs uppercase text-muted-foreground"><T>{"Partenaires"}</T></p><p className="font-display text-2xl">{sim.partners}</p></div>
          <div><p className="text-xs uppercase text-muted-foreground"><T>{"Recettes"}</T></p><p className="font-display text-2xl">{eur(sim.revenue)}</p></div>
          <div><p className="text-xs uppercase text-muted-foreground"><T>{"Dépenses"}</T></p><p className="font-display text-2xl">{eur(sim.expenses)}</p></div>
          <div><p className="text-xs uppercase text-muted-foreground"><T>{"Solde"}</T></p><p className="font-display text-2xl text-primary">{eur(sim.balance)}</p></div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground"><T>{"Territoire pilote illustratif : 8 animateurs, 6 accompagnateurs, 4 financeurs, 3 000 dossiers instruits par an."}</T></p>
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-3xl"><T>{"Les quatre piliers du commun"}</T></h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {PILLARS.map((p) => (
              <li key={p.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border border-border bg-card p-6">
                <p.icon className="size-7 shrink-0 text-primary" strokeWidth={1.5} />
                <div className="min-w-0"><h3 className="font-semibold"><T>{p.title}</T></h3><p className="mt-1 text-sm text-muted-foreground"><T>{p.text}</T></p></div>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild><Link to="/devenir-partenaire"><T>{"Devenir partenaire"}</T></Link></Button>
            <Button asChild variant="outline"><Link to="/territoire"><T>{"Simuler le budget"}</T></Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
