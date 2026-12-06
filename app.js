"use strict";
extendBasics(modules);extendAdvanced(modules);extendSpecial(modules);modules.sort((a,b)=>a.ch-b.ch);
const translations=localeA.concat(localeB);
extendConnected(modules,translations,formulaModels);
extendAnalysis(modules,translations,formulaModels);
installCaseStudy(modules,translations,formulaModels);
const UI={
de:{subtitle:"Interaktives Lernlabor für digitale Signalverarbeitung",language:"Sprache",darkMode:"Dunkelmodus",navigation:"Lernmodule",search:"Thema suchen…",chapter:"Kapitel",appendix:"Anhang",parameters:"Parameter",reset:"Parameter zurücksetzen",model:"Mathematisches Modell",derivation:"Mathematische Herleitung – Schritt für Schritt",experiment:"Experiment",credit:"Fachlich inspiriert durch Prof. Alexander Lampe an der Hochschule Mittweida.",matches:"Lernmodule",chapters:["Grundlagen","Fourier-Transformation","A/D- und D/A-Wandlung","Zeitdiskrete Signale und Systeme","DTFT","DFT","z-Transformation","Zeitdiskrete LTI-Systeme","Digitaler Filterentwurf","Multirate-Systeme","FFT","Zufallsprozesse","Wirtinger-Kalkül"]},
en:{subtitle:"Interactive digital signal processing laboratory",language:"Language",darkMode:"Dark mode",navigation:"Learning modules",search:"Search topics…",chapter:"Chapter",appendix:"Appendix",parameters:"Parameters",reset:"Reset parameters",model:"Mathematical model",derivation:"Mathematical derivation — step by step",experiment:"Experiment",credit:"DSP knowledge inspired by Prof. Alexander Lampe at Hochschule Mittweida (University of Applied Sciences).",matches:"learning modules",chapters:["Fundamentals","Fourier transform","A/D and D/A conversion","Discrete-time signals and systems","DTFT","DFT","z-transform","Discrete-time LTI systems","Digital filter design","Multirate systems","FFT","Random processes","Wirtinger calculus"]},
ar:{subtitle:"مختبر تفاعلي لمعالجة الإشارات الرقمية",language:"اللغة",darkMode:"الوضع الداكن",navigation:"وحدات التعلم",search:"ابحث عن موضوع…",chapter:"الفصل",appendix:"الملحق",parameters:"المعاملات",reset:"إعادة ضبط المعاملات",model:"النموذج الرياضي",derivation:"الاشتقاق الرياضي خطوة بخطوة",experiment:"التجربة",credit:"المعرفة في معالجة الإشارات الرقمية مستوحاة من الأستاذ ألكسندر لامبه في جامعة ميتفايدا للعلوم التطبيقية.",matches:"وحدة تعليمية",chapters:["الأساسيات","تحويل فورييه","التحويل التناظري والرقمي","الإشارات والأنظمة المتقطعة","DTFT","DFT","تحويل z","أنظمة LTI المتقطعة","تصميم المرشحات الرقمية","الأنظمة متعددة معدلات العينات","FFT","العمليات العشوائية","حساب فيرتينغر"]}
};
UI.de.chapters.push("Gesamtdarstellung");UI.en.chapters.push("Connected overview");UI.ar.chapters.push("النظرة الشاملة");
const $=id=>document.getElementById(id);
let lang="en",active=0,values={},plots=[];
try{let saved=localStorage.getItem("dsp-visu-language");if(UI[saved])lang=saved;else{let l=(navigator.language||"en").slice(0,2);if(UI[l])lang=l}}catch{}
const esc=s=>Array.from(s,ch=>"\\^$.*+?()[]{}|".includes(ch)?"\\"+ch:ch).join("");
const phraseKeys=Object.keys(labels).sort((a,b)=>b.length-a.length);
const phrases=new RegExp(phraseKeys.map(k=>(/^\p{L}/u.test(k)?"(?<![\\p{L}])":"")+esc(k)+(/\p{L}$/u.test(k)?"(?![\\p{L}])":"")).join("|"),"gu");
function phrase(s,l=lang){return l==="de"?s:s.replace(phrases,k=>labels[k]?.[l]??k)}
function label(s,l=lang){return l==="de"?s:labels[s]?.[l]??(s.startsWith("Zwischenwerte Stufe ")?phrase(s,l):s)}
function local(m,i){return lang==="de"?m:{...m,...translations[i][lang]}}
function chrome(){
  const t=UI[lang];
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("lang").value=lang;
  for(const [id,key] of Object.entries({
    subtitle:"subtitle",langlabel:"language",
    "theme-label":"darkMode",navtitle:"navigation",navtoggle:"navigation",
    parameters:"parameters",reset:"reset",modeltitle:"model",derivation:"derivation",
    experimenttitle:"experiment",credit:"credit"
  })) $(id).textContent=t[key];
  $("search").placeholder=t.search;
  $("search").setAttribute("aria-label",t.search);
  $("nav").setAttribute("aria-label",t.navigation);
}
function syncTheme(){
  const root=document.documentElement;
  $("theme-toggle").setAttribute("aria-pressed",String(root.dataset.theme==="dark"));
  document.querySelector('meta[name="theme-color"]').content=getComputedStyle(root).getPropertyValue("--bg").trim();
}
function choose(i,preserve=false){active=i;let m=modules[i],t=local(m,i);if(!preserve)values=Object.fromEntries(m.controls.map(c=>[c.id,c.value]));
  const chapter=m.ch===14?UI[lang].chapters[13]:m.ch===13?UI[lang].appendix:UI[lang].chapter+" "+m.ch;
  const progress=document.createElement("bdi");
  progress.dir="ltr";
  progress.textContent=(i+1)+" / "+modules.length;
  $("chapter").replaceChildren(chapter+" · ",progress);
  $("title").textContent=t.title;$("intro").replaceChildren();showInline($("intro"),t.intro);if(!m.caseStudy)showModel($("formula"),i,lang);else $("formula").replaceChildren();$("standard-model").hidden=!!m.caseStudy;$("experiment").replaceChildren();showInline($("experiment"),t.experiment);$("steps").replaceChildren(...t.steps.map(step=>{let li=document.createElement("li");showInline(li,step);return li}));$("groups").querySelectorAll("button[data-index]").forEach(b=>b.setAttribute("aria-current",String(+b.dataset.index===i)));$("controls").replaceChildren();m.controls.forEach(c=>{let div=document.createElement("div"),lab=document.createElement("label"),out=document.createElement("output"),input=document.createElement(c.options?"select":"input");div.className="control";lab.htmlFor="c-"+c.id;lab.append(document.createTextNode(label(c.label)),out);input.id=lab.htmlFor;if(c.options)c.options.forEach(o=>{let op=document.createElement("option");op.value=o;op.textContent=label(o);input.append(op)});else{input.type="range";input.min=c.min;input.max=c.max;input.step=c.step;input.dir="ltr"}input.value=values[c.id];out.textContent=c.options?label(input.value):input.value;input.addEventListener("input",()=>{values[c.id]=c.options?input.value:Number(input.value);out.textContent=c.options?label(input.value):input.value;render()});div.append(lab,input);$("controls").append(div)});render()}
function makeNav(){
  const t=UI[lang],groups=$("groups");
  groups.replaceChildren();
  for(let ch=1;ch<=14;ch++){
    const chapter=document.createElement("details"),heading=document.createElement("summary");
    const list=document.createElement("div");
    const prefix=ch===14?"":(ch===13?"A":ch)+". ";
    heading.textContent=prefix+t.chapters[ch-1];
    list.className="module-list";
    chapter.append(heading,list);
    chapter.open=modules[active].ch===ch;
    modules.forEach((m,i)=>{
      if(m.ch!==ch)return;
      const button=document.createElement("button");
      button.type="button";
      button.dataset.index=i;
      button.textContent=local(m,i).title;
      button.addEventListener("click",()=>{
        choose(i);
        if(mobile.matches){
          $("navcontent").hidden=true;
          $("navtoggle").setAttribute("aria-expanded","false");
          $("title").focus({preventScroll:true});
        }
        if(mobile.matches||$("chapter").getBoundingClientRect().top<12){
          $("chapter").scrollIntoView({block:"start"});
        }
      });
      list.append(button);
    });
    groups.append(chapter);
  }
  filterNav();
}
function filterNav(){let q=$("search").value.trim().toLocaleLowerCase(lang),total=0;$("groups").querySelectorAll("details").forEach(d=>{let visible=0;d.querySelectorAll("button").forEach(b=>{let i=+b.dataset.index,m=local(modules[i],i);b.hidden=!!q&&!((m.title+" "+m.intro+" "+UI[lang].chapters[m.ch-1]).toLocaleLowerCase(lang).includes(q));if(!b.hidden)visible++});d.hidden=visible===0;if(q&&visible)d.open=true;total+=visible});$("status").textContent=total+" "+UI[lang].matches}
function openRelatedChapter(ch){const i=modules.findIndex(m=>m.ch===ch);if(i<0)return;$("search").value="";filterNav();choose(i);$("groups").querySelectorAll("details").forEach(d=>{if(d.querySelector(`button[data-index="${i}"]`))d.open=true});$("chapter").scrollIntoView({block:"start"})}
function render(){if(modules[active].caseStudy){$("connected-diagram").hidden=true;$("connected-diagram").replaceChildren();plots=renderCaseStudy($("plots"),values,lang,draw);return}$("plots").classList.remove("case-study");connectedDiagrams($("connected-diagram"),modules[active],values,lang,openRelatedChapter);let model=modules[active].run(values);$("result").replaceChildren();showInline($("result"),phrase(model.result));plots=model.plots;$("plots").replaceChildren();let colors=["var(--plot-primary)","var(--plot-secondary)","var(--plot-tertiary)"];plots.forEach(g=>{let p=document.createElement("figure"),h=document.createElement("h3"),canvas=document.createElement("canvas"),legend=document.createElement("figcaption");p.className="panel plot";h.textContent=label(g.title);canvas.setAttribute("role","img");canvas.setAttribute("aria-label",label(g.title)+"; "+label(g.xlabel)+"; "+label(g.ylabel));legend.className="legend";g.sets.forEach(s=>{let l=document.createElement("span");l.style.setProperty("--c",colors[s.color%3]);l.textContent=label(s.name);legend.append(l)});p.append(h,canvas,legend);$("plots").append(p);draw(canvas,g)})}
function draw(canvas,g){let rect=canvas.getBoundingClientRect(),w=Math.max(200,rect.width),h=rect.height||256,dpr=window.devicePixelRatio||1;canvas.width=w*dpr;canvas.height=h*dpr;let ctx=canvas.getContext("2d");ctx.scale(dpr,dpr);let css=getComputedStyle(document.documentElement),muted=css.getPropertyValue("--muted").trim(),grid=css.getPropertyValue("--grid").trim(),colors=["--plot-primary","--plot-secondary","--plot-tertiary"].map(v=>css.getPropertyValue(v).trim());let all=g.sets.flatMap(s=>s.data).filter(z=>z.every(Number.isFinite));let [xmin,xmax]=g.xlim??[Math.min(...all.map(z=>z[0])),Math.max(...all.map(z=>z[0]))],ymin,ymax;if(g.ylim)[ymin,ymax]=g.ylim;else{ymin=Math.min(0,...all.map(z=>z[1]));ymax=Math.max(0,...all.map(z=>z[1]));if(ymin===ymax)ymax=ymin+1;let pad=(ymax-ymin)*.08;ymin-=pad;ymax+=pad}if(xmin===xmax)xmax=xmin+1;let l=55,r=w-16,t=18,b=h-43;if(g.xlabel==="Re(z)"){let size=Math.min(r-l,b-t);l+=(r-l-size)/2;r=l+size;b=t+size}let X=x=>l+(x-xmin)/(xmax-xmin)*(r-l),Y=y=>b-(y-ymin)/(ymax-ymin)*(b-t);ctx.font="12px "+css.getPropertyValue("--font").trim();ctx.direction=lang==="ar"?"rtl":"ltr";ctx.fillStyle=muted;ctx.strokeStyle=grid;ctx.lineWidth=1;for(let i=0;i<=4;i++){let x=xmin+(xmax-xmin)*i/4,y=ymin+(ymax-ymin)*i/4;ctx.beginPath();ctx.moveTo(X(x),t);ctx.lineTo(X(x),b);ctx.moveTo(l,Y(y));ctx.lineTo(r,Y(y));ctx.stroke();ctx.textAlign="center";ctx.fillText(fmt(x),X(x),b+15);ctx.textAlign="right";ctx.fillText(fmt(y),l-5,Y(y)+4)}ctx.strokeStyle=muted;ctx.beginPath();ctx.moveTo(l,Y(Math.max(ymin,Math.min(0,ymax))));ctx.lineTo(r,Y(Math.max(ymin,Math.min(0,ymax))));ctx.stroke();ctx.textAlign="center";ctx.fillText(label(g.xlabel),(l+r)/2,b+34);ctx.save();ctx.translate(12,(t+b)/2);ctx.rotate(-pi/2);ctx.fillText(label(g.ylabel),0,0);ctx.restore();ctx.save();ctx.beginPath();ctx.rect(l-1,t-1,r-l+2,b-t+2);ctx.clip();for(let s of g.sets){ctx.strokeStyle=ctx.fillStyle=colors[s.color%3];ctx.lineWidth=1.8;ctx.setLineDash(s.kind==="dash"?[6,4]:[]);if(s.kind==="line"||s.kind==="dash"){ctx.beginPath();let started=false,previousY=NaN;for(let [x,y] of s.data){if(!Number.isFinite(y)){started=false;previousY=NaN;continue}if(started&&!(g.ylabel==="rad"&&Math.abs(y-previousY)>Math.PI))ctx.lineTo(X(x),Y(y));else{ctx.moveTo(X(x),Y(y));started=true}previousY=y}ctx.stroke()}else for(let [x,y] of s.data){if(!Number.isFinite(y))continue;let px=X(x),py=Y(y);ctx.beginPath();if(s.kind==="stem"){ctx.moveTo(px,Y(Math.max(ymin,Math.min(0,ymax))));ctx.lineTo(px,py);ctx.stroke();ctx.beginPath()}if(s.kind==="cross"){ctx.moveTo(px-5,py-5);ctx.lineTo(px+5,py+5);ctx.moveTo(px+5,py-5);ctx.lineTo(px-5,py+5);ctx.stroke()}else{ctx.arc(px,py,s.kind==="ring"?5:3,0,tau);s.kind==="ring"?ctx.stroke():ctx.fill()}}}ctx.restore();ctx.setLineDash([])}

$("search").addEventListener("input",filterNav);
$("reset").addEventListener("click",()=>choose(active));
$("lang").addEventListener("change",()=>{lang=$("lang").value;try{localStorage.setItem("dsp-visu-language",lang)}catch{}$("search").value="";chrome();makeNav();choose(active,true)});
$("navtoggle").addEventListener("click",()=>{$("navcontent").hidden=!$("navcontent").hidden;$("navtoggle").setAttribute("aria-expanded",String(!$("navcontent").hidden))});
const mobile=matchMedia("(max-width:760px)");function navSize(){$("navcontent").hidden=mobile.matches;$("navtoggle").setAttribute("aria-expanded",String(!mobile.matches))}mobile.addEventListener("change",navSize);navSize();
function redrawPlots(){
  $("plots").querySelectorAll("canvas").forEach((canvas,i)=>draw(canvas,plots[i]));
}
window.addEventListener("resize",redrawPlots);
$("theme-toggle").addEventListener("click",()=>{
  const {dataset}=document.documentElement;
  dataset.theme=dataset.theme==="dark"?"light":"dark";
  try{localStorage.setItem("dsp-visu-theme",dataset.theme)}catch{}
  syncTheme();
  redrawPlots();
});
syncTheme();
chrome();makeNav();choose(0);
