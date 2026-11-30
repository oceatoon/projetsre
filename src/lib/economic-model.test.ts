import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { simulate } from "./economic-model";

describe("Modèle économique", () => {
  test("cotisations 2 000 / 3 500 / 5 000 € et packs IA à 5 € par dossier", () => {
    const r = simulate({ counts: { animateur: 6, accompagnateur: 6, financeur: 6 }, aiFiles: 1600 });
    assert.equal(r.membership, 63000);
    assert.equal(r.packs, 8000);
    assert.equal(r.revenue, 71000);
    assert.equal(r.partners, 18);
  });
  test("15 % des packs IA reversés au pot commun des porteurs", () => {
    assert.equal(simulate({ counts: { animateur: 0, accompagnateur: 0, financeur: 0 }, aiFiles: 100 }).solidarity, 75);
  });
});
