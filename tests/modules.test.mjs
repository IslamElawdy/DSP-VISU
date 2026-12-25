// Every learning module across its parameter range, and its content in all
// three languages. Offenders are collected first and compared with an empty
// list, so one failure names every broken module and setting at once.
import test from "node:test";
import assert from "node:assert/strict";
import { loadApp } from "./support/load-app.mjs";

const app = loadApp();
const { translateLabel, caseCompute, caseStages } = app("({ translateLabel, caseCompute, caseStages })");
// Copied into local arrays, so that what map and filter return is local as well.
const modules = [...app("modules")];
const translations = [...app("translations")];
const formulaModels = [...app("formulaModels")];

const isText = value => typeof value === "string" && value.trim() !== "";

/* Which settings are tried */

// 0.2 + 0.1 is 0.30000000000000004; a slider reports 0.3.
const onGrid = number => Number(number.toFixed(10));

// The module as it opens; every control alone at both ends of its range and one
// step inside them (a choice: every option); everything at its minimum;
// everything at its maximum. Repeated settings are tried once.
function settingsOf({ controls }) {
  const everyControl = pick => Object.fromEntries(Array.from(controls, control => [control.id, pick(control)]));
  const opening = everyControl(control => control.value);
  const settings = [opening];
  for (const { id, options, min, max, step } of controls) {
    for (const value of options ?? [min, onGrid(min + step), onGrid(max - step), max]) {
      settings.push({ ...opening, [id]: value });
    }
  }
  settings.push(everyControl(control => control.options ? control.options[0] : control.min));
  settings.push(everyControl(control => control.options ? control.options.at(-1) : control.max));
  return [...new Map(settings.map(values => [JSON.stringify(values), values])).values()];
}

// Only the controls that were moved, e.g. "a=0.2, mode=Hann".
function describe({ controls }, values) {
  const moved = Array.from(controls).filter(({ id, value }) => values[id] !== value);
  return moved.map(({ id }) => id + "=" + values[id]).join(", ") || "as opened";
}

/* Running one module at one setting */

const textsIn = plots => plots.flatMap(plot => [plot.title, plot.xlabel, plot.ylabel, ...plot.sets.map(set => set.name)]);

// `texts` pairs every text on the plots with what an Arabic reader sees instead.
function evaluate(module, values) {
  if (!module.caseStudy) {
    const { plots, result } = module.run(values);
    return { plots, results: [result], texts: textsIn(plots).map(text => ({ text, arabic: translateLabel(text, "ar") })) };
  }
  // The case study has one result per chapter and brings its own translations.
  const computed = caseCompute(values);
  const chapters = [...caseStages(values, computed, "de")];
  const plots = chapters.flatMap(chapter => chapter.plots);
  const arabic = textsIn([...caseStages(values, computed, "ar")].flatMap(chapter => chapter.plots));
  return {
    plots,
    results: chapters.map(chapter => chapter.result),
    texts: textsIn(plots).map((text, i) => ({ text, arabic: arabic[i] })),
    identities: {
      "DFT = FFT": computed.fftError,
      "spectrum of the output = H · spectrum of the input": computed.productError,
      "reconstruction passes through the samples": computed.recError,
      "recursion = convolution": Math.max(...computed.yr.map((y, k) => Math.abs(y - computed.yi[k])))
    }
  };
}

/* What counts as broken */

const KINDS = ["line", "dash", "stem", "dot", "ring", "cross"];

function problemsOf({ plots, results }) {
  const problems = [];
  for (const result of results) {
    if (!isText(result) || /NaN|undefined|Infinity|\[object/.test(result)) problems.push(`result reads "${result}"`);
  }
  if (!plots.length) problems.push("no plot");
  for (const plot of plots) {
    const name = `plot "${plot.title}"`;
    for (const field of ["title", "xlabel", "ylabel"]) {
      if (!isText(plot[field])) problems.push(`${name} has no ${field}`);
    }
    if (!plot.sets.some(set => set.data.some(([x, y]) => Number.isFinite(x) && Number.isFinite(y)))) {
      problems.push(`${name} has nothing to draw`);
    }
    for (const set of plot.sets) {
      if (!isText(set.name)) problems.push(`${name} has a series without a name`);
      if (!KINDS.includes(set.kind)) problems.push(`${name} has a series of unknown kind "${set.kind}"`);
      // NaN as y is a deliberate gap; every other value must be a real number.
      if (set.data.some(([x, y]) => !Number.isFinite(x) || !(Number.isFinite(y) || Number.isNaN(y)))) {
        problems.push(`${name} has a point at infinity or without a number`);
      }
    }
  }
  return problems;
}

// Written as "not below", so that an error of NaN counts as broken too.
const brokenIdentities = identities => Object.keys(identities).filter(name => !(identities[name] < 1e-9));

// A text needs a translation when it contains a real word: four or more Latin
// letters, not all of them capitals. "|H_FIR|", "DFT" and "t [s]" do not.
const needsTranslation = text => (text.match(/\p{Script=Latin}{4,}/gu) ?? []).some(word => /\p{Ll}/u.test(word));

const untranslated = shown => [...new Set(
  shown.filter(({ text, arabic }) => needsTranslation(text) && arabic === text).map(({ module, text }) => `"${text}" in ${module}`)
)];

// Runs the given modules at all their settings.
function sweep(candidates) {
  const found = { runs: 0, problems: [], broken: [], shown: [] };
  for (const module of candidates) {
    for (const { label, options } of module.controls) {
      for (const text of [label, ...(options ?? [])]) {
        found.shown.push({ module: module.title, text, arabic: translateLabel(text, "ar") });
      }
    }
    for (const values of settingsOf(module)) {
      const where = module.title + " (" + describe(module, values) + "): ";
      found.runs++;
      try {
        const run = evaluate(module, values);
        found.problems.push(...problemsOf(run).map(problem => where + problem));
        found.broken.push(...brokenIdentities(run.identities ?? {}).map(name => where + name));
        found.shown.push(...run.texts.map(pair => ({ module: module.title, ...pair })));
      } catch (error) {
        found.problems.push(where + "throws " + error.message);
      }
    }
  }
  return found;
}

/* The checks */

const found = sweep(modules);

test("every module gives a readable result and drawable plots at every tested setting", t => {
  t.diagnostic(found.runs + " module runs");
  assert.deepEqual(found.problems, []);
});

// The case study shows these four equalities to the learner as facts.
test("the case study's numerical identities hold to 1e-9 at every tested setting", t => {
  t.diagnostic(settingsOf(modules.find(module => module.caseStudy)).length + " case-study settings");
  assert.deepEqual(found.broken, []);
});

test("every control, option, plot, axis and series name is translated into Arabic", () => {
  assert.deepEqual(untranslated(found.shown), []);
});

// The three lists are matched by position, so a missing entry would shift the
// texts and equations of all later modules.
test("there are 66 modules, each with its translations and equations", () => {
  assert.deepEqual([modules.length, translations.length, formulaModels.length], [66, 66, 66]);
  assert.deepEqual(modules.filter((_, i) => !formulaModels[i]?.length).map(module => module.title), []);
});

// What a module lacks in one language. German serves as the original; a text
// that merely repeats it was never translated. (Titles may be equal.)
function contentGaps(content, german) {
  const gaps = ["title", "intro", "experiment"].filter(field => !isText(content?.[field])).map(field => "no " + field);
  if (!content?.steps?.length || !Array.from(content.steps).every(isText)) gaps.push("no steps");
  if (german) gaps.push(...["intro", "experiment"].filter(field => content?.[field] === german[field]).map(field => field + " is still German"));
  return gaps;
}

// The app falls back to German for a missing text, so nothing on the page
// would look broken; this looks at the translations themselves.
test("every module has its content in German, English and Arabic", () => {
  const gaps = modules.flatMap((module, i) => [
    ...contentGaps(module).map(gap => module.title + " / de: " + gap),
    ...["en", "ar"].flatMap(lang => contentGaps(translations[i]?.[lang], module).map(gap => module.title + " / " + lang + ": " + gap))
  ]);
  assert.deepEqual(gaps, []);
});

/* Proof that the checks above can fail: each is given something broken. */

const slider = { id: "a", label: "Amplitude", min: 0, max: 2, step: 0.5, value: 1 };
const goodPlot = { title: "Folge", xlabel: "k", ylabel: "x[k]", sets: [{ name: "x", kind: "stem", color: 0, data: [[0, 1], [1, NaN]] }] };
const withData = data => ({ ...goodPlot, sets: [{ ...goodPlot.sets[0], data }] });

test("a module is tried as it opens, at the ends of each control and at all extremes", () => {
  const mode = { id: "mode", label: "Fenster", options: ["Rechteck", "Hann", "Blackman"], value: "Hann" };
  assert.deepEqual(settingsOf({ controls: [slider, mode] }), [
    { a: 1, mode: "Hann" },
    { a: 0, mode: "Hann" }, { a: 0.5, mode: "Hann" }, { a: 1.5, mode: "Hann" }, { a: 2, mode: "Hann" },
    { a: 1, mode: "Rechteck" }, { a: 1, mode: "Blackman" },
    { a: 0, mode: "Rechteck" },
    { a: 2, mode: "Blackman" }
  ]);
});

test("a module that fails only at the end of a slider is reported with that setting", () => {
  const run = ({ a }) => {
    if (a === 2) throw new Error("division by zero");
    return { plots: [goodPlot], result: a === 0 ? "T = Infinity s" : "T = 1 s" };
  };
  assert.deepEqual(sweep([{ title: "Defekt", controls: [slider], run }]).problems, [
    'Defekt (a=0): result reads "T = Infinity s"',
    "Defekt (a=2): throws division by zero"
  ]);
});

test("a result that leaks a program value is reported", () => {
  for (const result of ["y = NaN", "y = undefined", "T = -Infinity", "x: [object Object]", "", undefined]) {
    assert.deepEqual(problemsOf({ plots: [goodPlot], results: ["ok", result] }), [`result reads "${result}"`]);
  }
});

test("a plot is accepted with a gap but reported when every point is one", () => {
  assert.deepEqual(problemsOf({ plots: [goodPlot], results: ["ok"] }), []);
  assert.deepEqual(problemsOf({ plots: [withData([[0, NaN], [1, NaN]])], results: ["ok"] }), ['plot "Folge" has nothing to draw']);
  assert.deepEqual(problemsOf({ plots: [], results: ["ok"] }), ["no plot"]);
});

test("a point at infinity, a missing name and an unknown kind are reported", () => {
  const plots = [
    withData([[0, 1], [1, Infinity]]),
    { ...goodPlot, xlabel: undefined },
    { ...goodPlot, sets: [{ data: [[0, 1]], kind: "bars" }] }
  ];
  assert.deepEqual(problemsOf({ plots, results: ["ok"] }), [
    'plot "Folge" has a point at infinity or without a number',
    'plot "Folge" has no xlabel',
    'plot "Folge" has a series without a name',
    'plot "Folge" has a series of unknown kind "bars"'
  ]);
});

test("an identity that is off by more than 1e-9 or not a number is reported", () => {
  assert.deepEqual(brokenIdentities({ good: 3e-13, off: 2e-9, missing: NaN }), ["off", "missing"]);
});

test("a German word left in the Arabic interface is reported, a symbol is not", () => {
  const shown = ["Störsignal", "|H_FIR|", "DFT", "t [s]"].map(text => ({ module: "M", text, arabic: text }));
  assert.deepEqual(untranslated([...shown, { module: "M", text: "Signal", arabic: "الإشارة" }]), ['"Störsignal" in M']);
});

test("missing and copied content is reported", () => {
  const german = { title: "Faltung", intro: "Ein Signal.", experiment: "Verschiebe k.", steps: ["Summiere."] };
  assert.deepEqual(contentGaps(german), []);
  assert.deepEqual(contentGaps(undefined), ["no title", "no intro", "no experiment", "no steps"]);
  assert.deepEqual(contentGaps({ title: "Convolution", intro: "Ein Signal.", experiment: " ", steps: [""] }, german), [
    "no experiment", "no steps", "intro is still German"
  ]);
});
