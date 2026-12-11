/* Arucip · secciones de acceso rápido: Triage (ABC), Sistemas y Casos (motivos de ingreso).
   Solo arma pantallas con enlaces a lo que la app ya tiene (herramientas, checklists, calculadoras, POCUS,
   quemados y cards). Los datos están en js/data.js. */
(function () {
  var D = window.ARUCIP_DATA;
  if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var nz = function (s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };

  /* ---------- Íconos (trazo, 24×24) ---------- */
  var IC = {
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z"/>',
    wind: '<path d="M17.700 7.700a2.500 2.500 0 1 1 1.800 4.300H2"/><path d="M9.600 4.600A2 2 0 1 1 11 8H2"/><path d="M12.600 19.400A2 2 0 1 0 14 16H2"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    pill: '<path d="m10.500 20.500 10-10a4.950 4.950 0 1 0-7-7l-10 10a4.950 4.950 0 1 0 7 7Z"/><path d="m8.500 8.500 7 7"/>',
    drop: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.900-3-5.500s-3.500-4-4-6.500c-.5 2.500-2 4.900-4 6.500C6 11.100 5 13 5 15a7 7 0 0 0 7 7z"/>',
    thermo: '<path d="M14 4v10.540a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
    utensils: '<path d="M3 2v7c0 1.100.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.100.9 2 2 2h3Zm0 0v7"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    flask: '<path d="M10 2v7.300"/><path d="M14 9.300V2"/><path d="M8.500 2h7"/><path d="M14 9.300a6.500 6.500 0 1 1-4 0"/><path d="M5.500 16h13"/>',
    alert: '<path d="m21.700 18-8-14a2 2 0 0 0-3.500 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.700-3Z"/><path d="M12 9v4M12 17h.01"/>',
    clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h4"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
    pin: '<path d="M9 3h6l-1.2 2.2v4.6l3.2 3.2v2H7v-2l3.2-3.2V5.2z"/><path d="M12 15v6"/>',
    sys: '<circle cx="12" cy="4.500" r="2.500"/><path d="M12 8v6M6.500 10.500 12 12l5.500-1.500M9 21l3-7 3 7"/>',
    flame: '<path d="M12 2.600C12.500 5.300 15.100 6.900 16.800 9.300c1.500 2.100 1.900 4.300 1.100 6.500C17 18.700 14.800 20.600 12 20.600c-3.300 0-5.800-2.300-5.800-5.500 0-2.200 1-3.800 2.500-5.400.3 1.400 1 2.300 2 2.800-.4-3.200.2-7 1.300-9.900Z"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    lungs: '<path d="M12 3v8"/><path d="M12 11c-1.500 0-2.500-1-3-2C6.500 9 4 12 3.500 16c-.3 2.300.5 4 2.500 4 3 0 5-1.500 5-4.500V11"/><path d="M12 11c1.500 0 2.500-1 3-2 2.500 0 5 3 5.500 7 .3 2.300-.5 4-2.500 4-3 0-5-1.500-5-4.500V11"/>',
    brain: '<path d="M9.500 3A3 3 0 0 0 6.500 6a3 3 0 0 0-2 5.300A3.500 3.500 0 0 0 7 17.500 3 3 0 0 0 12 19V4.500A2.500 2.500 0 0 0 9.500 3Z"/><path d="M14.500 3A3 3 0 0 1 17.500 6a3 3 0 0 1 2 5.300 3.500 3.500 0 0 1-2.500 6.200A3 3 0 0 1 12 19"/>',
    more: '<circle cx="5" cy="12" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="19" cy="12" r="1.500"/>'
  };
  var svg = function (n) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || IC.clip) + "</svg>";
  };
  var CHEV = '<svg class="hl-c" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  window.ARUCIP_ICONS = { svg: svg };

  /* ---------- Enlaces a lo que ya existe ---------- */
  var TYPE = { t: "Herramienta", k: "Checklist", c: "Calculadora", p: "POCUS", b: "Quemados", x: "Sección" };
  var SECTION = { t: "Herramientas y escalas", k: "Checklists", c: "Calculadoras", p: "POCUS", b: "Quemados", x: "Otros accesos" };
  function toolTitle(k) {
    var b = document.querySelector('#tl [data-tool="' + k + '"] b') || document.querySelector('[data-tool="' + k + '"] b');
    return b ? b.textContent.trim() : (((D.LBL || {}).t || {})[k] || k);
  }
  function label(ref) {
    var p = ref.split(":"), t = p[0], id = p[1];
    return t === "t" ? toolTitle(id) : ((D.LBL[t] || {})[id] || id);
  }
  function attrs(ref) {
    var p = ref.split(":"), t = p[0], id = p[1];
    if (t === "t") return 'data-tool="' + id + '"';
    if (t === "k") return 'data-go="ck" data-open="d-' + id + '"';
    if (t === "c") return 'data-go="calc" data-open="c-' + id + '"';
    if (t === "p") return 'data-go="pocus" data-open="pc-' + id + '"';
    if (t === "b") return 'data-go="burn" data-open="b-' + id + '"';
    return 'data-go="' + id + '"';
  }
  function link(ref) {
    return '<a class="hl" href="#" ' + attrs(ref) + '><span class="hl-t"><b>' + esc(label(ref)) + "</b><small>" + TYPE[ref[0]] + "</small></span>" + CHEV + "</a>";
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function sections(refs) {
    var out = "";
    ["k", "c", "t", "p", "b", "x"].forEach(function (t) {
      var l = uniq(refs).filter(function (r) { return r[0] === t; });
      if (l.length) out += '<h3 class="hub-h">' + SECTION[t] + '</h3><div class="hl-l">' + l.map(link).join("") + "</div>";
    });
    return out;
  }
  function base() {
    return '<h3 class="hub-h">Siempre a mano</h3><div class="hl-l">' + D.BASE.map(link).join("") + "</div>";
  }
  var NOTE = '<p class="hint hub-note">Apoyo a la decisión: no reemplaza el criterio clínico ni el protocolo de tu servicio. Verificá siempre las dosis en la fuente original.</p>';
  var back = '<button class="btn g back" type="button" data-hb>‹ Volver</button>';

  /* 30/11 (pedido de Gonzalo): en la punta solo «Apariencia»; abajo «Esfuerzo respiratorio» y «Coloración». */
  /* 01/12 (pedido de Gonzalo): el estilo del triángulo anterior (PALS: planos, colores y etiquetas afuera), con la punta solo
     para «Apariencia» y abajo «Esfuerzo respiratorio» y «Coloración». */
  var TRI_SVG = '<svg class="tri-svg" viewBox="0 0 320 262" role="img" aria-label="Triángulo de evaluación pediátrica: arriba apariencia; abajo esfuerzo respiratorio y coloración" style="display:block;width:min(100%,330px);margin:8px auto 14px">' +
    '<defs><filter id="triSh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#1b2433" flood-opacity=".18"/></filter></defs>' +
    '<g filter="url(#triSh)" stroke="#fff" stroke-width="5" stroke-linejoin="round">' +
    '<path d="M160 14 L229 133 L160 172 L91 133 Z" fill="#45318f"/>' +
    '<path d="M22 252 L91 133 L160 172 L160 252 Z" fill="#7cb342"/>' +
    '<path d="M298 252 L229 133 L160 172 L160 252 Z" fill="#1f8fa6"/>' +
    '</g>' +
    '<g fill="#fff" text-anchor="middle" font-weight="700" style="font-family:inherit">' +
    '<text x="160" y="112" font-size="15">Apariencia</text>' +
    '<text x="105" y="210" font-size="13.5">Esfuerzo</text><text x="105" y="227" font-size="13.5">respiratorio</text>' +
    '<text x="215" y="218" font-size="13.5">Coloración</text>' +
    '</g></svg>';
  /* 01/12 (pedido de Gonzalo, chequeado con fuentes):
     - Estable / inestable y diagnóstico fisiopatológico por lados: SEUP, Protocolos de Urgencias de Pediatría 4.ª ed. 2024,
       cap. 2 «Aproximación y estabilización inicial. TEP. ABCDE» (Fernández Arribas JL), tabla 2-1 y actuaciones iniciales.
     - Destino: SEUP 4.ª ed. 2024, cap. 1 «Triaje» (Fernández Landaluce A), figura 1: fallo cardiorrespiratorio y shock
       descompensado → paciente crítico, sala de estabilización (nivel I-II); el resto con TEP anormal → box (nivel II-III).
     - Masaje: SEUP cap. 2 (sin pulso central → RCP) y AHA 2025, algoritmo PALS de bradicardia con pulso y BLS pediátrico
       (FC < 60 con mala perfusión pese a oxigenar y ventilar → compresiones). Redactado con palabras propias. ⚕ */
  var TRI_TRIAGE = '<h3 class="th tri-h">¿A dónde va el paciente?</h3><div class="tri-lv">' +
    '<div class="tlv tlv-v"><b>Estable: puede esperar</b><span>Los tres lados normales. Seguí con la anamnesis y el triage habitual (la prioridad la definen el motivo, las constantes y el dolor).</span></div>' +
    '<div class="tlv tlv-a"><b>Inestable: atención inmediata en box</b><span>Uno o más lados alterados. Dificultad respiratoria (respiratorio), disfunción del SNC (apariencia), shock compensado (coloración) o insuficiencia respiratoria (respiratorio + apariencia).</span></div>' +
    '<div class="tlv tlv-r"><b>Crítico: sala de reanimación (shock room)</b><span>Shock descompensado (coloración + apariencia) o insuficiencia cardiorrespiratoria (los tres lados).</span></div></div>' +
    '<p class="tri-note"><b>Todo paciente inestable:</b> oxígeno al 100 % con máscara con reservorio, monitor (FC, FR, SatO₂, TA), glucemia si la apariencia está alterada y acceso venoso; después ABCDE.</p>' +
    '<h3 class="th tri-h">¿ABCDE o masaje cardíaco?</h3><ol class="tri-dec">' +
    '<li><b>¿Responde y respira?</b> Sí: seguí con el <b>ABCDE</b>.</li>' +
    '<li><b>No responde y no respira o solo boquea:</b> pedí ayuda y buscá el pulso central (no más de 10 segundos).</li>' +
    '<li><b>Sin pulso central:</b> empezá el <b>masaje cardíaco</b> (C-A-B) con el botón PARO.</li>' +
    '<li><b>Tiene pulso pero no respira bien:</b> abrí la vía aérea y ventilá. Si la FC es &lt; 60 lpm con mala perfusión pese a oxigenar y ventilar: <b>masaje cardíaco</b>.</li></ol>' +
    '<p class="tri-src">Fuentes: SEUP, Protocolos de Urgencias de Pediatría 4.ª ed. (2024), caps. 1 «Triaje» y 2 «Estabilización inicial. TEP. ABCDE»; AHA 2025, algoritmos PALS de bradicardia con pulso y BLS pediátrico.</p>';
  function ladosHtml(T) {
    return '<div class="tri-ls">' + (T.tri.lados || []).map(function (l) {
      return '<details class="tri-l tri-' + l.k + '"><summary><i></i><b>' + esc(l.n) + '</b>' + CHEV + '</summary><ul>' + l.it.map(function (x) { return "<li><b>" + esc(x[0]) + ":</b> " + esc(x[1]) + "</li>"; }).join("") + "</ul></details>";
    }).join("") + "</div>";
  }
  function fold(title, body, cls) { return '<details class="card fold ' + (cls || "") + '"><summary><b>' + title + "</b>" + CHEV + '</summary><div class="calc">' + body + "</div></details>"; }
  var ABCX = { A: ["wind", "Permeable y protegida"], B: ["lungs", "Oxigenación y ventilación"], C: ["heart", "Perfusión, ritmo y presión"], D: ["brain", "Conciencia, pupilas, glucemia y dolor"], E: ["sys", "Lesiones, temperatura y entorno"], F: ["drop", "Fluidoterapia y familia"] };
  /* Letra grande y, al lado, qué es (pedido de Gonzalo 30/11). */
  function abcRow(l, name, body, open) {
    var x = ABCX[l] || ["clip", ""];
    return '<details class="abc abc-' + l + '"' + (open ? " open" : "") + '><summary><span class="abc-i">' + svg(x[0]) + '</span><span class="abc-t"><b><span class="abc-k">' + l + '</span> · ' + esc(name) + '</b><em>' + esc(x[1]) + '</em></span>' + CHEV + '</summary><div class="abc-b">' + body + "</div></details>";
  }
  /* Nombres cortos en los botones de motivos (8/12, Gonzalo: «botones del mismo tamaño y frases más cortas»). El nombre completo queda en el título de la sección. */
  var SHORTG = { cv: "Cardiovascular", re: "Respiratorio", in: "Infeccioso", ne: "Neurológico", tr: "Trauma y quemados", en: "Endocrino y CAD",
    rn: "Renal y medio interno", di: "Digestivo", he: "Hemato y onco", to: "Toxicológico", po: "Posoperatorio", ot: "Crónicos y paliativos" };
  function grpTiles() {
    return '<div class="hub-grid hub-grid-s">' + D.GROUPS.map(function (g) {
      return '<button class="tile tile-g" type="button" data-grp="' + g.id + '" title="' + esc(g.n) + '"><span class="tile-i">' + svg(g.ic) + "</span><b>" + esc(SHORTG[g.id] || g.n) + "</b></button>";
    }).join("") + "</div>";
  }
  /* ---------- EMERGENCIAS Y MOTIVOS DE INGRESO ---------- */
  function renderTriage() {
    var T = D.TRIAGE, host = $("#tri-body");
    if (!host) return;
    var li = function (a) { return a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); };
    var abc = T.abc.map(function (s) { return abcRow(s.l, s.n, '<ul class="hub-ul">' + li(s.pts) + '</ul><div class="hl-l">' + s.t.map(link).join("") + "</div>"); }).join("");
    var quick = '<div class="em-q">' +
      '<a class="em-qb" href="#" data-go="cards"><b>Cards</b><small>Medicación por peso</small></a>' +
      '<a class="em-qb" href="#" ' + attrs("c:age") + '><b>Peso por edad</b><small>Peso estimado</small></a>' +
      '<a class="em-qb" href="#" data-tool="pals"><b>Signos vitales</b><small>Normales por edad</small></a></div>';
    host.innerHTML =
      /* Pedido de Gonzalo (8/12/2026): Emergencias en una sola pantalla, sin desplazarse. Lo largo queda a un toque. */
      '<h2 class="em-h2">Emergencias y motivos de ingreso</h2>' + quick +
      '<div class="card tri-t tri-c"><div class="calc"><h3 class="th" style="margin-top:0">' + esc(T.tri.n) + '</h3><div class="tri-row">' + TRI_SVG + ladosHtml(T) + '</div>' +
      '<details class="tri-more"><summary><b>¿A dónde va? ¿ABCDE o masaje?</b>' + CHEV + '</summary><p class="hint" style="margin-top:6px">' + esc(T.tri.d) + '</p>' + TRI_TRIAGE + '<button class="btn pri w" type="button" id="em-paro">PARO: si hay que reanimar</button><p class="hint">⚕ Pendiente de revisión médica.</p></details></div></div>' +
      '<h3 class="hub-h">Evaluación primaria: ABCDE</h3><div class="abc-w abc-grid">' + abc + "</div>" +
      '<details class="card fold em-mot" id="em-mot"><summary><b>Motivos de ingreso</b><small>Orientar el diagnóstico por aparato o sistema</small>' + CHEV + '</summary><div class="calc"><div id="cs-search"></div>' + grpTiles() + "</div></details>" +
      '<details class="card fold em-mas"><summary><b>Más guías</b><small>Enfoque sistemático, después de evaluar y novedades AHA 2025</small>' + CHEV + '</summary><div class="calc em-mas-in">' +
      fold("Enfoque sistemático: paso a paso", '<p class="hint" style="margin-top:0">⚕ Pendiente de revisión médica. Estructura basada en el algoritmo de enfoque sistemático del PALS, redactada con palabras propias.</p><ol class="hub-ol">' +
        '<li><b>Impresión inicial</b> (triángulo de arriba): apariencia, esfuerzo respiratorio y coloración, antes de tocar al paciente.</li>' +
        '<li><b>¿No responde o necesita una intervención inmediata?</b> Sí: pedí ayuda y activá el equipo de emergencias. No: seguí con el punto 5.</li>' +
        '<li><b>¿Respira y tiene pulso?</b> Si no respira (o solo boquea) o no tiene pulso: es un paro. Iniciá compresiones (<b>C-A-B</b>) con el botón PARO y seguí el algoritmo de paro.</li>' +
        '<li><b>No respira pero tiene pulso:</b> abrí y mantené la vía aérea, ventilá, dá oxígeno y conectá monitor y saturómetro. Si el pulso es lento con mala perfusión a pesar de oxigenar y ventilar, tratalo como paro (compresiones).</li>' +
        '<li><b>Responde, con afectación grave de vía aérea, respiración o circulación:</b> mantené la vía aérea, ventilá y oxigená según necesite, y conectá monitor y saturómetro.</li>' +
        '<li><b>Evaluar:</b> evaluación primaria (ABCDE), evaluación secundaria y estudios diagnósticos.</li>' +
        '<li><b>Identificar</b> el problema (respiratorio, shock, neurológico, otro) y su gravedad.</li>' +
        '<li><b>Intervenir</b> y volver a evaluar: repetí este ciclo hasta que el paciente se estabilice.</li>' +
        '<li><b>Si en cualquier momento aparece un paro:</b> C-A-B. Tras recuperar la circulación, cuidados posparo y retomá evaluar–identificar–intervenir.</li></ol>') +
      fold("Después de evaluar", '<ul class="hub-ul">' + li(T.prox) + "</ul>") +
      fold("Novedades de las guías AHA 2025 (pediatría)", '<p class="hint" style="margin-top:0">⚕ Pendiente de revisión médica. Resumen cualitativo de «Aspectos destacados de las Guías AHA 2025 para RCP y ACE», redactado con palabras propias y sin dosis.</p><ul class="hub-ul">' + li(T.nov) + "</ul>") +
      '</div></details>' +
      NOTE;
    var sh = $("#cs-search");
    if (sh && window.ARUCIP_SEARCH) window.ARUCIP_SEARCH.mount(sh, { scope: "motivos", placeholder: "Buscar signo, síntoma, aparato o motivo" });
  }

  /* ---------- SISTEMAS ---------- */
  var sysState = null;
  function renderSys() {
    var v = $("#v-sys"), html;
    if (!sysState) {
      html = '<button class="btn g back" type="button" data-hbm>‹ Motivos de ingreso</button><h2>Aparatos y sistemas</h2><p class="sub">Elegí el sistema y vas a ver todo lo que la app tiene para él.</p><div class="hub-grid">' +
        D.SYS.map(function (s) {
          return '<button class="tile" type="button" data-sys="' + s.id + '"><span class="tile-i">' + svg(s.ic) + '</span><b>' + esc(s.n) + "</b><small>" + esc(s.d) + "</small></button>";
        }).join("") + "</div>" + NOTE;
    } else {
      var s = D.SYS.filter(function (x) { return x.id === sysState; })[0];
      html = back + '<div class="hub-hd"><span class="tile-i">' + svg(s.ic) + "</span><h2>" + esc(s.n) + "</h2></div><p class=\"sub\">" + esc(s.d) + "</p>" + sections(s.t) + NOTE;
    }
    v.innerHTML = html; scrollTo(0, 0);
  }

  /* ---------- CASOS ---------- */
  var cs = { g: null, c: null, s: null, q: "" };
  function gname(id) { return D.GROUPS.filter(function (g) { return g.id === id; })[0]; }
  /* 01/12: en «Trauma y quemados» los quemados van primero, en su propio bloque (Gonzalo no lo encontraba). */
  function grpCases(gid) {
    var all = casesOf(gid);
    if (gid !== "tr") return '<h3 class="hub-h">Motivos de ingreso</h3><div class="cr-l">' + all.map(caseRow).join("") + "</div>";
    var q = all.filter(function (c) { return /quemad|inhalaci|el[eé]ctric/i.test(c.n); }), t = all.filter(function (c) { return q.indexOf(c) < 0; });
    return '<h3 class="hub-h">Quemados</h3><div class="cr-l">' + q.map(caseRow).join("") + '</div><h3 class="hub-h">Trauma</h3><div class="cr-l">' + t.map(caseRow).join("") + "</div>";
  }
  function casesOf(gid) { return D.CASES.filter(function (c) { return c.g.indexOf(gid) >= 0; }); }
  function caseRow(c) {
    var gs = c.g.map(function (i) { return gname(i).n; }).join(" · ");
    return '<button class="cr" type="button" data-case="' + c.id + '"><span class="hl-t"><b>' + esc(c.n) + "</b><small>" + esc(gs) + "</small></span>" + CHEV + "</button>";
  }
  function sysTools(gid) {
    var sid = (D.SYSMAP || {})[gid], s = D.SYS.filter(function (x) { return x.id === sid; })[0];
    return s && s.t && s.t.length ? '<h3 class="hub-h">Herramientas de este aparato</h3>' + sections(s.t).replace(/<h3 class="hub-h">/g, '<h4 class="hub-h2">').replace(/<\/h3>/g, "</h4>") : "";
  }

  /* 30/11 (pedido de Gonzalo): cada motivo se recorre con el ABCDE. Los puntos de recepción que ya traen la letra («A: …») van
     a esa letra; el resto se ordena por palabras clave (orden automático, sin texto nuevo: a revisar caso por caso), y las
     herramientas del motivo se reparten por letra. */
  var KW = {
    A: /v[ií]a a[eé]rea|intub|estridor|aspiraci[oó]n de secreciones|traque|cervical|inhalaci/i,
    B: /ox[ií]geno|satO|saturaci|ventil|respirat|sibil|neumot|derrame|\bFR\b|alto flujo|VNI|apnea|broncosp/i,
    C: /acceso|intra[oó]se|fluido|expansi|shock|hemodin|perfusi|\bTA\b|presi[oó]n arterial|sangr|transfus|hemoderiv|vasoact|inotr|lactato|diuresis|arritm|ECG|pulso/i,
    D: /glasgow|AVDN|concien|sensorio|pupil|convuls|glucemia|neurol|analges|sedaci|dolor|hipertensi[oó]n endocraneana/i,
    E: /temperatura|hipoterm|hiperterm|fiebre|desvest|ropa|joyas|piel|lesi[oó]n|quemad|maltrato|exposici|ap[oó]sito/i
  };
  var TL = { A: ["k:intub", "k:extub", "t:sri", "p:2", "t:anaf"], B: ["t:asma", "t:dro", "t:pards", "t:peep", "p:1", "k:pleur", "t:irab", "k:recl", "k:no", "t:vchg", "t:vafo", "t:pivt"],
    C: ["k:vasc", "t:qps4", "t:hemo", "c:inf", "p:3", "t:lact", "t:transf", "t:hemoder", "t:phoenix", "t:essr", "t:vis", "t:ccv", "t:ccvs", "b:fl", "t:rcp", "t:hta", "c:elec", "c:hk"],
    D: ["t:gcs", "t:stat", "c:hg", "t:tec", "t:analgo", "t:fss", "c:sed", "t:bnm", "t:cad", "c:endo", "t:gluc"],
    E: ["p:5", "b:pa", "b:ch", "b:to", "b:sc", "b:in"], F: ["b:nb", "t:gapq"] };
  function letterOf(txt) {
    var m = /^([ABCDEF])\s*[:·-]\s*/.exec(txt); if (m) { var r = txt.slice(m[0].length); return [m[1], r.charAt(0).toUpperCase() + r.slice(1)]; }
    if (/^(Pase|Registr|Comunic|Avis|Llam|Ped[ií]|Asign)/i.test(txt)) return [null, txt];
    for (var L in KW) if (KW[L].test(txt)) return [L, txt];
    return [null, txt];
  }
  function caseView(c, g0) {
    var rec = c.rec || g0.rec || [], by = { A: [], B: [], C: [], D: [], E: [], F: [] }, pre = [];
    rec.forEach(function (x) { var r = letterOf(x); if (r[0]) by[r[0]].push(r[1]); else pre.push(r[1]); });
    var tools = uniq(c.t || []), used = {}, tby = {};
    "ABCDEF".split("").forEach(function (L) { tby[L] = tools.filter(function (r) { return TL[L].indexOf(r) >= 0; }); tby[L].forEach(function (r) { used[r] = 1; }); });
    var rest = tools.filter(function (r) { return !used[r] && D.BASE.indexOf(r) < 0; });
    var li = function (a) { return a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); };
    var gen = {}; D.TRIAGE.abc.forEach(function (s) { gen[s.l] = s; }); gen.F = { n: "Fluidoterapia", pts: [] };
    var burn = tools.indexOf("b:ch") >= 0;
    var rows = ("ABCDE" + (by.F.length ? "F" : "")).split("").map(function (L) {
      var body = "";
      if (by[L].length) body += '<ul class="hub-ul">' + li(by[L]) + "</ul>";
      else if (gen[L].pts.length) body += '<p class="hint abc-gen">Evaluación general:</p><ul class="hub-ul abc-gen">' + li(gen[L].pts.slice(0, 2)) + "</ul>";
      if (L === "E" && burn) body += '<div class="em-slot" data-slot="b-pa,b-ch"></div>';
      if (L === "F" && burn) body += '<div class="em-slot" data-slot="b-fl"></div>';
      var tl = tby[L].filter(function (r) { return !(burn && /^b:(pa|ch|fl|to)$/.test(r)); });
      if (tl.length) body += '<div class="hl-l">' + tl.map(link).join("") + "</div>";
      return abcRow(L, gen[L].n, body, by[L].length > 0);
    }).join("");
    return back + '<p class="hub-badge">' + c.g.map(function (i) { return esc(gname(i).n); }).join(" · ") + "</p><h2>" + esc(c.n) + "</h2>" +
      (pre.length ? '<div class="card"><div class="calc"><h3 class="th" style="margin-top:0">Al recibirlo</h3><ul class="hub-ul">' + li(pre) + "</ul></div></div>" : "") +
      '<button class="btn pri w em-paro2" type="button" data-paro>PARO: si hay que reanimar</button>' +
      '<h3 class="hub-h">' + (by.F.length ? "ABCDEF" : "ABCDE") + ' en este cuadro</h3><div class="abc-w">' + rows + "</div>" +
      (window.ARUCIP_EST_EX && window.ARUCIP_EST_EX.EX[c.id] ? fold("Estudios complementarios: qué pedir", window.ARUCIP_EST_EX.html(c.id)) : "") +
      (rest.length ? fold("Más herramientas para este cuadro", sections(rest)) : "") +
      '<p class="hint">⚕ Orden por letra pendiente de revisión médica.</p>' + NOTE;
  }
  var slotHome = {};
  function unmountSlots() { Object.keys(slotHome).forEach(function (id) { var m = document.getElementById(id), h = slotHome[id]; if (m && h && m.parentNode !== h.p) h.p.insertBefore(m, h.n && h.n.parentNode === h.p ? h.n : null); }); }
  function mountSlots(v) { Array.prototype.forEach.call(v.querySelectorAll(".em-slot"), function (sl) { sl.dataset.slot.split(",").forEach(function (id) { var m = document.getElementById(id); if (!m) return; if (!slotHome[id]) slotHome[id] = { p: m.parentNode, n: m.nextSibling }; sl.appendChild(m); m.open = true; }); }); }
  window.ARUCIP_UNSLOT = unmountSlots;
  function renderCasos() {
    var v = $("#v-casos"), html;
    if (cs.c) {
      var c = D.CASES.filter(function (x) { return x.id === cs.c; })[0], g0 = gname(c.g[0]);
      html = caseView(c, g0);
    } else if (cs.g) {
      var g = gname(cs.g);
      html = back + '<div class="hub-hd"><span class="tile-i">' + svg(g.ic) + "</span><h2>" + esc(g.n) + '</h2></div>' + grpCases(g.id) + sysTools(g.id) + NOTE;
    } else if (cs.s) {
      var ids = (D.SYMP || {})[cs.s] || [];
      html = back + '<p class="hub-badge">Signo o síntoma</p><h2>' + esc(cs.s) + '</h2><p class="sub">Motivos de ingreso que pueden presentarse con este signo o síntoma. Orientativo: no reemplaza el criterio clínico.</p><div class="cr-l">' +
        D.CASES.filter(function (c) { return ids.indexOf(c.id) >= 0; }).map(caseRow).join("") + "</div>" + NOTE;
    } else {
      html = '<h2>Motivos de ingreso</h2><div id="cs-search2"></div>' + grpTiles() + NOTE; /* 20/11: sin «Otros recursos» (pedido de Gonzalo); siguen en Indicaciones y cálculos */
    }
    unmountSlots();
    v.innerHTML = html;
    mountSlots(v);
    var sh = v.querySelector("#cs-search2");
    if (sh && window.ARUCIP_SEARCH) window.ARUCIP_SEARCH.mount(sh, { scope: "motivos", placeholder: "Buscar signo, síntoma, aparato o motivo" });
    scrollTo(0, 0);
  }

  /* ---------- Eventos ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t.closest) return;
    var b;
    if ((b = t.closest("[data-sys]"))) { sysState = b.dataset.sys; renderSys(); return; }
    if ((b = t.closest("[data-grp]")) && b.closest("#v-triage")) { cs = { g: b.dataset.grp, c: null, s: null, q: "" }; if (window.ARUCIP_GO) window.ARUCIP_GO("casos"); renderCasos(); return; }
    if ((b = t.closest("[data-grp]"))) { cs.g = b.dataset.grp; renderCasos(); return; }
    if ((b = t.closest("[data-case]"))) { cs.c = b.dataset.case; renderCasos(); return; }
    if ((b = t.closest("[data-hbm]"))) { goTab("triage"); return; }
    if ((b = t.closest("[data-hb]"))) {
      if (b.closest("#v-sys")) { sysState = null; renderSys(); }
      else if (cs.c && cs.g) { cs.c = null; renderCasos(); }
      else if (cs.c) { cs = { g: null, c: null, s: null, q: "" }; renderCasos(); goTab("triage"); }
      else { cs.g = null; cs.s = null; renderCasos(); goTab("triage"); var mo = $("#em-mot"); if (mo) { mo.open = true; requestAnimationFrame(function () { mo.scrollIntoView({ block: "start" }); }); } }
      return;
    }
    if ((b = t.closest(".tabs button"))) {
      if (b.dataset.v === "sys" && sysState) { sysState = null; renderSys(); }
      if (b.dataset.v === "triage") { /* sin estado propio */ }
      if (b.dataset.v === "casos" && (cs.c || cs.g || cs.q)) { cs = { g: null, c: null, s: null, q: "" }; renderCasos(); }
    }
  });
  /* PARO desde Emergencias */
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#em-paro,[data-paro]")) { var p = document.getElementById("paro"); if (p) p.click(); }
  });

  /* ---------- INDICACIONES Y CÁLCULOS (día a día) ---------- */
  /* 9/12 (Gonzalo): Actividad diaria en tres partes, como Emergencias: paso a paso del día (pocos botones),
     todo desglosado (lo que ya estaba) y todos los cálculos, por aparato o por tipo. */
  var indMode = "paso", calcBy = "ap";
  var CALC_AP = [
    ["Respiratorio y respirador", ["t:gasi", "t:eab", "t:pards", "t:peep", "t:vchg", "t:vdvt", "t:vafo", "t:irab"]],
    ["Hemodinamia", ["c:inf", "t:vis", "t:ccv", "t:lact"]],
    ["Neurológico: analgosedación", ["c:sed", "c:opi", "c:int", "t:analgo", "t:wat", "t:comfb"]],
    ["Renal, líquidos y electrolitos", ["c:elec", "c:hk", "t:natr", "t:gfr", "t:diario"]],
    ["Nutrición y metabolismo", ["c:leche", "t:balN", "c:hg", "t:gluc", "t:antro"]],
    ["Quemados", ["c:sc", "b:fl", "b:nut"]],
    ["Peso, dosis y gravedad", ["c:age", "x:cards", "t:pelod", "t:pim3"]]
  ];
  var CALC_TI = [
    ["Dosis, diluciones y preparaciones", ["x:cards", "c:age", "c:inf", "c:sed", "c:int", "c:opi", "c:hg", "c:hk"]],
    ["Fórmulas e interpretación", ["t:gasi", "t:eab", "c:elec", "t:natr", "t:gfr", "t:lact", "t:peep", "t:vchg", "t:vdvt"]],
    ["Líquidos, balance y nutrición", ["t:diario", "c:sc", "b:fl", "c:leche", "b:nut", "t:balN", "t:gluc", "t:antro"]],
    ["Escalas", ["t:vis", "t:wat", "t:comfb", "t:pelod", "t:pim3", "t:pards"]]
  ];
  function renderInd(focus) {
    var v = $("#v-ind");
    if (!v || !D.IND) return;
    var seg = '<div class="ind-seg" role="group" aria-label="Actividad diaria">' +
      [["paso", "Paso a paso"], ["todo", "Todo desglosado"], ["calc", "Cálculos"]].map(function (x) {
        return '<button type="button" data-ind="' + x[0] + '" aria-pressed="' + (indMode === x[0]) + '">' + x[1] + "</button>";
      }).join("") + "</div>";
    var body = "";
    if (indMode === "paso" && window.ARUCIP_DIA) body = '<div id="ind-dia">' + window.ARUCIP_DIA.html(link) + "</div>";
    else if (indMode === "calc") {
      var G = calcBy === "ap" ? CALC_AP : CALC_TI;
      body = '<div class="ind-calc"><div class="ind-by"><button type="button" data-calcby="ap" aria-pressed="' + (calcBy === "ap") + '">Por aparato</button><button type="button" data-calcby="ti" aria-pressed="' + (calcBy === "ti") + '">Por tipo</button></div>' +
        G.map(function (g) { return '<h3 class="hub-h">' + esc(g[0]) + '</h3><div class="hl-l">' + g[1].map(link).join("") + "</div>"; }).join("") +
        '<div class="hl-l" style="margin-top:14px">' + link("x:calc") + "</div></div>";
    } else {
      body = D.IND.map(function (g) { return '<h3 class="hub-h">' + esc(g.n) + '</h3>' + (g.t ? '<div class="hl-l">' + g.t.map(link).join("") + "</div>" : '<p class="hint">' + esc(g.pend || "") + "</p>"); }).join("") +
        '<h3 class="hub-h">En preparación</h3><div class="card"><div class="calc"><ul class="hub-ul">' +
        (D.IND_PEND || []).map(function (x) { return "<li><b>" + esc(x.n) + "</b>: " + esc(x.d) + "</li>"; }).join("") +
        '</ul><p class="hint" style="margin:8px 0 0">Contenido pendiente de redacción y validación por el servicio. No se agregan indicaciones ni periodicidades sin esa revisión.</p></div></div>';
    }
    v.innerHTML = '<h2>Actividad diaria y cálculos</h2>' + seg + body + NOTE;
    if (indMode === "paso" && focus) { var st = v.querySelector('[data-dps="' + focus + '"]'); if (st) { st.open = true; setTimeout(function () { st.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30); } }
  }
  (function () {
    var v = document.getElementById("v-ind"); if (!v) return;
    v.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ind]"); if (b) { indMode = b.getAttribute("data-ind"); renderInd(); return; }
      var c = e.target.closest("[data-calcby]"); if (c) { calcBy = c.getAttribute("data-calcby"); renderInd(); }
    });
    if (window.ARUCIP_DIA) window.ARUCIP_DIA.wire(v, function (f) { renderInd(f); });
  })();

  /* ---------- API para el buscador ---------- */
  function goTab(v) { var tb = document.querySelector('.tabs button[data-v="' + v + '"]'); if (tb) tb.click(); else if (window.ARUCIP_GO) window.ARUCIP_GO(v); }
  window.ARUCIP_HUBS = {
    openCase: function (id) { goTab("casos"); cs = { g: null, c: id, s: null, q: "" }; renderCasos(); },
    openGroup: function (id) { goTab("casos"); cs = { g: id, c: null, s: null, q: "" }; renderCasos(); },
    openSymptom: function (name) { goTab("casos"); cs = { g: null, c: null, s: name, q: "" }; renderCasos(); },
    link: link,
    openSys: function (id) { goTab("casos"); if (window.ARUCIP_GO) window.ARUCIP_GO("sys"); sysState = id; renderSys(); }
  };

  /* ---------- Arranque ---------- */
  function init() { renderTriage(); renderSys(); renderCasos(); renderInd(); }
  if (document.readyState === "complete") init(); else window.addEventListener("load", init);

  /* Traducciones de los títulos de las secciones nuevas */
  try {
    var I = window.ARUCIP_I18N;
    if (I && I.langs.en) Object.assign(I.langs.en.dict, { "Triage": "Triage", "Sistemas": "Systems", "Casos": "Cases",
      "Emergencias": "Emergencies", "Motivos de ingreso": "Admission reasons", "Favoritos": "Favorites", "Aparatos y sistemas": "Organ systems", "Aparatos y sistemas": "Organ systems", "Casos clínicos": "Clinical cases",
      "Vía aérea": "Airway", "Respiración": "Breathing", "Circulación": "Circulation", "Neurológico": "Neurologic", "Exposición y entorno": "Exposure and environment",
      "Siempre a mano": "Always at hand", "Al recibirlo": "On reception", "Herramientas y escalas": "Tools and scores", "Checklists": "Checklists", "Calculadoras": "Calculators", "Frecuentes": "Common",
      "Equipo": "Team" });
    if (I && I.langs.pt) Object.assign(I.langs.pt.dict, { "Triage": "Triagem", "Sistemas": "Sistemas", "Casos": "Casos",
      "Emergencias": "Emergências", "Motivos de ingreso": "Motivos de internação", "Favoritos": "Favoritos", "Aparatos y sistemas": "Aparelhos e sistemas", "Casos clínicos": "Casos clínicos",
      "Vía aérea": "Via aérea", "Respiración": "Respiração", "Circulación": "Circulação", "Neurológico": "Neurológico", "Exposición y entorno": "Exposição e ambiente",
      "Siempre a mano": "Sempre à mão", "Al recibirlo": "Ao receber", "Herramientas y escalas": "Ferramentas e escalas", "Checklists": "Checklists", "Calculadoras": "Calculadoras", "Frecuentes": "Frequentes",
      "Equipo": "Equipe" });
  } catch (e) {}
})();
