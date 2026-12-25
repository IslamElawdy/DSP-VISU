// An Arabic sentence runs right to left, but its formulas, numbers and units
// read left to right. Left as loose text, the browser sorts their parts by the
// direction of the sentence: "h[k]=1/M" appears as "M/1=h[k]" and "−1" as "1−".
// Each such stretch is therefore set as one left-to-right island.
import test from "node:test";
import assert from "node:assert/strict";
import { loadApp, plain } from "./support/load-app.mjs";
import { fakeDocument } from "./support/fake-dom.mjs";

const app = loadApp({ document: fakeDocument });
// Looked up one by one, so that a missing function fails its own tests only.
const fromApp = name => app(`typeof ${name} === "undefined" ? undefined : ${name}`);
const ltrIslands = fromApp("ltrIslands");
const showSentence = fromApp("showSentence");
const isRightToLeft = fromApp("isRightToLeft");
const { showInline, showModel, renderCaseStudy, combinedInline, mathNotes, localizedModule, translatePhrase, caseCompute, caseStages } =
  app("({ showInline, showModel, renderCaseStudy, combinedInline, mathNotes, localizedModule, translatePhrase, caseCompute, caseStages })");
const modules = [...app("modules")];

const RTL_LETTER = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const defaultsOf = module => Object.fromEntries(module.controls.map(control => [control.id, control.value]));

// The islands of a text as the reader sees them, e.g. ["h[k]=1/M", "0≤k<M"].
// rightToLeft says whether the text stands on a right-to-left page; left out,
// the letters of the text decide.
const islands = (text, rightToLeft) => plain(ltrIslands(text, rightToLeft)).map(([from, to]) => text.slice(from, to));

// Every sentence the app shows in one language, with the sliders at their defaults.
function sentences(lang) {
  const texts = [];
  modules.forEach((module, index) => {
    const values = defaultsOf(module);
    const { intro, experiment, steps } = localizedModule(index, lang);
    texts.push(intro, experiment, ...steps);
    if (module.caseStudy) {
      for (const stage of caseStages(values, caseCompute(values), lang)) texts.push(stage.why, stage.result, ...stage.steps);
    } else {
      texts.push(translatePhrase(module.run(values).result, lang));
    }
    if (mathNotes[index]) texts.push(mathNotes[index][lang]);
  });
  return texts.filter(text => typeof text === "string" && text);
}
// Every line of the Arabic page. A few result lines hold no Arabic word at all,
// e.g. "X(0)=1"; they stand in a right-to-left paragraph all the same.
const arabicPage = sentences("ar");
const arabicSentences = arabicPage.filter(text => RTL_LETTER.test(text));

/* The rule: which parts of a sentence are islands */

test("a text without Arabic letters has no islands", () => {
  assert.deepEqual(islands("Die Periode ist T=1/f; die Abtastrate beträgt 1000 Hz."), []);
  assert.deepEqual(islands("For a simple pole, h[k]=1/M for 0≤k<M."), []);
  assert.deepEqual(islands(""), []);
});

test("a formula between Arabic words is one island", () => {
  assert.deepEqual(islands("لمتوسط FIR ضع h[k]=1/M عندما 0≤k<M؛ تحويله متسلسلة هندسية مطبّعة."), ["FIR", "h[k]=1/M", "0≤k<M"]);
  assert.deepEqual(islands("ابدأ بالعلاقة x(t)=A cos(2πft+φ)."), ["x(t)=A cos(2πft+φ)"]);
});

test("the full stop of the sentence stays outside the formula", () => {
  const text = "تستغرق الدورة الكاملة زمناً T=1/f.";
  assert.deepEqual(islands(text), ["T=1/f"]);
  assert.deepEqual(islands("عوّض t=kT_A حيث T_A=1/24 s."), ["t=kT_A", "T_A=1/24 s"]);
  assert.deepEqual(islands("أقصى خطأ عددي: 1.68e-13."), ["1.68e-13"]);
});

test("a number keeps its sign, its unit and its percent sign", () => {
  assert.deepEqual(islands("المجال من −1 إلى +1؛ نموذج مثالي لضوضاء التكميم المنتظمة."), ["−1", "+1"]);
  assert.deepEqual(islands("معدل أخذ العينات في التجربة 1000 Hz."), ["1000 Hz"]);
  assert.deepEqual(islands("حد النطاق ±2.5 Hz تقريباً"), ["±2.5 Hz"]);
  assert.deepEqual(islands("الخطأ 1.0494 % من القيمة"), ["1.0494 %"]);
});

test("results separated by a semicolon or a colon are islands of their own, in the order of the sentence", () => {
  assert.deepEqual(islands("الدورة T = 0.3333 s; 24 عينة في الثانية في النموذج المتقطع."), ["T = 0.3333 s", "24"]);
  assert.deepEqual(islands("المقام: 1; -0.2; -0.24; البسط: 1"), ["1", "-0.2", "-0.24", "1"]);
  assert.deepEqual(islands("الأصفار الأولى حول Ω=0: Ω = ±0.2222π."), ["Ω=0", "Ω = ±0.2222π"]);
  assert.deepEqual(islands("DFT: N² = 1024 حدود؛ Radix-2: N/2·log₂N = 80 عمليات فراشة."), ["DFT", "N² = 1024", "Radix-2", "N/2·log₂N = 80"]);
});

test("a comma does not cut a formula", () => {
  assert.deepEqual(islands("المعاملات b = [1, 0.22, -0.244, 0.2] للمرشح"), ["b = [1, 0.22, -0.244, 0.2]"]);
  assert.deepEqual(islands("لكل k = 0, 1, …, N−1 نحسب المجموع"), ["k = 0, 1, …, N−1"]);
  assert.deepEqual(islands("وتزداد الكتل 2,4,…,N."), ["2,4,…,N"]);
});

test("an operator between an Arabic word and a value belongs to the sentence", () => {
  assert.deepEqual(islands("القيمة = 5"), ["5"]);
  assert.deepEqual(islands("الطور / π"), ["π"]);
  assert.deepEqual(islands("نصف رتبة FIR / رتبة باتروورث"), ["FIR"]);
  assert.deepEqual(islands("الطول الخطي 8; N=6 — تراكب زمني."), ["8", "N=6"]);
});

test("a pair of brackets or bars stays whole, a lone bracket stays outside", () => {
  assert.deepEqual(islands("دالة (مثل x(t)) مستمرة"), ["x(t)"]);
  assert.deepEqual(islands("N=40 (زوجي), β=4.5335; توهين الإيقاف العددي 50.0543 dB."), ["N=40", "β=4.5335", "50.0543 dB"]);
  assert.deepEqual(islands("نصف قطر الاختبار |z|"), ["|z|"]);
  assert.deepEqual(islands("مستقر، |a|<1; ΔΩ=2π/4"), ["|a|<1", "ΔΩ=2π/4"]);
});

test("a conjugate keeps its star, a product sign before an Arabic word does not", () => {
  assert.deepEqual(islands("مشتقة فيرتينغر بالنسبة إلى c* هي c−C حيث C الارتباط المركب."), ["c*", "c−C", "C"]);
  assert.deepEqual(islands("إذن φ_yx=σ²h وS_yy=H H* S_xx."), ["φ_yx=σ²h", "S_yy=H H* S_xx"]);
  assert.deepEqual(islands("اضرب x * القيمة"), ["x"]);
});

test("on an Arabic page a line without any Arabic word is set as islands as well", () => {
  assert.deepEqual(islands("X(0)=1", true), ["X(0)=1"]);
  assert.deepEqual(islands("|H|=1.2806; φ=0.6747 rad", true), ["|H|=1.2806", "φ=0.6747 rad"]);
  assert.deepEqual(islands("b = [1, 0.22, -0.244, 0.2]", true), ["b = [1, 0.22, -0.244, 0.2]"]);
  assert.deepEqual(islands("r=1; a=0.7; ROC ✓; DTFT ✓", true), ["r=1", "a=0.7", "ROC ✓", "DTFT ✓"]);
});

test("the direction of the page decides; only when it is not given, the letters of the text do", () => {
  const arabic = "تستغرق الدورة الكاملة زمناً T=1/f.";
  assert.deepEqual(islands(arabic, true), ["T=1/f"]);
  assert.deepEqual(islands(arabic), ["T=1/f"]);
  // In a left-to-right paragraph a formula already stands the right way round.
  assert.deepEqual(islands(arabic, false), []);
  assert.deepEqual(islands("X(0)=1", false), []);
  assert.deepEqual(islands("X(0)=1"), []);
});

test("Arabic is the right-to-left language of the app", () => {
  assert.equal(isRightToLeft("ar"), true);
  assert.equal(isRightToLeft("de"), false);
  assert.equal(isRightToLeft("en"), false);
});

/* The rule on every line of the Arabic page */

test("on the Arabic page each Latin letter and each digit lies inside an island", t => {
  t.diagnostic(arabicPage.length + " lines on the Arabic page, " + (arabicPage.length - arabicSentences.length) + " of them without an Arabic word");
  const outside = [];
  for (const text of arabicPage) {
    const ranges = plain(ltrIslands(text, true));
    Array.from(text).reduce((index, character) => {
      const loose = /[\p{L}\p{N}]/u.test(character) && !RTL_LETTER.test(character) && !ranges.some(([from, to]) => from <= index && index < to);
      if (loose) outside.push(character + " in: " + text);
      return index + character.length;
    }, 0);
  }
  assert.deepEqual(outside, []);
});

test("no island contains Arabic, starts or ends with a space or with sentence punctuation, or overlaps another", () => {
  const wrong = [];
  for (const text of arabicPage) {
    let end = 0;
    for (const [from, to] of plain(ltrIslands(text, true))) {
      const island = text.slice(from, to);
      const clean = from >= end && to > from && !RTL_LETTER.test(island) && !/^[\s.,;:!?]|[\s.,;:!?]$/.test(island);
      if (!clean) wrong.push("«" + island + "» in: " + text);
      end = to;
    }
  }
  assert.deepEqual(wrong, []);
});

test("no formula on the Arabic page is cut by the edge of an island", t => {
  const cut = [];
  let formulas = 0;
  for (const text of arabicPage) {
    const ranges = plain(ltrIslands(text, true));
    for (const match of text.matchAll(combinedInline)) {
      formulas++;
      const from = match.index, to = from + match[0].length;
      if (!ranges.some(([start, end]) => start <= from && to <= end)) cut.push(match[0] + " in: " + text);
    }
  }
  t.diagnostic(formulas + " formulas on the Arabic page");
  assert.deepEqual(cut, []);
});

test("no island holds only one half of a bracket pair", () => {
  const halves = [];
  for (const text of arabicPage) {
    for (const island of islands(text, true)) {
      let depth = 0, low = 0;
      for (const character of island) {
        if ("([{".includes(character)) depth++;
        if (")]}".includes(character)) low = Math.min(low, --depth);
      }
      if (depth !== 0 || low < 0) halves.push("«" + island + "» in: " + text);
    }
  }
  assert.deepEqual(halves, []);
});

/* On the page */

// A line as the page builds it: ⟨m⟩ is a formula, ⟦…⟧ a left-to-right island.
function layout(node) {
  if (node.nodeName === "#text") return node.textContent;
  if (node.nodeName === "math") return "⟨m⟩";
  const inner = node.childNodes.map(layout).join("");
  return node.nodeName === "bdi" ? "⟦" + inner + "⟧" : inner;
}
function line(show, text, rightToLeft) {
  const paragraph = fakeDocument.createElement("p");
  show(paragraph, text, rightToLeft);
  return paragraph;
}
// Direct children that the browser could still reorder: a formula or Latin text
// outside an island.
const looseParts = element => element.childNodes
  .filter(node => node.nodeName === "math" || (node.nodeName === "#text" && /[\p{L}\p{N}]/u.test(node.textContent.replace(new RegExp(RTL_LETTER.source, "g"), ""))))
  .map(node => (node.nodeName === "math" ? "⟨m⟩" : node.textContent));
const inline = text => layout(line(showInline, text));

// The same text with its islands marked by the rule; only for texts without formulas.
function marked(text) {
  let result = "", end = 0;
  for (const [from, to] of plain(ltrIslands(text))) {
    result += text.slice(end, from) + "⟦" + text.slice(from, to) + "⟧";
    end = to;
  }
  return result + text.slice(end);
}

test("a formula and the text between its parts form one left-to-right unit", () => {
  assert.equal(inline("ابدأ بالعلاقة x(t)=A cos(2πft+φ)."), "ابدأ بالعلاقة ⟦⟨m⟩=A ⟨m⟩⟧.");
  assert.equal(inline("عوّض t=kT_A حيث T_A=1/24 s."), "عوّض ⟦t=⟨m⟩⟧ حيث ⟦⟨m⟩⟧.");
  assert.equal(inline("لمتوسط FIR ضع h[k]=1/M عندما 0≤k<M؛ تحويله متسلسلة هندسية مطبّعة."),
    "لمتوسط ⟦FIR⟧ ضع ⟦⟨m⟩=1/M⟧ عندما ⟦0≤k<M⟧؛ تحويله متسلسلة هندسية مطبّعة.");
});

test("an island is a bdi element that reads left to right and holds only text and formulas", () => {
  const paragraph = line(showInline, "ابدأ بالعلاقة x(t)=A cos(2πft+φ).");
  assert.deepEqual(paragraph.childNodes.map(node => node.nodeName), ["#text", "bdi", "#text"]);
  const island = paragraph.childNodes[1];
  assert.equal(island.dir ?? island.getAttribute("dir"), "ltr");
  assert.deepEqual(island.childNodes.map(node => node.nodeName), ["math", "#text", "math"]);
});

test("on the Arabic page no line leaves a formula or Latin text outside an island", () => {
  const loose = arabicPage.filter(text => looseParts(line(showInline, text, true)).length);
  assert.deepEqual(loose, []);
});

test("a line without Arabic words is set as islands on the Arabic page and stays as it was elsewhere", () => {
  assert.equal(layout(line(showInline, "X(0)=1", true)), "⟦⟨m⟩=1⟧");
  assert.equal(layout(line(showInline, "E_N=3.6034; P_N=0.1201", true)), "⟦⟨m⟩=3.6034⟧; ⟦⟨m⟩=0.1201⟧");
  assert.equal(layout(line(showSentence, "max |e| = 4.44e-16", true)), "⟦max |e| = 4.44e-16⟧");

  assert.equal(layout(line(showInline, "X(0)=1", false)), "⟨m⟩=1");
  assert.equal(layout(line(showInline, "X(0)=1")), "⟨m⟩=1");
  assert.deepEqual(line(showSentence, "max |e| = 4.44e-16", false).childNodes.map(node => node.nodeName), ["#text"]);
});

test("every Arabic sentence keeps its words and its formulas", () => {
  // What stays as text once the recognized formulas are taken out.
  const wordsOf = text => {
    let words = "", end = 0;
    for (const match of text.matchAll(combinedInline)) {
      words += text.slice(end, match.index) + "⟨m⟩";
      end = match.index + match[0].length;
    }
    return words + text.slice(end);
  };
  const changed = arabicSentences.filter(text => inline(text).replace(/[⟦⟧]/g, "") !== wordsOf(text));
  assert.deepEqual(changed, []);
});

// The app has no such sentence today; a new text may bring one.
test("an island grows around a formula that crosses its edge, and nothing is lost or doubled", () => {
  const cases = [
    // An Arabic word in the brackets: the rule alone ends the island after "f".
    ["الدالة f(الزمن) مستمرة.", ["f"], "الدالة ⟦⟨m⟩⟧ مستمرة."],
    // One formula across two islands makes them one.
    ["القيمة 2·g(a أو b)/3 كبيرة.", ["2·g(a", "b)/3"], "القيمة ⟦2·⟨m⟩/3⟧ كبيرة."],
    // What the formula parser cannot read stays as written, inside the island.
    ["الرمز h[{ أو n] هنا.", ["h", "n"], "الرمز ⟦h[{ أو n]⟧ هنا."]
  ];
  for (const [text, byRule, onPage] of cases) {
    assert.deepEqual(islands(text), byRule);
    assert.equal(inline(text), onPage);
  }
});

test("German and English sentences are built exactly as before, without islands", t => {
  const texts = [...sentences("de"), ...sentences("en")];
  t.diagnostic(texts.length + " German and English sentences");
  const changed = texts.filter(text => {
    const nodes = line(showInline, text).childNodes;
    const formulas = Array.from(text.matchAll(combinedInline)).length;
    return nodes.length !== 2 * formulas + 1 || nodes.some(node => node.nodeName === "bdi");
  });
  assert.deepEqual(changed, []);
});

test("a plain sentence gets its islands, and its formulas stay as written", () => {
  const note = "المجال من −1 إلى +1؛ نموذج مثالي لضوضاء التكميم المنتظمة.";
  assert.equal(layout(line(showSentence, note)), "المجال من ⟦−1⟧ إلى ⟦+1⟧؛ نموذج مثالي لضوضاء التكميم المنتظمة.");
  assert.equal(layout(line(showSentence, "للتمديد الدوري تكون U[m]/N معاملات متسلسلة فورييه أيضاً.")), "للتمديد الدوري تكون ⟦U[m]/N⟧ معاملات متسلسلة فورييه أيضاً.");

  const german = line(showSentence, "Aussteuerbereich −1 bis +1; die Periode ist T=1/f.");
  assert.deepEqual(german.childNodes.map(node => node.nodeName), ["#text"]);
  assert.equal(german.textContent, "Aussteuerbereich −1 bis +1; die Periode ist T=1/f.");
});

test("showing a sentence again replaces nothing that is already in the element", () => {
  const paragraph = fakeDocument.createElement("p");
  paragraph.append(fakeDocument.createTextNode("↳ "));
  showSentence(paragraph, "معدل أخذ العينات في التجربة 1000 Hz.");
  assert.equal(layout(paragraph), "↳ معدل أخذ العينات في التجربة ⟦1000 Hz⟧.");
});

test("the note under the equations of a module has its islands", () => {
  const converter = modules.findIndex(module => module.title === "A/D- und D/A-Wandlung");
  const panel = fakeDocument.createElement("div");
  showModel(panel, converter, "ar");
  const note = panel.childNodes.at(-1);
  assert.equal(note.className, "math-note");
  assert.equal(note.dir, "rtl");
  assert.equal(layout(note), "المجال من ⟦−1⟧ إلى ⟦+1⟧؛ نموذج مثالي لضوضاء التكميم المنتظمة.");

  showModel(panel, converter, "de");
  assert.deepEqual(panel.childNodes.at(-1).childNodes.map(node => node.nodeName), ["#text"]);
});

test("the introduction of each case-study chapter has its islands", () => {
  const study = modules.find(module => module.caseStudy);
  const values = defaultsOf(study);
  const page = fakeDocument.createElement("div");
  renderCaseStudy(page, values, "ar", () => fakeDocument.createElement("figure"));

  // A chapter starts with its number, its title and the introduction.
  const chapters = page.childNodes.filter(node => node.className === "panel case-chapter");
  const introductions = chapters.map(chapter => layout(chapter.childNodes[2]));
  // The stages come from the app's own realm; the copy makes a local array.
  const stages = [...caseStages(values, caseCompute(values), "ar")];
  assert.deepEqual(introductions, stages.map(stage => marked(stage.why)));
  assert.ok(introductions[0].includes("⟦3 Hz⟧"), introductions[0]);
});

// The steps and the result line of each chapter, as the page shows them.
function caseStudyLines(lang) {
  const study = modules.find(module => module.caseStudy);
  const page = fakeDocument.createElement("div");
  renderCaseStudy(page, defaultsOf(study), lang, () => fakeDocument.createElement("figure"));
  return page.childNodes.filter(node => node.className === "panel case-chapter").flatMap(chapter => {
    const part = name => chapter.childNodes.find(node => node.className === name);
    return [chapter.childNodes[2], ...part("case-steps").childNodes, part("result")];
  });
}

test("on the Arabic page no line of the case study leaves a formula or Latin text outside an island", t => {
  const lines = caseStudyLines("ar");
  t.diagnostic(lines.length + " lines in the case study");
  assert.deepEqual(lines.filter(element => looseParts(element).length).map(layout), []);
  // Chapter 8 ends with a result that holds no Arabic word.
  assert.ok(lines.map(layout).includes("⟦max |e|=2.78e-16⟧"), "the result of chapter 8 is one island");
});

test("the German case study has no islands", () => {
  const hasIsland = node => node.nodeName === "bdi" || (node.childNodes ?? []).some(hasIsland);
  assert.deepEqual(caseStudyLines("de").filter(hasIsland).map(layout), []);
});
