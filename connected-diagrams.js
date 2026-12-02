/* Accessible, localized flow diagrams and a chapter relationship map. */
function connectedDiagrams(container,module,values,lang,openChapter){
 container.replaceChildren();container.hidden=!module.diagram;if(!module.diagram)return;
 const t=(de,en,ar)=>({de,en,ar}[lang]);
 const el=(name,txt,cls)=>{let n=document.createElement(name);if(txt)n.textContent=txt;if(cls)n.className=cls;return n};
 const heading=el("h3",t("Systemstruktur und Zusammenhänge","System structure and relationships","بنية النظام والعلاقات"));container.append(heading);
 function flow(items){let f=el("div",null,"dsp-flow");f.dir="ltr";items.forEach((v,i)=>{if(i)f.append(el("span","→","flow-arrow"));let b=el("div",null,"flow-node");b.append(el("strong",v[0]),el("small",v[1]));f.append(b)});container.append(f)}
 if(module.diagram==="zsurface"||module.diagram==="butterfly"){analysisDiagram(container,module,values,lang);return}
 if(module.diagram==="direct"){
 const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");
 svg.setAttribute("viewBox","0 0 640 265");svg.setAttribute("role","img");svg.setAttribute("aria-label",t("Transponierte Direktform mit Rückkopplung","Transposed direct form with feedback","البنية المنقولة مع التغذية الراجعة"));svg.setAttribute("class","dsp-diagram");
 const s=(name,attrs,txt)=>{let n=document.createElementNS(NS,name);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(txt)n.textContent=txt;svg.append(n);return n};
 const line=(d,arrow=true)=>s("path",{d,fill:"none",stroke:"currentColor","stroke-width":1.8,...(arrow?{"marker-end":"url(#dsp-arrow)"}:{})});
 let defs=document.createElementNS(NS,"defs"),marker=document.createElementNS(NS,"marker"),arrow=document.createElementNS(NS,"path");
 Object.entries({id:"dsp-arrow",markerWidth:7,markerHeight:7,refX:6,refY:3,orient:"auto"}).forEach(([k,v])=>marker.setAttribute(k,v));arrow.setAttribute("d","M0 0 L6 3 L0 6 Z");arrow.setAttribute("fill","currentColor");marker.append(arrow);defs.append(marker);svg.append(defs);
 const txt=(x,y,v)=>s("text",{x,y,fill:"currentColor","font-size":15,"text-anchor":"middle"},v);
 const block=(x,y,w,h,v)=>{s("rect",{x,y,width:w,height:h,rx:2,fill:"var(--panel)",stroke:"currentColor","stroke-width":1.5});txt(x+w/2,y+h/2+5,v)};
 const plus=(x,y)=>{s("circle",{cx:x,cy:y,r:15,fill:"var(--panel)",stroke:"currentColor"});txt(x,y+5,"Σ")};
 line("M35 55 H110");line("M180 55 H310");line("M340 55 H600");line("M80 55 V150 H110");line("M180 150 H310");line("M500 55 V150 H430");line("M360 150 H340");line("M325 165 V185");line("M325 225 H235 V90 H325 V70");
 block(110,35,70,40,"b₀="+fmt(values.b));block(110,130,70,40,"b₁="+fmt(values.c));block(360,130,70,40,"a="+fmt(values.a));block(280,185,90,40,"z⁻¹");plus(325,55);plus(325,150);txt(35,42,"x[k]");txt(593,42,"y[k]");txt(198,223,"s[k]");container.append(svg);
 }else if(module.diagram==="poly"){
 flow([["x[k]",t("Eingang","Input","المدخل")],["h₀ … h"+(values.m-1),t("M Teilfilter","M subfilters","M مرشحات فرعية")],["↓ "+values.m,t("Nur benötigte Werte","Retained outputs","المخرجات المطلوبة")],["Σ",t("Summe","Sum","المجموع")],["y[k]",t("Ausgang","Output","المخرج")]]);
 container.append(el("p",t("Die Zweige sind hier durch die Restklassen der Filterkoeffizienten definiert; die zeitliche Ausrichtung ist in der Gleichung angegeben.","Branches are defined by coefficient remainder classes; their time alignment is specified by the equation.","تحدد الفروع ببواقي قسمة معاملات المرشح، وتوضح المعادلة محاذاتها الزمنية."),"small"));
 }else if(module.diagram==="overview"){
 flow([["x(t)",t("Analogsignal","Analog signal","إشارة تناظرية")],["AAF",t("Anti-Aliasing","Anti-aliasing","منع التراكب")],["ADC",t("Sampling & Quantisierung","Sampling & quantization","أخذ العينات والتكميم")],["H(z)",t("Digitalfilter","Digital filter","مرشح رقمي")],["↓ "+values.m,t("Dezimation","Decimation","الخفض")],["DAC",t("Halteglied","Hold circuit","الحفظ")],["y(t)",t("Analogausgang","Analog output","المخرج التناظري")]]);
 const sub=el("h3",t("Themenkarte – vom Signal zur Anwendung","Topic map — from signal to application","خريطة المواضيع — من الإشارة إلى التطبيق"));container.append(sub);
 const groups=[
 {title:t("Signale und Spektren","Signals and spectra","الإشارات والأطياف"),chap:[1,2,4,5,6,11],note:t("Fourier → DTFT → DFT → FFT; Faltung ↔ Multiplikation","Fourier → DTFT → DFT → FFT; convolution ↔ multiplication","فورييه ← DTFT ← DFT ← FFT؛ الالتفاف ↔ الضرب")},
 {title:t("Wandlung und Abtastrate","Conversion and sample rate","التحويل ومعدل العينات"),chap:[3,10],note:t("Abtastung, Quantisierung, Rekonstruktion und Ratenwandlung","Sampling, quantization, reconstruction and resampling","أخذ العينات والتكميم وإعادة البناء وتغيير المعدل")},
 {title:t("Systeme und Filter","Systems and filters","الأنظمة والمرشحات"),chap:[7,8,9],note:t("Differenzengleichung ↔ H(z) ↔ Pole/Nullstellen ↔ Frequenzgang ↔ h[k]","Difference equation ↔ H(z) ↔ poles/zeros ↔ frequency response ↔ h[k]","معادلة الفروق ↔ H(z) ↔ الأقطاب والأصفار ↔ استجابة التردد ↔ h[k]")},
 {title:t("Statistik und Optimierung","Statistics and optimization","الإحصاء والتحسين"),chap:[12,13],note:t("AKF ↔ PSD; LTI-Filter formen Rauschen; Gradienten minimieren Fehler","ACF ↔ PSD; LTI filters shape noise; gradients minimize error","الارتباط الذاتي ↔ كثافة الطيف؛ المرشحات تشكل الضوضاء؛ التدرج يصغّر الخطأ")}
 ];
 const map=el("div",null,"dsp-topic-map");groups.forEach(group=>{let section=el("section",null,"topic-group");section.append(el("h4",group.title),el("p",group.note));group.chap.forEach(ch=>{let button=el("button",(ch===13?"A":ch)+". "+UI[lang].chapters[ch-1],"reset");button.type="button";button.addEventListener("click",()=>openChapter(ch));section.append(button)});map.append(section)});container.append(map);
 container.append(el("p",t("Die Statistik- und Transformationszweige analysieren dieselben Signale; sie sind keine zusätzlichen seriellen Verarbeitungsblöcke.","Statistics and transforms analyze the same signals; they are not additional serial processing blocks.","تحلل فروع الإحصاء والتحويل الإشارات نفسها وليست كتل معالجة تسلسلية إضافية."),"small"));
 }
}
