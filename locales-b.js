/* Localized educational content, chapters 8–12 and complex calculus. */
const localeB=[
  {
    "en": {
      "title": "Discrete-time LTI systems",
      "intro": "FIR systems have finite impulse responses; IIR systems can have infinite responses through feedback.",
      "steps": [
        "For FIR averaging, set h[k]=1/M on 0≤k<M; its DTFT is a normalized geometric series.",
        "For the IIR recursion y[k]=(1−a)x[k]+ay[k−1], solve for H=(1−a)/(1−az⁻¹).",
        "Substitute z=exp(jΩ).",
        "Magnitude is the numerator magnitude divided by denominator magnitude; phase is the difference of arguments.",
        "Causal inverse z-transform gives (1−a)aᵏs[k]."
      ],
      "experiment": "Compare FIR and IIR responses; set a negative."
    },
    "ar": {
      "title": "أنظمة LTI للزمن المتقطع",
      "intro": "للأنظمة FIR استجابة نبضية محدودة، وقد تكون استجابة IIR لانهائية بسبب التغذية الراجعة.",
      "steps": [
        "لمتوسط FIR ضع h[k]=1/M عندما 0≤k<M؛ تحويله متسلسلة هندسية مطبّعة.",
        "من العلاقة y[k]=(1−a)x[k]+ay[k−1] استخرج H=(1−a)/(1−az⁻¹).",
        "عوّض z=exp(jΩ).",
        "المقدار نسبة مقداري البسط والمقام والطور فرق زاويتيهما.",
        "يعطي التحويل العكسي السببي (1−a)aᵏs[k]."
      ],
      "experiment": "قارن الاستجابتين واجعل a سالباً."
    }
  },
  {
    "en": {
      "title": "Difference equations and direct forms",
      "intro": "Direct form I stores input and output delays; direct form II uses a shared state sequence.",
      "steps": [
        "Multiply Y=HX by the denominator.",
        "Replace z⁻¹ with one sample delay.",
        "Factor H into the recursive and feedforward sections for DF II.",
        "Compute w first, then y.",
        "With zero initial conditions, both forms yield the same output."
      ],
      "experiment": "Switch input type and compare the two outputs."
    },
    "ar": {
      "title": "معادلات الفروق والبنى المباشرة",
      "intro": "تخزن البنية الأولى تأخيرات المدخل والمخرج، بينما تستخدم الثانية حالة مشتركة.",
      "steps": [
        "اضرب Y=HX في المقام.",
        "استبدل z⁻¹ بتأخير عينة واحدة.",
        "حلل H إلى جزء تكراري وآخر أمامي للبنية الثانية.",
        "احسب w ثم y.",
        "عند شروط ابتدائية صفرية يتطابق المخرجان."
      ],
      "experiment": "بدّل نوع المدخل وقارن المخرجين."
    }
  },
  {
    "en": {
      "title": "State-space representation",
      "intro": "An internal state summarizes relevant past samples.",
      "steps": [
        "Define state before processing the current sample.",
        "Calculate y[k], then v[k+1].",
        "At zero initial state, zV=AV+BX, hence V=(z−A)⁻¹BX.",
        "Substitute into Y=CV+DX to obtain H."
      ],
      "experiment": "Change the initial state and observe the transient."
    },
    "ar": {
      "title": "تمثيل فضاء الحالة",
      "intro": "تلخص الحالة الداخلية العينات السابقة ذات الصلة.",
      "steps": [
        "عرّف الحالة قبل معالجة العينة الحالية.",
        "احسب y[k] ثم v[k+1].",
        "عند حالة ابتدائية صفرية zV=AV+BX، ومنه V=(z−A)⁻¹BX.",
        "عوّض في Y=CV+DX لاستخراج H."
      ],
      "experiment": "غيّر الحالة الابتدائية وراقب الاستجابة العابرة."
    }
  },
  {
    "en": {
      "title": "Minimum phase, maximum phase and allpass",
      "intro": "Reflecting a zero can preserve magnitude while changing phase.",
      "steps": [
        "H_min has zero a inside the unit circle.",
        "H_max has zero 1/a outside it.",
        "On the unit circle both squared magnitudes are 1+a²−2a cosΩ.",
        "Their quotient has unit magnitude but generally nonlinear phase.",
        "Its pole a lies inside the unit circle."
      ],
      "experiment": "Increase a and compare phase responses."
    },
    "ar": {
      "title": "الطور الأدنى والأقصى ومرشح كل الترددات",
      "intro": "قد يحافظ عكس الصفر على المقدار مع تغيير الطور.",
      "steps": [
        "صفر H_min عند a داخل دائرة الوحدة.",
        "صفر H_max عند 1/a خارجها.",
        "على دائرة الوحدة مربع المقدار لكليهما 1+a²−2a cosΩ.",
        "حاصل قسمتهما مقداره واحد لكن طوره غير خطي عموماً.",
        "يقع قطبه a داخل دائرة الوحدة."
      ],
      "experiment": "زد a وقارن استجابات الطور."
    }
  },
  {
    "en": {
      "title": "Cascade and parallel connections",
      "intro": "Transfer functions multiply in series and add in parallel.",
      "steps": [
        "Write both denominators.",
        "For cascade the common denominator is 1−(a+b)z⁻¹+abz⁻² and numerator is one.",
        "For parallel the numerator is 2−(a+b)z⁻¹.",
        "Invert or evaluate on the unit circle for impulse and frequency responses."
      ],
      "experiment": "Switch connection type."
    },
    "ar": {
      "title": "التوصيل التسلسلي والمتوازي",
      "intro": "تُضرب دوال التحويل في التسلسل وتُجمع في التوازي.",
      "steps": [
        "اكتب المقامين.",
        "في التسلسل المقام 1−(a+b)z⁻¹+abz⁻² والبسط واحد.",
        "في التوازي البسط 2−(a+b)z⁻¹.",
        "استخدم التحويل العكسي أو دائرة الوحدة لحساب الاستجابات."
      ],
      "experiment": "بدّل نوع التوصيل."
    }
  },
  {
    "en": {
      "title": "Comb filter and digital integrator",
      "intro": "A comb filter uses repeated delays; an ideal integrator has a pole at z=1.",
      "steps": [
        "For the comb filter use y[k]=x[k]+ay[k−D].",
        "An impulse creates Σaᵐδ[k−mD].",
        "The integrator follows y[k]−y[k−1]=0.025(x[k]+x[k−1]).",
        "A step produces constant increments of 0.05 from k=1; the response grows without bound."
      ],
      "experiment": "Switch to the integrator and observe the ramp."
    },
    "ar": {
      "title": "المرشح المشطي والمكامل الرقمي",
      "intro": "يستخدم المرشح المشطي تأخيرات متعددة، وللمكامل المثالي قطب عند z=1.",
      "steps": [
        "للمشط استخدم y[k]=x[k]+ay[k−D].",
        "تعطي النبضة Σaᵐδ[k−mD].",
        "معادلة المكامل y[k]−y[k−1]=0.025(x[k]+x[k−1]).",
        "تعطي الخطوة زيادة ثابتة 0.05 من k=1، فتنمو الاستجابة بلا حد."
      ],
      "experiment": "اختر المكامل وراقب المنحدر."
    }
  },
  {
    "en": {
      "title": "FIR lattice structure",
      "intro": "A lattice recursion builds FIR coefficients from reflection coefficients.",
      "steps": [
        "Start with b=[1].",
        "Append a zero and reverse the previous coefficient sequence with a leading zero.",
        "Add Kᵢ times the reversed sequence; first coefficient stays one and last is Kᵢ.",
        "Interior coefficients satisfy bₙ,ᵢ=bₙ,ᵢ₋₁+Kᵢbᵢ₋ₙ,ᵢ₋₁.",
        "Three stages produce the equivalent FIR."
      ],
      "experiment": "Vary reflection coefficients."
    },
    "ar": {
      "title": "بنية FIR الشبكية",
      "intro": "تولد العلاقة الشبكية معاملات FIR من معاملات الانعكاس.",
      "steps": [
        "ابدأ بـ b=[1].",
        "أضف صفراً واعكس المتتالية السابقة مع صفر في البداية.",
        "أضف Kᵢ مضروباً في المتتالية المعكوسة؛ يبقى الأول واحداً والأخير Kᵢ.",
        "المعاملات الداخلية تحقق bₙ,ᵢ=bₙ,ᵢ₋₁+Kᵢbᵢ₋ₙ,ᵢ₋₁.",
        "بعد ثلاث مراحل تحصل على FIR المكافئ."
      ],
      "experiment": "غيّر معاملات الانعكاس."
    }
  },
  {
    "en": {
      "title": "Digital filter design",
      "intro": "A windowed sinc approximates a lowpass; a notch suppresses a narrow frequency component; Butterworth gives a monotonic prototype.",
      "steps": [
        "Integrate the ideal lowpass using the inverse DTFT; shift and window the sinc.",
        "Place notch zeros at exp(±jΩ₀) and poles at r exp(±jΩ₀).",
        "Multiply the corresponding factors to obtain numerator and denominator.",
        "A normalized Butterworth squared magnitude is 1/(1+ω′²ᴺ).",
        "At ω′=1 its magnitude is 1/√2 for every N."
      ],
      "experiment": "Compare filter types, order and pole radius."
    },
    "ar": {
      "title": "تصميم المرشحات الرقمية",
      "intro": "يقرب sinc المضروب في نافذة مرشحاً منخفض التمرير، ويحذف مرشح الحز تردداً ضيقاً، ويعطي باتروورث نموذجاً رتيباً.",
      "steps": [
        "كامل التمرير المنخفض المثالي بالتحويل العكسي ثم أزح sinc واضربه في نافذة.",
        "ضع أصفار الحز عند exp(±jΩ₀) وأقطابه عند r exp(±jΩ₀).",
        "اضرب العوامل للحصول على البسط والمقام.",
        "مربع مقدار باتروورث المطبّع 1/(1+ω′²ᴺ).",
        "عند ω′=1 يكون المقدار 1/√2 لكل N."
      ],
      "experiment": "قارن الأنواع والرتبة ونصف قطر القطب."
    }
  },
  {
    "en": {
      "title": "FIR design: Fourier, windows and transformation",
      "intro": "Invert the desired ideal response, shift and window it.",
      "steps": [
        "Integrate exp(jΩn)/(2π) over [−Ω_c,Ω_c].",
        "This gives sin(Ω_c n)/(πn), with Ω_c/π at n=0.",
        "For highpass, subtract the lowpass from a unit impulse.",
        "Shift by M samples and truncate to 2M+1 weighted values.",
        "Symmetric coefficients yield linear phase modulo π jumps and group delay M."
      ],
      "experiment": "Compare order and window types."
    },
    "ar": {
      "title": "تصميم FIR: فورييه والنوافذ والتحويل",
      "intro": "حوّل الاستجابة المثالية عكسياً ثم أزحها واضربها في نافذة.",
      "steps": [
        "كامل exp(jΩn)/(2π) على [−Ω_c,Ω_c].",
        "الناتج sin(Ω_c n)/(πn) وعند n=0 القيمة Ω_c/π.",
        "للتمرير العالي اطرح المنخفض من نبضة الوحدة.",
        "أزح M عينة واقتطع 2M+1 قيمة موزونة.",
        "التناظر يعطي طوراً خطياً مع قفزات π وتأخير مجموعة M."
      ],
      "experiment": "قارن الرتبة وأنواع النوافذ."
    }
  },
  {
    "en": {
      "title": "Kaiser window and tolerance mask",
      "intro": "Kaiser formulas estimate the order and window parameter from attenuation and transition width.",
      "steps": [
        "Find A=−20log₁₀δ and ΔΩ.",
        "Estimate N and round up.",
        "For 21≤A≤50 use β=0.5842(A−21)^0.4+0.07886(A−21), above 50 use 0.1102(A−8.7).",
        "Compute w[k]=I₀(β√(1−(2k/N−1)²))/I₀(β).",
        "Window the sinc and verify actual attenuation numerically."
      ],
      "experiment": "Narrow the transition band."
    },
    "ar": {
      "title": "نافذة كايزر وقناع السماحات",
      "intro": "تقدّر معادلات كايزر الرتبة ومعامل النافذة من التوهين وعرض الانتقال.",
      "steps": [
        "احسب A=−20log₁₀δ وΔΩ.",
        "قدّر N وقرّب إلى الأعلى.",
        "عندما 21≤A≤50 استخدم β=0.5842(A−21)^0.4+0.07886(A−21)، وفوق 50 استخدم 0.1102(A−8.7).",
        "احسب w[k]=I₀(β√(1−(2k/N−1)²))/I₀(β).",
        "اضرب sinc في النافذة وتحقق عددياً من التوهين."
      ],
      "experiment": "ضيّق نطاق الانتقال."
    }
  },
  {
    "en": {
      "title": "Frequency sampling for FIR filters",
      "intro": "An IDFT of specified frequency samples gives finite impulse-response coefficients.",
      "steps": [
        "Choose N=2M+1 and a real even desired amplitude spectrum.",
        "Set A[m]=1 in the passband and zero elsewhere.",
        "Add linear phase for a delay of M.",
        "IDFT yields real symmetric coefficients; the response between samples can deviate."
      ],
      "experiment": "Change order and cutoff."
    },
    "ar": {
      "title": "أخذ العينات الترددية لمرشحات FIR",
      "intro": "يعطي التحويل العكسي لعينات التردد المحددة معاملات استجابة محدودة.",
      "steps": [
        "اختر N=2M+1 وطيف مقدار حقيقياً زوجياً.",
        "اجعل A[m]=1 في نطاق التمرير وصفراً خارجه.",
        "أضف طوراً خطياً لتأخير M.",
        "يعطي IDFT معاملات حقيقية متناظرة وقد تختلف الاستجابة بين العينات."
      ],
      "experiment": "غيّر الرتبة وتردد القطع."
    }
  },
  {
    "en": {
      "title": "Impulse invariance and bilinear transform",
      "intro": "Both map analog systems to digital systems, but their frequency mappings differ.",
      "steps": [
        "Sample the analog exponential impulse response; the geometric series has pole exp(−aT_A).",
        "Normalize DC gain to one in this example; pure impulse invariance differs by a scale factor.",
        "Substitute the bilinear mapping into H_a and multiply by 1+z⁻¹.",
        "The bilinear pole is (2−aT_A)/(2+aT_A).",
        "Impulse invariance can cause aliasing; the bilinear transform causes frequency warping instead."
      ],
      "experiment": "Increase aT_A and compare responses."
    },
    "ar": {
      "title": "ثبات النبضة والتحويل الثنائي الخطي",
      "intro": "تحول الطريقتان الأنظمة التناظرية إلى رقمية لكن تختلف خريطة التردد.",
      "steps": [
        "خذ عينات الاستجابة الأسية؛ قطب المتسلسلة exp(−aT_A).",
        "طبّع كسب التردد الصفري إلى واحد هنا؛ يختلف ثبات النبضة الصرف بعامل قياس.",
        "عوّض التحويل الثنائي في H_a واضرب في 1+z⁻¹.",
        "القطب الثنائي (2−aT_A)/(2+aT_A).",
        "قد يحدث تراكب طيفي في ثبات النبضة، بينما يشوه الثنائي محور التردد."
      ],
      "experiment": "زد aT_A وقارن الاستجابات."
    }
  },
  {
    "en": {
      "title": "Prewarping and Butterworth order",
      "intro": "The bilinear transform warps frequency; Butterworth magnitude is monotonic.",
      "steps": [
        "Substitute s=jω_a and z=exp(jΩ): ω_a=(2/T_A)tan(Ω/2).",
        "Normalize ω′=tan(Ω/2)/tan(Ω_D/2).",
        "Use squared magnitude 1/(1+ε²ω′²ᴺ) and require magnitude at 1 at least 1−δ_D.",
        "At the stopband edge set Δ₂=√(1/δ_S²−1).",
        "Take logarithms, round order up and verify the stopband magnitude."
      ],
      "experiment": "Tighten stopband tolerance or narrow the transition."
    },
    "ar": {
      "title": "التشويه المسبق ورتبة باتروورث",
      "intro": "يشوه التحويل الثنائي التردد، ومقدار باتروورث رتيب.",
      "steps": [
        "عوّض s=jω_a وz=exp(jΩ) لتحصل على ω_a=(2/T_A)tan(Ω/2).",
        "طبّع ω′=tan(Ω/2)/tan(Ω_D/2).",
        "استخدم مربع المقدار 1/(1+ε²ω′²ᴺ) واشترط مقداراً عند 1 لا يقل عن 1−δ_D.",
        "عند حد الإيقاف ضع Δ₂=√(1/δ_S²−1).",
        "خذ اللوغاريتمات وقرّب الرتبة للأعلى وتحقق من المقدار."
      ],
      "experiment": "شدّد سماح الإيقاف أو ضيّق الانتقال."
    }
  },
  {
    "en": {
      "title": "Dolph–Chebyshev FIR",
      "intro": "Chebyshev polynomials yield equal-height sidelobes in the stopband.",
      "steps": [
        "For abs(x)≤1, T_N(x)=cos(N arccos x), hence abs(T_N)≤1.",
        "Set x=cos(Ω/2)/cos(Ω_S/2) so this bound applies in the stopband.",
        "Normalize A(0)=1.",
        "Even N=2M gives a finite cosine sum in Ω.",
        "Use IDFT of the sampled amplitude with linear phase for real FIR coefficients."
      ],
      "experiment": "Change the stopband edge."
    },
    "ar": {
      "title": "مرشح FIR من دولف–تشيبيشيف",
      "intro": "تعطي كثيرات حدود تشيبيشيف فصوصاً جانبية متساوية الارتفاع في نطاق الإيقاف.",
      "steps": [
        "عندما abs(x)≤1 فإن T_N(x)=cos(N arccos x) ومقداره لا يتجاوز واحداً.",
        "ضع x=cos(Ω/2)/cos(Ω_S/2) ليتحقق الشرط في نطاق الإيقاف.",
        "طبّع A(0)=1.",
        "تعطي الرتبة الزوجية N=2M مجموع جيوب تمام محدوداً في Ω.",
        "استخدم IDFT للمقدار المأخوذ عيناته مع طور خطي للحصول على معاملات حقيقية."
      ],
      "experiment": "غيّر حد الإيقاف."
    }
  },
  {
    "en": {
      "title": "Prony method: IIR approximation",
      "intro": "Prony estimates recursive coefficients from target impulse-response samples.",
      "steps": [
        "Choose h_d[k]=rᵏ+B(−0.4)ᵏ.",
        "A first-order IIR obeys a homogeneous recursion for k≥2.",
        "Minimize Σ(h_d[k]+a₁h_d[k−1])² with respect to a₁.",
        "Set its derivative to zero to obtain scalar least squares.",
        "Set b₀=h_d[0] and b₁=h_d[1]+a₁h_d[0]."
      ],
      "experiment": "Increase the second component."
    },
    "ar": {
      "title": "طريقة بروني: تقريب IIR",
      "intro": "تقدّر بروني المعاملات التكرارية من عينات الاستجابة المطلوبة.",
      "steps": [
        "اختر h_d[k]=rᵏ+B(−0.4)ᵏ.",
        "يحقق IIR من الرتبة الأولى علاقة متجانسة عندما k≥2.",
        "صغّر Σ(h_d[k]+a₁h_d[k−1])² بالنسبة إلى a₁.",
        "ساوِ المشتقة بالصفر للحصول على حل المربعات الصغرى.",
        "ضع b₀=h_d[0] وb₁=h_d[1]+a₁h_d[0]."
      ],
      "experiment": "زد المركبة الثانية."
    }
  },
  {
    "en": {
      "title": "Least-squares FIR design",
      "intro": "A symmetric FIR lowpass can be designed by weighted frequency-domain least squares.",
      "steps": [
        "Choose passband and stopband grid points, excluding the transition.",
        "Build matrix F with columns cos(mΩ) and target values one or zero.",
        "Minimize the weighted sum of squared errors.",
        "Set the derivative to zero and solve the normal equations.",
        "Convert cosine coefficients to symmetric impulse-response coefficients."
      ],
      "experiment": "Increase stopband weight."
    },
    "ar": {
      "title": "تصميم FIR بالمربعات الصغرى",
      "intro": "يمكن تصميم مرشح منخفض متناظر بالمربعات الصغرى الموزونة في التردد.",
      "steps": [
        "اختر نقاطاً في نطاقي التمرير والإيقاف دون الانتقال.",
        "كوّن المصفوفة F بأعمدة cos(mΩ) وقيم هدف واحد أو صفر.",
        "صغّر مجموع مربعات الأخطاء الموزونة.",
        "ساوِ المشتقة بالصفر وحل المعادلات الطبيعية.",
        "حوّل معاملات جيب التمام إلى معاملات استجابة متناظرة."
      ],
      "experiment": "زد وزن نطاق الإيقاف."
    }
  },
  {
    "en": {
      "title": "Multirate systems",
      "intro": "Decimation reduces sample rate; inadequate prefiltering causes aliasing.",
      "steps": [
        "Keep every Mth sample: y[k]=x[kM].",
        "The sample interval becomes M T_A and rate becomes f_A/M.",
        "For a cosine, output frequency is MΩ_in modulo 2π.",
        "A lowpass before decimation must remove frequencies above the new Nyquist limit."
      ],
      "experiment": "Increase M and enable ideal anti-aliasing."
    },
    "ar": {
      "title": "الأنظمة متعددة معدلات العينات",
      "intro": "يقلل الخفض معدل العينات؛ والترشيح غير الكافي يسبب التراكب الطيفي.",
      "steps": [
        "احتفظ بكل عينة رقم M: y[k]=x[kM].",
        "تصبح فترة العينة M T_A والمعدل f_A/M.",
        "لجيب التمام تردد المخرج MΩ_in بترديد 2π.",
        "يجب إزالة الترددات فوق حد نايكويست الجديد بمرشح منخفض قبل الخفض."
      ],
      "experiment": "زد M وفعّل منع التراكب المثالي."
    }
  },
  {
    "en": {
      "title": "Interpolation and rational resampling",
      "intro": "Upsampling inserts zeros; a lowpass reconstructs intermediate samples before decimation.",
      "steps": [
        "Insert L−1 zeros between original samples.",
        "The DTFT becomes X(exp(jLΩ)), creating images.",
        "An ideal lowpass with gain L removes images and prevents aliasing during decimation.",
        "For an in-band tone, the reconstructed values equal the original cosine at the new times."
      ],
      "experiment": "Compare zero insertion and the ideal output."
    },
    "ar": {
      "title": "الاستيفاء وتغيير معدل العينات النسبي",
      "intro": "تضيف زيادة المعدل أصفاراً ويعيد مرشح منخفض بناء القيم الوسيطة قبل الخفض.",
      "steps": [
        "أدخل L−1 صفراً بين العينات.",
        "يصبح DTFT هو X(exp(jLΩ)) فتظهر نسخ طيفية.",
        "يزيل مرشح مثالي بكسب L النسخ ويمنع التراكب عند الخفض.",
        "لنغمة داخل النطاق تساوي القيم المعاد بناؤها جيب التمام الأصلي عند الأزمنة الجديدة."
      ],
      "experiment": "قارن إدخال الأصفار والمخرج المثالي."
    }
  },
  {
    "en": {
      "title": "Two-channel filter bank (Haar example)",
      "intro": "An orthogonal two-channel bank splits pairwise averages and differences.",
      "steps": [
        "Form sums and differences of adjacent samples.",
        "Each channel has half the original rate.",
        "Invert the orthogonal matrix: x[2m]=(L+H)/√2, x[2m+1]=(L−H)/√2.",
        "Reconstruction is exact, but the filters do not provide ideal frequency separation."
      ],
      "experiment": "Increase the high-frequency component."
    },
    "ar": {
      "title": "بنك مرشحات بقناتين (مثال هار)",
      "intro": "يفصل البنك المتعامد متوسطات الأزواج وفروقها.",
      "steps": [
        "احسب مجموع وفروق العينات المتجاورة.",
        "معدل كل قناة نصف المعدل الأصلي.",
        "اعكس المصفوفة المتعامدة: x[2m]=(L+H)/√2 وx[2m+1]=(L−H)/√2.",
        "إعادة البناء دقيقة لكن الفصل الترددي ليس مثالياً."
      ],
      "experiment": "زد المركبة عالية التردد."
    }
  },
  {
    "en": {
      "title": "Fast Fourier transform (FFT)",
      "intro": "Radix-2 FFT computes the same DFT by recursively splitting even and odd indices.",
      "steps": [
        "Split the DFT sum into even and odd indices.",
        "Each partial sum is a DFT of length N/2.",
        "For k and k+N/2 the rotated odd contribution changes sign.",
        "Repeat down to length one: log₂N stages, N/2 butterflies per stage."
      ],
      "experiment": "Double N and compare numerical results and complexity."
    },
    "ar": {
      "title": "تحويل فورييه السريع FFT",
      "intro": "يحسب FFT ذو الأساس اثنين DFT نفسه بتقسيم الفهارس الزوجية والفردية تكرارياً.",
      "steps": [
        "قسّم مجموع DFT إلى الفهارس الزوجية والفردية.",
        "كل مجموع جزئي DFT بطول N/2.",
        "عند k وk+N/2 تتغير إشارة المركبة الفردية المدورة.",
        "كرر حتى الطول واحد: log₂N مراحل، في كل مرحلة N/2 عمليات فراشة."
      ],
      "experiment": "ضاعف N وقارن النتائج والتعقيد."
    }
  },
  {
    "en": {
      "title": "Radix-2 FFT: DIT and DIF stages",
      "intro": "Each butterfly combines two complex values; DIT and DIF differ in operation order.",
      "steps": [
        "DIT starts in bit-reversed order and block lengths grow 2,4,…,N.",
        "DIF starts in natural order and block lengths shrink N,…,2.",
        "Compute both complex outputs per butterfly.",
        "DIF ends with bit-reversed indices, DIT with natural indices.",
        "After correct reordering both equal the DFT."
      ],
      "experiment": "Advance stage by stage."
    },
    "ar": {
      "title": "مراحل FFT بأساس اثنين: DIT وDIF",
      "intro": "تجمع كل فراشة قيمتين مركبتين؛ يختلف DIT وDIF في ترتيب العمليات.",
      "steps": [
        "يبدأ DIT بترتيب البتات المعكوس وتزداد الكتل 2,4,…,N.",
        "يبدأ DIF بالترتيب الطبيعي وتتناقص الكتل N,…,2.",
        "احسب المخرجين المركبين لكل فراشة.",
        "ينتهي DIF بفهارس معكوسة البتات وDIT بفهارس طبيعية.",
        "بعد الترتيب الصحيح يتطابقان مع DFT."
      ],
      "experiment": "تقدم مرحلة بعد أخرى."
    }
  },
  {
    "en": {
      "title": "Fast convolution with FFT",
      "intro": "Linear convolution can be evaluated through sufficiently long transforms.",
      "steps": [
        "Choose the next power of two at least as large as linear convolution length.",
        "Zero-pad both sequences and compute FFTs.",
        "Multiply complex values: (a+jb)(c+jd)=(ac−bd)+j(ad+bc).",
        "Invert the product; a direct IDFT is used here for transparency.",
        "Compare with time-domain convolution."
      ],
      "experiment": "Change both sequence lengths."
    },
    "ar": {
      "title": "الالتفاف السريع باستخدام FFT",
      "intro": "يمكن حساب الالتفاف الخطي بتحويلات ذات طول كافٍ.",
      "steps": [
        "اختر قوة اثنين لا تقل عن طول الالتفاف الخطي.",
        "أضف أصفاراً للمتتاليتين واحسب FFT.",
        "اضرب القيم المركبة: (a+jb)(c+jd)=(ac−bd)+j(ad+bc).",
        "اعكس الناتج؛ نستخدم IDFT مباشراً للتوضيح.",
        "قارن بالالتفاف في الزمن."
      ],
      "experiment": "غيّر طولي المتتاليتين."
    }
  },
  {
    "en": {
      "title": "Random processes and correlation",
      "intro": "Periodic signals remain visible in autocorrelation; ideal white noise contributes only at zero lag.",
      "steps": [
        "Expand E{Z[k]Z*[k−κ]} for Z=S+N.",
        "Independence and zero-mean noise remove cross terms.",
        "For uniformly random phase, signal autocorrelation is A²cos(Ωκ)/2.",
        "White noise has autocorrelation σ²δ[κ].",
        "Add both; κ=0 gives total power."
      ],
      "experiment": "Increase noise variance, then set amplitude to zero."
    },
    "ar": {
      "title": "العمليات العشوائية والارتباط",
      "intro": "تبقى الإشارة الدورية ظاهرة في الارتباط الذاتي وتساهم الضوضاء البيضاء المثالية عند الإزاحة صفر فقط.",
      "steps": [
        "وسّع E{Z[k]Z*[k−κ]} عندما Z=S+N.",
        "يزيل الاستقلال ومتوسط الضوضاء الصفري الحدود المتقاطعة.",
        "للطور العشوائي المنتظم يكون ارتباط الإشارة A²cos(Ωκ)/2.",
        "ارتباط الضوضاء البيضاء σ²δ[κ].",
        "اجمع الاثنين؛ عند κ=0 تحصل على القدرة الكلية."
      ],
      "experiment": "زد تباين الضوضاء ثم اجعل السعة صفراً."
    }
  },
  {
    "en": {
      "title": "Random processes, PDF, CDF and samples",
      "intro": "Histograms and empirical CDFs estimate a probability distribution.",
      "steps": [
        "Generate seeded pseudorandom numbers.",
        "Standardize uniform samples or use Box–Muller for Gaussian samples.",
        "Scale by σ and shift by μ.",
        "Divide histogram counts by sample count times bin width.",
        "The empirical CDF counts the fraction of samples below a threshold."
      ],
      "experiment": "Change sample count, seed and distribution."
    },
    "ar": {
      "title": "العمليات العشوائية والكثافة والتوزيع التراكمي والعينات",
      "intro": "تقدّر المدرجات التكرارية ودالة التوزيع التجريبية التوزيع الاحتمالي.",
      "steps": [
        "ولّد أعداداً شبه عشوائية ببذرة ثابتة.",
        "طبّع العينات المنتظمة أو استخدم بوكس–مولر للتوزيع الطبيعي.",
        "اضرب في σ وأزح بمقدار μ.",
        "اقسم تكرارات الفئات على عدد العينات مضروباً في عرض الفئة.",
        "تحسب الدالة التراكمية نسبة العينات تحت عتبة."
      ],
      "experiment": "غيّر العدد والبذرة والتوزيع."
    }
  },
  {
    "en": {
      "title": "Autocorrelation estimation and cross-correlation",
      "intro": "Correlation with a reference tone can detect a periodic component in noise.",
      "steps": [
        "Generate a tone plus zero-mean white noise.",
        "Compute autocorrelation over valid sample pairs at each lag.",
        "Correlate with cosine and sine for phase-independent detection.",
        "For many periods and uncorrelated noise, I≈A cosφ and Q≈−A sinφ.",
        "Estimate amplitude √(I²+Q²); finite observations require a detection threshold."
      ],
      "experiment": "Set A=0, then increase the number of samples."
    },
    "ar": {
      "title": "تقدير الارتباط الذاتي والارتباط المتبادل",
      "intro": "يمكن كشف مركبة دورية في الضوضاء بالارتباط مع نغمة مرجعية.",
      "steps": [
        "ولّد نغمة مع ضوضاء بيضاء صفرية المتوسط.",
        "احسب الارتباط الذاتي عبر أزواج العينات الصالحة لكل إزاحة.",
        "اربط مع جيب التمام والجيب لكشف مستقل عن الطور.",
        "لدورات كثيرة وضوضاء غير مترابطة I≈A cosφ وQ≈−A sinφ.",
        "قدّر السعة √(I²+Q²)؛ تحتاج المشاهدات المحدودة إلى عتبة كشف."
      ],
      "experiment": "اجعل A=0 ثم زد عدد العينات."
    }
  },
  {
    "en": {
      "title": "PSD and identification using white noise",
      "intro": "Output PSD equals input PSD times squared filter magnitude; cross-correlation identifies the impulse response.",
      "steps": [
        "Substitute y=h*x into cross-correlation.",
        "Exchange expectation and convolution: φ_yx=h*φ_xx.",
        "For zero-mean white x, φ_xx=σ²δ.",
        "Thus φ_yx=σ²h and S_yy=H H* S_xx.",
        "For H=(1−a)/(1−az⁻¹), h[k]=(1−a)aᵏs[k]."
      ],
      "experiment": "Change pole sign and input variance."
    },
    "ar": {
      "title": "كثافة طيف القدرة وتحديد النظام بالضوضاء البيضاء",
      "intro": "كثافة طيف المخرج تساوي كثافة المدخل مضروبة في مربع مقدار المرشح، ويحدد الارتباط المتبادل الاستجابة.",
      "steps": [
        "عوّض y=h*x في الارتباط المتبادل.",
        "بدّل التوقع والالتفاف: φ_yx=h*φ_xx.",
        "للضوضاء البيضاء صفرية المتوسط φ_xx=σ²δ.",
        "إذن φ_yx=σ²h وS_yy=H H* S_xx.",
        "عندما H=(1−a)/(1−az⁻¹) تكون h[k]=(1−a)aᵏs[k]."
      ],
      "experiment": "غيّر إشارة القطب وتباين المدخل."
    }
  },
  {
    "en": {
      "title": "Wirtinger derivatives and gradients",
      "intro": "A real-valued cost function of a complex variable can be minimized using Wirtinger derivatives.",
      "steps": [
        "Write z=x+jy and c=1+j, so J=(x−1)²+(y−1)².",
        "Use ∂/∂z*=(∂/∂x+j∂/∂y)/2.",
        "Substitution gives (x−1)+j(y−1)=z−c.",
        "The gradient iteration satisfies z_{n+1}−c=(1−μ)(z_n−c); it converges for 0<μ<2."
      ],
      "experiment": "Compare μ below and above one."
    },
    "ar": {
      "title": "مشتقات فيرتينغر والتدرج",
      "intro": "يمكن تصغير دالة تكلفة حقيقية لمتغير مركب باستخدام مشتقات فيرتينغر.",
      "steps": [
        "اكتب z=x+jy وc=1+j فيكون J=(x−1)²+(y−1)².",
        "استخدم ∂/∂z*=(∂/∂x+j∂/∂y)/2.",
        "بالتعويض (x−1)+j(y−1)=z−c.",
        "يحقق التكرار z_{n+1}−c=(1−μ)(z_n−c) ويتقارب عندما 0<μ<2."
      ],
      "experiment": "قارن μ أصغر وأكبر من الواحد."
    }
  }
];
