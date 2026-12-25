// Loads DSP-VISU the same way index.html does, but without a browser: every
// <script> except app.js (the only file that touches the page) runs as-is in
// one shared scope. Nothing here copies application logic, so the tests
// exercise the real files.
import vm from "node:vm";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

function scriptOrder() {
  const order = [...read("index.html").matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
  if (order.at(-1) !== "app.js") throw new Error("index.html no longer loads app.js last; update tests/support/load-app.mjs");
  return order.slice(0, -1);
}

// `globals` are made visible to the scripts, e.g. a stand-in `document` for the
// formula renderer. The returned function evaluates an expression inside the
// app, which is how tests reach its functions and data.
export function loadApp(globals = {}) {
  const context = vm.createContext({ ...globals });
  for (const file of scriptOrder()) vm.runInContext(read(file), context, { filename: file });
  return expression => vm.runInContext(expression, context);
}

// Arrays and objects created inside the app belong to another JavaScript realm;
// a JSON round trip turns them into plain local values that assert can compare.
export const plain = value => JSON.parse(JSON.stringify(value));

// Derivation steps of one module, addressed by its German title.
export function stepsOf(app, germanTitle, lang) {
  const steps = app(`(() => {
    const index = modules.findIndex(m => m.title === ${JSON.stringify(germanTitle)});
    if (index < 0) throw new Error("No module titled " + ${JSON.stringify(germanTitle)});
    return localizedModule(index, ${JSON.stringify(lang)}).steps;
  })()`);
  return plain(steps);
}

// The case study builds its chapters on demand from the shared parameters.
// Only the texts are returned; the plots hold functions and typed data.
export function caseStudyStages(app, lang) {
  return plain(app(`(() => {
    const study = modules.find(m => m.caseStudy);
    const defaults = Object.fromEntries(study.controls.map(c => [c.id, c.value]));
    return caseStages(defaults, caseCompute(defaults), ${JSON.stringify(lang)}).map(s => ({ ch: s.ch, title: s.title, steps: s.steps }));
  })()`));
}

// German titles of all ordinary modules (the case study is built differently).
export function lessonTitles(app) {
  return plain(app("modules.filter(m => !m.caseStudy).map(m => m.title)"));
}
