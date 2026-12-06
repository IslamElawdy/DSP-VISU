/* Independent SVG diagrams; all geometry derived from active model parameters. */
function analysisDiagram(container,module,p,lang){
 const t=(de,en,ar)=>({de,en,ar}[lang]),NS="http://www.w3.org/2000/svg";
 function svg(w,h,description){
  let node=document.createElementNS(NS,"svg");node.setAttribute("viewBox","0 0 "+w+" "+h);node.setAttribute("class","dsp-diagram");node.setAttribute("role","img");node.setAttribute("aria-label",description);container.append(node);
  return (name,attrs,txt)=>{let n=document.createElementNS(NS,name);for(let [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(txt!==undefined)n.textContent=txt;node.append(n);return n};
 }
 const note=msg=>{let p=document.createElement("p");p.className="small";p.textContent=msg;container.append(p)};
 if(module.diagram==="zsurface"){
  const s=svg(600,340,t("Betragsfläche der rationalen Funktion H(z)","Magnitude surface of rational H(z)","سطح مقدار الدالة الكسرية H(z)"));
  const z=(x,y)=>Math.min(6,Math.hypot(x,y)/Math.max(1e-10,Math.hypot(x-p.a,y))),proj=(x,y,h)=>[300+81*(x-y),240+25*(x+y)-29*h];
  const wire=(points,color,width,opacity)=>s("polyline",{points:points.map(v=>v.join(",")).join(" "),fill:"none",stroke:color,"stroke-width":width,opacity});
  for(let i=0;i<=24;i++){let c=-1.7+3.4*i/24;
   wire(range(65,j=>{let u=-1.7+3.4*j/64;return proj(c,u,z(c,u))}),"var(--plot-primary)",.8,.7);
   wire(range(65,j=>{let u=-1.7+3.4*j/64;return proj(u,c,z(u,c))}),"var(--plot-primary)",.8,.7);
  }
  wire([proj(-1.7,0,0),proj(1.7,0,0)],"currentColor",1.4,1);wire([proj(0,-1.7,0),proj(0,1.7,0)],"currentColor",1.4,1);wire([proj(0,0,0),proj(0,0,6)],"currentColor",1.4,1);
  wire(range(241,k=>{let a=tau*k/240,x=p.r*cos(a),y=p.r*sin(a);return proj(x,y,z(x,y))}),"var(--plot-secondary)",2.5,1);
  const text=(x,y,v)=>s("text",{x,y,"font-size":13,fill:"currentColor"},v);text(449,298,"Re(z)");text(80,298,"Im(z)");text(309,63,"|H(z)|");text(15,18,t("Betrag bei 6 begrenzt","Magnitude clipped at 6","المقدار محدود عند 6"));
  const q=svg(340,340,t("Pole, Nullstellen und Konvergenzgebiet","Poles, zeros and region of convergence","الأقطاب والأصفار ومنطقة التقارب"));
  let sc=87,c=170,pt=(x,y)=>[c+x*sc,c-y*sc];
  q("rect",{x:12,y:12,width:316,height:316,fill:"var(--panel)",stroke:"var(--line)"});
  q("circle",{cx:c,cy:c,r:p.a*sc,fill:"var(--grid)",stroke:"var(--muted)","stroke-dasharray":"4 4"});
  for(let d of [-1,0,1]){q("line",{x1:c+d*sc,y1:12,x2:c+d*sc,y2:328,stroke:"var(--line)",opacity:.45});q("line",{x1:12,y1:c+d*sc,x2:328,y2:c+d*sc,stroke:"var(--line)",opacity:.45})}
  q("circle",{cx:c,cy:c,r:sc,fill:"none",stroke:"var(--plot-primary)","stroke-width":2});
  q("circle",{cx:c,cy:c,r:p.r*sc,fill:"none",stroke:"var(--plot-secondary)","stroke-width":2,"stroke-dasharray":"5 3"});
  let [x,y]=pt(p.a,0);q("path",{d:"M"+(x-5)+" "+(y-5)+" l10 10 m-10 0 l10 -10",fill:"none",stroke:"var(--plot-secondary)","stroke-width":2.5});
  q("circle",{cx:c,cy:c,r:5,fill:"var(--panel)",stroke:"var(--plot-primary)","stroke-width":2});
  const label=(x,y,txt)=>q("text",{x,y,fill:"currentColor","font-size":12,"text-anchor":"middle"},txt);
  label(304,164,"Re(z)");label(186,25,"Im(z)");label(70,36,"ROC");label(170,186,"0");
  note(t("Grün: Einheitskreis. Terrakotta: gewählter Schnitt und Pol. Grau: ausgeschlossener Innenbereich des ROC. Die Fläche zeigt die rationale Fortsetzung auch außerhalb des ROC; dort stellt sie nicht die konvergente z-Reihe dar.","Green: unit circle. Terracotta: selected slice and pole. Gray: excluded interior of the ROC. The surface shows the rational continuation outside the ROC too, where it is not the convergent z-series.","الأخضر: دائرة الوحدة. الطيني: المقطع والقطب. الرمادي: داخل المنطقة المستبعدة من التقارب. يظهر السطح الامتداد الكسري خارج منطقة التقارب أيضاً، حيث لا يمثل متسلسلة z المتقاربة."));
 }else if(module.diagram==="butterfly"){
  let n=+p.n,bits=Math.log2(n),dit=p.mode==="DIT",active=Math.min(p.stage,bits),dy=n>16?15:24,w=640,h=58+(n-1)*dy,dx=(w-108)/bits;
  const s=svg(w,h,t("Radix-2 Butterfly-Netzwerk","Radix-2 butterfly network","شبكة فراشات FFT"));
  const X=j=>54+j*dx,Y=i=>36+i*dy,rev=k=>parseInt(k.toString(2).padStart(bits,"0").split("").reverse().join(""),2);
  for(let j=1;j<=bits;j++){let L=dit?2**j:n/2**(j-1),half=L/2,on=j<=active;
   for(let i=0;i<n;i++){let within=i%L,pair=within<half?i+half:i-half;
    for(let k of [i,pair])s("line",{x1:X(j-1),y1:Y(i),x2:X(j),y2:Y(k),stroke:on?"var(--plot-primary)":"var(--line)","stroke-width":on?1.4:.75,opacity:on?.8:.45});
   }
   s("text",{x:X(j),y:16,fill:"currentColor","text-anchor":"middle","font-size":11},String(j));
  }
  for(let j=0;j<=bits;j++)for(let i=0;i<n;i++)s("circle",{cx:X(j),cy:Y(i),r:j===active?3:2,fill:j<=active?"var(--plot-primary)":"var(--muted)"});
  for(let i=0;i<n;i++){s("text",{x:47,y:Y(i)+4,"text-anchor":"end","font-size":10,fill:"currentColor"},"x["+ (dit?rev(i):i)+"]");s("text",{x:w-47,y:Y(i)+4,"text-anchor":"start","font-size":10,fill:"currentColor"},"X["+ (dit?i:rev(i))+"]")}
  note(t("Aktive Stufen: "+active+"/"+bits+". Die Zweige zeigen die Datenabhängigkeiten der Butterflies; Vorzeichen und Drehfaktoren stehen in der Modellgleichung.","Active stages: "+active+"/"+bits+". Lines show butterfly dependencies; signs and twiddle factors are specified by the model equation.","المراحل النشطة: "+active+"/"+bits+". توضح الخطوط اعتماد البيانات في الفراشات، وتحدد المعادلة الإشارات وعوامل الدوران."));
 }
}
