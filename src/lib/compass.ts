import { z } from "zod";

/** Student-entrepreneur compass (Université de La Réunion journey). */
export const LIFE_VALUES = ["Écologie", "Lien social", "Transmission", "Autonomie", "Créativité", "Solidarité", "Santé", "Culture péi"] as const;
export const ANCHORINGS = ["Rester à La Réunion", "Allers-retours", "Rayonner dans l'océan Indien"] as const;
export const TEAM_ROLES = ["Bâtisseur technique", "Pilote", "Commercial", "Chercheur", "Créatif"] as const;
export const MODELS = ["Association", "SCOP / SCIC", "SAS / SARL", "Indépendant", "Je ne sais pas encore"] as const;
export const NEED_KINDS = [
  { value: "associe", label: "Associé·e / compétence" },
  { value: "lieu", label: "Lieu, labo, fablab" },
  { value: "mentor", label: "Mentor" },
  { value: "financement", label: "Financement" },
  { value: "autre", label: "Autre" },
] as const;

export const needSchema = z.object({
  kind: z.enum(["associe", "lieu", "mentor", "financement", "autre"]),
  text: z.string().trim().min(3).max(200),
});

export const compassSchema = z.object({
  campus: z.string().trim().max(80),
  study_field: z.string().trim().max(120),
  life_values: z.array(z.string().max(40)).max(8),
  anchoring: z.string().max(60),
  life_balance: z.string().trim().max(600),
  life_vision: z.string().trim().max(1200),
  skills_offered: z.string().trim().max(600),
  skills_to_learn: z.string().trim().max(600),
  team_role: z.string().max(40),
  target_model: z.string().max(40),
  pro_vision: z.string().trim().max(1200),
  needs: z.array(needSchema).max(12),
  shared_with_tutor: z.boolean(),
});
export type Compass = z.infer<typeof compassSchema>;

export const emptyCompass = (): Compass => ({
  campus: "", study_field: "", life_values: [], anchoring: "", life_balance: "", life_vision: "",
  skills_offered: "", skills_to_learn: "", team_role: "", target_model: "", pro_vision: "",
  needs: [], shared_with_tutor: false,
});

/** The four journey steps and whether each is done. */
export function journeySteps(c: Compass, projectCount: number) {
  const life = c.life_values.length >= 1 && c.anchoring !== "" && c.life_vision.length >= 20;
  const pro = c.skills_offered.length >= 3 && c.team_role !== "" && c.pro_vision.length >= 20;
  return [
    { key: "vie", label: "Projet de vie", done: life },
    { key: "pro", label: "Projet professionnel", done: pro },
    { key: "besoins", label: "Besoins partagés", done: c.needs.length >= 1 },
    { key: "projets", label: "Projet(s) déposé(s)", done: projectCount >= 1 },
    { key: "accompagnement", label: "Accompagnement", done: c.shared_with_tutor },
  ];
}

/** Ready for the certification jury once every step is done. */
export const compassProgress = (c: Compass, projectCount: number) => {
  const steps = journeySteps(c, projectCount);
  const done = steps.filter((s) => s.done).length;
  return { done, total: steps.length, percent: Math.round((done / steps.length) * 100), ready: done === steps.length };
};
