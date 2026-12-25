"use strict";
/* Plot geometry and drawing. No access to the page: everything works on a 2D
   context handed in by the caller, so the same code runs in the browser and in
   the tests (tests/plots.test.mjs). */

/* Axis numbers */

// The round step (1, 2 or 5 times a power of ten) closest to a rough one.
function niceStep(rough) {
  const exponent = Math.floor(Math.log10(rough));
  const fraction = rough / 10 ** exponent;
  const nice = fraction < 1.5 ? 1 : fraction < 3 ? 2 : fraction < 7 ? 5 : 10;
  return nice * 10 ** exponent;
}

// The round step just below another one: 100 → 50, 50 → 20, 20 → 10.
function nextSmallerStep(step) {
  const exponent = Math.floor(Math.log10(step) + 1e-9);
  const leadingDigit = Math.round(step / 10 ** exponent);
  const smaller = { 5: 2, 2: 1, 1: 0.5 }[leadingDigit];
  return smaller * 10 ** exponent;
}

// All integers i with min <= i * step <= max. The small tolerance keeps a tick
// that sits exactly on a limit but misses it by a rounding error.
function multiplesInRange(min, max, step) {
  const first = Math.ceil(min / step - 1e-9);
  const last = Math.floor(max / step + 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => first + i);
}

function powerOfTen(value, digits) {
  return Number(value.toPrecision(digits)).toExponential().replace("e+", "e");
}

// The step decides how many decimals are needed to tell neighbours apart.
function formatTick(value, step) {
  if (Math.abs(value) < step / 1e6) return "0";
  if (step < 1e-4 || step >= 1e5) return powerOfTen(value, 6);
  const decimals = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  return String(Number(value.toFixed(decimals)));
}

// A value read off a curve: four significant digits.
function formatReadout(value) {
  if (value === 0) return "0";
  const size = Math.abs(value);
  if (size < 1e-4 || size >= 1e6) return powerOfTen(value, 4);
  return String(Number(value.toPrecision(4)));
}

// A number of quarter π as a reduced fraction: -3 becomes "-3π/4", 2 "π/2".
function quarterPiLabel(quarters) {
  if (quarters === 0) return "0";
  const divisor = quarters % 4 === 0 ? 4 : quarters % 2 === 0 ? 2 : 1;
  const numerator = Math.abs(quarters) / divisor;
  const denominator = 4 / divisor;
  return (quarters < 0 ? "-" : "") + (numerator === 1 ? "" : numerator) + "π" + (denominator === 1 ? "" : "/" + denominator);
}

function numericTicks(min, max, target) {
  let step = niceStep((max - min) / target);
  // One or two numbers are too few to read a scale from. For a target of three
  // or more, one step down always gives at least three.
  if (multiplesInRange(min, max, step).length < 3) step = nextSmallerStep(step);
  return multiplesInRange(min, max, step).map(i => ({ value: i * step, label: formatTick(i * step, step) }));
}

function phaseTicks(min, max, target) {
  let quarters = 1;
  let multiples = multiplesInRange(min, max, Math.PI / 4);
  // Too small a part of π for at least three such labels.
  if (multiples.length < 3) return numericTicks(min, max, target);
  while (multiples.length > target) {
    quarters *= 2;
    multiples = multiplesInRange(min, max, quarters * Math.PI / 4);
  }
  return multiples.map(i => ({ value: i * quarters * Math.PI / 4, label: quarterPiLabel(i * quarters) }));
}

// About `target` round axis numbers. The unit "rad" asks for fractions of π.
function axisTicks(min, max, target, unit) {
  return unit === "rad" ? phaseTicks(min, max, target) : numericTicks(min, max, target);
}

/* From data to pixels */

const clampValue = (value, low, high) => Math.max(low, Math.min(high, value));
const isFinitePoint = ([x, y]) => Number.isFinite(x) && Number.isFinite(y);
const isPoleZeroPlane = graph => graph.xlabel === "Re(z)";

// The y axis always shows zero and leaves 8 % headroom above and below.
function paddedRange(values) {
  const low = Math.min(0, ...values);
  let high = Math.max(0, ...values);
  if (low === high) high = low + 1;
  const headroom = (high - low) * 0.08;
  return [low - headroom, high + headroom];
}

// `measure` returns the width in pixels of a tick label in the plot's font.
function plotScales(graph, width, height, measure) {
  const finite = graph.sets.flatMap(set => set.data).filter(isFinitePoint);
  const xs = finite.map(point => point[0]);
  let [xmin, xmax] = graph.xlim ?? (xs.length ? [Math.min(...xs), Math.max(...xs)] : [0, 1]);
  if (xmin === xmax) xmax = xmin + 1;
  const [ymin, ymax] = graph.ylim ?? paddedRange(finite.map(point => point[1]));

  const top = 18;
  let bottom = height - 43;
  let right = width - 16;

  const yTarget = clampValue(Math.round((bottom - top) / 44), 3, 6);
  const yTicks = axisTicks(ymin, ymax, yTarget, graph.ylabel === "rad" ? "rad" : undefined);
  // 30 px hold the rotated axis title and the gaps, so that long numbers push
  // the plot to the right instead of running into the title.
  let left = Math.max(40, Math.ceil(30 + Math.max(0, ...yTicks.map(tick => measure(tick.label)))));

  if (isPoleZeroPlane(graph)) {
    // Square, otherwise the unit circle would look like an ellipse.
    const size = Math.min(right - left, bottom - top);
    left += (right - left - size) / 2;
    right = left + size;
    bottom = top + size;
  }

  const xTarget = clampValue(Math.round((right - left) / 70), 3, 8);
  return {
    width, height, xmin, xmax, ymin, ymax, left, right, top, bottom,
    xTicks: axisTicks(xmin, xmax, xTarget),
    yTicks,
    toX: x => left + (x - xmin) / (xmax - xmin) * (right - left),
    toY: y => bottom - (y - ymin) / (ymax - ymin) * (bottom - top),
    fromX: px => xmin + (px - left) / (right - left) * (xmax - xmin)
  };
}

/* Reading values with the pointer */

const SNAP_DISTANCE = 14;    // px within which the pointer jumps to a sample or marker
const PICK_DISTANCE = 40;    // px around the pointer within which a point is picked

// Curves have a value between their points; all other kinds are single samples.
const isCurve = set => set.kind === "line" || set.kind === "dash";

// A phase is only known modulo 2π. A jump of more than π is the wrap from one
// end of the axis to the other, not part of the curve.
const isPhaseWrap = (graph, y0, y1) => graph.ylabel === "rad" && Math.abs(y1 - y0) > Math.PI;

// True when every x belongs to one place on each curve, so that a vertical line
// through the pointer reads all of them.
function isFunctionLike(graph) {
  const neverGoesBack = set => set.data.every(([x], i) => i === 0 || !(x < set.data[i - 1][0]));
  return !isPoleZeroPlane(graph) && graph.sets.every(neverGoesBack);
}

// The data x under the pointer, or that of the nearest sample if one is close.
// Without a curve there is nothing to read in between, so any distance is close.
function snappedX(graph, scales, px) {
  const samples = graph.sets.filter(set => !isCurve(set)).flatMap(set => set.data).filter(isFinitePoint);
  let x = scales.fromX(px);
  let reach = graph.sets.some(isCurve) ? SNAP_DISTANCE : Infinity;
  for (const [sampleX] of samples) {
    const distance = Math.abs(scales.toX(sampleX) - px);
    if (distance <= reach) {
      reach = distance;
      x = sampleX;
    }
  }
  return x;
}

// Index of the first point to the right of x (binary search).
function firstIndexAfter(data, x) {
  let low = 0;
  let high = data.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (data[middle][0] > x) high = middle;
    else low = middle + 1;
  }
  return low;
}

function interpolateAt(graph, data, x) {
  const next = firstIndexAfter(data, x);
  // Points exactly at x need no neighbour. Going backwards makes a vertical
  // step return its later end.
  for (let i = next - 1; i >= 0 && data[i][0] === x; i--) {
    if (Number.isFinite(data[i][1])) return data[i][1];
  }
  if (next === 0 || next === data.length) return undefined;
  const [x0, y0] = data[next - 1];
  const [x1, y1] = data[next];
  if (!Number.isFinite(y0) || !Number.isFinite(y1)) return undefined;
  if (isPhaseWrap(graph, y0, y1)) return x - x0 <= x1 - x ? y0 : y1;
  return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
}

function sampleAt(data, x, tolerance) {
  return data.find(point => isFinitePoint(point) && Math.abs(point[0] - x) <= tolerance)?.[1];
}

// Rounding errors turn a zero into something like sin(2π) = -2.4e-16, which
// looks like a result. The limit is relative to the axis because on a plot of
// such errors the same number is a real value.
const zeroIfNoise = (value, axisSpan) => (Math.abs(value) < axisSpan * 1e-10 ? 0 : value);

function readAllSets(graph, scales, px) {
  const x = snappedX(graph, scales, px);
  const xSpan = scales.xmax - scales.xmin;
  const ySpan = scales.ymax - scales.ymin;
  const rows = graph.sets
    .map(set => ({
      name: set.name,
      value: isCurve(set) ? interpolateAt(graph, set.data, x) : sampleAt(set.data, x, xSpan * 1e-9),
      color: set.color
    }))
    .filter(row => row.value !== undefined);
  if (rows.length === 0) return null;
  return {
    x,
    crosshair: true,
    markers: rows.map(row => ({ x, y: row.value, color: row.color })),
    lines: [
      { name: graph.xlabel, value: zeroIfNoise(x, xSpan) },
      ...rows.map(row => ({ ...row, value: zeroIfNoise(row.value, ySpan) }))
    ]
  };
}

// The point of the given sets closest to the pointer, if one is within reach.
function nearestPoint(sets, scales, px, py, reach) {
  let nearest = null;
  for (const set of sets) {
    for (const [x, y] of set.data.filter(isFinitePoint)) {
      const distance = Math.hypot(scales.toX(x) - px, scales.toY(y) - py);
      // "<=": of two points in the same place the one drawn on top wins.
      if (distance <= reach) {
        reach = distance;
        nearest = { set, x, y };
      }
    }
  }
  return nearest;
}

function readNearestPoint(graph, scales, px, py) {
  // A pole or zero under the pointer is what the reader points at, even where
  // a circle through it has a point that is a little closer.
  const markers = graph.sets.filter(set => !isCurve(set));
  const nearest = nearestPoint(markers, scales, px, py, SNAP_DISTANCE) ?? nearestPoint(graph.sets, scales, px, py, PICK_DISTANCE);
  if (!nearest) return null;
  const { set, x, y } = nearest;
  return {
    x,
    crosshair: false,
    markers: [{ x, y, color: set.color }],
    lines: [
      { name: set.name, color: set.color },
      { name: graph.xlabel, value: zeroIfNoise(x, scales.xmax - scales.xmin) },
      { name: graph.ylabel, value: zeroIfNoise(y, scales.ymax - scales.ymin) }
    ]
  };
}

// What the pointer at pixel (px, py) reads, or null if there is nothing to read.
function probePlot(graph, scales, px, py) {
  const inside = px >= scales.left && px <= scales.right && py >= scales.top && py <= scales.bottom;
  if (!inside) return null;
  const reading = isFunctionLike(graph) ? readAllSets(graph, scales, px) : readNearestPoint(graph, scales, px, py);
  return reading && { px, py, ...reading };
}

/* Drawing */

const seriesColor = (style, color) => style.colors[color % 3];
const displayText = (style, text) => (style.translate ? style.translate(text) : text);

// The only place that writes text. The direction is set for each string because
// a canvas inherits it from the page: in the Arabic interface "-0.5" would
// otherwise be shown as "0.5-".
function putText(ctx, text, x, y, align) {
  ctx.direction = /[\u0590-\u08FF]/.test(text) ? "rtl" : "ltr";
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

function strokeSegment(ctx, x0, y0, x1, y1) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function fillDot(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

// Pixel height of y = 0, or of the nearest edge if zero is not on the axis.
const zeroLevel = scales => scales.toY(clampValue(0, scales.ymin, scales.ymax));

function drawAxes(ctx, graph, scales, style) {
  const { left, right, top, bottom } = scales;
  ctx.lineWidth = 1;
  ctx.strokeStyle = style.grid;
  ctx.fillStyle = style.muted;
  for (const { value, label } of scales.xTicks) {
    const x = scales.toX(value);
    strokeSegment(ctx, x, top, x, bottom);
    putText(ctx, label, x, bottom + 15, "center");
  }
  for (const { value, label } of scales.yTicks) {
    const y = scales.toY(value);
    strokeSegment(ctx, left, y, right, y);
    putText(ctx, label, left - 6, y + 4, "right");
  }
  ctx.strokeRect(left, top, right - left, bottom - top);

  ctx.strokeStyle = style.muted;
  strokeSegment(ctx, left, zeroLevel(scales), right, zeroLevel(scales));

  putText(ctx, displayText(style, graph.xlabel), (left + right) / 2, bottom + 34, "center");
  ctx.save();
  ctx.translate(12, (top + bottom) / 2);
  ctx.rotate(-Math.PI / 2);
  putText(ctx, displayText(style, graph.ylabel), 0, 0, "center");
  ctx.restore();
}

function strokeCurve(ctx, graph, scales, data) {
  ctx.beginPath();
  let previous = NaN;
  for (const [x, y] of data) {
    if (Number.isFinite(y)) {
      const connected = Number.isFinite(previous) && !isPhaseWrap(graph, previous, y);
      if (connected) ctx.lineTo(scales.toX(x), scales.toY(y));
      else ctx.moveTo(scales.toX(x), scales.toY(y));
    }
    previous = y;
  }
  ctx.stroke();
}

function drawSample(ctx, kind, x, y, zero) {
  if (kind === "cross") {
    strokeSegment(ctx, x - 5, y - 5, x + 5, y + 5);
    strokeSegment(ctx, x + 5, y - 5, x - 5, y + 5);
  } else if (kind === "ring") {
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 2 * Math.PI);
    ctx.stroke();
  } else {
    if (kind === "stem") strokeSegment(ctx, x, zero, x, y);
    fillDot(ctx, x, y, 3);
  }
}

function drawSeries(ctx, graph, scales, style) {
  ctx.save();
  ctx.beginPath();
  // 1 px of slack so that a line along the edge keeps its full width.
  ctx.rect(scales.left - 1, scales.top - 1, scales.right - scales.left + 2, scales.bottom - scales.top + 2);
  ctx.clip();
  ctx.lineWidth = 1.8;
  for (const set of graph.sets) {
    ctx.strokeStyle = ctx.fillStyle = seriesColor(style, set.color);
    if (isCurve(set)) {
      ctx.setLineDash(set.kind === "dash" ? [6, 4] : []);
      strokeCurve(ctx, graph, scales, set.data);
      ctx.setLineDash([]);
    } else {
      for (const [x, y] of set.data.filter(isFinitePoint)) {
        drawSample(ctx, set.kind, scales.toX(x), scales.toY(y), zeroLevel(scales));
      }
    }
  }
  ctx.restore();
}

function drawMarkers(ctx, scales, style, hover) {
  if (hover.crosshair) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = style.muted;
    ctx.setLineDash([3, 3]);
    strokeSegment(ctx, scales.toX(hover.x), scales.top, scales.toX(hover.x), scales.bottom);
    ctx.setLineDash([]);
  }
  ctx.lineWidth = 2;
  ctx.strokeStyle = style.panel;
  for (const marker of hover.markers) {
    const y = scales.toY(marker.y);
    // Where fixed limits cut the curve off there is no line to mark.
    if (y < scales.top - 1 || y > scales.bottom + 1) continue;
    ctx.fillStyle = seriesColor(style, marker.color);
    fillDot(ctx, scales.toX(marker.x), y, 4);
    ctx.stroke();
  }
}

function drawReadout(ctx, scales, style, hover) {
  const padding = 8;
  const lineHeight = 17;
  const columnGap = 12;
  const pointerGap = 14;
  const rows = hover.lines.map(line => ({
    name: displayText(style, line.name),
    value: line.value === undefined ? "" : formatReadout(line.value),
    color: line.color,
    indent: line.color === undefined ? 0 : 12       // room for the coloured dot
  }));
  const rowWidth = row => row.indent + ctx.measureText(row.name).width + (row.value ? columnGap + ctx.measureText(row.value).width : 0);
  const width = 2 * padding + Math.max(...rows.map(rowWidth));
  const height = 2 * padding + rows.length * lineHeight;

  // Right of the pointer if there is room, otherwise left of it. On a phone
  // neither side may fit; then the box starts at the edge of the plot.
  const fitsRight = hover.px + pointerGap + width <= scales.right;
  const left = fitsRight ? hover.px + pointerGap : Math.max(scales.left, hover.px - pointerGap - width);
  const top = clampValue(hover.py - pointerGap - height, scales.top, scales.bottom - height);

  ctx.beginPath();
  ctx.rect(left, top, width, height);
  ctx.globalAlpha = 0.94;
  ctx.fillStyle = style.panel;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 1;
  ctx.strokeStyle = style.line;
  ctx.stroke();

  rows.forEach((row, i) => {
    const middle = top + padding + (i + 0.5) * lineHeight;
    if (row.color !== undefined) {
      ctx.fillStyle = seriesColor(style, row.color);
      fillDot(ctx, left + padding + 3, middle, 3);
    }
    ctx.fillStyle = style.ink;
    putText(ctx, row.name, left + padding + row.indent, middle + 4, "left");
    if (row.value) putText(ctx, row.value, left + width - padding, middle + 4, "right");
  });
}

// Draws the whole plot in CSS pixels. `hover` is a result of probePlot; labels
// stay German until here, where `style.translate` puts them on screen.
function drawPlot(ctx, graph, scales, style, hover) {
  ctx.clearRect(0, 0, scales.width, scales.height);
  ctx.save();
  ctx.font = "12px " + style.font;
  drawAxes(ctx, graph, scales, style);
  drawSeries(ctx, graph, scales, style);
  if (hover) {
    drawMarkers(ctx, scales, style, hover);
    drawReadout(ctx, scales, style, hover);
  }
  ctx.restore();
}
