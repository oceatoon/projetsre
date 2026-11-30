// Territorial economic model: annual partner membership tiers and budget simulator.
export type TierId = "animateur" | "accompagnateur" | "financeur";

export interface Tier {
  id: TierId;
  name: string;
  price: number; // € / an
  aiCredits: number; // crédits IA inclus / an
  roles: string;
  features: string[];
}

export const TIERS: Tier[] = [
  { id: "animateur", name: "Animateur & tiers-lieu", price: 2000, aiCredits: 500,
    roles: "EPCI, communes, réseaux associatifs, tiers-lieux",
    features: ["Portail partenaire à vos couleurs", "Agenda public et sessions membres", "Relais de campagnes et bénévoles"] },
  { id: "accompagnateur", name: "Accompagnateur & incubateur", price: 3500, aiCredits: 1500,
    roles: "Technopole, BGE, chambres consulaires, université",
    features: ["Tout le niveau Animateur", "Suivi de cohorte : jalons et preuves", "Diagnostics de maturation et de réciprocité"] },
  { id: "financeur", name: "Financeur & donneur d'ordre", price: 5000, aiCredits: 3000,
    roles: "Région, Département, ADEME, fondations",
    features: ["Tout le niveau Accompagnateur", "Appels à projets illimités", "Pré-instruction IA et impact consolidé"] },
];

/** Price of an AI instruction pack: 5 € per file. */
export const AI_PACK_PRICE_PER_FILE = 5;
/** Share of each AI pack redistributed to project holders without budget. */
export const SOLIDARITY_SHARE = 0.15;

export const DEFAULT_COSTS = { hosting: 4500, ai: 9000, maintenance: 18000, animation: 37500 };

export interface SimInput { counts: Record<TierId, number>; aiFiles: number; costs?: typeof DEFAULT_COSTS }

export function simulate({ counts, aiFiles, costs = DEFAULT_COSTS }: SimInput) {
  const membership = TIERS.reduce((s, t) => s + t.price * Math.max(0, counts[t.id] ?? 0), 0);
  const packs = Math.max(0, aiFiles) * AI_PACK_PRICE_PER_FILE;
  const solidarity = packs * SOLIDARITY_SHARE;
  const revenue = membership + packs;
  const expenses = costs.hosting + costs.ai + costs.maintenance + costs.animation;
  const partners = TIERS.reduce((s, t) => s + Math.max(0, counts[t.id] ?? 0), 0);
  return { membership, packs, solidarity, revenue, expenses, balance: revenue - expenses, partners };
}
