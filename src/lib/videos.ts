// Catalogue of explainer videos, one entry per film with its language versions.
import gouvEn from "@/assets/videos/projets-re-gouvernance-en.mp4.asset.json";
import gouvEs from "@/assets/videos/projets-re-gouvernance-es.mp4.asset.json";
import gouvFr from "@/assets/videos/projets-re-gouvernance-fr.mp4.asset.json";
import gouvIt from "@/assets/videos/projets-re-gouvernance-it.mp4.asset.json";
import manEn from "@/assets/videos/projets-re-manifeste-en.mp4.asset.json";
import manEs from "@/assets/videos/projets-re-manifeste-es.mp4.asset.json";
import manFr from "@/assets/videos/projets-re-manifeste-fr.mp4.asset.json";
import manIt from "@/assets/videos/projets-re-manifeste-it.mp4.asset.json";
import presEn from "@/assets/videos/projets-re-presentation-en.mp4.asset.json";
import presFr from "@/assets/videos/projets-re-presentation.mp4.asset.json";
import schemaEn from "@/assets/videos/projets-re-schema-anime-en.mp4.asset.json";
import schemaFr from "@/assets/videos/projets-re-schema-anime.mp4.asset.json";
import terrEn from "@/assets/videos/projets-re-territoires-en.mp4.asset.json";
import terrFr from "@/assets/videos/projets-re-territoires.mp4.asset.json";

export type VideoLang = "fr" | "en" | "it" | "es";
export interface Video { id: string; title: string; text: string; sources: Partial<Record<VideoLang, string>> }

export const VIDEOS: Video[] = [
  { id: "presentation", title: "Découvrir projets.re", text: "En 30 secondes : comment une proposition devient un projet financé, suivi et soutenu.", sources: { fr: presFr.url, en: presEn.url } },
  { id: "schema", title: "Le schéma animé", text: "Le parcours d'un projet sur la plateforme, étape par étape.", sources: { fr: schemaFr.url, en: schemaEn.url } },
  { id: "territoires", title: "Déployer sur un territoire", text: "Pourquoi et comment un territoire et ses partenaires locaux adoptent projets.re.", sources: { fr: terrFr.url, en: terrEn.url } },
  { id: "manifeste", title: "Du tamis au terreau", text: "Le manifeste : l'écoute à projets face à l'appel à projets descendant.", sources: { fr: manFr.url, en: manEn.url, it: manIt.url, es: manEs.url } },
  { id: "gouvernance", title: "Gouvernance & commun territorial", text: "Cinq collèges, un jumeau numérique commun et un modèle économique mutualisé.", sources: { fr: gouvFr.url, en: gouvEn.url, it: gouvIt.url, es: gouvEs.url } },
];

/** Pick the version in the reader's language, falling back to French. */
export function pickLang(v: Video, locale: string): VideoLang {
  return (locale in v.sources ? locale : "fr") as VideoLang;
}
