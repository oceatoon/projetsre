import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Check } from "lucide-react";

import { T, useTranslation } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { AI_PACK_PRICE_PER_FILE, TIERS, type TierId } from "@/lib/economic-model";

export const Route = createFileRoute("/devenir-partenaire")({
  head: () => ({
    meta: [
      { title: "Devenir partenaire | projets.re" },
      { name: "description", content: "Rejoignez le commun territorial projets.re : choisissez votre collège, présentez votre structure et obtenez votre portail partenaire." },
      { property: "og:title", content: "Devenir partenaire de projets.re" },
      { property: "og:description", content: "Quatre étapes pour rejoindre la coalition qui fait vivre les projets du territoire." },
    ],
  }),
  component: DevenirPartenaire,
});

const ROLES = ["Accompagner", "Financer", "Animer", "Former", "Héberger / tiers-lieu", "Expertise technique"];
const THEMES = ["Environnement", "Social", "Solidarité", "Éducation", "Sport", "Culture", "Économie", "Numérique", "Agriculture"];
const STEPS = ["Collège", "Structure", "Engagement", "Récapitulatif"];

const schema = z.object({
  org_name: z.string().trim().min(2).max(160),
  org_type: z.string().trim().max(80),
  contact_name: z.string().trim().min(2).max(120),
  contact_email: z.string().trim().email().max(255),
  motivation: z.string().trim().max(2000),
  ai_files: z.number().int().min(0).max(100000),
});

const eur = (n: number) => `${n.toLocaleString("fr-FR")} €`;

function Chip({ on, label, toggle }: { on: boolean; label: string; toggle: () => void }) {
  return (
    <button type="button" onClick={toggle} aria-pressed={on}
      className={`rounded-full border px-3 py-1.5 text-sm transition ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>
      <T>{label}</T>
    </button>
  );
}

function DevenirPartenaire() {
  const { t: translate } = useTranslation();
  const [step, setStep] = useState(0);
  const [tier, setTier] = useState<TierId>("accompagnateur");
  const [form, setForm] = useState({ org_name: "", org_type: "", contact_name: "", contact_email: "", motivation: "", ai_files: 200 });
  const [roles, setRoles] = useState<string[]>([]);
  const [themes, setThemes] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const t = TIERS.find((x) => x.id === tier)!;
  const packs = Math.max(0, form.ai_files - t.aiCredits) * AI_PACK_PRICE_PER_FILE;
  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const field = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: k === "ai_files" ? Number(e.target.value) || 0 : e.target.value });

  const next = () => {
    setError(null);
    if (step === 1) {
      const r = schema.pick({ org_name: true, contact_name: true, contact_email: true }).safeParse(form);
      if (!r.success) return setError(translate("Renseignez le nom de la structure, le contact et un e-mail valide."));
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const submit = async () => {
    setError(null);
    const r = schema.safeParse(form);
    if (!r.success) return setError(translate("Certaines informations sont invalides."));
    setSending(true);
    const { data: auth } = await supabase.auth.getUser();
    const { error: e } = await supabase.from("partner_applications").insert({ ...r.data, tier, roles, themes, user_id: auth.user?.id ?? null });
    setSending(false);
    if (e) return setError(translate("L'envoi a échoué, réessayez dans un instant."));
    setDone(true);
  };

  if (done) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-primary text-primary-foreground"><Check /></div>
        <h1 className="mt-6 font-display text-4xl"><T>{"Demande envoyée"}</T></h1>
        <p className="mt-4 text-muted-foreground"><T>{"Merci ! L'équipe du commun vous recontacte sous 10 jours pour un échange de cadrage, puis la validation par l'assemblée et l'ouverture de votre portail."}</T></p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild><Link to="/partenaires"><T>{"Voir les portails"}</T></Link></Button>
          <Button asChild variant="outline"><Link to="/gouvernance"><T>{"Retour à la gouvernance"}</T></Link></Button>
        </div>
      </main>
    );
  }

  const input = "mt-1 w-full rounded-md border border-border bg-background px-3 py-2";
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.3em] text-primary"><T>{"Adhésion"}</T></p>
      <h1 className="mt-3 font-display text-5xl"><T>{"Devenir partenaire"}</T></h1>
      <p className="mt-4 max-w-2xl text-muted-foreground"><T>{"Rejoignez la coalition qui finance et gouverne projets.re. Votre cotisation ouvre un portail à vos couleurs et un siège dans votre collège."}</T></p>

      <ol className="mt-10 grid grid-cols-4 gap-2">
        {STEPS.map((s, i) => (
          <li key={s} className={`border-t-4 pt-2 text-xs sm:text-sm ${i <= step ? "border-primary font-semibold" : "border-border text-muted-foreground"}`}>
            {i + 1}. <T>{s}</T>
          </li>
        ))}
      </ol>

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        {step === 0 && (
          <div>
            <h2 className="font-display text-2xl"><T>{"Choisissez votre collège"}</T></h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {TIERS.map((x) => (
                <button key={x.id} type="button" onClick={() => setTier(x.id)} aria-pressed={tier === x.id}
                  className={`rounded-xl border-2 p-5 text-left transition ${tier === x.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                  <p className="font-semibold"><T>{x.name}</T></p>
                  <p className="mt-1 font-display text-3xl">{eur(x.price)}<span className="text-sm text-muted-foreground"> / <T>{"an"}</T></span></p>
                  <p className="mt-2 text-xs text-muted-foreground"><T>{x.roles}</T></p>
                  <ul className="mt-3 space-y-1 text-sm">
                    {x.features.map((f) => <li key={f} className="flex gap-2"><Check className="size-4 shrink-0 text-primary" /><T>{f}</T></li>)}
                    <li className="flex gap-2"><Check className="size-4 shrink-0 text-primary" />{x.aiCredits.toLocaleString("fr-FR")} <T>{"crédits IA inclus"}</T></li>
                  </ul>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <h2 className="font-display text-2xl sm:col-span-2"><T>{"Votre structure"}</T></h2>
            <label className="text-sm"><T>{"Nom de la structure"}</T><input className={input} value={form.org_name} onChange={field("org_name")} maxLength={160} /></label>
            <label className="text-sm"><T>{"Type (collectivité, association, entreprise…)"}</T><input className={input} value={form.org_type} onChange={field("org_type")} maxLength={80} /></label>
            <label className="text-sm"><T>{"Nom du contact"}</T><input className={input} value={form.contact_name} onChange={field("contact_name")} maxLength={120} /></label>
            <label className="text-sm"><T>{"E-mail du contact"}</T><input type="email" className={input} value={form.contact_email} onChange={field("contact_email")} maxLength={255} /></label>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl"><T>{"Votre engagement"}</T></h2>
            <div><p className="text-sm font-medium"><T>{"Vos rôles auprès des porteurs"}</T></p>
              <div className="mt-2 flex flex-wrap gap-2">{ROLES.map((r) => <Chip key={r} label={r} on={roles.includes(r)} toggle={() => toggle(roles, setRoles, r)} />)}</div></div>
            <div><p className="text-sm font-medium"><T>{"Thématiques prioritaires"}</T></p>
              <div className="mt-2 flex flex-wrap gap-2">{THEMES.map((r) => <Chip key={r} label={r} on={themes.includes(r)} toggle={() => toggle(themes, setThemes, r)} />)}</div></div>
            <label className="block text-sm"><T>{"Dossiers instruits avec l'IA par an (estimation)"}</T>
              <input type="number" min={0} max={100000} className={`${input} max-w-40`} value={form.ai_files} onChange={field("ai_files")} /></label>
            <label className="block text-sm"><T>{"Pourquoi rejoindre le commun ?"}</T>
              <textarea rows={4} className={input} value={form.motivation} onChange={field("motivation")} maxLength={2000} /></label>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-display text-2xl"><T>{"Récapitulatif"}</T></h2>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-muted-foreground"><T>{"Collège"}</T></dt><dd className="font-medium"><T>{t.name}</T></dd></div>
              <div><dt className="text-muted-foreground"><T>{"Structure"}</T></dt><dd className="font-medium">{form.org_name}</dd></div>
              <div><dt className="text-muted-foreground"><T>{"Cotisation annuelle"}</T></dt><dd className="font-medium">{eur(t.price)}</dd></div>
              <div><dt className="text-muted-foreground"><T>{"Packs IA au-delà des crédits inclus"}</T></dt><dd className="font-medium">{eur(packs)}</dd></div>
              <div className="sm:col-span-2 border-t border-border pt-3"><dt className="text-muted-foreground"><T>{"Contribution annuelle estimée"}</T></dt><dd className="font-display text-3xl text-primary">{eur(t.price + packs)}</dd></div>
            </dl>
            <h3 className="mt-6 font-semibold"><T>{"La suite"}</T></h3>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
              <li><T>{"Échange de cadrage avec l'équipe du commun (sous 10 jours)."}</T></li>
              <li><T>{"Validation de l'adhésion par l'assemblée multi-collèges."}</T></li>
              <li><T>{"Signature de la convention et appel de cotisation."}</T></li>
              <li><T>{"Ouverture de votre portail à vos couleurs et accès membres."}</T></li>
            </ol>
          </div>
        )}

        {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}

        <div className="mt-8 flex justify-between gap-3">
          <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}><T>{"Précédent"}</T></Button>
          {step < STEPS.length - 1
            ? <Button onClick={next}><T>{"Suivant"}</T></Button>
            : <Button onClick={submit} disabled={sending}><T>{sending ? "Envoi…" : "Envoyer ma demande"}</T></Button>}
        </div>
      </section>
    </main>
  );
}
