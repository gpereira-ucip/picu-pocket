/* Arucip · «Académico» dentro de Más (pedido del 7/12/2026): próximos congresos, revistas y formación.
   Fechas verificadas el 8/12/2026 en los sitios oficiales o de agenda citados en cada ítem.
   Para actualizar: editar CONG (fecha ISO para ordenar y ocultar los que ya pasaron). */
(function () {
  var ACT = "8 de diciembre de 2026";
  /* [fecha de fin ISO o "" si no hay fecha, título, cuándo y dónde, enlace, fuente] */
  var CONG = [
    ["2027-03-16", "2027 Critical Care Congress (SCCM)", "14 al 16 de marzo de 2027 · San Diego Convention Center, San Diego, EE. UU.", "https://www.sccm.org/Annual-Congress/Future-Congress-Dates", "sccm.org"],
    ["2027-05-28", "XVIII Congreso Nacional de Medicina Crítica y Cuidado Intensivo (AMCI, Colombia)", "26 al 28 de mayo de 2027 · Ágora Bogotá. Tiene sección de cuidados intensivos pediátricos.", "https://www.congresoamci.com/conferencia/cuidados-intensivos-pediatricos/", "congresoamci.com"],
    ["2027-06-30", "ESPNIC 2027 · 36.º congreso europeo de cuidados intensivos pediátricos y neonatales", "Junio de 2027 · días y sede a confirmar en el sitio oficial.", "https://www.espnic-online.org/", "agenda clocate.com; confirmar en espnic-online.org"],
    ["2027-11-19", "XXI Congreso Latinoamericano de Pediatría (ALAPE)", "16 al 19 de noviembre de 2027 · Centro Parque, Santiago de Chile.", "https://www.sochipe.cl/", "sochipe.cl"],
    ["", "Congreso Argentino e Internacional de Terapia Intensiva (SATI), con el Congreso de Terapia Intensiva Pediátrica", "Se hace todos los años; la fecha de 2027 todavía no está publicada.", "https://www.sati.org.ar/", "sati.org.ar"],
    ["", "Congresos y Eventos SAP, con el Congreso Argentino de Emergencias y Cuidados Críticos en Pediatría", "La fecha de 2027 todavía no está publicada (2026 fue del 24 al 27 de septiembre).", "https://www.sap.org.ar/", "sap.org.ar"],
    ["", "Congreso Latinoamericano de Cuidados Intensivos Pediátricos (SLACIP)", "El 17.º fue en Mérida (México), en noviembre de 2025; el próximo todavía no tiene fecha publicada.", "https://www.slacip.com/", "slacip.com"],
    ["", "WFPICCS 2028 · 14.º Congreso Mundial de Cuidados Intensivos Pediátricos", "2028 · fecha y sede a confirmar (el 13.º fue en Melbourne, septiembre de 2026).", "https://wfpiccs.org/wfpiccs-congresses/", "wfpiccs.org"]
  ];
  var REV = [
    ["Pediatric Critical Care Medicine", "Revista de la SCCM y la WFPICCS", "https://journals.lww.com/pccmjournal"],
    ["Revista Argentina de Terapia Intensiva", "SATI, acceso abierto", "https://revista.sati.org.ar/"],
    ["Archivos Argentinos de Pediatría", "SAP, acceso abierto", "https://www.sap.org.ar/archivos"],
    ["Emergencias Pediátricas", "SEUP y SLEPE", "http://www.revistaemergenciaspediatricas.com/"],
    ["Lo último en PubMed", "Terapia intensiva pediátrica, ordenado por fecha", "https://pubmed.ncbi.nlm.nih.gov/?term=pediatric+intensive+care&sort=date"]
  ];
  var FOR = [
    ["PROTIPED", "Programa de actualización en terapia intensiva pediátrica (SATI y Editorial Panamericana)", "https://www.medicapanamericana.com/"],
    ["Sociedad Argentina de Terapia Intensiva", "Cursos, comités y certificación", "https://www.sati.org.ar/"],
    ["Sociedad Argentina de Pediatría", "Campus virtual, PRONAP y congresos", "https://www.sap.org.ar/"],
    ["SLACIP", "Seminarios y comités latinoamericanos", "https://www.slacip.com/"]
  ];
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var ext = function (t, s, u) { return '<a class="lk off ac-l" href="' + esc(u) + '" target="_blank" rel="noopener"><div><b>' + esc(t) + "</b><small>" + esc(s) + '</small></div><span class="ac-x" aria-hidden="true">↗</span></a>'; };

  function render() {
    var v = document.getElementById("v-acad");
    if (!v) return;
    var hoy = new Date().toISOString().slice(0, 10);
    var c = CONG.filter(function (x) { return !x[0] || x[0] >= hoy; });
    v.innerHTML = '<h2>Académico</h2><p class="sub">Próximos congresos, revistas y formación en cuidados intensivos pediátricos.</p>' +
      '<h3 class="hub-h">Próximos congresos</h3><div class="ac-c">' + c.map(function (x) {
        return '<a class="ac-k" href="' + esc(x[3]) + '" target="_blank" rel="noopener"><span class="ac-d' + (x[0] ? "" : " nd") + '">' + (x[0] ? esc(x[0].slice(0, 4)) : "s/f") + '</span><div><b>' + esc(x[1]) + "</b><small>" + esc(x[2]) + '</small><em>Fuente: ' + esc(x[4]) + "</em></div></a>";
      }).join("") + "</div>" +
      '<p class="hint">Datos verificados el ' + ACT + '. Antes de inscribirte o viajar, confirmá en el sitio oficial.</p>' +
      '<h3 class="hub-h">Revistas y publicaciones</h3><div class="card"><div class="lst">' + REV.map(function (x) { return ext(x[0], x[1], x[2]); }).join("") + "</div></div>" +
      '<h3 class="hub-h">Formación y sociedades</h3><div class="card"><div class="lst">' + FOR.map(function (x) { return ext(x[0], x[1], x[2]); }).join("") + "</div></div>" +
      '<p class="hint">Los enlaces abren el sitio de cada sociedad o revista y necesitan conexión.</p>';
  }
  function setup() {
    var more = document.getElementById("v-more");
    if (!more || document.getElementById("v-acad")) return;
    var sec = document.createElement("section"); sec.className = "view"; sec.id = "v-acad"; sec.hidden = true;
    more.parentNode.insertBefore(sec, more.nextSibling);
    /* Entrada en Más, antes de «Otras recomendaciones» */
    var hs = more.querySelectorAll(".hub-h"), ref = null;
    for (var i = 0; i < hs.length; i++) if (/Otras recomendaciones/.test(hs[i].textContent)) ref = hs[i];
    var h = document.createElement("h3"); h.className = "hub-h"; h.textContent = "Académico";
    var card = document.createElement("div"); card.className = "card";
    card.innerHTML = '<div class="lst"><a class="lk off" href="#" data-go="acad"><span class="mx-ic g" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/></svg></span><div><b>Académico</b><small>Próximos congresos, revistas y formación</small></div><span data-i="next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></span></a></div>';
    if (ref) { more.insertBefore(h, ref); more.insertBefore(card, ref); } else { more.appendChild(h); more.appendChild(card); }
    render();
  }
  if (document.readyState === "complete") setup(); else window.addEventListener("load", setup);
})();
