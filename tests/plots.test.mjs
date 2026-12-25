// Plot geometry: axis numbers, the mapping from data to pixels, what the
// pointer reads off a curve, and how text is put on the canvas.
import test from "node:test";
import assert from "node:assert/strict";
import { loadApp, plain } from "./support/load-app.mjs";

const app = loadApp();
const { axisTicks, formatTick, formatReadout, plotScales, probePlot, drawPlot } =
  app("({ axisTicks, formatTick, formatReadout, plotScales, probePlot, drawPlot })");

const tickLabels = (min, max, target, unit) => plain(axisTicks(min, max, target, unit)).map(tick => tick.label);
const measure = text => text.length * 7;       // every character 7 px wide
const line = (name, data, color = 0) => ({ name, data, kind: "line", color });
const stem = (name, data, color = 1) => ({ name, data, kind: "stem", color });

/* Axis numbers */

test("axis numbers are round values inside the range", () => {
  assert.deepEqual(tickLabels(0, 39, 4), ["0", "10", "20", "30"]);
  assert.deepEqual(tickLabels(-2.2, 2.2, 5), ["-2", "-1", "0", "1", "2"]);
  assert.deepEqual(tickLabels(-0.016, 0.216, 5), ["0", "0.05", "0.1", "0.15", "0.2"]);
  assert.deepEqual(tickLabels(-3, 3, 8), ["-3", "-2", "-1", "0", "1", "2", "3"]);
});

test("an axis never gets fewer than three numbers", () => {
  // With room for about three labels a step of 50 would leave −48…48 with "0"
  // alone, and a step of 100 would leave 10…290 with two numbers.
  assert.deepEqual(tickLabels(-48, 48, 3), ["-40", "-20", "0", "20", "40"]);
  assert.deepEqual(tickLabels(10, 290, 3), ["50", "100", "150", "200", "250"]);
});

test("very small and very large axis numbers use powers of ten instead of rounding to 0", () => {
  assert.deepEqual(tickLabels(0, 4.4e-13, 4), ["0", "1e-13", "2e-13", "3e-13", "4e-13"]);
  assert.equal(formatTick(2500000, 500000), "2.5e6");
});

test("a phase axis is labelled in fractions of π", () => {
  assert.deepEqual(tickLabels(-Math.PI, Math.PI, 5, "rad"), ["-π", "-π/2", "0", "π/2", "π"]);
  assert.deepEqual(tickLabels(-2.5, 0.2, 5, "rad"), ["-3π/4", "-π/2", "-π/4", "0"]);
});

test("a phase axis that covers only a sliver of π falls back to plain numbers", () => {
  assert.deepEqual(tickLabels(-0.1, 0.1, 5, "rad"), ["-0.1", "-0.05", "0", "0.05", "0.1"]);
});

test("values read off a curve show four significant digits", () => {
  assert.equal(formatReadout(0.70710678), "0.7071");
  assert.equal(formatReadout(1234.5678), "1235");
  assert.equal(formatReadout(-0), "0");
  assert.equal(formatReadout(2.5e-13), "2.5e-13");
});

/* From data to pixels */

test("fixed axis limits are mapped onto the plot area", () => {
  const graph = { title: "", xlabel: "t [s]", ylabel: "x", sets: [line("x", [[0, 0], [1, 1]])], xlim: [0, 1], ylim: [-1.2, 1.2] };
  const scales = plotScales(graph, 400, 280, measure);
  // widest y number is "-0.5" (28 px) → 30 px for the axis title and gaps + 28
  assert.deepEqual([scales.left, scales.right, scales.top, scales.bottom], [58, 384, 18, 237]);
  assert.deepEqual([scales.toX(0), scales.toX(1), scales.toY(-1.2), scales.toY(1.2)], [58, 384, 237, 18]);
  assert.deepEqual(plain(scales.yTicks).map(t => t.label), ["-1", "-0.5", "0", "0.5", "1"]);
  assert.deepEqual(plain(scales.xTicks).map(t => t.label), ["0", "0.2", "0.4", "0.6", "0.8", "1"]);
});

test("without fixed limits the y axis includes zero and leaves 8 % headroom", () => {
  const scales = plotScales({ xlabel: "k", ylabel: "y", sets: [stem("y", [[0, 0], [1, 2]])] }, 400, 280, measure);
  assert.deepEqual([scales.xmin, scales.xmax], [0, 1]);
  assert.deepEqual([scales.ymin, scales.ymax].map(v => Number(v.toFixed(6))), [-0.16, 2.16]);
});

test("a flat or empty plot still gets a usable range", () => {
  const flat = plotScales({ xlabel: "k", ylabel: "y", sets: [stem("y", [[3, 0], [3, 0]])] }, 400, 280, measure);
  assert.deepEqual([flat.xmin, flat.xmax, flat.ymin, flat.ymax], [3, 4, -0.08, 1.08]);
  const empty = plotScales({ xlabel: "k", ylabel: "y", sets: [line("y", [[0, NaN]])] }, 400, 280, measure);
  assert.deepEqual([empty.xmin, empty.xmax, empty.ymin, empty.ymax], [0, 1, -0.08, 1.08]);
});

test("the pole-zero plane is drawn square", () => {
  const graph = { xlabel: "Re(z)", ylabel: "Im(z)", sets: [line("circle", [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0]])], xlim: [-1.3, 1.3], ylim: [-1.3, 1.3] };
  const scales = plotScales(graph, 600, 280, measure);
  assert.equal(scales.right - scales.left, scales.bottom - scales.top);
});

/* Reading values with the pointer */

// One curve y = 2x (three corner points) and three samples, on a 400 × 280 canvas.
const mixed = {
  title: "", xlabel: "t [s]", ylabel: "x", xlim: [0, 1], ylim: [0, 5],
  sets: [line("Analog", [[0, 0], [0.5, 1], [1, 2]]), stem("Samples", [[0, 1], [0.5, 3], [1, 5]])]
};
const mixedScales = plotScales(mixed, 400, 280, measure);
const readout = (graph, scales, x, y) => {
  const hit = probePlot(graph, scales, x, y);
  return hit && plain(hit).lines;
};

test("between samples the pointer reads the curve only, interpolated at its position", () => {
  const x = mixedScales.toX(0.25);
  assert.deepEqual(readout(mixed, mixedScales, x, 100), [
    { name: "t [s]", value: 0.25 },
    { name: "Analog", value: 0.5, color: 0 }
  ]);
});

test("near a sample the pointer snaps to it and reads curve and sample", () => {
  const x = mixedScales.toX(0.5) + 9;            // 9 px to the right of the sample at t = 0.5
  assert.deepEqual(readout(mixed, mixedScales, x, 100), [
    { name: "t [s]", value: 0.5 },
    { name: "Analog", value: 1, color: 0 },
    { name: "Samples", value: 3, color: 1 }
  ]);
});

test("a plot made of samples only always snaps to the nearest one", () => {
  const graph = { xlabel: "k", ylabel: "y", xlim: [0, 10], sets: [stem("y", [[0, 1], [10, 4]])] };
  const scales = plotScales(graph, 400, 280, measure);
  assert.deepEqual(readout(graph, scales, scales.toX(3), 100), [{ name: "k", value: 0 }, { name: "y", value: 1, color: 1 }]);
});

test("outside the plot area nothing is read", () => {
  assert.equal(probePlot(mixed, mixedScales, mixedScales.left - 5, 100), null);
  assert.equal(probePlot(mixed, mixedScales, 200, mixedScales.bottom + 5), null);
});

test("a gap in a curve gives no value instead of a bridged one", () => {
  const graph = { xlabel: "Ω / π", ylabel: "|H|", xlim: [0, 1], ylim: [0, 2], sets: [line("H", [[0, 1], [0.5, NaN], [1, 2]])] };
  const scales = plotScales(graph, 400, 280, measure);
  assert.equal(probePlot(graph, scales, scales.toX(0.25), 100), null);
});

test("a phase jump from +π to −π is not averaged to a value in between", () => {
  const graph = { xlabel: "Ω / π", ylabel: "rad", xlim: [0, 1], ylim: [-Math.PI, Math.PI], sets: [line("Phase", [[0, 3], [1, -3]])] };
  const scales = plotScales(graph, 400, 280, measure);
  assert.deepEqual(readout(graph, scales, scales.toX(0.25), 100)[1], { name: "Phase", value: 3, color: 0 });
});

test("on a curve that turns back on itself the pointer reads the nearest point", () => {
  const graph = { xlabel: "Re(z)", ylabel: "Im(z)", xlim: [-1.3, 1.3], ylim: [-1.3, 1.3], sets: [line("Einheitskreis", [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0]], 2)] };
  const scales = plotScales(graph, 600, 280, measure);
  assert.deepEqual(readout(graph, scales, scales.toX(0) + 3, scales.toY(1) + 4), [
    { name: "Einheitskreis", color: 2 },
    { name: "Re(z)", value: 0 },
    { name: "Im(z)", value: 1 }
  ]);
});

test("pointing at a pole that lies on a circle reads the pole", () => {
  const frame = { xlabel: "Re(z)", ylabel: "Im(z)", xlim: [-1.3, 1.3], ylim: [-1.3, 1.3] };
  const scales = plotScales({ ...frame, sets: [] }, 600, 280, measure);
  // The pointer is 3 px beside the pole's cross and exactly on a point of the circle.
  const px = scales.toX(0.8) + 3;
  const graph = { ...frame, sets: [
    line("ROC", [[scales.fromX(px), 0], [0, 0.8], [-0.8, 0], [0, -0.8]], 2),
    { name: "Pole", data: [[0.8, 0]], kind: "cross", color: 1 }
  ] };
  assert.deepEqual(readout(graph, scales, px, scales.toY(0)), [
    { name: "Pole", color: 1 },
    { name: "Re(z)", value: 0.8 },
    { name: "Im(z)", value: 0 }
  ]);
  // Further away than a marker is wide, the nearest point of the curve is read again.
  assert.equal(readout(graph, scales, px + 27, scales.toY(0))[0].name, "ROC");
});

test("a value that is zero except for rounding error is read as 0", () => {
  // sin(2π) evaluates to −2.449e−16; shown like that it looks like a result.
  const circle = { xlabel: "Re(z)", ylabel: "Im(z)", xlim: [-1.3, 1.3], ylim: [-1.3, 1.3], sets: [line("Einheitskreis", [[1, -2.449e-16], [0, 1], [-1, 1.2e-16], [0, -1]], 2)] };
  const circleScales = plotScales(circle, 600, 280, measure);
  assert.deepEqual(readout(circle, circleScales, circleScales.toX(1), circleScales.toY(0)), [
    { name: "Einheitskreis", color: 2 },
    { name: "Re(z)", value: 1 },
    { name: "Im(z)", value: 0 }
  ]);

  const samples = { xlabel: "k", ylabel: "rad", xlim: [-1, 1], ylim: [-Math.PI, Math.PI], sets: [line("Phase", [[-1, 6.1e-17], [1, 6.1e-17]]), stem("y", [[-1, 1], [1.2e-16, 2], [1, 3]])] };
  const sampleScales = plotScales(samples, 400, 280, measure);
  assert.deepEqual(readout(samples, sampleScales, sampleScales.toX(0) + 2, 100), [
    { name: "k", value: 0 },
    { name: "Phase", value: 0, color: 0 },
    { name: "y", value: 2, color: 1 }
  ]);
});

test("a tiny value on an equally tiny axis is kept", () => {
  // An error curve around 1e−13 is the whole point of its plot.
  const graph = { xlabel: "k", ylabel: "Fehler", xlim: [0, 1], ylim: [0, 4.4e-13], sets: [line("Fehler", [[0, 2.5e-13], [1, 2.5e-13]])] };
  const scales = plotScales(graph, 400, 280, measure);
  assert.deepEqual(readout(graph, scales, scales.toX(0.5), 100)[1], { name: "Fehler", value: 2.5e-13, color: 0 });
});

/* Text on the canvas */

// Stands in for the browser's 2D context: accepts every drawing call and
// remembers each piece of text together with the writing direction in force.
function recordingContext() {
  const state = { direction: "ltr", texts: [], dashes: [] };
  const context = new Proxy(state, {
    get(target, name) {
      if (name in target) return target[name];
      if (name === "measureText") return text => ({ width: measure(String(text)) });
      if (name === "fillText") return text => { target.texts.push({ text: String(text), direction: target.direction }); };
      if (name === "setLineDash") return pattern => { target.dashes.push(Array.from(pattern)); };
      return () => {};
    }
  });
  return { context, state };
}

const style = { font: "sans-serif", ink: "#222", muted: "#555", grid: "#ddd", line: "#ccc", panel: "#fff", colors: ["#1", "#2", "#3"] };

test("numbers are written left to right even next to an Arabic axis title", () => {
  const graph = { xlabel: "t [s]", ylabel: "السعة [V]", xlim: [0, 1], ylim: [-1, 1], sets: [line("x", [[0, -1], [1, 1]])] };
  const { context, state } = recordingContext();
  drawPlot(context, graph, plotScales(graph, 400, 280, measure), style);
  const direction = text => state.texts.find(entry => entry.text === text)?.direction;
  assert.equal(direction("-0.5"), "ltr");
  assert.equal(direction("-1"), "ltr");
  assert.equal(direction("t [s]"), "ltr");
  assert.equal(direction("السعة [V]"), "rtl");
});

test("axis titles pass through the translation the caller supplies", () => {
  const graph = { xlabel: "Zeit", ylabel: "x", xlim: [0, 1], ylim: [0, 1], sets: [line("x", [[0, 0], [1, 1]])] };
  const { context, state } = recordingContext();
  drawPlot(context, graph, plotScales(graph, 400, 280, measure), { ...style, translate: text => (text === "Zeit" ? "time" : text) });
  const drawn = state.texts.map(entry => entry.text);
  assert.ok(drawn.includes("time"));
  assert.ok(!drawn.includes("Zeit"));
});

test("a dashed series is drawn with a dash pattern and a solid one without", () => {
  const graph = { xlabel: "k", ylabel: "y", xlim: [0, 1], ylim: [0, 1], sets: [{ name: "ideal", data: [[0, 0], [1, 1]], kind: "dash", color: 0 }] };
  const { context, state } = recordingContext();
  drawPlot(context, graph, plotScales(graph, 400, 280, measure), style);
  assert.ok(state.dashes.some(pattern => pattern.length === 2));
  assert.deepEqual(state.dashes.at(-1), []);       // and the pattern is switched off again afterwards
});

test("the pointer's reading is written next to the curve", () => {
  const scales = mixedScales;
  const hover = probePlot(mixed, scales, scales.toX(0.5), 100);
  const { context, state } = recordingContext();
  drawPlot(context, mixed, scales, style, hover);
  const drawn = state.texts.map(entry => entry.text);
  for (const expected of ["Analog", "Samples", "3", "0.5"]) assert.ok(drawn.includes(expected), expected + " missing from " + drawn.join(" | "));
});
