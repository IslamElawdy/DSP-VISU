"use strict";
/* The assembled curriculum: all modules in course order, the interface texts and
   the label translations. Nothing here touches the page, so the tests load this
   file directly. */

extendBasics(modules);
extendAdvanced(modules);
extendSpecial(modules);
modules.sort((a, b) => a.ch - b.ch);
const translations = localeA.concat(localeB);
extendConnected(modules, translations, formulaModels);
extendAnalysis(modules, translations, formulaModels);
installCaseStudy(modules, translations, formulaModels);

// Chapters 1–12 follow the course; the two special ones have no number.
const APPENDIX_CHAPTER = 13;
const OVERVIEW_CHAPTER = 14;

const UI = {
  de: {
    subtitle: "Interaktives Lernlabor für digitale Signalverarbeitung",
    language: "Sprache",
    darkMode: "Dunkelmodus",
    navigation: "Lernmodule",
    search: "Thema suchen…",
    chapter: "Kapitel",
    appendix: "Anhang",
    parameters: "Parameter",
    reset: "Parameter zurücksetzen",
    model: "Mathematisches Modell",
    derivation: "Mathematische Herleitung – Schritt für Schritt",
    experiment: "Experiment",
    credit: "Fachlich inspiriert durch Prof. Alexander Lampe an der Hochschule Mittweida.",
    matches: "Lernmodule",
    pager: "Zwischen Modulen wechseln",
    previous: "Vorheriges Modul",
    next: "Nächstes Modul",
    chapters: ["Grundlagen", "Fourier-Transformation", "A/D- und D/A-Wandlung", "Zeitdiskrete Signale und Systeme", "DTFT", "DFT", "z-Transformation", "Zeitdiskrete LTI-Systeme", "Digitaler Filterentwurf", "Multirate-Systeme", "FFT", "Zufallsprozesse", "Wirtinger-Kalkül", "Gesamtdarstellung"]
  },
  en: {
    subtitle: "Interactive digital signal processing laboratory",
    language: "Language",
    darkMode: "Dark mode",
    navigation: "Learning modules",
    search: "Search topics…",
    chapter: "Chapter",
    appendix: "Appendix",
    parameters: "Parameters",
    reset: "Reset parameters",
    model: "Mathematical model",
    derivation: "Mathematical derivation — step by step",
    experiment: "Experiment",
    credit: "DSP knowledge inspired by Prof. Alexander Lampe at Hochschule Mittweida (University of Applied Sciences).",
    matches: "learning modules",
    pager: "Move between modules",
    previous: "Previous module",
    next: "Next module",
    chapters: ["Fundamentals", "Fourier transform", "A/D and D/A conversion", "Discrete-time signals and systems", "DTFT", "DFT", "z-transform", "Discrete-time LTI systems", "Digital filter design", "Multirate systems", "FFT", "Random processes", "Wirtinger calculus", "Connected overview"]
  },
  ar: {
    subtitle: "مختبر تفاعلي لمعالجة الإشارات الرقمية",
    language: "اللغة",
    darkMode: "الوضع الداكن",
    navigation: "وحدات التعلم",
    search: "ابحث عن موضوع…",
    chapter: "الفصل",
    appendix: "الملحق",
    parameters: "المعاملات",
    reset: "إعادة ضبط المعاملات",
    model: "النموذج الرياضي",
    derivation: "الاشتقاق الرياضي خطوة بخطوة",
    experiment: "التجربة",
    credit: "المعرفة في معالجة الإشارات الرقمية مستوحاة من الأستاذ ألكسندر لامبه في جامعة ميتفايدا للعلوم التطبيقية.",
    matches: "وحدة تعليمية",
    pager: "التنقل بين الوحدات",
    previous: "الوحدة السابقة",
    next: "الوحدة التالية",
    chapters: ["الأساسيات", "تحويل فورييه", "التحويل التناظري والرقمي", "الإشارات والأنظمة المتقطعة", "DTFT", "DFT", "تحويل z", "أنظمة LTI المتقطعة", "تصميم المرشحات الرقمية", "الأنظمة متعددة معدلات العينات", "FFT", "العمليات العشوائية", "حساب فيرتينغر", "النظرة الشاملة"]
  }
};

/* Translation. German is the language the modules are written in, so "de"
   returns every text unchanged. */

const escapeRegExp = text => Array.from(text, ch => "\\^$.*+?()[]{}|".includes(ch) ? "\\" + ch : ch).join("");

// Longest phrases first, so "FIR-Tiefpass" wins over "FIR". A phrase that starts
// or ends with a letter must not match inside a longer word.
const phrasePattern = new RegExp(
  Object.keys(labels)
    .sort((a, b) => b.length - a.length)
    .map(key => (/^\p{L}/u.test(key) ? "(?<![\\p{L}])" : "") + escapeRegExp(key) + (/\p{L}$/u.test(key) ? "(?![\\p{L}])" : ""))
    .join("|"),
  "gu"
);

// A whole sentence with known phrases inside, e.g. a result line.
function translatePhrase(text, lang) {
  return lang === "de" ? text : text.replace(phrasePattern, key => labels[key]?.[lang] ?? key);
}

// One label exactly as written in a module: a control, an axis, a series name.
function translateLabel(text, lang) {
  if (lang === "de") return text;
  return labels[text]?.[lang] ?? (text.startsWith("Zwischenwerte Stufe ") ? translatePhrase(text, lang) : text);
}

// A module with its title, introduction, steps and experiment in the given language.
function localizedModule(index, lang) {
  const module = modules[index];
  return lang === "de" ? module : { ...module, ...translations[index][lang] };
}

/* Module addresses: the part of the page address after "#". */

// "z-Transform and ROC" becomes "z-transform-and-roc". The English title is
// used because it is the same whichever language is on screen.
function slugify(title) {
  return title
    .normalize("NFKD").replace(/\p{M}+/gu, "")   // "é" becomes "e"
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const moduleSlugs = modules.map((module, index) => slugify(translations[index].en.title));

// Moves a number into a slider's range and onto its nearest step.
function snapToControl(control, number) {
  const inRange = Math.min(control.max, Math.max(control.min, number));
  const steps = Math.round((inRange - control.min) / control.step);
  const snapped = Math.min(control.max, control.min + steps * control.step);
  return Number(snapped.toFixed(10));   // 0.30000000000000004 becomes 0.3
}

// "#slug" for an untouched module, "#slug?f=7&mode=1" once controls were moved.
// A choice is stored as its position in the list, never as its (German) text.
function formatPermalink(index, values) {
  const moved = modules[index].controls
    .filter(control => values[control.id] !== undefined && values[control.id] !== control.value)
    .map(control => control.id + "=" + (control.options ? control.options.indexOf(values[control.id]) : values[control.id]));
  return "#" + moduleSlugs[index] + (moved.length ? "?" + moved.join("&") : "");
}

// The reverse. A link is something a person typed or pasted, so nothing in it
// is trusted: unknown names are skipped and numbers are forced into range.
// Returns null when the address names no module.
function parsePermalink(address) {
  const [slug, query = ""] = address.replace(/^#/, "").split("?");
  const index = moduleSlugs.indexOf(slug);
  if (index < 0) return null;

  const values = {};
  for (const pair of query.split("&")) {
    const [id, text] = pair.split("=");
    const control = modules[index].controls.find(c => c.id === id);
    if (!control || !text) continue;
    const number = Number(text);
    if (!Number.isFinite(number)) continue;
    if (control.options) {
      if (control.options[number] !== undefined) values[id] = control.options[number];
    } else {
      values[id] = snapToControl(control, number);
    }
  }
  return { index, values };
}
