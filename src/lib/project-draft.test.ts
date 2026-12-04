import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { emptyRatings } from "./impact";
import { mergeDraftImpact, projectDraftSchema } from "./project-draft";

const impact = emptyRatings().map((row) => ({ ...row, typology: 3, current_score: null, target_score: 4, evidence: "Estimation IA à confirmer — potentiel décrit, résultats à documenter." }));
const draft = { name: "Tutorat", tagline: "Tutorat solidaire", description: "", value_added: "", needs_answered: "", objectives: [], commune: "", theme: "social", stage: "idee", need_types: [], milestones: [], actions: [], partners: [], impact };

describe("Assisted project impact", () => {
  test("structuration returns and prefills all eight impact axes", () => {
    const result = projectDraftSchema.parse(draft);
    assert.deepEqual(mergeDraftImpact(emptyRatings(), result.impact, new Set()), impact);
    assert.equal(result.impact.length, 8);
  });
  test("missing, duplicate or out-of-range AI ratings are rejected", () => {
    assert.equal(projectDraftSchema.safeParse({ ...draft, impact: undefined }).success, false);
    assert.equal(projectDraftSchema.safeParse({ ...draft, impact: impact.map((row) => ({ ...row, axis: "social" })) }).success, false);
    assert.equal(projectDraftSchema.safeParse({ ...draft, impact: impact.map((row) => ({ ...row, typology: 6 })) }).success, false);
  });
  test("manual edits including zero and clearing a score survive regeneration", () => {
    const current = emptyRatings().map((row) => row.axis === "social" ? { ...row, typology: 0, evidence: "Mon observation" } : row);
    const merged = mergeDraftImpact(current, impact, new Set(["social.typology", "social.target_score", "social.evidence"]));
    assert.deepEqual(merged.find((row) => row.axis === "social"), { axis: "social", typology: 0, current_score: null, target_score: null, evidence: "Mon observation" });
    assert.equal(merged.find((row) => row.axis === "educatif")?.target_score, 4);
  });
  test("unverified current impact remains unassessed rather than measured zero", () => {
    assert.equal(projectDraftSchema.parse(draft).impact.find((row) => row.axis === "educatif")?.current_score, null);
  });
});