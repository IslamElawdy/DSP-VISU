# DSP-VISU

**Interactive Digital Signal Processing Laboratory · Interaktives DSP-Lernlabor · مختبر تفاعلي لمعالجة الإشارات الرقمية**

Explore digital signal processing through 57 interactive learning modules with live plots, adjustable parameters, mathematical derivations and practical experiments.

**[Open DSP-VISU](https://islamelawdy.github.io/DSP-VISU/)** (available once GitHub Pages is enabled).

## English

Choose English, Deutsch or العربية using the language menu. The Arabic interface uses right-to-left layout. Language selection is stored locally when supported by the browser.

- Signals, systems, Fourier series and transforms
- Sampling, quantization, reconstruction and aliasing
- Convolution, DTFT, DFT, FFT and z-transform
- FIR/IIR systems, filter design and multirate processing
- Random processes, correlation, spectral density and complex calculus

No installation, external libraries, account or backend required. For local use, download the repository as a ZIP, extract **all** files and open `index.html` in a current desktop browser. On phones and tablets, use the GitHub Pages address.

The interactive models are educational approximations, not a certified engineering design or measurement tool.

## Deutsch

DSP-VISU bietet 57 interaktive Lerneinheiten mit einstellbaren Parametern, dynamischen Diagrammen, mathematischen Herleitungen und Experimenten. Deutsch, Englisch und Arabisch stehen über die Sprachauswahl zur Verfügung. Die arabische Oberfläche unterstützt die Leserichtung von rechts nach links.

Die Anwendung benötigt keine Installation, externen Bibliotheken, Anmeldung oder Serverlogik. Für lokale Nutzung die ZIP-Datei vollständig entpacken und `index.html` öffnen. Auf Mobilgeräten empfiehlt sich GitHub Pages.

Die Modelle dienen der Veranschaulichung und sind keine validierten industriellen Entwurfs- oder Messwerkzeuge.

## العربية

يوفر DSP-VISU سبعاً وخمسين وحدة تعليمية تفاعلية بمعاملات قابلة للتعديل ورسوم بيانية ديناميكية واشتقاقات رياضية وتجارب عملية.

يمكن اختيار العربية أو الإنجليزية أو الألمانية من قائمة اللغة، مع دعم اتجاه الكتابة من اليمين إلى اليسار في الواجهة العربية. لا يلزم تثبيت برامج أو مكتبات خارجية أو إنشاء حساب. للاستخدام المحلي على الحاسوب، فك ضغط جميع ملفات المشروع وافتح `index.html` في متصفح حديث. على الهاتف يُفضّل استخدام GitHub Pages.

النماذج لأغراض التعلم والتوضيح وليست أدوات قياس أو تصميم هندسي معتمدة.

## Interface and mathematical notation

The Windows XP-inspired interface uses classic blue title bars and beveled controls, with pure white or pure black reading surfaces. The sun/moon button switches themes and saves the choice locally. The 57 mathematical models use 145 native MathML display equations, with structured fractions, roots, powers, subscripts and summation limits. Common expressions in derivations also use inline MathML. No remote fonts or math-rendering services are required; a current MathML-capable browser is recommended.

## Architecture

Static HTML, CSS and JavaScript with Canvas visualizations. The calculation engine is independent of the selected language. Localized content is included in the repository. No analytics, external CDN, or translation API.

| File | Purpose |
| --- | --- |
| `index.html` | Responsive interface |
| `app.js` | Navigation, localization and rendering |
| `dsp-core.js` | DSP primitives and original models |
| `lessons-*.js` | Simulation modules |
| `locales-*.js` | Localized educational content and labels |
| `xp-theme.css` | Responsive retro window styling and two themes |
| `math-models.js` | Explicit equation definitions for 57 modules |
| `math-render.js` | Native MathML rendering |

## Deployment

In repository Settings → Pages, select **Deploy from a branch → main → / (root)**. Save and verify the site after deployment. The included `.nojekyll` file enables static serving without a Jekyll build.

## Quality and limitations

57 modules are available in all three languages. The calculation engine passed 387 default and individually varied parameter checks. The MathML parser was checked for all 145 display equations and 39 common inline expressions. A simulated DOM test exercised all 57 modules in each language (171 combinations), including the theme switch and preservation of parameters. These are not exhaustive mathematical, browser, mobile-device or translation reviews; visual testing on physical phones remains outstanding.

## Acknowledgment

DSP knowledge inspired by Prof. Alexander Lampe at Hochschule Mittweida (University of Applied Sciences).

**Islam Elawdy** · [GitHub](https://github.com/IslamElawdy/DSP-VISU) · [LinkedIn](https://www.linkedin.com/in/islam-elawdy)
