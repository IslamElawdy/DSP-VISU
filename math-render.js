/* Native MathML renderer. No dependency or network access. */
const MATH_NS="http://www.w3.org/1998/Math/MathML";
function mathElement(name,...children){
 const node=document.createElementNS(MATH_NS,name);
 for(const child of children){if(typeof child==="string")node.append(document.createTextNode(child));else if(child)node.append(child)}
 return node;
}
function makeMath(source,display=false){
 const el=mathElement("math");
 el.setAttribute("display",display?"block":"inline");el.setAttribute("dir","ltr");
 el.append(parseMath(source));return el;
}
function parseMath(source){
 let i=0;
 const row=(...nodes)=>mathElement("mrow",...nodes);
 const op=s=>mathElement("mo",s);
 const identifier=s=>mathElement("mi",s);
 const normal=s=>{let n=identifier(s);n.setAttribute("mathvariant","normal");return n};
 function skip(){while(i<source.length&&/\s/u.test(source[i]))i++}
 function group(){
  skip();if(source[i]==="{"){i++;let result=sequence("}");if(source[i]!=="}")throw Error("Unclosed group: "+source);i++;return result}return atom();
 }
 function command(){
  i++;const m=source.slice(i).match(/^[A-Za-z]+/);
  if(!m){let ch=source[i++];if(!ch)throw Error("Dangling command");return op(ch)}
  let name=m[0];i+=name.length;
  if(name==="frac")return mathElement("mfrac",group(),group());
  if(name==="sqrt")return mathElement("msqrt",group());
  if(name==="hat"){let n=mathElement("mover",group(),op("^"));n.setAttribute("accent","true");return n}
  if(name==="operatorname"||name==="mathbf"){
   skip();if(source[i++]!=="{")throw Error("Expected text group");
   let end=source.indexOf("}",i);if(end<0)throw Error("Unclosed text");
   let n=normal(source.slice(i,end));i=end+1;if(name==="mathbf")n.setAttribute("mathvariant","bold");return n;
  }
  if(name==="sum"||name==="int"){let n=op(name==="sum"?"∑":"∫");n.setAttribute("largeop","true");return n}
  if(name==="lim"){let n=op("lim");n.setAttribute("movablelimits","true");return n}
  if(["sin","cos","tan","exp","ln","log","min","max","mod","bmod"].includes(name))return normal(name==="bmod"?"mod":name);
  throw Error("Unsupported command "+name);
 }
 function atom(){
  skip();if(i>=source.length)throw Error("Missing expression");
  let c=source[i];if(c==="{")return group();if(c==="\\")return command();
  if(c==="}"||c==="_"||c==="^")throw Error("Unexpected "+c);
  let num=source.slice(i).match(/^\d+(?:[.,]\d+)?/);
  if(num){i+=num[0].length;return mathElement("mn",num[0])}
  i++;if(/[\p{L}]/u.test(c))return identifier(c);return op(c);
 }
 function sequence(end){
  let nodes=[];
  while(i<source.length){
   skip();if(i>=source.length||source[i]===end)break;
   let base=atom(),sub=null,sup=null;skip();
   while(source[i]==="_"||source[i]==="^"){
    let marker=source[i++],arg=group();
    if(marker==="_"){if(sub)throw Error("Duplicate subscript");sub=arg}
    else{if(sup)throw Error("Duplicate superscript");sup=arg}skip();
   }
   let isLimit=base.textContent==="∑"||base.textContent==="lim";
   if(sub&&sup)base=mathElement(isLimit?"munderover":"msubsup",base,sub,sup);
   else if(sub)base=mathElement(isLimit?"munder":"msub",base,sub);
   else if(sup)base=mathElement(isLimit?"mover":"msup",base,sup);
   nodes.push(base);
  }return row(...nodes);
 }
 const result=sequence(null);if(i!==source.length)throw Error("Unexpected formula suffix");return result;
}
const mathNotes={
 1:{de:"Dirac-Approximation im Grenzwert (Distribution).",en:"Dirac approximation in the distributional limit.",ar:"تقريب ديراك في حد التوزيعات."},
 13:{de:"Aussteuerbereich −1 bis +1; idealisiertes gleichverteiltes Quantisierungsrauschen.",en:"Full-scale range −1 to +1; idealized uniform quantization noise.",ar:"المجال من −1 إلى +1؛ نموذج مثالي لضوضاء التكميم المنتظمة."},
 21:{de:"Der Sinusquotient gilt für die Rechteckfolge der Länge M.",en:"The sine ratio applies to a rectangular sequence of length M.",ar:"تنطبق نسبة الجيبين على المتتالية المستطيلة بطول M."},
 23:{de:"Im Experiment beträgt die Abtastrate 1000 Hz.",en:"The experiment uses a sample rate of 1000 Hz.",ar:"معدل أخذ العينات في التجربة 1000 Hz."},
 27:{de:"Rechtsseitig: erster ROC; linksseitig: zweiter ROC.",en:"Right-sided: first ROC; left-sided: second ROC.",ar:"المتتالية اليمنى: المنطقة الأولى؛ اليسرى: المنطقة الثانية."},
 32:{de:"Übertragungsfunktion bei Nullanfangsbedingungen.",en:"Transfer function with zero initial conditions.",ar:"دالة التحويل عند شروط ابتدائية صفرية."},
 37:{de:"FIR-Tiefpass, IIR-Notch und normierter Butterworth-Prototyp.",en:"FIR lowpass, IIR notch and normalized Butterworth prototype.",ar:"مرشح FIR منخفض، ومرشح حز IIR، ونموذج باتروورث المطبّع."},
 41:{de:"Impulsinvariante Variante mit auf eins normiertem Gleichspannungsgewinn.",en:"Impulse-invariant variant with unity DC gain.",ar:"نسخة ثبات النبضة بكسب مستمر مطبّع إلى واحد."},
 52:{de:"Gleichverteilte Phase und unabhängiges mittelwertfreies weißes Rauschen.",en:"Uniform phase and independent zero-mean white noise.",ar:"طور منتظم وضوضاء بيضاء مستقلة صفرية المتوسط."},
 54:{de:"Die Summe verwendet nur gültige Stichprobenpaare.",en:"The sum uses only valid sample pairs.",ar:"يستخدم المجموع أزواج العينات الصالحة فقط."}
};
function showModel(container,i,lang){
 container.replaceChildren(...formulaModels[i].map(source=>{
  const line=document.createElement("div");line.className="equation";line.append(makeMath(source,true));return line;
 }));
 if(mathNotes[i]){let note=document.createElement("p");note.className="math-note";note.dir=lang==="ar"?"rtl":"ltr";note.textContent=mathNotes[i][lang];container.append(note)}
}
/* Conservative inline formatting: recognize simple mathematical tokens;
   preserve the wording and do not infer ambiguous fraction grouping. */
const supers="⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿᵏᵐʲᵗᵃᴺᴹᴰᴵᴬ";
const supAscii="0123456789+−=()nkmjtaNMDIA";
const subs="₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤₓ";
const subAscii="0123456789+−=()aehijklmnoprstux";
function inlineSource(s){
 const map=(v,a,b)=>Array.from(v,c=>b[a.indexOf(c)]??c).join("");
 return s.replace(new RegExp("["+supers+"]+","gu"),v=>"^{"+map(v,supers,supAscii)+"}")
 .replace(new RegExp("["+subs+"]+","gu"),v=>"_{"+map(v,subs,subAscii)+"}")
 .replace(/_([A-Za-z0-9]+)/g,"_{$1}")
 .replace(/\^([−-]?\d+|[A-Za-z])/g,"^{$1}")
 .replace(/\b(sin|cos|tan|sinc|exp|ln|log|round)\b/g,(v)=>["sinc","round"].includes(v)?"\\operatorname{"+v+"}":"\\"+v);
}
const inlinePattern=/(?<![\p{L}\d])(?:[A-Za-zΑ-ωΔφ][A-Za-zΑ-ωΔφ0-9]*_[A-Za-z0-9]+|[A-Za-zΑ-ωΔφ][⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵏᵐʲᵗᵃᴺᴹᴰᴵᴬ₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤₓ]+|(?:sin|cos|tan|sinc|exp|ln|log|round|[A-Za-zΑ-ωΔφ])\([^()\n]{1,35}\)|[A-Za-zΑ-ωΔφ]\[[^\]\n]{1,25}\])(?![\p{L}\d])/gu;
function showInline(container,source){
 let end=0;
 for(const match of source.matchAll(inlinePattern)){
  let raw=match[0],start=match.index;container.append(document.createTextNode(source.slice(end,start)));
  try{container.append(makeMath(inlineSource(raw)))}catch{container.append(document.createTextNode(raw))}
  end=start+raw.length;
 }container.append(document.createTextNode(source.slice(end)));
}
