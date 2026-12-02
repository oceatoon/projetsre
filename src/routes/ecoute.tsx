import { T, useTranslation } from "@/components/language-provider";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Handshake, Layers, Megaphone, Sprout } from "lucide-react";

import { ManifestoIllustration } from "@/components/manifesto-illustration";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/ecoute")({
  head: () => ({
    meta: [
      { title: "Manifeste — l'écoute à projets face à l'appel à projets | projets.re" },
      { name: "description", content: "Pourquoi passer d'appels à projets descendants à une écoute à projets continue, ouverte et coopérative sur le territoire." },
      { property: "og:title", content: "Manifeste de l'écoute à projets" },
      { property: "og:description", content: "Le tamis rigide face au terreau vivant : posture, temporalité, coopération et accompagnement." },
    ],
  }),
  component: EcoutePage,
});

const THEMES = [
  { icon: Megaphone, title: "La posture",
    top: "« Répondez à mon cahier des charges » : le cadre est fixé en bureau, le porteur tord son idée pour entrer dans les cases.",
    bottom: "« Dites-nous ce qui émerge » : le territoire écoute en permanence et reconnaît l'intelligence du terrain." },
  { icon: Clock, title: "La temporalité",
    top: "Fenêtre de 6 à 8 semaines, date couperet ; seuls les porteurs déjà outillés tiennent la course.",
    bottom: "Dépôt à tout moment ; l'idée mûrit progressivement au rythme réel du projet." },
  { icon: Handshake, title: "La relation entre porteurs",
    top: "Concours à somme nulle : on cache ses idées, 17 dossiers sur 20 finissent rejetés sans retour.",
    bottom: "Holoptisme : tout est visible, les voisins se découvrent et coopèrent, même sans subvention." },
  { icon: Layers, title: "Le rôle du financeur",
    top: "Jury et contrôleur : une réponse binaire, retenu ou rejeté, un dossier jetable par appel.",
    bottom: "Catalyseur : une fiche unique, réutilisée par tous, évaluée sur l'impact et la réciprocité." },
];

const TABLE = [
  ["Rôle du financeur", "Jury, instructeur de conformité", "Partenaire, facilitateur de synergies"],
  ["Nature de la réponse", "Binaire : retenu / rejeté", "Continue : maturation, maillage, orientation"],
  ["Effort de saisie", "Un dossier spécifique par appel", "Une fiche unique, réutilisable"],
  ["Critère d'évaluation", "Conformité aux critères", "Impact réel, réciprocité, ancrage local"],
  ["Accompagnement", "Rare, réservé aux lauréats", "Dès l'amont : IA, diagnostic, boussole"],
];

const STEPS = [
  { title: "Un socle commun", text: "La plateforme recueille en continu toutes les initiatives du territoire dans un registre ouvert." },
  { title: "Les appels deviennent des filtres", text: "Quand une enveloppe s'ouvre, le financeur filtre les projets existants au lieu d'exiger de nouveaux dossiers." },
  { title: "Le multi-financement", text: "Une même fiche reçoit une aide régionale, un mécène, l'appui d'étudiants et un vote citoyen." },
];

function EcoutePage() {
  useTranslation();
  return (
    <div className="bg-background text-foreground">
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary"><T>{"Manifeste"}</T></p>
          <h1 className="mt-4 font-display text-5xl leading-tight md:text-6xl"><T>{"Du tamis au terreau"}</T></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"><T>{"L'appel à projets trie selon un cadre décidé d'en haut. L'écoute à projets fait pousser ce que le territoire porte déjà. projets.re ne supprime pas les appels : il les ré-ancre sur un socle vivant."}</T></p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16"><ManifestoIllustration /></section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="mb-6 hidden grid-cols-2 gap-6 text-sm font-semibold uppercase tracking-wider md:grid md:pl-14">
          <p className="text-muted-foreground"><T>{"Appel à projets descendant"}</T></p>
          <p className="text-primary"><T>{"Écoute à projets ascendante"}</T></p>
        </div>
        <ol className="space-y-8">
          {THEMES.map((t) => (
            <li key={t.title} className="grid gap-4 md:grid-cols-[40px_1fr]">
              <t.icon className="size-8 shrink-0 text-primary" strokeWidth={1.5} />
              <div className="min-w-0">
                <h2 className="font-display text-2xl"><T>{t.title}</T></h2>
                <div className="mt-3 grid gap-4 md:grid-cols-2">
                  <p className="rounded-lg border border-border bg-muted p-4 text-sm"><T>{t.top}</T></p>
                  <p className="rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm"><T>{t.bottom}</T></p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-muted">
              <tr><th className="p-3"><T>{"Dimension"}</T></th><th className="p-3"><T>{"Appel à projets"}</T></th><th className="p-3 text-primary"><T>{"Écoute à projets"}</T></th></tr>
            </thead>
            <tbody>
              {TABLE.map(([d, a, b]) => (
                <tr key={d} className="border-t border-border"><td className="p-3 font-medium"><T>{d}</T></td><td className="p-3 text-muted-foreground"><T>{a}</T></td><td className="p-3"><T>{b}</T></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-3xl"><T>{"L'articulation sur projets.re"}</T></h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-border bg-card p-6">
                <span className="font-display text-4xl text-primary">{i + 1}</span>
                <h3 className="mt-2 font-semibold"><T>{s.title}</T></h3>
                <p className="mt-2 text-sm text-muted-foreground"><T>{s.text}</T></p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild><Link to="/deposer"><Sprout className="size-4" /><T>{"Déposer un projet"}</T></Link></Button>
            <Button asChild variant="outline"><Link to="/territoire"><T>{"Pour le territoire"}</T></Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
