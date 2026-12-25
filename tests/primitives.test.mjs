// The calculations every module is built from. All expected values are worked
// out by hand (the comments show how), never with the function under test.
import test from "node:test";
import assert from "node:assert/strict";
import { loadApp } from "./support/load-app.mjs";

const app = loadApp();
const { dft, fft, spectrum, convolve, magPhase, response, sinc, fmt, points, seq } =
  app("({ dft, fft, spectrum, convolve, magPhase, response, sinc, fmt, points, seq })");

// Nine decimals hide the rounding noise of cos and sin (6e-17 instead of 0) but
// no real mistake. "+ 0" turns -0 into 0; NaN stays NaN.
const rounded = value =>
  Array.isArray(value) ? Array.from(value, rounded) : Number(value.toFixed(9)) + 0;

/* Fourier transforms. A complex number is a pair [real part, imaginary part]. */

test("the DFT of a unit impulse is 1 at every frequency", () => {
  assert.deepEqual(rounded(dft([1, 0, 0, 0])), [[1, 0], [1, 0], [1, 0], [1, 0]]);
});

// Catches a flipped sign in the exponent, which leaves all magnitudes intact:
// X[1] = 1 − 2j − 3 + 4j = −2 + 2j and X[3] is its mirror image.
test("the DFT uses the exponent −j2πmk/N", () => {
  assert.deepEqual(rounded(dft([1, 2, 3, 4])), [[10, 0], [-2, 2], [-2, 0], [-2, -2]]);
});

test("one period of a sine gives a purely imaginary pair of lines of height N/2", () => {
  const sine = [0, 0.5 ** 0.5, 1, 0.5 ** 0.5, 0, -(0.5 ** 0.5), -1, -(0.5 ** 0.5)];
  assert.deepEqual(rounded(dft(sine)), [[0, 0], [0, -4], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 4]]);
});

// X[0] = 3−1+4+1−5+9+2−6 = 7, X[4] = 3+1+4−1−5−9+2+6 = 1,
// X[2] = (3−4−5−2) + j(1+1−9−6) = −8 − 13j
test("the FFT gives the same spectrum as the DFT sum", () => {
  const x = [3, -1, 4, 1, -5, 9, 2, -6];
  const fast = rounded(fft(x));
  assert.deepEqual([fast[0], fast[2], fast[4]], [[7, 0], [-8, -13], [1, 0]]);
  assert.deepEqual(fast, rounded(dft(x)));
});

test("a magnitude spectrum is divided by the number of samples", () => {
  const alternating = [1, -1, 1, -1];                  // all energy at m = N/2
  const expected = [[0, 0], [1, 0], [2, 1], [3, 0]];   // [m, |X[m]|/N]
  assert.deepEqual(rounded(spectrum(alternating)), expected);
  assert.deepEqual(rounded(spectrum(alternating, true)), expected);
});

/* Convolution */

test("convolving two rectangles of length 2 gives a triangle", () => {
  assert.deepEqual(rounded(convolve([1, 1], [1, 1])), [1, 2, 1]);
});

// Different lengths and signs: 1; 2−1; 3−2; −3.
test("a convolution is as long as both sequences together minus one", () => {
  assert.deepEqual(rounded(convolve([1, 2, 3], [1, -1])), [1, 1, 1, -3]);
});

/* Frequency response of H = b/a: magPhase(b, a, Ω) returns [magnitude, phase] */

// H(e^jΩ) = 0.5 + 0.5·e^(−jΩ): 1 at Ω = 0, (1 − j)/2 at Ω = π/2.
test("a two-point average passes DC and delays by half a sample", () => {
  assert.deepEqual(rounded(magPhase([0.5, 0.5], [1], 0)), [1, 0]);
  assert.deepEqual(rounded(magPhase([0.5, 0.5], [1], Math.PI / 2)), [0.707106781, -0.785398163]);
});

// The phase of zero does not exist; a number there would draw a false jump.
test("at a zero of the filter the magnitude is 0 and the phase is a gap", () => {
  assert.deepEqual(rounded(magPhase([0.5, 0.5], [1], Math.PI)), [0, NaN]);
});

// H = 0.5/(1 − 0.5·e^(−jΩ)): 0.5/0.5 at Ω = 0, 0.5/1.5 at Ω = π,
// 0.5/(1 + 0.5j) at Ω = π/2 with magnitude 1/√5 and phase −arctan(0.5).
test("a first-order recursive lowpass has its known magnitude and phase", () => {
  const at = frequency => rounded(magPhase([0.5], [1, -0.5], frequency));
  assert.deepEqual(at(0), [1, 0]);
  assert.deepEqual(at(Math.PI / 2), [0.447213595, -0.463647609]);
  assert.deepEqual(at(Math.PI), [0.333333333, 0]);
});

// The axis is labelled Ω/π, so 0.5 on it must mean Ω = π/2.
test("a frequency response is plotted from 0 to 1 on the Ω/π axis", () => {
  const [magnitude, phase] = response([0.5, 0.5], [1]);
  const curve = plot => rounded(plot.sets[0].data);
  assert.deepEqual([curve(magnitude)[0], curve(magnitude)[200], curve(magnitude)[400]], [[0, 1], [0.5, 0.707106781], [1, 0]]);
  assert.deepEqual([curve(phase)[0], curve(phase)[200], curve(phase)[400]], [[0, 0], [0.5, -0.785398163], [1, NaN]]);
});

/* Small helpers */

// sinc(u) = sin(πu)/(πu): the normalized form with zeros at the integers.
test("sinc is 1 at zero, 0 at the other integers and even", () => {
  assert.equal(sinc(0), 1);
  assert.deepEqual([1, -1, 2].map(u => rounded(sinc(u))), [0, 0, 0]);
  assert.deepEqual([0.5, -0.5].map(u => rounded(sinc(u))), [0.636619772, 0.636619772]);   // 2/π
  assert.equal(rounded(sinc(1.5)), -0.212206591);                                         // −2/(3π)
});

test("numbers in results have at most four decimals and no trailing zeros", () => {
  assert.equal(fmt(0.123456), "0.1235");
  assert.equal(fmt(1234.56789), "1234.5679");
  assert.equal(fmt(0.5), "0.5");
  assert.equal(fmt(2), "2");
});

test("a tiny negative number is shown as 0, not as -0", () => {
  assert.equal(fmt(-0.00001), "0");
});

test("a sampled curve includes both ends of its interval", () => {
  assert.deepEqual(rounded(points(5, 0, 1, x => x * x)), [[0, 0], [0.25, 0.0625], [0.5, 0.25], [0.75, 0.5625], [1, 1]]);
});

test("an index range includes both ends", () => {
  assert.deepEqual(rounded(seq(-2, 2)), [-2, -1, 0, 1, 2]);
});
