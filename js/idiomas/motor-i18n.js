
/* Arucip · i18n modular (v0.2). Idioma base: español (el texto del HTML es la clave).
   Para agregar un idioma: ARUCIP_I18N.register("fr",{name:"Français",dir:"ltr",notice:"...",dict:{"<texto en español>":"<traducción>"},paras:{p1:"",p2:"",p3:""},attr:{},keys:{}});
   Un idioma sin traducción completa no se ofrece (offer:false). Claves: data-i18n="clave" y data-i18n-attr="atributo:clave;...". */
(function(){
"use strict";
var I18N=window.ARUCIP_I18N={base:"es",langs:{},order:[],cur:"es"};
var has=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
I18N.register=function(code,def){
 def.dict=def.dict||{};def.paras=def.paras||{};def.attr=def.attr||{};def.keys=def.keys||{};def.dir=def.dir||"ltr";def.notice=def.notice||"";
 I18N.langs[code]=def;if(I18N.order.indexOf(code)<0)I18N.order.push(code)};
I18N.baseParas={"p1":"Arucip es una ayuda rápida para profesionales de cuidados intensivos pediátricos. No reemplaza el criterio clínico, los protocolos de tu servicio ni la lectura de la fuente original.","p2":"La información puede contener errores o estar desactualizada. Verificá siempre las dosis antes de indicarlas o prepararlas.","p3":"Equipo: Jorge Selandari, Eduardo Motto y Gonzalo G. Pereira."};
I18N.register("es",{name:"Español",dir:"ltr"});
I18N.register("en",{name:"English",dir:"ltr",notice:"Assisted translation; verify against the Spanish source.",
 dict:{"Checklists":"Checklists","Cálculos":"Calcs","Calculadoras":"Calculators","POCUS":"POCUS","Cards":"Cards","Quemados":"Burns","Más":"More","Modo oscuro":"Dark mode","Sin conexión":"Offline","Emergencia":"Emergency","Ayuda rápida para cuidados intensivos pediátricos":"Quick help for pediatric intensive care","Verbalizá y tildá cada ítem. Al completar todo aparece la habilitación.":"Say each item out loud and tick it. When all are done, clearance appears.","Cálculos rápidos.":"Quick calculations.","Superficie quemada, reanimación con fluidos y scores de gravedad.":"Burn surface area, fluid resuscitation and severity scores.","Herramientas":"Tools","Escalas, scores, calculadoras por sistema y autocuidado":"Scales, scores, calculators by system and self-care","Fórmulas y preparaciones":"Formulas and preparations","Fórmulas, dosis y preparaciones de la unidad":"Unit formulas, doses and preparations","Novedades de esta versión":"What's new in this version","Acerca de esta versión":"About this version","Autoría, aviso importante y fuentes citadas":"Authorship, important notice and sources","Ajustes":"Settings","Peso del paciente (kg): se usa en todas las calculadoras":"Patient weight (kg): used in all calculators","Para cuando no hay balanza ni cinta de longitud. Es una estimación: pesá al paciente apenas sea posible.":"For when there is no scale or length tape. This is an estimate: weigh the patient as soon as possible.","Fórmulas APLS: menores de 1 año, 0,5 × meses + 4; de 1 a 5 años, 2 × años + 8; de 6 a 12 años, 3 × años + 7. Contrastar con la fuente original.":"APLS formulas: under 1 year, 0.5 × months + 4; 1 to 5 years, 2 × years + 8; 6 to 12 years, 3 × years + 7. Check against the original source.","Idioma":"Language","Tamaño del texto":"Text size","Reportar un error o sugerencia":"Report an error or suggestion","Compartir Arucip":"Share Arucip","Compartir":"Share","Compartir resultado":"Share result","Copiar":"Copy","Cerrar":"Close","Agregar a favoritos":"Save to quick access","Quitar de favoritos":"Remove from quick access","Accesos rápidos":"Quick access","Antes de empezar":"Before you start","Entendido, continuar":"Understood, continue","Peso estimado por edad":"Estimated weight by age","Peso estimado":"Estimated weight","Edad":"Age","Unidad":"Unit","Meses":"Months","Años":"Years","Usar este peso en las calculadoras":"Use this weight in the calculators","Sin resultados.":"No results.","Copiar dosis":"Copy doses","Copiar registro":"Copy log","Registro de eventos":"Event log","Causas reversibles (H y T)":"Reversible causes (H and T)","Terminar":"End","¿Encontraste un error?":"Found an error?","Versión 0.2 · versión de prueba":"Version 0.2 · test version","Idiomas: sistema modular y ampliable (base para sumar más idiomas). Disponibles: español, English y Português.":"Languages: modular, extensible system (foundation for adding more languages). Available: Spanish, English and Portuguese.","Ahora también se traducen los textos de ayuda de los campos, las etiquetas de accesibilidad y los títulos emergentes.":"Field hints, accessibility labels and tooltips are now translated too.","En English y Português aparece el aviso de traducción asistida debajo del selector de idioma (Más → Ajustes).":"In English and Português, a notice about assisted translation appears below the language selector (More → Settings).","Esta versión puede contener errores. Verificá siempre las dosis en la fuente original.":"This version may contain errors. Always verify doses against the original source.","Versión de prueba 0.101":"Test version 0.101"},paras:{"p1":"Arucip is a quick aid for pediatric intensive care professionals. It does not replace clinical judgment, your unit's protocols or the original source.","p2":"Information may contain errors or be out of date. Always verify doses before ordering or preparing them.","p3":"Team: Jorge Selandari, Eduardo Motto and Gonzalo G. Pereira."},attr:{"Buscar en toda la app (ej.: ketamina, intubación)":"Search the whole app (e.g. ketamine, intubation)"}});
I18N.register("pt",{name:"Português",dir:"ltr",notice:"Tradução assistida; verifique com a fonte em espanhol.",
 dict:{"Checklists":"Checklists","Cálculos":"Cálculos","Calculadoras":"Calculadoras","POCUS":"POCUS","Cards":"Cards","Quemados":"Queimados","Más":"Mais","Modo oscuro":"Modo escuro","Sin conexión":"Sem conexão","Emergencia":"Emergência","Ayuda rápida para cuidados intensivos pediátricos":"Ajuda rápida para cuidados intensivos pediátricos","Verbalizá y tildá cada ítem. Al completar todo aparece la habilitación.":"Verbalize e marque cada item. Ao completar tudo, aparece a liberação.","Cálculos rápidos.":"Cálculos rápidos.","Superficie quemada, reanimación con fluidos y scores de gravedad.":"Superfície queimada, reanimação com fluidos e escores de gravidade.","Herramientas":"Ferramentas","Escalas, scores, calculadoras por sistema y autocuidado":"Escalas, escores, calculadoras por sistema e autocuidado","Fórmulas y preparaciones":"Fórmulas e preparações","Fórmulas, dosis y preparaciones de la unidad":"Fórmulas, doses e preparações da unidade","Novedades de esta versión":"Novidades desta versão","Acerca de esta versión":"Sobre esta versão","Autoría, aviso importante y fuentes citadas":"Autoria, aviso importante e fontes citadas","Ajustes":"Configurações","Peso del paciente (kg): se usa en todas las calculadoras":"Peso do paciente (kg): usado em todas as calculadoras","Para cuando no hay balanza ni cinta de longitud. Es una estimación: pesá al paciente apenas sea posible.":"Para quando não há balança nem fita de comprimento. É uma estimativa: pese o paciente assim que possível.","Fórmulas APLS: menores de 1 año, 0,5 × meses + 4; de 1 a 5 años, 2 × años + 8; de 6 a 12 años, 3 × años + 7. Contrastar con la fuente original.":"Fórmulas APLS: menores de 1 ano, 0,5 × meses + 4; de 1 a 5 anos, 2 × anos + 8; de 6 a 12 anos, 3 × anos + 7. Conferir com a fonte original.","Idioma":"Idioma","Tamaño del texto":"Tamanho do texto","Reportar un error o sugerencia":"Reportar um erro ou sugestão","Compartir Arucip":"Compartilhar o Arucip","Compartir":"Compartilhar","Compartir resultado":"Compartilhar resultado","Copiar":"Copiar","Cerrar":"Fechar","Agregar a favoritos":"Salvar nos acessos rápidos","Quitar de favoritos":"Remover dos acessos rápidos","Accesos rápidos":"Acessos rápidos","Antes de empezar":"Antes de começar","Entendido, continuar":"Entendi, continuar","Peso estimado por edad":"Peso estimado por idade","Peso estimado":"Peso estimado","Edad":"Idade","Unidad":"Unidade","Meses":"Meses","Años":"Anos","Usar este peso en las calculadoras":"Usar este peso nas calculadoras","Sin resultados.":"Sem resultados.","Copiar dosis":"Copiar doses","Copiar registro":"Copiar registro","Registro de eventos":"Registro de eventos","Causas reversibles (H y T)":"Causas reversíveis (H e T)","Terminar":"Encerrar","¿Encontraste un error?":"Encontrou um erro?","Versión 0.2 · versión de prueba":"Versão 0.2 · versão de teste","Idiomas: sistema modular y ampliable (base para sumar más idiomas). Disponibles: español, English y Português.":"Idiomas: sistema modular e ampliável (base para incluir mais idiomas). Disponíveis: espanhol, English e Português.","Ahora también se traducen los textos de ayuda de los campos, las etiquetas de accesibilidad y los títulos emergentes.":"Agora também são traduzidos os textos de ajuda dos campos, os rótulos de acessibilidade e os títulos de dica.","En English y Português aparece el aviso de traducción asistida debajo del selector de idioma (Más → Ajustes).":"Em English e Português, aparece o aviso de tradução assistida abaixo do seletor de idioma (Mais → Configurações).","Esta versión puede contener errores. Verificá siempre las dosis en la fuente original.":"Esta versão pode conter erros. Verifique sempre as doses na fonte original.","Versión de prueba 0.101":"Versão de teste 0.101"},paras:{"p1":"Arucip é uma ajuda rápida para profissionais de terapia intensiva pediátrica. Não substitui o julgamento clínico, os protocolos do seu serviço nem a fonte original.","p2":"As informações podem conter erros ou estar desatualizadas. Verifique sempre as doses antes de prescrevê-las ou prepará-las.","p3":"Equipe: Jorge Selandari, Eduardo Motto e Gonzalo G. Pereira."},attr:{"Buscar en toda la app (ej.: ketamina, intubación)":"Buscar em todo o app (ex.: cetamina, intubação)"}});
var pRev={};for(var pk in I18N.baseParas)if(has(I18N.baseParas,pk))pRev[I18N.baseParas[pk]]=pk;
var L="es",orig=new WeakMap(),shown=new WeakMap(),origAttr=new WeakMap(),origKey=new WeakMap(),busy=false;
var ATTRS=["placeholder","aria-label","title","alt"];
function sget(){try{return localStorage.getItem("arucip-lang")||"es"}catch(e){return"es"}}
function sset(v){try{localStorage.setItem("arucip-lang",v)}catch(e){}}
function cur(){return I18N.langs[L]||I18N.langs.es}
function offered(){return I18N.order.filter(function(c){return I18N.langs[c].offer!==false})}
function lookup(d,key){if(has(d.dict,key))return d.dict[key];if(has(pRev,key)&&has(d.paras,pRev[key]))return d.paras[pRev[key]];if(d.fb&&I18N.langs[d.fb]&&I18N.langs[d.fb]!==d)return lookup(I18N.langs[d.fb],key);return undefined}
/* 20/11: fr y de usan d.fb="en": lo que todavía no está traducido se ve en inglés */
/* 0.23: plantillas. Una clave con {0}, {1}… vale para cualquier número: cada número del texto (\d con . y , internos) ocupa un marcador, en orden. Los números se copian tal cual. */
var NUMRE=/\d(?:[\d.,]*\d)?/g;
function tplIdx(d){if(d._tpl)return d._tpl;var m={},k,ord,sk;for(k in d.dict){if(!has(d.dict,k)||k.indexOf("{0}")<0)continue;ord=[];sk=k.replace(/\{(\d+)\}/g,function(x,i){ord.push(i);return"\u0001"});m[sk]={v:d.dict[k],o:ord}}d._tpl=m;return m}
function tplLookup(d,key){var r=tplLookup1(d,key);if(r===undefined&&d.fb&&I18N.langs[d.fb]&&I18N.langs[d.fb]!==d)r=tplLookup1(I18N.langs[d.fb],key);return r}
function tplLookup1(d,key){if(!/\d/.test(key))return undefined;var vals=[],sk=key.replace(NUMRE,function(x){vals.push(x);return"\u0001"}),t=tplIdx(d);if(!has(t,sk))return undefined;t=t[sk];if(vals.length!==t.o.length)return undefined;var by={},i;for(i=0;i<t.o.length;i++)by[t.o[i]]=vals[i];return t.v.replace(/\{(\d+)\}/g,function(x,j){return has(by,j)?by[j]:x})}
/* 0.49: voz y copia del registro del PARO */
I18N.tpl=function(key){return L==="es"?key:(tplLookup(cur(),key)||key)};
/* 0.49: traducción de una frase suelta (voz y copia del PARO): devuelve undefined si no hay entrada */
I18N.str=function(key){if(L==="es")return undefined;var d=cur(),h=lookup(d,key);if(h===undefined)h=tplLookup(d,key);if(h===undefined)h=segTr(d,key);return h};
/* 0.48: frases compuestas (resumen, informe y registro del PARO). Si no hay coincidencia exacta ni plantilla, se parte en frases (". " o "; ") y en partes (", "); solo se traduce si TODAS las partes tienen traducción (las partes sin letras, como números, quedan igual). */
var LETTER=/[A-Za-z\u00C1\u00C9\u00CD\u00D3\u00DA\u00DC\u00D1\u00E1\u00E9\u00ED\u00F3\u00FA\u00FC\u00F1]/;
function onePiece(d,p){var h=lookup(d,p);if(h===undefined)h=tplLookup(d,p);if(h===undefined&&!LETTER.test(p))h=p;return h}
function twoPiece(d,p){var h=onePiece(d,p),a,i,o,x;if(h!==undefined)return h;
 a=p.split(", ");if(a.length<2)return undefined;o=[];
 for(i=0;i<a.length;i++){x=onePiece(d,a[i]);if(x===undefined)return undefined;o.push(x)}
 return o.join(", ")}
function segTr(d,key){
 if(key.length<12||!/[,;.]/.test(key))return undefined;
 var a=key.split(/([.;]\s+)/),o="",i,p,dot,h;
 for(i=0;i<a.length;i+=2){p=a[i];dot="";
  if(i===a.length-1&&p.length>1&&p.charAt(p.length-1)==="."){dot=".";p=p.slice(0,-1)}
  h=twoPiece(d,p);if(h===undefined)return undefined;
  o+=h+dot+(a[i+1]||"")}
 return o===key?undefined:o}
/* nodos de texto */
function tr(n){
 var raw=n.nodeValue;
 if(orig.has(n)){if(n.nodeValue===shown.get(n))raw=orig.get(n);else{orig.delete(n);shown.delete(n)}}
 if(L==="es"){if(orig.has(n)&&n.nodeValue!==raw){n.nodeValue=raw}orig.delete(n);shown.delete(n);return}
 var key=raw.trim();if(!key)return;
 var hit=lookup(cur(),key);if(hit===undefined)hit=tplLookup(cur(),key);if(hit===undefined)hit=segTr(cur(),key);
 if(hit===undefined){if(orig.has(n)){n.nodeValue=raw;orig.delete(n);shown.delete(n)}return}
 var lead=raw.match(/^\s*/)[0],trail=raw.match(/\s*$/)[0],nv=lead+hit+trail;
 orig.set(n,raw);shown.set(n,nv);if(n.nodeValue!==nv)n.nodeValue=nv}
/* atributos (placeholder, aria-label, title) */
function trAttr(e){
 var o=origAttr.get(e)||{},d=cur(),i,a,v,h;
 for(i=0;i<ATTRS.length;i++){a=ATTRS[i];
  if(!e.hasAttribute(a)){continue}
  v=e.getAttribute(a);
  if(has(o,a)&&o[a].shown===v)v=o[a].orig;
  if(L==="es"){if(has(o,a)){e.setAttribute(a,o[a].orig);delete o[a]}continue}
  h=has(d.attr,v)?d.attr[v]:(has(d.dict,v)?d.dict[v]:undefined);if(h===undefined&&d.fb&&I18N.langs[d.fb]){var fd=I18N.langs[d.fb];h=has(fd.attr,v)?fd.attr[v]:(has(fd.dict,v)?fd.dict[v]:undefined)}
  if(h===undefined){if(has(o,a)){e.setAttribute(a,o[a].orig);delete o[a]}continue}
  o[a]={orig:v,shown:h};if(e.getAttribute(a)!==h)e.setAttribute(a,h)}
 origAttr.set(e,o)}
/* claves explícitas: data-i18n y data-i18n-attr */
function trKeys(e){
 var d=cur(),k=e.getAttribute("data-i18n"),sv;
 if(k){if(!origKey.has(e))origKey.set(e,e.textContent);var dk=has(d.keys,k)?d.keys:(d.fb&&I18N.langs[d.fb]&&has(I18N.langs[d.fb].keys,k)?I18N.langs[d.fb].keys:null);sv=dk&&L!=="es"?dk[k]:origKey.get(e);if(e.textContent!==sv)e.textContent=sv}
 var ka=e.getAttribute("data-i18n-attr");
 if(ka){ka.split(";").forEach(function(p){var kv=p.split(":");if(kv.length<2)return;var an=kv[0].trim(),kk=kv[1].trim();
  var o=origAttr.get(e)||{};if(!has(o,an)||o[an].shown!==e.getAttribute(an))o[an]={orig:e.getAttribute(an),shown:e.getAttribute(an)};
  var kd=has(d.keys,kk)?d.keys:(d.fb&&I18N.langs[d.fb]&&has(I18N.langs[d.fb].keys,kk)?I18N.langs[d.fb].keys:null);var nv=L!=="es"&&kd?kd[kk]:o[an].orig;o[an].shown=nv;origAttr.set(e,o);if(e.getAttribute(an)!==nv)e.setAttribute(an,nv)})}}
function walk(root){if(!root)return;
 if(root.nodeType===3){tr(root);return}
 if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
 var a=[],n;while((n=w.nextNode()))a.push(n);a.forEach(tr);
 if(root.querySelectorAll){
  if(root.nodeType===1){trAttr(root);if(root.hasAttribute("data-i18n")||root.hasAttribute("data-i18n-attr"))trKeys(root)}
  Array.prototype.forEach.call(root.querySelectorAll("[placeholder],[aria-label],[title],[alt]"),trAttr);
  Array.prototype.forEach.call(root.querySelectorAll("[data-i18n],[data-i18n-attr]"),trKeys)}}
function note(){var el=document.getElementById("lang-note");if(!el)return;var t=cur().notice;
 if(L==="es"||!t){el.hidden=true;el.textContent="";return}el.hidden=false;el.textContent=t}
function apply(){busy=true;try{var d=cur();document.documentElement.lang=L;document.documentElement.dir=d.dir==="rtl"?"rtl":"ltr";walk(document.body);note()}finally{busy=false}}
I18N.set=function(code){if(!I18N.langs[code])code="es";L=code;I18N.cur=code;sset(code);apply();var s=document.getElementById("lang-sel");if(s&&s.value!==code)s.value=code};
I18N.t=function(key,fallback){var d=cur();if(L!=="es"&&!has(d.keys,key)&&d.fb&&I18N.langs[d.fb])d=I18N.langs[d.fb];return has(d.keys,key)&&L!=="es"?d.keys[key]:(fallback===undefined?key:fallback)};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function addSel(){var c=document.querySelector("#aju45");if(!c||document.getElementById("lang-sel"))return;
 var r=document.createElement("div");r.className="row-fs";
 r.innerHTML='<span>Idioma</span><select id="lang-sel" aria-label="Idioma / Language" style="height:44px;border-radius:12px;border:1.5px solid var(--line);background:var(--surf);color:var(--ink);font:600 16px var(--sans);padding:0 10px">'+offered().map(function(k){return'<option value="'+esc(k)+'">'+esc(I18N.langs[k].name)+'</option>'}).join("")+'</select>';
 var h=c.querySelector(".row-fs");if(!h)return;h.parentNode.insertBefore(r,h);
 var nt=document.createElement("p");nt.id="lang-note";nt.className="hint";nt.hidden=true;nt.setAttribute("role","note");r.parentNode.insertBefore(nt,r.nextSibling);
 var s=r.querySelector("select");s.value=offered().indexOf(L)<0?"es":L;
 s.onchange=function(){I18N.set(s.value)};note()}
var mo=new MutationObserver(function(ms){if(busy)return;
 if(!document.getElementById("lang-sel"))addSel();
 if(L==="es")return;busy=true;try{ms.forEach(function(m){if(m.type==="characterData"){tr(m.target);return}Array.prototype.forEach.call(m.addedNodes,function(n){walk(n)})})}finally{busy=false}});
function init(){L=sget();if(!I18N.langs[L]||I18N.langs[L].offer===false)L="es";I18N.cur=L;addSel();apply();
 mo.observe(document.body,{childList:true,subtree:true,characterData:true});
 document.addEventListener("click",function(){setTimeout(function(){if(L!=="es")apply()},60)},true)}
if(document.readyState==="complete")setTimeout(init,50);else window.addEventListener("load",function(){setTimeout(init,50)});
/* Portada y Quemados (v0.50) */
/* Créditos (v0.50) */
})();

