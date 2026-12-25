# DSP-VISU

**Interactive Digital Signal Processing Laboratory · Interaktives DSP-Lernlabor · مختبر تفاعلي لمعالجة الإشارات الرقمية**

Explore digital signal processing through 66 interactive learning modules with live plots, adjustable parameters, mathematical derivations and practical experiments.

**[Open DSP-VISU](https://islamelawdy.github.io/DSP-VISU/)**

## English

Choose English, Deutsch or العربية using the language menu. The Arabic interface uses right-to-left layout; formulas, numbers and units inside its sentences keep their left-to-right order. Language selection is stored locally when supported by the browser.

- Signals, systems, Fourier series and transforms
- Sampling, quantization, reconstruction and aliasing
- Convolution, DTFT, DFT, FFT and z-transform
- FIR/IIR systems, filter design and multirate processing
- Random processes, correlation, spectral density and complex calculus

Every module has its own address, which also holds the slider positions: a reload keeps your place, the browser's Back button returns to the previous module, and an experiment can be bookmarked or shared as a link. Move the pointer or a finger over a plot to read its values. Links at the end of each module lead to the previous and next one, and `/` jumps to the module search.

No installation, external libraries, account or backend required. For local use, download the repository as a ZIP, extract **all** files and open `index.html` in a current desktop browser. On phones and tablets, use the GitHub Pages address.

The interactive models are educational approximations, not a certified engineering design or measurement tool.

## Deutsch

DSP-VISU bietet 66 interaktive Lerneinheiten mit einstellbaren Parametern, dynamischen Diagrammen, mathematischen Herleitungen und Experimenten. Deutsch, Englisch und Arabisch stehen über die Sprachauswahl zur Verfügung. Die arabische Oberfläche unterstützt die Leserichtung von rechts nach links; Formeln, Zahlen und Einheiten in ihren Sätzen behalten die Reihenfolge von links nach rechts.

Jedes Modul hat eine eigene Adresse, die auch die Reglerstellung enthält: Neuladen bleibt beim Modul, „Zurück“ führt zum vorherigen Modul, und ein Experiment lässt sich als Link weitergeben. In den Diagrammen lassen sich Werte mit Maus oder Finger ablesen. Am Ende jedes Moduls führen Links zum vorherigen und nächsten Modul; `/` springt in die Modulsuche.

Die Anwendung benötigt keine Installation, externen Bibliotheken, Anmeldung oder Serverlogik. Für lokale Nutzung die ZIP-Datei vollständig entpacken und `index.html` öffnen. Auf Mobilgeräten empfiehlt sich GitHub Pages.

Die Modelle dienen der Veranschaulichung und sind keine validierten industriellen Entwurfs- oder Messwerkzeuge.

## العربية

يوفر DSP-VISU ستاً وستين وحدة تعليمية تفاعلية بمعاملات قابلة للتعديل ورسوم بيانية ديناميكية واشتقاقات رياضية وتجارب عملية.

يمكن اختيار العربية أو الإنجليزية أو الألمانية من قائمة اللغة، مع دعم اتجاه الكتابة من اليمين إلى اليسار في الواجهة العربية، وتحتفظ الصيغ والأرقام والوحدات داخل جملها بترتيبها من اليسار إلى اليمين. لا يلزم تثبيت برامج أو مكتبات خارجية أو إنشاء حساب. للاستخدام المحلي على الحاسوب، فك ضغط جميع ملفات المشروع وافتح `index.html` في متصفح حديث. على الهاتف يُفضّل استخدام GitHub Pages.

لكل وحدة عنوان خاص يحفظ قيم المعاملات أيضاً، فتبقى الوحدة نفسها بعد إعادة تحميل الصفحة ويمكن مشاركة التجربة برابط. يمكن قراءة القيم من الرسوم بتحريك المؤشر أو الإصبع فوقها، وفي نهاية كل وحدة رابطان إلى الوحدة السابقة والتالية.

النماذج لأغراض التعلم والتوضيح وليست أدوات قياس أو تصميم هندسي معتمدة.

## Interface and mathematical notation

The interface uses neutral surfaces, terracotta accents and system typography. The toolbar offers language selection and a dark mode toggle. Reading and plotting surfaces are white in the default light mode and pure black in dark mode. The browser remembers the selected language and color mode; on a first visit the color mode follows the system setting. Plot series use green, terracotta and plum, with brighter shades in dark mode. Axes are labelled with round numbers, phase axes in fractions of π, and the legend shows each series the way it is drawn (line, dashed line, stems or markers).

The 66 mathematical models use 205 native MathML display equations, with structured fractions, roots, powers, subscripts and summation limits. Formulas inside the derivation texts also use inline MathML. No remote fonts or math-rendering services are required; a current MathML-capable browser is recommended.

## Integrated DSP case study

The final **DSP case study: from signal to solution** replaces the previous topic-map overview. It follows one sensor signal (3 Hz desired oscillation, adjustable interfering tone, and reproducible digital noise) through all twelve chapters in course order and the complex-calculus appendix. Shared controls govern 30 diagrams and 41 display equations within this case study.

1. Signal superposition and mean power
2. Analog Fourier spectrum and finite observation window
3. Anti-aliasing, sampling, quantization and zero-order hold
4. LTI convolution of the periodic measurement record
5. Continuous DTFT and system frequency response
6. DFT samples and the convolution/product identity
7. z-transform, poles, zeros and region of convergence
8. Recursive realization and comparison with convolution
9. Windowed linear-phase FIR design for the same measurement
10. Decimation, hold and periodic trigonometric reconstruction
11. FFT verification and output spectrum
12. Noise, autocorrelation and theoretical power spectral density
13. Wirtinger gradient optimization of the desired-tone coefficient

The IIR serves as a reference system; the designed FIR replaces it for the subsequent signal recovery rather than being cascaded with it. Deterministic calculations use periodic steady state, while theoretical white-noise ensemble quantities are kept separate from estimates based on a finite realization. A finite FIR does not guarantee complete alias rejection. The case study uses chapter order, not an artificial serial chain of mathematical transforms.

## Architecture

Static HTML, CSS and JavaScript with Canvas visualizations. The calculation engine is independent of the selected language. Localized content is included in the repository. No analytics, external CDN, or translation API.

| File | Purpose |
| --- | --- |
| `index.html` | Responsive interface |
| `app.js` | Page wiring: navigation, module addresses, controls and plots |
| `curriculum.js` | Assembled module list, interface texts, translation lookup and module addresses |
| `plot-core.js` | Axis numbers, plot drawing and value readout, independent of the page |
| `dsp-core.js` | DSP primitives and original models |
| `lessons-*.js` | Simulation modules |
| `locales-*.js` | Localized educational content and labels |
| `styles.css` | Responsive interface styling in light and dark modes |
| `math-models.js` | Explicit equation definitions for 66 modules |
| `math-render.js` | Native MathML rendering |
| `text-direction.js` | Left-to-right units for formulas, numbers and units inside right-to-left sentences |
| `lessons-connected.js`, `lessons-analysis.js` | Additional simulations and connected overview |
| `connected-diagrams.js`, `analysis-diagrams.js` | Interactive system diagrams |
| `case-study.js` | Ordered, shared-signal case study |
| `tests/` | Automated checks, run with `node --test` |

## Deployment

In repository Settings → Pages, select **Deploy from a branch → main → / (root)**. Save and verify the site after deployment. The included `.nojekyll` file enables static serving without a Jekyll build.

## Quality and limitations

66 modules are available in all three languages. Calculations and content are checked by automated tests that need nothing but Node.js (checked with version 24). From the repository folder:

```bash
node --test
```

The 116 tests cover:

- **DSP primitives:** DFT, FFT, convolution, frequency response and `sinc` against values derived by hand.
- **Every module** as it opens, at both ends of each control and with all controls at their extremes: 881 runs, each with a readable result and drawable plots. The case study's identities (DFT/FFT, convolution/recursion, spectral product, reconstruction) are required to hold to 1e-9 at 51 settings; the largest difference observed was about 1.4e-12.
- **Content:** title, introduction, derivation steps and experiment exist in German, English and Arabic with the same number of steps, and every control, plot, axis and series name has an Arabic translation.
- **Formulas:** all 205 display equations, the 40 hand-written inline expressions and the 918 formulas found inside the lesson texts render as MathML.
- **Plots and addresses:** axis numbers, value readout, text direction on the canvas, and module addresses with their slider values.
- **Reading direction:** on the Arabic page every formula, number and unit in the 581 lines of text is set as a left-to-right unit, no formula is cut by the edge of one, and German and English sentences are built exactly as without them.

The page wiring in `app.js` has no automated tests. It was exercised by hand in Chromium (all 198 module-language combinations, module addresses and browser history, value readout, light and dark mode, desktop and phone width) and, opened from disk, in headless Chromium and WebKit; Firefox was not checked. On the Arabic page the order of the characters inside all 651 left-to-right units, and the sign of negative slider values, were measured in Chromium and WebKit at desktop and phone width. The tests check that a translation exists, not its quality. These are not exhaustive mathematical, browser, mobile-device or translation reviews; visual testing on physical phones remains outstanding.

## Acknowledgment

DSP knowledge inspired by Prof. Alexander Lampe at Hochschule Mittweida (University of Applied Sciences).

**Islam Elawdy** · [GitHub](https://github.com/IslamElawdy/DSP-VISU) · [LinkedIn](https://www.linkedin.com/in/islam-elawdy)
