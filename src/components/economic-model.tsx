import { useState } from "react";
import { Coins, HandHeart, Landmark, Scale, Sparkles, Users } from "lucide-react";
import { T, useTranslation } from "@/components/language-provider";
import { DEFAULT_COSTS, SOLIDARITY_SHARE, TIERS, simulate, type TierId } from "@/lib/economic-model";
import { localeFormat } from "@/lib/i18n";

const ICONS: Record<TierId, typeof Users> = { animateur: Users, accompagnateur: HandHeart, financeur: Landmark };

export function EconomicModel() {
  const { locale, t: translate } = useTranslation();
  const eur = (n: number) => new Intl.NumberFormat(localeFormat(locale), { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const [counts, setCounts] = useState<Record<TierId, number>>({ animateur: 6, accompagnateur: 6, financeur: 6 });
  const [aiFiles, setAiFiles] = useState(1600);
  const r = simulate({ counts, aiFiles });
  const positive = r.balance >= 0;

  return (
    <section className="mt-16" aria-labelledby="modele-eco">
      <h2 id="modele-eco" className="font-display text-3xl"><T>{"Modèle économique : un bien commun financé par coalition"}</T></h2>
      <p className="mt-2 max-w-3xl text-muted-foreground"><T>{"La plateforme reste gratuite pour les porteurs de projets et les citoyens. Les institutions partenaires cofinancent l'infrastructure par une cotisation annuelle, selon leur rôle et leur usage de l'IA."}</T></p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {TIERS.map((t) => {
          const Icon = ICONS[t.id];
          return (
            <div key={t.id} className={`flex flex-col rounded-xl border bg-card p-6 ${t.id === "financeur" ? "border-primary" : "border-border"}`}>
              <Icon className="size-5 text-primary" />
              <h3 className="mt-3 font-display text-xl"><T>{t.name}</T></h3>
              <p className="mt-1 text-xs text-muted-foreground"><T>{t.roles}</T></p>
              <p className="mt-4 font-display text-4xl">{eur(t.price)}<span className="ml-1 text-sm text-muted-foreground"><T>{"/ an"}</T></span></p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {t.features.map((f) => <li key={f}>• <T>{f}</T></li>)}
              </ul>
              <p className="mt-auto pt-4 text-sm font-semibold text-primary"><Sparkles className="mr-1 inline size-4" />{t.aiCredits.toLocaleString(localeFormat(locale))} <T>{"crédits IA inclus / an"}</T></p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { icon: Coins, t: "Forfait IA inclus", d: "Chaque cotisation couvre l'activité courante : aide à la rédaction, maturation, synthèses." },
          { icon: Sparkles, t: "Packs d'instruction IA", d: "Pour un appel à projets massif, le financeur prend un pack : 5 € par dossier pré-instruit." },
          { icon: Scale, t: "Péréquation solidaire de 15 %", d: "15 % de chaque pack alimente le pot commun des porteurs citoyens sans budget. Chaque partenaire voit son usage réel." },
        ].map((x) => (
          <div key={x.t} className="rounded-lg border border-border bg-muted/40 p-4">
            <p className="flex items-center gap-2 font-semibold"><x.icon className="size-4 text-primary" /><T>{x.t}</T></p>
            <p className="mt-1 text-sm text-muted-foreground"><T>{x.d}</T></p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-border bg-card p-6">
        <h3 className="font-display text-2xl"><T>{"Simulateur de cotisations"}</T></h3>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div className="space-y-5">
            {TIERS.map((t) => (
              <label key={t.id} className="block text-sm">
                <span className="flex justify-between font-medium"><T>{t.name}</T><span>{counts[t.id]}</span></span>
                <input type="range" min={0} max={20} value={counts[t.id]} aria-label={translate(t.name)}
                  onChange={(e) => setCounts((c) => ({ ...c, [t.id]: Number(e.target.value) }))} className="mt-2 w-full accent-primary" />
              </label>
            ))}
            <label className="block text-sm">
              <span className="flex justify-between font-medium"><T>{"Dossiers pré-instruits par l'IA / an"}</T><span>{aiFiles}</span></span>
              <input type="range" min={0} max={5000} step={100} value={aiFiles} aria-label={translate("Dossiers pré-instruits")}
                onChange={(e) => setAiFiles(Number(e.target.value))} className="mt-2 w-full accent-primary" />
            </label>
          </div>
          <dl className="space-y-2 text-sm">
            <Row k="Cotisations" v={eur(r.membership)} />
            <Row k="Packs d'instruction IA" v={eur(r.packs)} />
            <Row k={translate("Dont pot commun porteurs ({0} %)", SOLIDARITY_SHARE * 100)} v={eur(r.solidarity)} />
            <Row k="Recettes annuelles" v={eur(r.revenue)} strong />
            <div className="border-t border-border pt-2" />
            <Row k="Hébergement et sauvegardes" v={eur(DEFAULT_COSTS.hosting)} />
            <Row k="Consommation IA" v={eur(DEFAULT_COSTS.ai)} />
            <Row k="Maintenance et évolutions" v={eur(DEFAULT_COSTS.maintenance)} />
            <Row k="Animation territoriale (≈ 0,8 ETP)" v={eur(DEFAULT_COSTS.animation)} />
            <Row k="Dépenses annuelles" v={eur(r.expenses)} strong />
            <div className={`mt-3 rounded-lg p-4 ${positive ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
              <p className="font-display text-2xl">{positive ? "+" : ""}{eur(r.balance)}</p>
              <p className="text-sm"><T>{positive ? "Modèle à l'équilibre" : "Sous le seuil d'équilibre"}</T> · {r.partners} <T>{"partenaires"}</T></p>
            </div>
          </dl>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground"><T>{"Gouvernance recommandée : une SCIC ou une association multi-collèges (collectivités, accompagnateurs, porteurs et citoyens), pour garder la plateforme neutre et partagée."}</T></p>
    </section>
  );
}

function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? "font-semibold" : "text-muted-foreground"}`}>
      <dt><T>{k}</T></dt><dd className="shrink-0">{v}</dd>
    </div>
  );
}
