// Every module has an address (the part after "#") that also carries the
// slider positions, so a reload stays put and an experiment can be linked.
import test from "node:test";
import assert from "node:assert/strict";
import { loadApp, plain } from "./support/load-app.mjs";

const app = loadApp();
const indexOf = germanTitle => app(`modules.findIndex(m => m.title === ${JSON.stringify(germanTitle)})`);
const format = (germanTitle, values) => app(`formatPermalink(${indexOf(germanTitle)}, ${JSON.stringify(values)})`);
const parse = address => plain(app(`parsePermalink(${JSON.stringify(address)})`));

const BASICS = "Grundsignale und Systeme";       // sliders a 0.2…2 (step 0.1, start 1), f 1…10 (start 3), p −1…1 (start 0)
const ROC = "z-Transformation und ROC";          // slider a (start 0.8), choice mode [Rechtsseitig, Linksseitig], slider r (start 1)

test("every module has its own address made of lower-case words", () => {
  const slugs = plain(app("moduleSlugs"));
  assert.equal(slugs.length, 66);
  assert.equal(new Set(slugs).size, 66);
  assert.deepEqual(slugs.filter(slug => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)), []);
});

test("an address is the English title, whatever language is shown", () => {
  assert.equal(format(BASICS, { a: 1, f: 3, p: 0 }), "#basic-signals-and-systems");
  assert.equal(app(`moduleSlugs[${indexOf("Dolph-Tschebyscheff-FIR")}]`), "dolph-chebyshev-fir");
  assert.equal(app(`moduleSlugs[${indexOf("DTFT – zeitdiskrete Fourier-Transformation")}]`), "discrete-time-fourier-transform-dtft");
});

test("only the sliders that were moved appear in the address", () => {
  assert.equal(format(BASICS, { a: 1, f: 7, p: 0 }), "#basic-signals-and-systems?f=7");
  assert.equal(format(BASICS, { a: 0.5, f: 3, p: -0.3 }), "#basic-signals-and-systems?a=0.5&p=-0.3");
});

test("a choice is written as its position, so the link works in every language", () => {
  assert.equal(format(ROC, { a: 0.8, mode: "Linksseitig", r: 1 }), "#z-transform-and-region-of-convergence?mode=1");
});

test("an address is read back into the module and its values", () => {
  assert.deepEqual(parse("#z-transform-and-region-of-convergence?mode=1&a=0.5"), {
    index: indexOf(ROC),
    values: { mode: "Linksseitig", a: 0.5 }
  });
  assert.deepEqual(parse("#basic-signals-and-systems"), { index: indexOf(BASICS), values: {} });
});

test("values from a link are forced into the slider's range and onto its steps", () => {
  assert.deepEqual(parse("#basic-signals-and-systems?f=99").values, { f: 10 });
  assert.deepEqual(parse("#basic-signals-and-systems?f=-4").values, { f: 1 });
  assert.deepEqual(parse("#basic-signals-and-systems?a=0.26").values, { a: 0.3 });
  assert.deepEqual(parse("#basic-signals-and-systems?p=-0.3").values, { p: -0.3 });
});

test("anything in a link that the module does not know is ignored", () => {
  assert.deepEqual(parse("#basic-signals-and-systems?zzz=3&f=abc&a=&p").values, {});
  assert.deepEqual(parse("#z-transform-and-region-of-convergence?mode=7").values, {});
  assert.deepEqual(parse("#z-transform-and-region-of-convergence?mode=Linksseitig").values, {});
});

test("an address that names no module is rejected", () => {
  assert.equal(parse("#no-such-module"), null);
  assert.equal(parse(""), null);
  assert.equal(parse("#"), null);
});
