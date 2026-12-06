import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PLAYBACK_KNOBS } from "./playback-knobs.ts";
import { TONE_CHOICES } from "./tone-choices.ts";
import { TONE_PATCHES } from "./tones.ts";

const HIDDEN = new Set(["Verb", "Lo-fi", "Lofi", "Orig", "Ac", "Cl", "Gtr"]);

describe("knob labels", () => {
  it("never renders Verb or Lo-fi, and shares one label list", () => {
    const rendered = [
      ...PLAYBACK_KNOBS.map((knob) => knob.label),
      ...TONE_PATCHES.flatMap((patch) => patch.knobs.map((knob) => knob.label)),
      ...TONE_CHOICES.map((choice) => choice.label),
    ];
    for (const label of rendered) {
      assert.equal(HIDDEN.has(label), false, label);
    }
    const ids = PLAYBACK_KNOBS.map((knob) => knob.id as string);
    const knobLabels = PLAYBACK_KNOBS.map((knob) => knob.label as string);
    assert.equal(ids.includes("loFi"), false);
    assert.equal(knobLabels.includes("Verb"), false);
    assert.equal(knobLabels.includes("Lo-fi"), false);
    assert.equal(PLAYBACK_KNOBS.find((knob) => knob.id === "reverb")?.label, "Reverb");
    for (const patch of TONE_PATCHES) {
      for (const knob of patch.knobs) {
        const shared = PLAYBACK_KNOBS.find((item) => item.id === knob.id);
        if (shared) assert.equal(knob.label, shared.label);
      }
    }
    assert.deepEqual(
      TONE_CHOICES.map((choice) => choice.label),
      ["Original", "Acoustic", "Clean", "Distorted"],
    );
  });
});
