import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, Compass as CompassIcon, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { T, useTranslation } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ANCHORINGS, LIFE_VALUES, MODELS, NEED_KINDS, TEAM_ROLES,
  compassProgress, emptyCompass, journeySteps, type Compass,
} from "@/lib/compass";
import { getMyCompass, saveMyCompass } from "@/lib/compass.functions";

export const Route = createFileRoute("/_authenticated/boussole")({
  head: () => ({
    meta: [
      { title: "Boussole Étudiant-Entrepreneur — projets.re" },
      { name: "description", content: "Définir son projet de vie et son projet professionnel, partager ses besoins et être accompagné par l'Université de La Réunion." },
      { property: "og:title", content: "Boussole Étudiant-Entrepreneur — projets.re" },
      { property: "og:description", content: "Définir son projet de vie et son projet professionnel, partager ses besoins et être accompagné par l'Université de La Réunion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CompassPage,
});

function Chips({ options, value, onToggle }: { options: readonly string[]; value: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button key={o} type="button" onClick={() => onToggle(o)} aria-pressed={on}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary"}`}>
            <T>{o}</T>
          </button>
        );
      })}
    </div>
  );
}

function CompassPage() {
  const { t } = useTranslation();
  const load = useServerFn(getMyCompass);
  const save = useServerFn(saveMyCompass);
  const qc = useQueryClient();
  const query = useQuery({ queryKey: ["my-compass"], queryFn: () => load() });
  const [c, setC] = useState<Compass>(emptyCompass());
  const [needKind, setNeedKind] = useState<Compass["needs"][number]["kind"]>("associe");
  const [needText, setNeedText] = useState("");

  useEffect(() => { if (query.data) setC(query.data.compass); }, [query.data]);

  const mutation = useMutation({
    mutationFn: (data: Compass) => save({ data }),
    onSuccess: () => { toast.success(t("Boussole enregistrée")); qc.invalidateQueries({ queryKey: ["my-compass"] }); },
    onError: (e) => toast.error(t(e instanceof Error ? e.message : "Erreur")),
  });

  const projects = query.data?.projects ?? [];
  const steps = journeySteps(c, projects.length);
  const progress = compassProgress(c, projects.length);
  const set = <K extends keyof Compass>(k: K, v: Compass[K]) => setC((p) => ({ ...p, [k]: v }));
  const one = (k: "anchoring" | "team_role" | "target_model") => (v: string) => set(k, c[k] === v ? "" : v);

  if (query.isLoading) return <div className="mx-auto max-w-4xl px-4 py-16 text-muted-foreground"><T>Chargement…</T></div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary"><T>Université de La Réunion · Parcours Étudiant-Entrepreneur</T></p>
      <h1 className="mt-2 flex items-center gap-3 font-serif text-4xl md:text-5xl"><CompassIcon className="size-9 shrink-0 text-primary" /><T>Ma boussole</T></h1>
      <p className="mt-3 max-w-2xl text-muted-foreground"><T>Votre projet de vie et votre projet professionnel, ensemble. Partagez vos besoins, déposez un ou plusieurs projets et faites-vous accompagner jusqu'à la certification.</T></p>

      <section className="mt-8 rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-semibold"><T>Mon parcours</T></h2>
          <span className="text-sm text-muted-foreground">{progress.done}/{progress.total}</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary transition-all" style={{ width: `${progress.percent}%` }} /></div>
        <ol className="mt-4 grid gap-2 sm:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.key} className={`flex items-center gap-2 rounded-lg border p-2 text-sm ${s.done ? "border-primary/40 bg-primary/10" : "border-border"}`}>
              <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${s.done ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{s.done ? <Check className="size-3.5" /> : i + 1}</span>
              <span className="min-w-0 break-words"><T>{s.label}</T></span>
            </li>
          ))}
        </ol>
        {progress.ready && <p className="mt-4 rounded-lg bg-primary/10 p-3 text-sm font-medium text-primary"><T>Parcours complet : votre dossier est prêt à être présenté au jury de certification Étudiant-Entrepreneur.</T></p>}
      </section>

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="font-serif text-2xl"><T>1. Mon projet de vie</T></h2>
        <p className="text-sm text-muted-foreground"><T>Quelle vie je veux construire à La Réunion ?</T></p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><Label htmlFor="campus"><T>Campus</T></Label><Input id="campus" value={c.campus} onChange={(e) => set("campus", e.target.value)} placeholder={t("Moufia, Terre-Sainte, Le Tampon…")} /></div>
          <div><Label htmlFor="field"><T>Filière d'études</T></Label><Input id="field" value={c.study_field} onChange={(e) => set("study_field", e.target.value)} /></div>
        </div>
        <div className="mt-5"><Label><T>Mes valeurs moteurs</T></Label><div className="mt-2"><Chips options={LIFE_VALUES} value={c.life_values} onToggle={(v) => set("life_values", c.life_values.includes(v) ? c.life_values.filter((x) => x !== v) : [...c.life_values, v])} /></div></div>
        <div className="mt-5"><Label><T>Mon ancrage</T></Label><div className="mt-2"><Chips options={ANCHORINGS} value={[c.anchoring]} onToggle={one("anchoring")} /></div></div>
        <div className="mt-5"><Label htmlFor="balance"><T>L'équilibre que je recherche</T></Label><Textarea id="balance" value={c.life_balance} onChange={(e) => set("life_balance", e.target.value)} placeholder={t("Temps libre, rémunération visée, contraintes d'études…")} /></div>
        <div className="mt-5"><Label htmlFor="life"><T>Ma vie dans 5 ans</T></Label><Textarea id="life" value={c.life_vision} onChange={(e) => set("life_vision", e.target.value)} /></div>
      </section>

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="font-serif text-2xl"><T>2. Mon projet professionnel</T></h2>
        <p className="text-sm text-muted-foreground"><T>Quelle valeur et quelle activité je veux créer ?</T></p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><Label htmlFor="offer"><T>Ce que je sais déjà faire</T></Label><Textarea id="offer" value={c.skills_offered} onChange={(e) => set("skills_offered", e.target.value)} /></div>
          <div><Label htmlFor="learn"><T>Ce que je veux apprendre</T></Label><Textarea id="learn" value={c.skills_to_learn} onChange={(e) => set("skills_to_learn", e.target.value)} /></div>
        </div>
        <div className="mt-5"><Label><T>Mon rôle dans une équipe</T></Label><div className="mt-2"><Chips options={TEAM_ROLES} value={[c.team_role]} onToggle={one("team_role")} /></div></div>
        <div className="mt-5"><Label><T>Statut envisagé</T></Label><div className="mt-2"><Chips options={MODELS} value={[c.target_model]} onToggle={one("target_model")} /></div></div>
        <div className="mt-5"><Label htmlFor="pro"><T>L'activité que je veux créer</T></Label><Textarea id="pro" value={c.pro_vision} onChange={(e) => set("pro_vision", e.target.value)} /></div>
      </section>

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="font-serif text-2xl"><T>3. Mes besoins</T></h2>
        <p className="text-sm text-muted-foreground"><T>Dites ce qui vous manque : un associé, un lieu, un mentor, un financement.</T></p>
        <ul className="mt-4 space-y-2">
          {c.needs.map((n, i) => (
            <li key={i} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border border-border p-3 text-sm">
              <span className="min-w-0"><span className="mr-2 rounded-full bg-muted px-2 py-0.5 text-xs"><T>{NEED_KINDS.find((k) => k.value === n.kind)?.label ?? n.kind}</T></span>{n.text}</span>
              <Button type="button" variant="ghost" size="icon" aria-label={t("Retirer")} onClick={() => set("needs", c.needs.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-destructive"><X className="size-4" /></Button>
            </li>
          ))}
        </ul>
        <div className="mt-3 grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)_auto]">
          <select aria-label={t("Type de besoin")} value={needKind} onChange={(e) => setNeedKind(e.target.value as typeof needKind)} className="h-9 rounded-md border border-input bg-background px-2 text-sm">
            {NEED_KINDS.map((k) => <option key={k.value} value={k.value}>{t(k.label)}</option>)}
          </select>
          <Input aria-label={t("Décrire le besoin")} value={needText} onChange={(e) => setNeedText(e.target.value)} placeholder={t("Cherche étudiant·e en info pour un prototype mobile")} />
          <Button type="button" variant="outline" disabled={needText.trim().length < 3}
            onClick={() => { set("needs", [...c.needs, { kind: needKind, text: needText.trim() }]); setNeedText(""); }}>
            <Plus className="size-4" /><T>Ajouter</T>
          </Button>
        </div>
      </section>

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="font-serif text-2xl"><T>4. Mes projets</T></h2>
        <p className="text-sm text-muted-foreground"><T>Vous pouvez tester plusieurs idées : une activité principale et une initiative associative, par exemple.</T></p>
        <ul className="mt-4 space-y-2">
          {projects.map((p) => (
            <li key={p.slug}><Link to="/projets/$slug" params={{ slug: p.slug }} className="font-medium hover:text-primary">{p.name}</Link></li>
          ))}
          {projects.length === 0 && <li className="text-sm text-muted-foreground"><T>Aucun projet déposé pour l'instant.</T></li>}
        </ul>
        <Button asChild variant="outline" className="mt-4"><Link to="/deposer"><Plus className="size-4" /><T>Déposer un projet</T></Link></Button>
      </section>

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="font-serif text-2xl"><T>5. Être accompagné</T></h2>
        <label className="mt-4 flex items-start gap-3 text-sm">
          <input type="checkbox" className="mt-1 size-4" checked={c.shared_with_tutor} onChange={(e) => set("shared_with_tutor", e.target.checked)} />
          <span><T>Partager ma boussole avec l'équipe Étudiant-Entrepreneur de l'Université (tuteurs et coordinateurs PEPITE). Sinon, elle reste privée.</T></span>
        </label>
      </section>

      <div className="sticky bottom-4 mt-8 flex justify-end">
        <Button size="lg" onClick={() => mutation.mutate(c)} disabled={mutation.isPending}><T>Enregistrer ma boussole</T></Button>
      </div>
    </div>
  );
}
