/* Arucip · Laboratorio de seguimiento (11/12/2026, pedido de Gonzalo).
   1) Anticuerpos irregulares (Coombs indirecto / PAI) lunes, miércoles y viernes en quemados (van seguido a quirófano)
      y en inmunocomprometidos en lista de trasplante o trasplantados. Frecuencia: práctica indicada por Gonzalo para su
      servicio; fundamento: la guía británica pide una muestra de no más de 3 días antes de transfundir si el paciente
      se transfundió en los últimos 3 meses (BSH, Milkins 2013).
   2) Balance nitrogenado y seguimiento nutricional (Mehta 2017 ASPEN/SCCM; Rousseau 2013 ESPEN en quemados).
   ⚕ Contenido nuevo, pendiente de revisión médica. */
(function () {
  var T = window.ARUCIP_T; if (!T) return;
  var X = window.ARUCIP_EST_EX;
  var REF = {
    bsh: ["Milkins C y col. Guidelines for pre-transfusion compatibility procedures (BCSH). Transfus Med 2013", "10.1111/j.1365-3148.2012.01199.x"],
    aspen: ["Mehta NM y col. Nutrition Support Therapy in the Pediatric Critically Ill Patient (SCCM/ASPEN). JPEN 2017", "10.1177/0148607117711387"],
    burnN: ["Rousseau AF y col. ESPEN endorsed recommendations: nutritional therapy in major burns. Clin Nutr 2013", "10.1016/j.clnu.2013.02.012"]
  };
  if (X) { X.REF.bsh = REF.bsh; X.REF.aspen = REF.aspen; X.REF.burnN = REF.burnN; }
  var src = function (k) { return k.map(function (x) { var r = REF[x]; return r[0] + ' · <a href="https://doi.org/' + r[1] + '" target="_blank" rel="noopener">doi ' + r[1] + "</a>"; }).join(" — "); };

  /* --- Hoy toca anticuerpos irregulares? --- */
  var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  function hoyToca() { var d = new Date().getDay(); return d === 1 || d === 3 || d === 5; }
  function proximo() { var d = new Date().getDay(); for (var i = 1; i <= 7; i++) { var n = (d + i) % 7; if (n === 1 || n === 3 || n === 5) return DIAS[n]; } return "lunes"; }
  function aviso() {
    var d = DIAS[new Date().getDay()];
    return hoyToca()
      ? '<div class="sl-hoy sl-si">Hoy es ' + d + ": <b>toca pedir anticuerpos irregulares</b> (quemados, trasplantados o en lista de trasplante).</div>"
      : '<div class="sl-hoy">Hoy es ' + d + ": no toca. Próxima toma de anticuerpos irregulares: <b>" + proximo() + "</b>.</div>";
  }
  var PAI = '<p class="nt2"><b>Anticuerpos irregulares (Coombs indirecto) lunes, miércoles y viernes</b> en: pacientes <b>quemados</b> (van seguido a quirófano y se transfunden) e <b>inmunocomprometidos en lista de trasplante o trasplantados</b>. Así siempre hay una muestra vigente para cruzar sangre.</p>' +
    '<p class="nt2">Por qué tres veces por semana: si el paciente recibió sangre en los últimos 3 meses, la muestra para la prueba de compatibilidad no debe tener más de 3 días.</p>';

  /* --- Herramienta: balance nitrogenado y seguimiento nutricional --- */
  var F = function (id, l, ph) { return '<label class="f"><span>' + l + '</span><input data-c="' + id + '" type="number" inputmode="decimal" step="any" placeholder="' + (ph || "") + '"></label>'; };
  var num = function (b, id) { var e = b.querySelector('[data-c="' + id + '"]'); return e ? parseFloat(String(e.value).replace(",", ".")) : NaN; };
  var r1 = function (v) { return (Math.round(v * 10) / 10).toString().replace(".", ","); };
  T.balN = { t: "Balance nitrogenado y seguimiento nutricional", c: { html:
    '<div class="card"><div class="body" style="padding-top:18px"><h3 class="th">Balance nitrogenado (24 h)</h3>' +
    '<p class="sub">Nitrógeno que entra − nitrógeno que sale. Positivo: anabolismo; negativo: el paciente consume su propia proteína.</p>' +
    F("prot", "Proteínas aportadas en 24 h (g)", "ej. 60") + F("uu", "Urea en orina de 24 h (g)", "ej. 12") +
    F("nnu", "Pérdidas no urinarias de nitrógeno (g/día)", "según el servicio") +
    '<p class="hint">Nitrógeno que entra = proteínas ÷ 6,25. Nitrógeno urinario = urea urinaria × 0,467 (o el nitrógeno ureico urinario si tu laboratorio lo informa así). Las pérdidas no urinarias (materia fecal, piel) en adultos se estiman en 4 g/día; en niños son menores y en el quemado aumentan por el exudado: usá el valor de tu servicio.</p>' +
    '<div data-o="bn"></div></div></div>' +
    '<div class="card"><div class="body" style="padding-top:18px"><h3 class="th">Seguimiento nutricional</h3><ul class="hub-ul">' +
    "<li><b>Albúmina:</b> vida media de unas 3 semanas; baja por inflamación y por pérdidas (quemados), así que refleja más la gravedad que la nutrición del momento.</li>" +
    "<li><b>Prealbúmina:</b> vida media de 2 días; sirve para ver la tendencia, pero baja con la inflamación: interpretala junto con la PCR.</li>" +
    "<li><b>Reactantes de fase aguda (PCR):</b> cuando la PCR baja y la prealbúmina sube, el paciente está saliendo del catabolismo.</li>" +
    "<li><b>Además:</b> glucemia, fósforo, magnesio, potasio, triglicéridos (si recibe lípidos), urea y creatinina; en el gran quemado, oligoelementos (zinc, cobre, selenio).</li>" +
    "<li><b>Metas de proteínas:</b> en el niño crítico, al menos 1,5 g/kg/día; en el niño quemado, alrededor de 3 g/kg/día.</li>" +
    "<li><b>Energía:</b> calorimetría indirecta si hay; si no, ecuaciones con cuidado (Schofield en niños) para no sobrealimentar.</li>" +
    "<li><b>Peso</b> y medidas antropométricas seriadas.</li></ul>" +
    '<p class="hint">Fuente (PubMed): ' + src(["aspen", "burnN"]) + "</p>" +
    '<p class="hint">⚕ Contenido nuevo, pendiente de revisión médica. La frecuencia de los controles la define el servicio.</p></div></div>' +
    '<div class="card"><div class="body" style="padding-top:18px"><h3 class="th">Anticuerpos irregulares</h3><div data-o="pai"></div>' + PAI +
    '<p class="hint">Fuente (PubMed): ' + src(["bsh"]) + ". La frecuencia lunes-miércoles-viernes es práctica del servicio.</p></div></div>",
    init: function (b) {
      var o2 = b.querySelector('[data-o="pai"]'); if (o2) o2.innerHTML = aviso();
      var run = function () {
        var o = b.querySelector('[data-o="bn"]'); if (!o) return;
        var p = num(b, "prot"), u = num(b, "uu"), nn = num(b, "nnu");
        if (!(p >= 0 && u >= 0 && nn >= 0) || isNaN(p) || isNaN(u) || isNaN(nn)) { o.innerHTML = '<p class="hint">Cargá los tres datos.</p>'; return; }
        var ni = p / 6.25, nu = u * 0.467, bal = ni - (nu + nn);
        o.innerHTML = '<div class="gx-out"><p>Entra: <b>' + r1(ni) + " g</b> de nitrógeno · Sale: <b>" + r1(nu + nn) + " g</b> (" + r1(nu) + " urinario + " + r1(nn) + " no urinario)</p><p><b>Balance: " + (bal > 0 ? "+" : "") + r1(bal) + " g/día</b> → " + (bal >= 0 ? "positivo (anabolismo)" : "negativo (catabolismo): revisá el aporte de proteínas y energía") + "</p></div>";
      };
      b.oninput = run; run(); return function () { b.oninput = null; };
    } } };
  var DD = window.ARUCIP_DATA; if (DD && DD.LBL) { DD.LBL.t = DD.LBL.t || {}; DD.LBL.t.balN = T.balN.t; }

  /* --- Estudios por cuadro: sumar a quemados y trasplantes --- */
  if (X && X.EX) {
    var addT = function (id, lines, refs) { var e = X.EX[id]; if (!e) return; e.t = (e.t || []).concat(lines); e.r = (e.r || []).concat(refs.filter(function (r) { return (e.r || []).indexOf(r) < 0; })); };
    addT("que", ["Anticuerpos irregulares lunes, miércoles y viernes (va seguido a quirófano y se transfunde).", "Seguimiento nutricional: balance nitrogenado, albúmina, prealbúmina y PCR (ver «Balance nitrogenado y seguimiento nutricional»)."], ["bsh", "burnN"]);
    ["tph", "ptx"].forEach(function (id) {
      if (!X.EX[id]) X.EX[id] = { l: [], i: [], o: [], t: [], r: [] };
      addT(id, ["Anticuerpos irregulares lunes, miércoles y viernes si está en lista de trasplante o trasplantado (muestra vigente para transfundir)."], ["bsh"]);
    });
    ["des", "nut"].forEach(function (id) { addT(id, ["Balance nitrogenado, albúmina, prealbúmina y PCR para seguir la respuesta (ver «Balance nitrogenado y seguimiento nutricional»)."], ["aspen"]); });
  }

  /* --- Paso a paso del día: recordatorio --- */
  window.ARUCIP_PAI = { hoyToca: hoyToca, aviso: aviso, proximo: proximo };

  /* --- Quemados: tarjeta de laboratorio de seguimiento --- */
  function build() {
    var ref = document.getElementById("b-nut") || document.getElementById("b-nb"); if (!ref || document.getElementById("b-lab")) return;
    var d = document.createElement("details"); d.className = "card inf sed"; d.id = "b-lab";
    d.innerHTML = '<summary><div class="sh"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/></svg></span><b>Laboratorio de seguimiento: anticuerpos y nutrición</b><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></div></summary>' +
      '<div class="calc">' + aviso() + PAI +
      '<p class="nt2"><b>Nutrición:</b> balance nitrogenado, albúmina, prealbúmina y reactantes de fase aguda (PCR), con glucemia, fósforo, magnesio y oligoelementos.</p>' +
      '<button type="button" class="btn" data-tool="balN" style="width:100%;margin-top:6px">Balance nitrogenado y seguimiento nutricional</button>' +
      '<p class="nt2" style="margin-top:8px">⚕ Pendiente de revisión médica. Fuentes en la herramienta.</p></div>';
    ref.parentNode.insertBefore(d, ref.nextSibling);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
  setTimeout(build, 900);
})();
