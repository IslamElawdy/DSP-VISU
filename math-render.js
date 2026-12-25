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
  if(name==="hat"||name==="bar"){let n=mathElement("mover",group(),op(name==="bar"?"¯":"^"));n.setAttribute("accent","true");return n}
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
 50:{de:"j ist die imaginäre Einheit; q ist der Butterfly-Index innerhalb einer Stufe mit Blocklänge L.",en:"j is the imaginary unit; q is the butterfly index within a stage of block length L.",ar:"j هي الوحدة التخيلية وq فهرس الفراشة ضمن مرحلة طول كتلتها L."},
 52:{de:"Gleichverteilte Phase und unabhängiges mittelwertfreies weißes Rauschen.",en:"Uniform phase and independent zero-mean white noise.",ar:"طور منتظم وضوضاء بيضاء مستقلة صفرية المتوسط."},
 54:{de:"Die Summe verwendet nur gültige Stichprobenpaare.",en:"The sum uses only valid sample pairs.",ar:"يستخدم المجموع أزواج العينات الصالحة فقط."}
};
function showModel(container,i,lang){
 container.replaceChildren(...formulaModels[i].map(source=>{
  const line=document.createElement("div");line.className="equation";line.append(makeMath(source,true));return line;
 }));
 if(mathNotes[i]){let note=document.createElement("p");note.className="math-note";note.dir=isRightToLeft(lang)?"rtl":"ltr";showSentence(note,mathNotes[i][lang],isRightToLeft(lang));container.append(note)}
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
const inlineExact={"T_A=1/f_A":"T_A=\\frac{1}{f_A}","T_A = 1/f_A":"T_A=\\frac{1}{f_A}","T_A=1/24 s":"T_A=\\frac{1}{24}\\operatorname{s}","T=1/f":"T=\\frac{1}{f}","Δx=2/2ᴵ":"Δx=\\frac{2}{2^I}","Δx²/12":"\\frac{Δx^2}{12}","e²/Δx":"\\frac{e^2}{Δx}","A²/2":"\\frac{A^2}{2}","A²/(1−r²)":"\\frac{A^2}{1−r^2}","A sin(πfT)/(πf)":"\\frac{A\\sin(πfT)}{πf}","1/(α+j2πf)":"\\frac{1}{α+j2πf}","−φ/(2πf)":"−\\frac{φ}{2πf}","4/(πn)":"\\frac{4}{πn}","σ/√2":"\\frac{σ}{\\sqrt{2}}","1/(2√2πσ)":"\\frac{1}{2\\sqrt{2}πσ}","1/(4π)":"\\frac{1}{4π}","Ω_B=π/OSR":"Ω_B=\\frac{π}{\\operatorname{OSR}}","Ω_B/π":"\\frac{Ω_B}{π}","2(Ω_B−sinΩ_B)/π":"\\frac{2(Ω_B−\\sin Ω_B)}{π}","Δf=f_A/N":"Δf=\\frac{f_A}{N}","(1−exp(−jΩM))/(1−exp(−jΩ))":"\\frac{1−\\exp(−jΩM)}{1−\\exp(−jΩ)}","1/(1−a/z)":"\\frac{1}{1−a/z}","A=a/(a−b)":"A=\\frac{a}{a−b}","B=−b/(a−b)":"B=−\\frac{b}{a−b}","H=(1−a)/(1−az⁻¹)":"H=\\frac{1−a}{1−az^{−1}}","1/(1+ω′²ᴺ)":"\\frac{1}{1+ω′^{2N}}","1/√2":"\\frac{1}{\\sqrt{2}}","sin(Ω_c n)/(πn)":"\\frac{\\sin(Ω_c n)}{πn}","Ω_c/π":"\\frac{Ω_c}{π}","(2−aT_A)/(2+aT_A)":"\\frac{2−aT_A}{2+aT_A}","ω_a=(2/T_A)tan(Ω/2)":"ω_a=\\frac{2}{T_A}\\tan(\\frac{Ω}{2})","ω′=tan(Ω/2)/tan(Ω_D/2)":"ω′=\\frac{\\tan(Ω/2)}{\\tan(Ω_D/2)}","1/(1+ε²ω′²ᴺ)":"\\frac{1}{1+ε^2ω′^{2N}}","Δ₂=√(1/δ_S²−1)":"Δ_2=\\sqrt{\\frac{1}{δ_S^2}−1}","x[2m]=(L+H)/√2":"x[2m]=\\frac{L+H}{\\sqrt{2}}","x[2m+1]=(L−H)/√2":"x[2m+1]=\\frac{L−H}{\\sqrt{2}}","A²cos(Ωκ)/2":"\\frac{A^2}{2}\\cos(Ωκ)","√(I²+Q²)":"\\sqrt{I^2+Q^2}","∂/∂z*=(∂/∂x+j∂/∂y)/2":"\\frac{∂}{∂z^*}=\\frac{1}{2}(\\frac{∂}{∂x}+j\\frac{∂}{∂y})","sinc(f_gT_A)":"\\operatorname{sinc}(f_gT_A)"};
const exactKeys=Object.keys(inlineExact).sort((a,b)=>b.length-a.length);
const exactEsc=s=>Array.from(s,ch=>"\\^$.*+?()[]{}|".includes(ch)?"\\"+ch:ch).join("");
const combinedInline=new RegExp(exactKeys.map(s=>exactEsc(s)).join("|")+"|"+inlinePattern.source,"gu");
// Shows a sentence with its formulas as MathML. rightToLeft is the direction of
// the page around it; left out, the letters of the sentence decide.
function showInline(container, source, rightToLeft) {
  // Matched against the whole sentence, never against one island: whether a
  // letter starts a formula also depends on the character before it.
  const formulas = Array.from(source.matchAll(combinedInline), match => [match.index, match.index + match[0].length]);

  appendWithIslands(container, source, islandsAroundFormulas(ltrIslands(source, rightToLeft), formulas), (from, to) => {
    const isInPart = ([start, stop]) => from <= start && stop <= to;
    const nodes = [];
    let end = from;
    for (const [start, stop] of formulas.filter(isInPart)) {
      nodes.push(document.createTextNode(source.slice(end, start)), inlineFormula(source.slice(start, stop)));
      end = stop;
    }
    return [...nodes, document.createTextNode(source.slice(end, to))];
  });
}

// Shows a sentence as it is written, without looking for formulas.
function showSentence(container, text, rightToLeft) {
  appendWithIslands(container, text, ltrIslands(text, rightToLeft), (from, to) => [document.createTextNode(text.slice(from, to))]);
}

// A formula the parser cannot read stays as written.
function inlineFormula(raw) {
  try {
    return makeMath(inlineExact[raw] ?? inlineSource(raw));
  } catch {
    return document.createTextNode(raw);
  }
}

// Appends a text part by part, each left-to-right island in a <bdi> of its own so
// that the browser cannot reorder what is inside (see text-direction.js).
// createNodes returns the nodes for the text between two positions.
function appendWithIslands(container, text, islands, createNodes) {
  let end = 0;
  for (const [from, to] of islands) {
    const island = document.createElement("bdi");
    island.dir = "ltr";
    // A formula at the edge of an island has an empty text beside it.
    island.append(...createNodes(from, to).filter(node => node.textContent !== ""));
    container.append(...createNodes(end, from), island);
    end = to;
  }
  container.append(...createNodes(end, text.length));
}

// A formula is never taken apart. In a sentence with islands it counts as one
// itself, and whatever overlaps becomes one island: so an island grows around a
// formula that crosses its edge, for example one with an Arabic word in brackets.
function islandsAroundFormulas(islands, formulas) {
  if (!islands.length) return [];
  const joined = [];
  for (const [from, to] of [...islands, ...formulas].sort((a, b) => a[0] - b[0])) {
    const previous = joined.at(-1);
    if (previous && from < previous[1]) previous[1] = Math.max(previous[1], to);
    else joined.push([from, to]);
  }
  return joined;
}
