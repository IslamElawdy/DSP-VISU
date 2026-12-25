"use strict";
/* Reading direction. An Arabic sentence runs right to left, but the formulas,
   numbers and units in it read left to right. Left to itself, the browser sorts
   their parts by the direction of the sentence: "h[k]=1/M" appears as "M/1=h[k]"
   and "−1" as "1−". ltrIslands finds these places, so that the page can set each
   one as a unit of its own. No access to the page: the tests run this file as it
   is (tests/reading-direction.test.mjs). */

// The Hebrew and Arabic blocks. They include the Arabic punctuation, so "،", "؛"
// and "؟" always end a left-to-right stretch.
const RTL_BLOCKS = "\\u0590-\\u08FF\\uFB1D-\\uFDFF\\uFE70-\\uFEFF";
const rtlCharacter = new RegExp("[" + RTL_BLOCKS + "]");
const ltrStretches = new RegExp("[^" + RTL_BLOCKS + "]+", "g");

// Which of the app's languages runs right to left. The one place that says so.
function isRightToLeft(lang) {
  return lang === "ar";
}

// The islands of a sentence as [from, to] positions, in reading order. What counts
// is the direction of the page around it: on the Arabic page even "X(0)=1" needs an
// island, although it holds no Arabic word, and on a left-to-right page nothing
// does. Without rightToLeft the letters of the text decide.
function ltrIslands(text, rightToLeft = rtlCharacter.test(text)) {
  if (!rightToLeft) return [];
  return Array.from(text.matchAll(ltrStretches)).flatMap(({ 0: stretch, index }) => {
    const pairs = bracketPairs(stretch);
    return clausesOf(stretch, pairs)
      .map(clause => trimClause(stretch, clause, pairs))
      .filter(([from, to]) => /[\p{L}\p{N}]/u.test(stretch.slice(from, to)))
      .map(([from, to]) => [index + from, index + to]);
  });
}

// The positions [open, close] of all brackets that have a partner. The two may
// differ in kind: "[0, 2π)" is a half-open interval.
function bracketPairs(stretch) {
  const pairs = [], open = [];
  Array.from(stretch.matchAll(/[()[\]{}]/g)).forEach(({ 0: bracket, index }) => {
    if ("([{".includes(bracket)) open.push(index);
    else if (open.length) pairs.push([open.pop(), index]);
  });
  return pairs;
}

// Cuts a stretch where the sentence moves on to its next statement, as in
// "T = 0.3333 s; 24". Each part then takes its own place in the right-to-left
// order. A comma does not cut, because it also separates the members of a list:
// "k = 0, 1, …, N−1". Neither does anything inside brackets.
function clausesOf(stretch, pairs) {
  const clauses = [];
  let start = 0;
  // A point inside "0.5" and a minus written as a dash have no space after them.
  for (const { index } of stretch.matchAll(/[.;:!?](?=\s|$)|(?<=\s)[–—](?=\s)/g)) {
    if (pairs.some(([open, close]) => open < index && index < close)) continue;
    clauses.push([start, index]);
    start = index + 1;
  }
  clauses.push([start, stretch.length]);
  return clauses;
}

// Takes off both ends what belongs to the Arabic sentence around the clause:
// spaces, punctuation, an operator whose other operand is an Arabic word, and a
// bracket or bar whose partner stands elsewhere.
function trimClause(stretch, [from, to], pairs) {
  const paired = pairs.flat();
  const isLoneBracket = i => /[()[\]{}]/.test(stretch[i]) && !paired.includes(i);
  const isLoneBar = i => stretch[i] === "|" && stretch.slice(from, to).split("|").length % 2 === 0;
  const isOutside = i => /[\s.,;:!?=≈≠<>≤≥/·→←×*∈–—]/.test(stretch[i]) || isLoneBracket(i) || isLoneBar(i);
  // "−1" starts with its sign, "− 1" with an operator; at the end there is
  // nothing left that a sign could belong to.
  const startsWithOperator = () => /^[+−±-]\s/.test(stretch.slice(from, to));
  const endsWithOperator = () => /[+−±-]$/.test(stretch.slice(from, to));
  // The star of "c*" marks a conjugate and is part of the symbol; the star of
  // "x * " is a product sign.
  const endsWithConjugate = () => /[\p{L}\p{N})\]}]\*$/u.test(stretch.slice(from, to));

  while (from < to && (isOutside(from) || startsWithOperator())) from++;
  while (from < to && !endsWithConjugate() && (isOutside(to - 1) || endsWithOperator())) to--;
  return [from, to];
}
