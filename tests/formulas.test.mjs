// Formulas are written in a small LaTeX subset and rendered as MathML. A
// display equation that does not parse breaks its whole page; a formula inside
// a sentence silently falls back to raw text such as "f_gT_A".
import test from "node:test";
import assert from "node:assert/strict";
import { loadApp } from "./support/load-app.mjs";
import { fakeDocument } from "./support/fake-dom.mjs";

const app = loadApp({ document: fakeDocument });
const { makeMath, showInline, showModel, inlineExact, combinedInline, localizedModule, translatePhrase, caseCompute, caseStages } =
  app("({ makeMath, showInline, showModel, inlineExact, combinedInline, localizedModule, translatePhrase, caseCompute, caseStages })");
const modules = [...app("modules")];
const formulaModels = [...app("formulaModels")];

// A rendered formula on one line, e.g. "mfrac(1, msub(f, A))". A row around a
// single element changes nothing on screen and is left out.
function outline(node) {
  if (node.nodeName === "#text") return node.textContent;
  const children = node.childNodes.map(outline);
  if (["mi", "mn", "mo"].includes(node.nodeName)) return children.join("");
  if (["math", "mrow"].includes(node.nodeName)) return children.length === 1 ? children[0] : "[" + children.join(" ") + "]";
  return node.nodeName + "(" + children.join(", ") + ")";
}
const display = source => outline(makeMath(source, true));

// A sentence as the page shows it: text stays text, a formula becomes ⟨outline⟩.
function sentence(text) {
  const line = fakeDocument.createElement("p");
  showInline(line, text);
  return line.childNodes.map(node => (node.nodeName === "math" ? "⟨" + outline(node) + "⟩" : node.textContent)).join("");
}

/* Every formula in the app */

function unparsable(groups) {
  const failures = [];
  for (const { title, equations } of groups) {
    for (const equation of equations) {
      try { makeMath(equation, true); } catch (error) { failures.push(title + ": " + equation + " → " + error.message); }
    }
  }
  return failures;
}

test("every display equation of every module can be rendered", t => {
  const groups = modules.map(({ title }, i) => ({ title, equations: formulaModels[i] }));
  t.diagnostic(groups.reduce((count, { equations }) => count + equations.length, 0) + " display equations");
  assert.deepEqual(unparsable(groups), []);
});

test("an equation that cannot be rendered is reported with its module", () => {
  const failures = unparsable([{ title: "Gut", equations: ["x^2"] }, { title: "Defekt", equations: ["y", "\\frac{1}{2"] }]);
  assert.equal(failures.length, 1);
  assert.ok(failures[0].startsWith("Defekt: \\frac{1}{2 → "), failures[0]);
});

const recognized = text => Array.from(text.matchAll(combinedInline), match => match[0]);

// Formulas that showInline recognizes in a text but leaves there as raw text.
const leftAsText = text => recognized(text).filter(formula => !sentence(formula).startsWith("⟨"));

// Every text the page passes through showInline, in all three languages, with
// the controls as the module opens.
function lessonTexts() {
  const texts = [];
  modules.forEach((module, i) => {
    const values = Object.fromEntries(Array.from(module.controls, control => [control.id, control.value]));
    const result = module.run(values).result;
    for (const lang of ["de", "en", "ar"]) {
      const { intro, steps, experiment } = localizedModule(i, lang);
      const shown = [intro, experiment, ...steps];
      if (!module.caseStudy) shown.push(translatePhrase(result, lang));
      else for (const chapter of caseStages(values, caseCompute(values), lang)) shown.push(chapter.result, ...chapter.steps);
      texts.push(...shown.map(text => ({ where: lang + " / " + module.title, text })));
    }
  });
  return texts;
}

test("every formula recognized inside a lesson text is rendered as a formula", t => {
  const texts = lessonTexts();
  t.diagnostic(texts.flatMap(({ text }) => recognized(text)).length + " formulas in " + texts.length + " lesson texts");
  assert.deepEqual(texts.flatMap(({ where, text }) => leftAsText(text).map(formula => where + ": " + formula)), []);
});

test("a formula left as raw text in a sentence is reported", () => {
  assert.deepEqual(leftAsText("Setze f_A ein, dann f({) und x[k]."), ["f({)"]);
});

// These are written out by hand in math-render.js, once as they appear in a
// sentence and once as a formula; a typing mistake in either goes unnoticed.
test("each expression with a hand-written rendering becomes one single formula", t => {
  const expressions = Object.keys(inlineExact);
  t.diagnostic(expressions.length + " inline expressions");
  assert.deepEqual(expressions.filter(expression => sentence(expression) !== "⟨" + display(inlineExact[expression]) + "⟩"), []);
});

/* What the notation turns into */

test("a fraction has numerator and denominator, an index becomes a subscript", () => {
  assert.equal(display("\\frac{1}{f_A}"), "mfrac(1, msub(f, A))");
});

test("a power is a superscript, and index and power share one base", () => {
  assert.equal(display("x^2"), "msup(x, 2)");
  assert.equal(display("σ_w^2"), "msubsup(σ, w, 2)");
});

test("the limits of a sum stand above and below it, those of an integral beside it", () => {
  assert.equal(display("\\sum_{k=0}^{N−1}x"), "[munderover(∑, [k = 0], [N − 1]) x]");
  assert.equal(display("\\int_0^t x"), "[msubsup(∫, 0, t) x]");
});

test("a root covers its whole group", () => {
  assert.equal(display("\\sqrt{I^2+1}Q"), "[msqrt([msup(I, 2) + 1]) Q]");
});

// Neighbouring letters are a product (kT = k times T), a function name is not.
test("a function name is one upright word, neighbouring letters are separate symbols", () => {
  const formula = makeMath("\\operatorname{sinc}kT", true);
  assert.equal(outline(formula), "[sinc k T]");
  assert.equal(formula.childNodes[0].childNodes[0].getAttribute("mathvariant"), "normal");
});

test("a decimal number is one number, not digits around a point", () => {
  const formula = makeMath("0.025a", true);
  assert.equal(outline(formula), "[0.025 a]");
  assert.equal(formula.childNodes[0].childNodes[0].nodeName, "mn");
});

test("a formula is a MathML element that reads left to right, also on an Arabic page", () => {
  const formula = makeMath("a+b", true);
  assert.equal(formula.namespaceURI, "http://www.w3.org/1998/Math/MathML");
  assert.equal(formula.getAttribute("dir"), "ltr");
  assert.equal(formula.getAttribute("display"), "block");
});

test("a formula with a mistake is rejected instead of rendered wrongly", () => {
  assert.throws(() => makeMath("\\unknown{x}", true), /Unsupported command unknown/);
  assert.throws(() => makeMath("\\frac{1}{2", true), /Unclosed group/);
  assert.throws(() => makeMath("x_a_b", true), /Duplicate subscript/);
  assert.throws(() => makeMath("x^", true), /Missing expression/);
});

/* Formulas inside sentences */

test("a formula inside a sentence is rendered and the words around it are kept", () => {
  assert.equal(sentence("Setze T_A=1/f_A ein."), "Setze ⟨[msub(T, A) = mfrac(1, msub(f, A))]⟩ ein.");
});

test("superscript and subscript characters become real powers and indices", () => {
  assert.equal(sentence("Für aᵏ und z⁻¹ gilt b₀."), "Für ⟨msup(a, k)⟩ und ⟨msup(z, [− 1])⟩ gilt ⟨msub(b, 0)⟩.");
});

test("a sentence without a formula stays plain text", () => {
  assert.equal(sentence("Wähle eine Breite und beobachte das Ergebnis."), "Wähle eine Breite und beobachte das Ergebnis.");
});

test("a fragment that only looks like a formula is shown as written", () => {
  assert.equal(sentence("Siehe f({) im Text."), "Siehe f({) im Text.");
});

/* The model panel of a module */

// Notes are assigned by module number; inserting a module would move them.
test("a module shows its equations followed by its note in the chosen language", () => {
  const panel = fakeDocument.createElement("div");
  const dirac = modules.findIndex(module => module.title === "Dirac und Sprungfunktion");
  showModel(panel, dirac, "ar");
  assert.deepEqual(panel.childNodes.map(node => node.className), ["equation", "equation", "equation", "math-note"]);
  assert.equal(outline(panel.childNodes[2].childNodes[0]), "[δ [ k ] = s [ k ] − s [ k − 1 ]]");
  assert.equal(panel.childNodes[3].textContent, "تقريب ديراك في حد التوزيعات.");
  assert.equal(panel.childNodes[3].dir, "rtl");
});
