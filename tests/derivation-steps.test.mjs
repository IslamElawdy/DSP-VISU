// Derivation steps are written as one text per module with "|" between steps.
// The same character is the absolute-value bar, so a step such as
// "Betrag = |Zähler|/|Nenner|" must survive as ONE list item.
import test from "node:test";
import assert from "node:assert/strict";
import { loadApp, stepsOf, caseStudyStages, lessonTitles } from "./support/load-app.mjs";

const app = loadApp();
const languages = ["de", "en", "ar"];

test("an absolute value stays inside its step in a German lesson", () => {
  assert.deepEqual(stepsOf(app, "Zeitdiskrete LTI-Systeme", "de"), [
    "FIR: setze h[k]=1/M für 0≤k<M; DTFT ist normierte geometrische Reihe.",
    "IIR: aus y[k]=(1−a)x[k]+ay[k−1] folgt H=(1−a)/(1−az⁻¹).",
    "Setze z=eʲΩ für den Frequenzgang ein.",
    "Betrag = |Zähler|/|Nenner|, Phase = Argumentdifferenz.",
    "Die kausale inverse z-Transformation liefert (1−a)aᵏs[k]."
  ]);
});

test("a step that ends with an absolute value is followed by the next step", () => {
  assert.deepEqual(stepsOf(app, "A/D- und D/A-Wandlung", "de").slice(2, 4), [
    "Für Kosinus sind Vorzeichenwechsel der Frequenz gleichwertig. Daher f_alias=|f−round(f/f_A)f_A|.",
    "Der Quantisierer ordnet jedem Intervall einen Mittelpunkt zu; Δx=2/2ᴵ."
  ]);
});

test("a lab written in three languages keeps |z|>|a| in one step in each of them", () => {
  const title = "z-Ebene: Betragsfläche, Pole und ROC";
  assert.deepEqual(stepsOf(app, title, "en"), [
    "Write H(z)=z/(z−a).",
    "Magnitude is distance from the origin divided by distance from pole a.",
    "For the right-sided sequence the ROC is |z|>|a|.",
    "Substitute z=r exp(jΩ) to inspect a circular slice.",
    "For r=1 and |a|<1 this slice is the DTFT response."
  ]);
  assert.equal(stepsOf(app, title, "de")[2], "Für die rechtsseitige Folge gilt der ROC |z|>|a|.");
  assert.equal(stepsOf(app, title, "ar")[2], "للمتتالية اليمنى منطقة التقارب |z|>|a|.");
});

test("the case study keeps |z|>a in one step of its z-transform chapter", () => {
  const chapter = caseStudyStages(app, "en").find(stage => stage.ch === 7);
  assert.deepEqual(chapter.steps, [
    "Insert h[k] into the z-transform sum.",
    "Sum the geometric series for |z|>a.",
    "Multiply numerator and denominator by z: zero at 0, pole at a.",
    "Set z=exp(jΩ) to recover the frequency response from chapter 5."
  ]);
});

test("steps without any absolute value are still separated", () => {
  assert.deepEqual(stepsOf(app, "Dirac und Sprungfunktion", "de"), [
    "Wähle Breite Δt und Höhe 1/Δt.",
    "Multipliziere beide: die Fläche ist immer 1.",
    "Integriere den Puls: zuerst 0, dann linear steigend, schließlich 1.",
    "Im Grenzfall ergibt sich die Sprungfunktion. Diskret gilt δ[k]=s[k]−s[k−1]."
  ]);
});

// Every step of every module and case-study chapter, in all three languages.
function everyStep() {
  const all = [];
  for (const lang of languages) {
    for (const title of lessonTitles(app)) {
      for (const step of stepsOf(app, title, lang)) all.push({ where: lang + " / " + title, step });
    }
    for (const stage of caseStudyStages(app, lang)) {
      for (const step of stage.steps) all.push({ where: lang + " / case study chapter " + stage.ch, step });
    }
  }
  return all;
}

// Catches a step torn apart at an absolute-value bar: the pieces ("Betrag = ",
// "Zähler", "/") are no sentences.
test("every step is a complete sentence", () => {
  const fragments = everyStep().filter(({ step }) => !/[.!?؟]$/u.test(step.trim()));
  assert.deepEqual(fragments.map(f => f.where + ": " + f.step), []);
});

// Catches the opposite mistake: two steps glued together keep the "|" that
// should have separated them, which leaves an odd number of bars in the step.
test("no step contains a bar without its partner", () => {
  const glued = everyStep().filter(({ step }) => (step.match(/\|/g) ?? []).length % 2);
  assert.deepEqual(glued.map(g => g.where + ": " + g.step), []);
});

// Catches a step that exists in German but was never translated (or the reverse).
test("every module has the same number of steps in German, English and Arabic", () => {
  const uneven = lessonTitles(app)
    .map(title => ({ title, counts: languages.map(lang => stepsOf(app, title, lang).length) }))
    .filter(({ counts }) => new Set(counts).size > 1)
    .map(({ title, counts }) => title + ": " + counts.join(" / "));
  assert.deepEqual(uneven, []);
});
