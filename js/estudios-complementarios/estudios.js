/* Arucip · «Estudios complementarios» (botón 3 de la botonera, pedido de Gonzalo del 4/12/2026).
   Para pensar qué laboratorio, imágenes u otros estudios pedirle a un paciente.
   No agrega contenido clínico nuevo: junta, por motivo de ingreso, las frases de las guías «Al recibirlo»
   (js/data.js) que nombran estudios. Lo que falta redactar va como «En preparación» (⚕, lo define el servicio). */
(function () {
  var D = window.ARUCIP_DATA;
  if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var nz = function (s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };

  /* Palabras que indican un estudio (laboratorio, imágenes, monitoreo con estudio). */
  var EST = /(laboratorio|hemograma|hemocultivo|urocultivo|cultivos?|gases|gasometr[ií]a|lactato|ionograma|electrolitos|glucemia|calcio i[oó]nico|potasio|f[oó]sforo|magnesio|creatinina|urea|funci[oó]n renal|funci[oó]n hep[aá]tica|hepatograma|coagulaci[oó]n|coagulograma|fibrin[oó]geno|d[ií]mero D|ferritina|triglic[eé]ridos|LDH|[aá]cido [uú]rico|troponina|BNP|procalcitonina|PCR|reticulocitos|grupo y factor|serolog[ií]as?|toxicol[oó]gico|amonio|cetonemia|cetonuria|osmolaridad|orina completa|sedimento|ECG|electrocardiograma|Rx|radiograf[ií]a|ecograf[ií]a|ecocardiograf[ií]a|eFAST|TAC|tomograf[ií]a|resonancia|RMN|EEG|electroencefalograma|punci[oó]n lumbar|LCR|fondo de ojo|niveles|dosaje|estudios|im[aá]genes|panel viral|hisopado|CK|amilasa|lipasa)/gi;
  var hasEst = function (s) { EST.lastIndex = 0; return EST.test(s); };
  var mark = function (s) { return esc(s).replace(EST, "<b>$1</b>"); };

  var PEND = [
    ["Laboratorio de ingreso a la UCIP", "Qué pedir siempre y qué según el motivo."],
    ["Controles de rutina y periodicidad", "Qué repetir cada día, cada cuánto, y qué controlar por dispositivo o por fármaco (niveles)."],
    ["Imágenes", "Cuándo Rx, ecografía, ecocardiograma, TAC o resonancia."],
    ["Estudios extra según la sospecha", "Metabólicos, toxicológicos, inmunológicos, genéticos y otros."]
  ];
  /* POCUS dentro de Estudios (8/12, pedido de Gonzalo: «lo de POCUS tiene que figurar»). Abre las secciones que ya tiene la app. */
  var POCUS = [["5", "eFAST pediátrico y ascitis", "Trauma, líquido libre"], ["1", "Ecografía pulmonar", "Consolidación, derrame, neumotórax"], ["3", "Ecocardiografía funcional", "Función, derrame, volemia"],
    ["2", "Vía aérea y diafragma", "Intubación, parálisis diafragmática"], ["0", "Accesos vasculares ecoguiados", "Central, periférico, arterial"], ["4", "Otros procedimientos ecoguiados", "Punciones y drenajes"]];
  var pocusHtml = function () {
    var CH = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;opacity:.5"><path d="M9 6l6 6-6 6"/></svg>';
    return '<h3 class="hub-h">Ecografía a la cabecera (POCUS)</h3><div class="hl-l">' + POCUS.map(function (x) {
      return '<a class="hl" href="#" data-go="pocus" data-open="pc-' + x[0] + '"><span class="hl-t"><b>' + esc(x[1]) + "</b><small>" + esc(x[2]) + "</small></span>" + CH + "</a>";
    }).join("") + '<a class="hl" href="#" data-go="pocus"><span class="hl-t"><b>Todo POCUS</b><small>Fundamentos, eFAST paso a paso y referencias</small></span>' + CH + "</a></div>";
  };
  var INTERP = ["t:eab", "c:elec", "t:lact", "t:natr", "t:gfr", "c:hk", "c:hg"];

  var q = "";
  var hasEx = function (id) { return !!(window.ARUCIP_EST_EX && window.ARUCIP_EST_EX.EX[id]); };
  function grupos() {
    var out = [];
    (D.GROUPS || []).forEach(function (g) {
      var cs = (D.CASES || []).filter(function (c) { return c.g && c.g[0] === g.id; }).map(function (c) {
        var ls = (c.rec || []).filter(hasEst);
        return { c: c, ls: ls };
      }).filter(function (x) { return x.ls.length || hasEx(x.c.id); });
      if (cs.length) out.push({ g: g, cs: cs });
    });
    return out;
  }
  function caseHtml(x) {
    var ex = hasEx(x.c.id) ? window.ARUCIP_EST_EX.html(x.c.id) : "";
    return '<div class="est-c"><button class="est-o" type="button" data-est-case="' + esc(x.c.id) + '"><b>' + esc(x.c.n) + (ex ? ' <span class="est-new">Qué pedir</span>' : "") + '</b><small>Ver la guía completa ›</small></button>' + ex +
      (x.ls.length ? (ex ? '<p class="hint" style="margin:4px 0 2px">En la guía «Al recibirlo»:</p>' : "") + '<ul class="hub-ul">' + x.ls.map(function (l) { return "<li>" + mark(l) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
  }
  function lista() {
    var G = grupos(), n = nz(q.trim());
    if (n) {
      var hits = [];
      G.forEach(function (gg) { gg.cs.forEach(function (x) { var ext = hasEx(x.c.id) ? (function (e) { return [].concat(e.l, e.i, e.o, e.t).join(" "); })(window.ARUCIP_EST_EX.EX[x.c.id]) : "";
        if (nz(x.c.n + " " + x.ls.join(" ") + " " + ext).indexOf(n) >= 0) hits.push(x); }); });
      return hits.length ? '<div class="card"><div class="calc">' + hits.map(caseHtml).join("") + "</div></div>" : '<p class="sub">Sin resultados.</p>';
    }
    return G.map(function (gg) {
      return '<details class="card est-g"><summary><div class="sh"><b>' + esc(gg.g.n) + '</b><span class="cnt">' + gg.cs.length + "</span></div></summary><div class=\"calc\">" + gg.cs.map(caseHtml).join("") + "</div></details>";
    }).join("");
  }
  function render() {
    var v = $("#v-est");
    if (!v) return;
    var link = window.ARUCIP_HUBS && window.ARUCIP_HUBS.link;
    v.innerHTML = '<h2>Estudios complementarios</h2><p class="sub">Qué pedir según el cuadro, cómo interpretar los resultados y qué tener en cuenta.</p>' +
      '<div class="gs"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg><input id="est-q" type="search" placeholder="Buscar motivo o estudio" autocomplete="off" enterkeyhint="search" value="' + esc(q) + '" aria-label="Buscar motivo o estudio"></div>' +
      '<h3 class="hub-h">Para interpretar y decidir</h3><div class="hl-l">' +
      [["gasi", "Interpretar gases paso a paso", "Acidemia o alcalemia, metabólico o respiratorio, compensación y anión gap"], ["preq", "Prequirúrgico", "Qué pedir; ECG y coagulograma: ¿apto?"], ["labv", "Valores de laboratorio útiles", "Amonio, glucemia, lactato, osmolalidad y más"]].map(function (x) {
        return '<a class="hl" href="#" data-tool="' + x[0] + '"><span class="hl-t"><b>' + esc(x[1]) + "</b><small>" + esc(x[2]) + '</small></span><svg viewBox="0 0 24 24" aria-hidden="true" style="width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;opacity:.5"><path d="M9 6l6 6-6 6"/></svg></a>';
      }).join("") + "</div>" +
      pocusHtml() +
      '<h3 class="hub-h">Por motivo de ingreso</h3><div id="est-l">' + lista() + "</div>" +
      (link ? '<h3 class="hub-h">Para interpretar los resultados</h3><div class="hl-l">' + INTERP.map(link).join("") + "</div>" : "") +
      '<h3 class="hub-h">En preparación</h3><div class="card"><div class="calc"><ul class="hub-ul">' +
      PEND.map(function (x) { return "<li><b>" + esc(x[0]) + "</b>: " + esc(x[1]) + "</li>"; }).join("") +
      '</ul><p class="hint" style="margin:8px 0 0">⚕ Pendiente de redacción y validación por el servicio: no se agregan estudios ni periodicidades sin esa revisión.</p></div></div>' +
      '<p class="hint hub-note">⚕ Pendiente de revisión médica. Apoyo a la decisión: no reemplaza el criterio clínico ni el protocolo de tu servicio.</p>';
  }
  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "est-q") { q = e.target.value; var l = $("#est-l"); if (l) l.innerHTML = lista(); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-est-case]");
    if (b && window.ARUCIP_HUBS) { e.preventDefault(); window.ARUCIP_HUBS.openCase(b.getAttribute("data-est-case")); }
  });
  window.ARUCIP_ESTUDIOS = { render: render };
  if (document.readyState === "complete") render(); else window.addEventListener("load", render);

  try {
    var I = window.ARUCIP_I18N, T = {
      en: { "Actividad diaria y cálculos": "Daily care and calculations", "Estudios complementarios": "Diagnostic tests", "Uso frecuente": "Frequently used" },
      pt: { "Actividad diaria y cálculos": "Rotina diária e cálculos", "Estudios complementarios": "Exames complementares", "Uso frecuente": "Uso frequente" },
      fr: { "Actividad diaria y cálculos": "Soins quotidiens et calculs", "Estudios complementarios": "Examens complémentaires", "Uso frecuente": "Usage fréquent" },
      de: { "Actividad diaria y cálculos": "Tägliche Versorgung und Berechnungen", "Estudios complementarios": "Zusatzuntersuchungen", "Uso frecuente": "Häufig verwendet" }
    };
    if (I && I.langs) Object.keys(T).forEach(function (k) { if (I.langs[k] && I.langs[k].dict) Object.assign(I.langs[k].dict, T[k]); });
  } catch (e) {}
})();
