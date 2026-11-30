import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { compassProgress, emptyCompass } from "./compass";

const full = {
  ...emptyCompass(), life_values: ["Écologie"], anchoring: "Rester à La Réunion",
  life_vision: "Vivre de mon activité au péi.", skills_offered: "Code", team_role: "Pilote",
  pro_vision: "Créer une activité utile au territoire.", needs: [{ kind: "mentor" as const, text: "Un mentor" }],
  shared_with_tutor: true,
};

describe("Boussole étudiante", () => {
  test("an empty compass has no step done", () => {
    assert.equal(compassProgress(emptyCompass(), 0).done, 0);
  });
  test("ready for certification only with at least one deposited project", () => {
    assert.equal(compassProgress(full, 0).ready, false);
    assert.equal(compassProgress(full, 2).ready, true);
  });
  test("accompaniment requires sharing with the tutor", () => {
    assert.equal(compassProgress({ ...full, shared_with_tutor: false }, 1).ready, false);
  });
});
