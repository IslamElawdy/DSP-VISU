/* Localized educational content, chapters 1–7. */
const localeA=[
  {
    "en": {
      "title": "Basic signals and systems",
      "intro": "Amplitude, frequency and phase describe a sinusoid. Sampling evaluates it at discrete times.",
      "steps": [
        "Start with x(t)=A cos(2πft+φ).",
        "A full rotation of 2π takes T=1/f seconds.",
        "Substitute t=kT_A; here T_A=1/24 s.",
        "Phase shifts the signal by −φ/(2πf)."
      ],
      "experiment": "Change phase without changing frequency."
    },
    "ar": {
      "title": "الإشارات والأنظمة الأساسية",
      "intro": "تحدد السعة والتردد والطور شكل الإشارة الجيبية. يحول أخذ العينات الزمن إلى قيم متقطعة.",
      "steps": [
        "ابدأ بالعلاقة x(t)=A cos(2πft+φ).",
        "تستغرق الدورة الكاملة زمناً T=1/f.",
        "عوّض t=kT_A حيث T_A=1/24 s.",
        "الإزاحة الزمنية الناتجة عن الطور هي −φ/(2πf)."
      ],
      "experiment": "غيّر الطور دون تغيير التردد."
    }
  },
  {
    "en": {
      "title": "Impulse and step functions",
      "intro": "The Dirac impulse is a distribution with unit area, not an ordinary finite-valued function.",
      "steps": [
        "Choose width Δt and height 1/Δt.",
        "Their product is always 1.",
        "Integrate: zero before the pulse, linear increase inside, then one.",
        "The limit gives a unit step; in discrete time δ[k]=s[k]−s[k−1]."
      ],
      "experiment": "Decrease Δt and observe the integral."
    },
    "ar": {
      "title": "دالة النبضة ودالة الخطوة",
      "intro": "نبضة ديراك توزيع مساحته واحد وليست دالة ذات قيمة محدودة عادية.",
      "steps": [
        "اختر عرضاً Δt وارتفاعاً 1/Δt.",
        "حاصل ضربهما يساوي واحداً دائماً.",
        "كامل النبضة: صفر قبلها ثم زيادة خطية ثم واحد.",
        "في النهاية نحصل على الخطوة، وفي الزمن المتقطع δ[k]=s[k]−s[k−1]."
      ],
      "experiment": "قلّل العرض وراقب التكامل."
    }
  },
  {
    "en": {
      "title": "Complex exponential sequence",
      "intro": "A rotating complex phasor generates sine and cosine.",
      "steps": [
        "Write z=r exp(jΩ).",
        "Raise z to the kth power.",
        "Apply Euler's identity to separate real and imaginary parts.",
        "For integer k, exp(j2πnk)=1, so frequency is periodic modulo 2π."
      ],
      "experiment": "Change radius, angle and sample index."
    },
    "ar": {
      "title": "المتتالية الأسية المركبة",
      "intro": "ينتج المتجه المركب الدوّار جزأي الجيب وجيب التمام.",
      "steps": [
        "اكتب z=r exp(jΩ).",
        "ارفع z للقوة k.",
        "استخدم علاقة أويلر لفصل الجزأين الحقيقي والتخيلي.",
        "لأن k صحيح فإن exp(j2πnk)=1، والتردد دوري بمقدار 2π."
      ],
      "experiment": "غيّر نصف القطر والزاوية ورقم العينة."
    }
  },
  {
    "en": {
      "title": "Energy and power",
      "intro": "Energy sums squared magnitudes; average power divides that sum by the observation length.",
      "steps": [
        "Square the N samples.",
        "Sum them to obtain E_N.",
        "Divide by N for P_N.",
        "For Arᵏ, the geometric series gives A²/(1−r²). For a periodic cosine, mean cos² is 1/2."
      ],
      "experiment": "Increase N and compare both signals."
    },
    "ar": {
      "title": "الطاقة والقدرة",
      "intro": "الطاقة مجموع مربعات القيم والقدرة المتوسطة هي المجموع مقسوماً على طول الرصد.",
      "steps": [
        "ربّع العينات N.",
        "اجمع المربعات لتحصل على E_N.",
        "اقسم على N لتحصل على P_N.",
        "مجموع المتسلسلة الهندسية للإشارة Arᵏ هو A²/(1−r²)، ومتوسط مربع جيب التمام الدوري يساوي النصف."
      ],
      "experiment": "زد N وقارن الإشارتين."
    }
  },
  {
    "en": {
      "title": "Linearity and time invariance",
      "intro": "Test superposition and time shifting on example systems.",
      "steps": [
        "Form a weighted sum of two inputs.",
        "Apply the system to the sum and to the inputs separately.",
        "Compare the weighted outputs.",
        "Compare a shifted input's response against the shifted original output."
      ],
      "experiment": "Select squaring or time-varying gain and compare errors."
    },
    "ar": {
      "title": "الخطية والثبات الزمني",
      "intro": "اختبر مبدأ التراكب والإزاحة الزمنية على أنظمة نموذجية.",
      "steps": [
        "كوّن مجموعاً موزوناً لمدخلين.",
        "طبّق النظام على المجموع ثم على كل مدخل منفرداً.",
        "قارن المخرجين الموزونين.",
        "قارن استجابة المدخل المزاح مع إزاحة المخرج الأصلي."
      ],
      "experiment": "اختر التربيع أو الكسب المتغير زمنياً وقارن الأخطاء."
    }
  },
  {
    "en": {
      "title": "Impulse response and causality",
      "intro": "An LTI system is fully described by its impulse response.",
      "steps": [
        "Express the input as weighted shifted impulses.",
        "Time invariance shifts each response by the same amount.",
        "Linearity sums all responses, giving convolution.",
        "The two impulses in h select x[k] and ax[k−d]."
      ],
      "experiment": "Choose a negative delay to see a response before the excitation."
    },
    "ar": {
      "title": "الاستجابة النبضية والسببية",
      "intro": "تصف الاستجابة النبضية النظام الخطي الثابت زمنياً بالكامل.",
      "steps": [
        "حلل المدخل إلى نبضات مزاحة وموزونة.",
        "الثبات الزمني يزيح كل استجابة بالمقدار نفسه.",
        "الخطية تجمع الاستجابات لتعطي الالتفاف.",
        "تنتقي النبضتان في h القيمتين x[k] وax[k−d]."
      ],
      "experiment": "اختر تأخيراً سالباً ولاحظ الاستجابة قبل الإثارة."
    }
  },
  {
    "en": {
      "title": "Fourier transform",
      "intro": "A rectangular pulse has a sinc-shaped spectrum; a shorter pulse has a wider spectrum.",
      "steps": [
        "Insert the pulse into X(f)=∫x(t)exp(−j2πft)dt.",
        "Integrate A exp(−j2πft) from −T/2 to T/2.",
        "Euler's identity simplifies the result to A sin(πfT)/(πf)=AT sinc(fT).",
        "At f=0 the limit is AT; the first zeros are ±1/T."
      ],
      "experiment": "Halve the pulse width and compare the first spectral zeros."
    },
    "ar": {
      "title": "تحويل فورييه",
      "intro": "للنبضة المستطيلة طيف على شكل sinc؛ كلما قصرت اتسع الطيف.",
      "steps": [
        "عوّض النبضة في X(f)=∫x(t)exp(−j2πft)dt.",
        "كامل A exp(−j2πft) بين −T/2 وT/2.",
        "تؤدي علاقة أويلر إلى A sin(πfT)/(πf)=AT sinc(fT).",
        "عند f=0 النهاية AT، وأول الأصفار ±1/T."
      ],
      "experiment": "قلّل عرض النبضة إلى النصف وقارن الأصفار."
    }
  },
  {
    "en": {
      "title": "Fourier shifting and scaling",
      "intro": "Time shifts alter phase but not magnitude.",
      "steps": [
        "Integrate the unit rectangle from −T/2 to T/2.",
        "Obtain T sinc(fT).",
        "Substitute u=t−t₀, factoring out exp(−j2πft₀).",
        "This factor has unit magnitude and phase −2πft₀."
      ],
      "experiment": "Change t₀, then T."
    },
    "ar": {
      "title": "الإزاحة والتحجيم في فورييه",
      "intro": "تغير الإزاحة الزمنية الطور ولا تغير المقدار.",
      "steps": [
        "كامل المستطيل بين −T/2 وT/2.",
        "تحصل على T sinc(fT).",
        "عوّض u=t−t₀ واستخرج العامل exp(−j2πft₀).",
        "مقداره واحد وطوره −2πft₀."
      ],
      "experiment": "غيّر t₀ ثم T."
    }
  },
  {
    "en": {
      "title": "Fourier series and Gibbs phenomenon",
      "intro": "Odd harmonics approximate a periodic square wave.",
      "steps": [
        "Integrate Fourier coefficients over one period.",
        "Odd symmetry removes cosine and DC components.",
        "Even sine harmonics vanish; odd coefficients are 4/(πn).",
        "Sum N harmonics; overshoot persists near jumps."
      ],
      "experiment": "Increase N and observe the narrowing overshoot region."
    },
    "ar": {
      "title": "متسلسلة فورييه وظاهرة غيبس",
      "intro": "تقرب التوافقيات الفردية الموجة المربعة الدورية.",
      "steps": [
        "كامل معاملات فورييه على دورة واحدة.",
        "التناظر الفردي يلغي مركبات جيب التمام والمركبة المستمرة.",
        "تختفي التوافقيات الزوجية وتكون المعاملات الفردية 4/(πn).",
        "اجمع N توافقية؛ يبقى تجاوز قرب القفزات."
      ],
      "experiment": "زد N وراقب ضيق منطقة التجاوز."
    }
  },
  {
    "en": {
      "title": "Causal and analytic signals",
      "intro": "Causality concerns time; analytic signals suppress negative frequencies.",
      "steps": [
        "Integrate the causal exponential from zero to infinity.",
        "The integral gives 1/(α+j2πf) for α>0.",
        "For an analytic tone add j times the Hilbert transform of cosine, namely sine.",
        "Euler's identity yields a single positive-frequency component."
      ],
      "experiment": "Switch between both independent examples."
    },
    "ar": {
      "title": "الإشارات السببية والتحليلية",
      "intro": "تتعلق السببية بالزمن، أما الإشارة التحليلية فتزيل الترددات السالبة.",
      "steps": [
        "كامل الأسية السببية من الصفر إلى اللانهاية.",
        "الناتج 1/(α+j2πf) عندما α>0.",
        "للإشارة التحليلية أضف j مضروباً في تحويل هيلبرت لجيب التمام وهو الجيب.",
        "تعطي علاقة أويلر مركبة تردد موجبة وحيدة."
      ],
      "experiment": "بدّل بين النموذجين."
    }
  },
  {
    "en": {
      "title": "Frequency response and delay",
      "intro": "An echo channel introduces frequency-dependent magnitude and delay.",
      "steps": [
        "Transform the two impulses to 1 and exp(−jωτ).",
        "Multiply H by its conjugate to obtain 1+a²+2a cos(ωτ).",
        "Phase is atan2(−a sin(ωτ),1+a cos(ωτ)).",
        "Differentiate phase: τ_g=τ(a cos(ωτ)+a²)/(1+2a cos(ωτ)+a²).",
        "A frequency sweep measures magnitude and phase at selected frequencies."
      ],
      "experiment": "Set a=0, then increase it toward one."
    },
    "ar": {
      "title": "استجابة التردد والتأخير",
      "intro": "تؤدي قناة الصدى إلى مقدار وتأخير يعتمدان على التردد.",
      "steps": [
        "حوّل النبضتين إلى 1 وexp(−jωτ).",
        "اضرب H في مرافقه لتحصل على 1+a²+2a cos(ωτ).",
        "الطور هو atan2(−a sin(ωτ),1+a cos(ωτ)).",
        "اشتق الطور لتحصل على τ_g=τ(a cos(ωτ)+a²)/(1+2a cos(ωτ)+a²).",
        "يقيس مسح التردد المقدار والطور عند ترددات محددة."
      ],
      "experiment": "اجعل a صفراً ثم قرّبه من الواحد."
    }
  },
  {
    "en": {
      "title": "Gaussian pulse and time-bandwidth product",
      "intro": "Compressing a pulse in time broadens its spectrum; this example uses energy-weighted standard deviations.",
      "steps": [
        "The Fourier transform of a Gaussian is Gaussian.",
        "For the energy density the temporal deviation is σ/√2.",
        "The spectral deviation is 1/(2√2πσ).",
        "Their product is 1/(4π) for this convention."
      ],
      "experiment": "Change the time scale."
    },
    "ar": {
      "title": "النبضة الغاوسية وحاصل ضرب الزمن وعرض النطاق",
      "intro": "ضغط النبضة زمنياً يوسع طيفها؛ هنا نستخدم الانحرافات المعيارية الموزونة بالطاقة.",
      "steps": [
        "تحويل فورييه للغاوسية غاوسي أيضاً.",
        "انحراف كثافة الطاقة الزمنية هو σ/√2.",
        "الانحراف الطيفي هو 1/(2√2πσ).",
        "حاصل الضرب 1/(4π) وفق هذا التعريف."
      ],
      "experiment": "غيّر المقياس الزمني."
    }
  },
  {
    "en": {
      "title": "Windows and spectral analysis",
      "intro": "Finite observation causes spectral convolution.",
      "steps": [
        "Multiply the signal by a finite window.",
        "The product corresponds to periodic DTFT convolution divided by 2π.",
        "Compute W by summing window samples.",
        "Normalize by W(0) and use dB to reveal sidelobes.",
        "Compare main-lobe width and sidelobe level."
      ],
      "experiment": "Switch between rectangular, Hann and Blackman windows."
    },
    "ar": {
      "title": "النوافذ والتحليل الطيفي",
      "intro": "يؤدي الرصد المحدود زمنياً إلى الالتفاف الطيفي.",
      "steps": [
        "اضرب الإشارة في نافذة محدودة.",
        "يقابل الضرب التفاف DTFT دورياً مقسوماً على 2π.",
        "احسب W بجمع عينات النافذة.",
        "طبّع على W(0) واستخدم الديسيبل لإظهار الفصوص الجانبية.",
        "قارن عرض الفص الرئيسي ومستوى الفصوص الجانبية."
      ],
      "experiment": "بدّل بين النوافذ المستطيلة وهان وبلاكمان."
    }
  },
  {
    "en": {
      "title": "A/D and D/A conversion",
      "intro": "Sampling discretizes time; quantization discretizes amplitude; a hold creates a staircase waveform.",
      "steps": [
        "Sample x[k]=cos(2πfk/f_A).",
        "Frequencies separated by nf_A have identical complex samples because exp(j2πnk)=1.",
        "For cosine, signs are equivalent; f_alias=abs(f−round(f/f_A)f_A).",
        "A midrise quantizer uses Δx=2/2ᴵ over the range −1 to +1.",
        "Hold each quantized value until the next sample."
      ],
      "experiment": "Set f=5 Hz and f_A=7 Hz; then increase bit depth."
    },
    "ar": {
      "title": "التحويل التناظري والرقمي",
      "intro": "يقطّع أخذ العينات الزمن ويقطّع التكميم السعة، ويعطي الحافظ إشارة درجية.",
      "steps": [
        "خذ العينات x[k]=cos(2πfk/f_A).",
        "الترددات التي تفصلها nf_A تعطي العينات المركبة نفسها لأن exp(j2πnk)=1.",
        "لجيب التمام يتكافأ الترددان المتعاكسان؛ f_alias=abs(f−round(f/f_A)f_A).",
        "في المكمم الوسطي Δx=2/2ᴵ ضمن المجال من −1 إلى +1.",
        "احتفظ بكل قيمة حتى العينة التالية."
      ],
      "experiment": "اضبط f=5 Hz وf_A=7 Hz ثم زد عدد البتات."
    }
  },
  {
    "en": {
      "title": "Spectral replicas and reconstruction",
      "intro": "A normalized impulse train generates periodic replicas of the spectrum.",
      "steps": [
        "Transform T_AΣδ(t−kT_A) into Σδ(f−nf_A).",
        "Time multiplication becomes frequency convolution.",
        "Each impulse shifts X by nf_A.",
        "If f_A>2f_g, a lowpass with f_g≤f_LP≤f_A−f_g isolates the original."
      ],
      "experiment": "Reduce the sampling rate below twice the band edge."
    },
    "ar": {
      "title": "النسخ الطيفية وإعادة البناء",
      "intro": "يولّد قطار النبضات المطبّع نسخاً دورية من الطيف.",
      "steps": [
        "حوّل T_AΣδ(t−kT_A) إلى Σδ(f−nf_A).",
        "الضرب الزمني يصبح التفافاً ترددياً.",
        "تزيح كل نبضة الطيف X بمقدار nf_A.",
        "إذا كان f_A>2f_g يعزل مرشح التمرير المنخفض النسخة الأصلية ضمن f_g≤f_LP≤f_A−f_g."
      ],
      "experiment": "قلّل معدل العينات دون ضعف حد النطاق."
    }
  },
  {
    "en": {
      "title": "Aperture and sample-and-hold",
      "intro": "Averaging and holding introduce sinc-shaped attenuation.",
      "steps": [
        "Represent averaging as a normalized rectangle of duration ΔT.",
        "Its transform is sinc(fΔT) times a phase factor.",
        "The hold uses duration T_A analogously.",
        "At the band edge the magnitude losses are 1−sinc(f_gΔT) and 1−sinc(f_gT_A)."
      ],
      "experiment": "Increase aperture duration."
    },
    "ar": {
      "title": "فتحة أخذ العينات ودائرة الأخذ والحفظ",
      "intro": "يؤدي المتوسط والحفظ إلى توهين على شكل sinc.",
      "steps": [
        "مثّل المتوسط بمستطيل مطبّع مدته ΔT.",
        "تحويله sinc(fΔT) مضروباً في عامل طور.",
        "يستخدم الحافظ مدة T_A بالطريقة نفسها.",
        "عند حد النطاق يكون الفقد 1−sinc(f_gΔT) و1−sinc(f_gT_A)."
      ],
      "experiment": "زد مدة الفتحة."
    }
  },
  {
    "en": {
      "title": "SQNR and clipping",
      "intro": "Bit depth and signal range determine quantization error.",
      "steps": [
        "Divide the full range by 2ᴵ intervals.",
        "Integrate e²/Δx from −Δx/2 to Δx/2 to obtain Δx²/12 under the uniform error model.",
        "A sinusoid has power A²/2.",
        "When clipping occurs, measure actual squared sample errors instead of trusting the ideal model."
      ],
      "experiment": "Increase bit depth, then exceed the input range."
    },
    "ar": {
      "title": "نسبة الإشارة إلى ضوضاء التكميم والقص",
      "intro": "يحدد عدد البتات ومجال الإشارة خطأ التكميم.",
      "steps": [
        "اقسم المجال الكامل إلى 2ᴵ فترات.",
        "كامل e²/Δx بين −Δx/2 وΔx/2 لتحصل على Δx²/12 بافتراض الخطأ المنتظم.",
        "قدرة الجيب A²/2.",
        "عند القص احسب مربعات أخطاء العينات الفعلية بدلاً من الاعتماد على النموذج المثالي."
      ],
      "experiment": "زد عدد البتات ثم تجاوز مجال المدخل."
    }
  },
  {
    "en": {
      "title": "Oversampling and noise shaping",
      "intro": "A first difference redistributes modeled white quantization noise toward high frequencies.",
      "steps": [
        "Assume constant white-noise PSD.",
        "The first difference multiplies it by 2−2cosΩ.",
        "Integrate over [−Ω_B,Ω_B] with Ω_B=π/OSR.",
        "Relative to unshaped total noise, the white fraction is Ω_B/π and shaped fraction 2(Ω_B−sinΩ_B)/π."
      ],
      "experiment": "Double the oversampling ratio."
    },
    "ar": {
      "title": "فرط أخذ العينات وتشكيل الضوضاء",
      "intro": "ينقل الفرق من الرتبة الأولى ضوضاء التكميم البيضاء النموذجية إلى الترددات العالية.",
      "steps": [
        "افترض كثافة طيفية ثابتة للضوضاء البيضاء.",
        "يضرب الفرق الأول الكثافة في 2−2cosΩ.",
        "كامل على النطاق [−Ω_B,Ω_B] حيث Ω_B=π/OSR.",
        "بالنسبة للضوضاء الكلية غير المشكلة تكون النسبة البيضاء Ω_B/π والمشكلة 2(Ω_B−sinΩ_B)/π."
      ],
      "experiment": "ضاعف نسبة فرط أخذ العينات."
    }
  },
  {
    "en": {
      "title": "Time-domain sinc interpolation",
      "intro": "Ideal reconstruction sums shifted sinc functions weighted by samples.",
      "steps": [
        "Isolate the baseband with an ideal rectangular lowpass.",
        "The inverse transform is f_A sinc(f_A t).",
        "Convolve with the normalized sample impulse train.",
        "Since T_A f_A=1, the result is the sinc interpolation sum.",
        "A finite sum approximates the infinite series and may have edge errors."
      ],
      "experiment": "Increase the number of terms and change the sampling rate."
    },
    "ar": {
      "title": "استيفاء sinc في المجال الزمني",
      "intro": "تجمع إعادة البناء المثالية دوال sinc المزاحة موزونة بالعينات.",
      "steps": [
        "اعزل النطاق الأساسي بمرشح مستطيل مثالي.",
        "التحويل العكسي هو f_A sinc(f_A t).",
        "التف مع قطار نبضات العينات المطبّع.",
        "لأن T_A f_A=1 نحصل على مجموع استيفاء sinc.",
        "المجموع المحدود يقرب المتسلسلة اللانهائية وقد ينتج أخطاء عند الأطراف."
      ],
      "experiment": "زد عدد الحدود وغيّر معدل العينات."
    }
  },
  {
    "en": {
      "title": "Discrete signals and convolution",
      "intro": "An LTI system's output is the linear convolution of input and impulse response.",
      "steps": [
        "Reverse h[m] to h[−m], then shift by k.",
        "Multiply overlapping samples x[m]h[k−m].",
        "Sum the products to obtain y[k].",
        "For unit rectangles the sum counts overlapping samples.",
        "The last possible nonzero index is L_x+L_h−2."
      ],
      "experiment": "Move the convolution index and watch the overlap."
    },
    "ar": {
      "title": "الإشارات المتقطعة والالتفاف",
      "intro": "مخرج النظام الخطي الثابت زمنياً هو الالتفاف الخطي للمدخل والاستجابة النبضية.",
      "steps": [
        "اعكس h[m] إلى h[−m] ثم أزح بمقدار k.",
        "اضرب العينات المتداخلة x[m]h[k−m].",
        "اجمع النواتج لتحصل على y[k].",
        "للمستطيلات ذات القيمة واحد يساوي المجموع عدد العينات المتداخلة.",
        "آخر فهرس ممكن غير صفري L_x+L_h−2."
      ],
      "experiment": "حرّك فهرس الالتفاف وراقب التداخل."
    }
  },
  {
    "en": {
      "title": "LTI eigenfunctions",
      "intro": "Complex exponentials are eigenfunctions of LTI systems.",
      "steps": [
        "Substitute exp(jΩk) into the convolution sum.",
        "Factor out exp(jΩk).",
        "The remaining sum equals the impulse response DTFT H.",
        "For a two-sided real cosine the output is abs(H)cos(Ωk+arg H)."
      ],
      "experiment": "Vary frequency and coefficient."
    },
    "ar": {
      "title": "الدوال الذاتية لأنظمة LTI",
      "intro": "الأسّيات المركبة دوال ذاتية للأنظمة الخطية الثابتة زمنياً.",
      "steps": [
        "عوّض exp(jΩk) في مجموع الالتفاف.",
        "استخرج العامل exp(jΩk).",
        "المجموع المتبقي هو DTFT للاستجابة H.",
        "لجيب تمام حقيقي ثنائي الجانب يكون المخرج abs(H)cos(Ωk+arg H)."
      ],
      "experiment": "غيّر التردد والمعامل."
    }
  },
  {
    "en": {
      "title": "Discrete-time Fourier transform (DTFT)",
      "intro": "The DTFT of a finite sequence is continuous in frequency and 2π-periodic.",
      "steps": [
        "Substitute a unit rectangle of length M into the DTFT.",
        "Sum the geometric series (1−exp(−jΩM))/(1−exp(−jΩ)).",
        "Factor out exp(−jΩ(M−1)/2) to obtain the sine ratio.",
        "Magnitude ignores this phase factor; at Ω=2πn the limit is M."
      ],
      "experiment": "Increase M and observe narrower main lobes."
    },
    "ar": {
      "title": "تحويل فورييه للزمن المتقطع DTFT",
      "intro": "تحويل المتتالية المحدودة مستمر في التردد ودوري بمقدار 2π.",
      "steps": [
        "عوّض مستطيلاً بطول M في DTFT.",
        "اجمع المتسلسلة الهندسية (1−exp(−jΩM))/(1−exp(−jΩ)).",
        "استخرج exp(−jΩ(M−1)/2) لتحصل على نسبة الجيبين.",
        "المقدار لا يتأثر بهذا العامل؛ عند Ω=2πn النهاية M."
      ],
      "experiment": "زد M وراقب ضيق الفص الرئيسي."
    }
  },
  {
    "en": {
      "title": "DTFT symmetry and shifting",
      "intro": "Real-valued sequences have conjugate-symmetric spectra.",
      "steps": [
        "Insert the two impulses into the DTFT.",
        "Substitute k=m+d to obtain the shift factor.",
        "Conjugate the sum for real-valued x[k].",
        "Real part and magnitude are even; imaginary part is odd."
      ],
      "experiment": "Change delay and verify unchanged magnitude."
    },
    "ar": {
      "title": "تناظر DTFT والإزاحة",
      "intro": "للمتتاليات الحقيقية أطياف متناظرة بالترافق المركب.",
      "steps": [
        "عوّض النبضتين في DTFT.",
        "عوّض k=m+d للحصول على عامل الإزاحة.",
        "خذ مرافق المجموع عندما تكون x[k] حقيقية.",
        "الجزء الحقيقي والمقدار زوجيان والتخيلي فردي."
      ],
      "experiment": "غيّر التأخير وتحقق من ثبات المقدار."
    }
  },
  {
    "en": {
      "title": "Discrete Fourier transform (DFT)",
      "intro": "The DFT provides discrete frequency bins; off-bin tones cause leakage.",
      "steps": [
        "Select N samples and multiply by a window.",
        "The DFT is an inner product with complex exponentials.",
        "For a bin-centered tone and rectangular window, other bins coincide with spectral zeros.",
        "Off-bin frequencies distribute energy over several bins.",
        "Hann reduces sidelobes at the cost of a wider main lobe."
      ],
      "experiment": "Compare integer and fractional bin frequencies and windows."
    },
    "ar": {
      "title": "تحويل فورييه المتقطع DFT",
      "intro": "يقدم DFT خانات ترددية متقطعة؛ التردد الواقع بين الخانات يسبب التسرب.",
      "steps": [
        "اختر N عينة واضربها في نافذة.",
        "DFT حاصل ضرب داخلي مع أسّيات مركبة.",
        "عند توافق النغمة مع خانة والنافذة مستطيلة تقع بقية الخانات عند أصفار الطيف.",
        "التردد بين الخانات يوزع الطاقة على عدة خانات.",
        "تقلل نافذة هان الفصوص الجانبية مقابل توسيع الرئيسي."
      ],
      "experiment": "قارن الترددات الصحيحة والكسرية للخانات والنوافذ."
    }
  },
  {
    "en": {
      "title": "DFT, IDFT and zero-padding",
      "intro": "Adding zeros refines the frequency grid, not the physical resolving power.",
      "steps": [
        "Append N−M zeros.",
        "The DFT equals the DTFT at N equally spaced frequencies.",
        "Orthogonality of complex exponentials yields the inverse DFT.",
        "Zero-padding changes Δf=f_A/N but not observation duration or the original main-lobe width."
      ],
      "experiment": "Increase the padding factor."
    },
    "ar": {
      "title": "DFT والتحويل العكسي والحشو بالأصفار",
      "intro": "إضافة الأصفار تحسن شبكة التردد لا القدرة الفعلية على الفصل.",
      "steps": [
        "أضف N−M صفراً.",
        "DFT يساوي DTFT عند N تردد متساوي المسافة.",
        "تعامد الأسّيات المركبة يعطي التحويل العكسي.",
        "الحشو يغير Δf=f_A/N ولا يغير مدة الرصد أو عرض الفص الرئيسي الأصلي."
      ],
      "experiment": "زد عامل الحشو."
    }
  },
  {
    "en": {
      "title": "Circular convolution",
      "intro": "Circular convolution folds linear convolution back modulo N.",
      "steps": [
        "Compute linear convolution.",
        "Its length is L_x+L_h−1.",
        "Sum values with the same remainder modulo N.",
        "If N is large enough, no overlapping occurs."
      ],
      "experiment": "Set N below the linear convolution length."
    },
    "ar": {
      "title": "الالتفاف الدائري",
      "intro": "يطوي الالتفاف الدائري الالتفاف الخطي وفق باقي القسمة على N.",
      "steps": [
        "احسب الالتفاف الخطي.",
        "طوله L_x+L_h−1.",
        "اجمع القيم ذات باقي القسمة نفسه على N.",
        "إذا كانت N كافية لا يحدث تداخل."
      ],
      "experiment": "اختر N أصغر من طول الالتفاف الخطي."
    }
  },
  {
    "en": {
      "title": "z-transform, poles and zeros",
      "intro": "A conjugate pole pair can produce a damped oscillation; radius determines decay and angle determines frequency.",
      "steps": [
        "Insert p₁,₂=r exp(±jΩ₀) into the denominator.",
        "Expand to 1−2r cosΩ₀ z⁻¹+r²z⁻².",
        "Partial fractions and inverse transform give h[k]=rᵏ sin((k+1)Ω₀)/sinΩ₀ for k≥0.",
        "For a causal model, r<1 ensures absolute summability; r≥1 does not."
      ],
      "experiment": "Move the radius above one."
    },
    "ar": {
      "title": "تحويل z والأقطاب والأصفار",
      "intro": "قد ينتج زوج أقطاب مترافق تذبذباً مخمداً؛ نصف القطر يحدد التلاشي والزاوية التردد.",
      "steps": [
        "عوّض p₁,₂=r exp(±jΩ₀) في المقام.",
        "وسّع إلى 1−2r cosΩ₀ z⁻¹+r²z⁻².",
        "يعطي تحليل الكسور والتحويل العكسي h[k]=rᵏ sin((k+1)Ω₀)/sinΩ₀ عندما k≥0.",
        "للنظام السببي يضمن r<1 قابلية الجمع المطلق بخلاف r≥1."
      ],
      "experiment": "حرّك نصف القطر فوق الواحد."
    }
  },
  {
    "en": {
      "title": "z-transform and region of convergence",
      "intro": "The same rational expression represents different sequences depending on the ROC.",
      "steps": [
        "For a right-sided sequence, Σ(a/z)ᵏ converges when abs(a/z)<1.",
        "Sum the geometric series to 1/(1−a/z).",
        "For a left-sided sequence use x[k]=−aᵏ for k≤−1 and sum positive powers of z/a.",
        "The rational function is identical, but the ROC differs. The DTFT requires the unit circle in the ROC.",
        "For a simple pole, the partial-fraction (residue) method yields this elementary sequence."
      ],
      "experiment": "Switch sides and inspect radius one."
    },
    "ar": {
      "title": "تحويل z ومنطقة التقارب",
      "intro": "قد تمثل الدالة الكسرية نفسها متتاليات مختلفة تبعاً لمنطقة التقارب.",
      "steps": [
        "للمتتالية اليمنى يتقارب Σ(a/z)ᵏ عندما abs(a/z)<1.",
        "مجموع المتسلسلة الهندسية 1/(1−a/z).",
        "للمتتالية اليسرى استخدم x[k]=−aᵏ عندما k≤−1 واجمع قوى z/a الموجبة.",
        "الدالة نفسها لكن منطقة التقارب تختلف؛ يتطلب DTFT وجود دائرة الوحدة فيها.",
        "عند قطب بسيط تعطي طريقة الكسور الجزئية (الرواسب) هذه المتتالية الأولية."
      ],
      "experiment": "بدّل الاتجاه وافحص نصف القطر واحد."
    }
  },
  {
    "en": {
      "title": "Laplace and z planes",
      "intro": "The map z=exp(sT_A) connects sampled complex exponentials.",
      "steps": [
        "Sample exp(st) at t=kT_A.",
        "Rewrite exp(skT_A)=(exp(sT_A))ᵏ.",
        "The real part sets radius exp(σT_A).",
        "The imaginary part maps to angle ωT_A modulo 2π."
      ],
      "experiment": "Move σ across zero."
    },
    "ar": {
      "title": "مستويا لابلاس وz",
      "intro": "يربط التحويل z=exp(sT_A) الأسّيات المركبة المأخوذة عيناتها.",
      "steps": [
        "خذ عينات exp(st) عند t=kT_A.",
        "اكتب exp(skT_A)=(exp(sT_A))ᵏ.",
        "الجزء الحقيقي يحدد نصف القطر exp(σT_A).",
        "الجزء التخيلي يعطي الزاوية ωT_A بترديد 2π."
      ],
      "experiment": "حرّك σ عبر الصفر."
    }
  },
  {
    "en": {
      "title": "Inverse z-transform and partial fractions",
      "intro": "Two simple poles yield a weighted sum of exponentials.",
      "steps": [
        "Put the partial fractions over a common denominator.",
        "Match coefficients: A+B=1 and Ab+Ba=0.",
        "Solve A=a/(a−b), B=−b/(a−b).",
        "For the causal ROC, invert to Aaᵏs[k]+Bbᵏs[k]."
      ],
      "experiment": "Change both poles."
    },
    "ar": {
      "title": "تحويل z العكسي والكسور الجزئية",
      "intro": "يعطي قطبان بسيطان مجموعاً موزوناً من الأسّيات.",
      "steps": [
        "وحّد مقام الكسور الجزئية.",
        "ساوِ المعاملات A+B=1 وAb+Ba=0.",
        "حل لتحصل على A=a/(a−b) وB=−b/(a−b).",
        "لمنطقة التقارب السببية يكون العكس Aaᵏs[k]+Bbᵏs[k]."
      ],
      "experiment": "غيّر القطبين."
    }
  }
];
