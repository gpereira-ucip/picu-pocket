/* Arucip · Actividad diaria: paso a paso del día (9/12/2026, pedido de Gonzalo).
   Orden de trabajo que propone Gonzalo para la UCIP: pase I-PASS → plan del día → contingencias →
   interconsultores y pendientes → enfermería → examen ABCDE → entorno y equipos → respirador → indicaciones.
   Es una guía de proceso (no agrega dosis ni contenido clínico nuevo). Las notas se guardan solo en este
   teléfono, para copiarlas a la historia clínica: no escribir nombre ni datos que identifiquen al paciente. */
(function () {
  var KEY = "arucip-dia";
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };

  /* t: título · d: una línea · ck: lo que hay que mirar (casillas) · nota: campo de texto · ln: accesos de la app */
  var PASOS = [
    { id: "pase", t: "Pase ordenado (I-PASS)", d: "Gravedad, resumen, lista de acciones, contingencias y que el que recibe repita lo entendido.",
      ln: ["k:ipass"] },
    { id: "plan", t: "Plan del día", d: "La estrategia para hoy: qué buscamos con este paciente.",
      ck: ["Descenso de la analgosedación", "Prueba de ventilación espontánea o descenso del soporte (weaning)", "Descenso de inotrópicos", "Balance objetivo del día", "Avance de la alimentación", "Estudios o procedimientos a hacer", "Retirar accesos, sondas o drenajes que ya no hacen falta"],
      nota: "Plan del día (sin nombre ni datos del paciente)" },
    { id: "cont", t: "Contingencias", d: "Qué hacer si pasa algo, ya acordado: así la guardia no tiene que volver a decidir.",
      ck: ["Si hace fiebre: ¿ya está cultivado y cuándo? ¿se escala el antibiótico? (lo hablado con Infectología)", "Si desatura o empeora la mecánica: qué ajustar y a quién avisar", "Si se descompensa la hemodinamia: qué fármaco y hasta dónde", "Si convulsiona, sangra o se agita: qué se indicó"],
      nota: "Contingencias acordadas" },
    { id: "ic", t: "Interconsultores y pendientes", d: "A quién hay que llamar hoy y qué quedó sin resolver.",
      ck: ["Lunes, miércoles y viernes: anticuerpos irregulares en quemados y en trasplantados o en lista de trasplante", "Laboratorio de seguimiento nutricional si corresponde (balance nitrogenado, albúmina, prealbúmina, PCR)"],
      nota: "Interconsultas y pendientes" },
    { id: "enf", t: "Enfermería", d: "Hablar con el equipo de enfermería: novedades que no salieron en el pase médico (tolerancia, deposiciones, piel, accesos, familia).",
      nota: "Novedades de enfermería" },
    { id: "abc", t: "Examen del paciente: ABCDE", d: "El mismo orden que en Emergencias: vía aérea, respiración, circulación, neurológico y exposición.",
      ck: ["A · Vía aérea: tubo o cánula, fijación, número y marca, secreciones", "B · Respiración: mecánica, auscultación, saturación, capnografía", "C · Circulación: frecuencia, presión, perfusión, diuresis, balance", "D · Neurológico: sensorio, pupilas, dolor, sedación, abstinencia, delirium", "E · Exposición: piel, accesos, drenajes, sondas, temperatura"],
      ln: ["t:diario"] },
    { id: "ent", t: "Entorno y equipos: doble chequeo", d: "Lo que rodea al paciente tiene que estar listo antes de necesitarlo.",
      ck: ["Bombas: cada infusión con su velocidad y su preparación, coinciden con lo indicado", "Tubo endotraqueal de recambio (y uno de medio número menos)", "Cánula de traqueostomía de recambio, si está traqueostomizado", "Bolsa de reanimación (ambú) con máscara del tamaño correcto y oxígeno", "Aspiración funcionando", "Monitor con alarmas ajustadas"] },
    { id: "arm", t: "Respirador", d: "Ordenado: que el capnógrafo y los gases se correlacionen y que los parámetros sean protectores.",
      ck: ["Capnografía y PaCO₂: ¿se correlacionan?", "Volumen corriente y presión meseta en rango protector", "PEEP y FiO₂ acordes a la oxigenación", "Asincronías", "¿Está para descender el soporte o para una prueba de ventilación espontánea?"],
      ln: ["t:gasi", "t:pards", "t:peep", "t:vchg", "t:asinc"] },
    { id: "ind", t: "Indicaciones: una por una", d: "Revisá cada fármaco y cada tratamiento: ¿lo sigue necesitando? En el orden de siempre:",
      ck: ["Cuidados generales y hoja del día", "Estado ácido-base y electrolitos", "Respirador", "Inotrópicos y vasoactivos", "Analgosedación (primero la analgesia)", "Antibióticos: ¿día de tratamiento? ¿se puede ajustar o suspender?", "Líquidos, balance y riñón", "Nutrición y glucemia", "Profilaxis y el resto de la medicación"],
      ln: ["x:calc", "c:inf", "c:sed", "c:elec", "c:leche"] }
  ];

  function stepHtml(p, i, d, link, open) {
    var st = d[p.id] || {}, done = !!st.ok;
    var ck = (p.ck || []).map(function (c, j) {
      return '<label class="dp-ck"><input type="checkbox" data-dp="' + p.id + '" data-j="' + j + '"' + ((st.c || {})[j] ? " checked" : "") + "><span>" + esc(c) + "</span></label>";
    }).join("");
    var nota = p.nota ? '<textarea class="dp-tx" data-dpn="' + p.id + '" rows="2" placeholder="' + esc(p.nota) + '">' + esc(st.n || "") + "</textarea>" : "";
    var ln = p.ln && link ? '<div class="hl-l dp-ln">' + p.ln.map(link).join("") + "</div>" : "";
    return '<details class="card dp-s' + (done ? " dp-done" : "") + '" data-dps="' + p.id + '"' + (open ? " open" : "") + ">" +
      '<summary><span class="dp-n">' + (done ? "✓" : i + 1) + '</span><span class="dp-t"><b>' + esc(p.t) + "</b><small>" + esc(p.d) + "</small></span></summary>" +
      '<div class="dp-b">' + ck + nota + ln +
      '<button type="button" class="dp-ok" data-dpok="' + p.id + '">' + (done ? "Marcar como pendiente" : "Listo, siguiente paso") + "</button></div></details>";
  }

  function html(link) {
    var d = load(), n = PASOS.filter(function (p) { return (d[p.id] || {}).ok; }).length;
    var firstOpen = (PASOS.filter(function (p) { return !(d[p.id] || {}).ok; })[0] || {}).id;
    return '<div class="dp-hd"><div class="dp-pr"><b>' + n + " de " + PASOS.length + '</b> pasos hechos<span class="dp-bar"><i style="width:' + Math.round(100 * n / PASOS.length) + '%"></i></span></div>' +
      '<div class="dp-act"><button type="button" class="dp-bt" id="dp-copy">Copiar resumen</button><button type="button" class="dp-bt" id="dp-new">Nuevo paciente</button></div></div>' +
      (window.ARUCIP_PAI && window.ARUCIP_PAI.hoyToca() ? '<div class="sl-hoy sl-si" style="margin:0 0 10px">Hoy toca pedir <b>anticuerpos irregulares</b> a los quemados y a los trasplantados o en lista de trasplante.</div>' : "") +
      '<div class="dp-l">' + PASOS.map(function (p, i) { return stepHtml(p, i, d, link, p.id === firstOpen); }).join("") + "</div>" +
      '<p class="hint">Las notas quedan solo en este teléfono para copiarlas a la historia clínica. No escribas nombre ni datos que identifiquen al paciente.</p>';
  }

  function resumen() {
    var d = load(), L = [];
    PASOS.forEach(function (p) {
      var st = d[p.id] || {}, items = (p.ck || []).filter(function (c, j) { return (st.c || {})[j]; });
      if (!items.length && !st.n) return;
      L.push(p.t.toUpperCase());
      items.forEach(function (c) { L.push("- " + c); });
      if (st.n) L.push(st.n);
      L.push("");
    });
    return L.join("\n").trim();
  }

  function wire(root, rerender) {
    root.addEventListener("change", function (e) {
      var c = e.target.closest("[data-dp]"); if (!c) return;
      var d = load(), id = c.getAttribute("data-dp"); d[id] = d[id] || {}; d[id].c = d[id].c || {}; d[id].c[c.getAttribute("data-j")] = c.checked; save(d);
    });
    root.addEventListener("input", function (e) {
      var t = e.target.closest("[data-dpn]"); if (!t) return;
      var d = load(), id = t.getAttribute("data-dpn"); d[id] = d[id] || {}; d[id].n = t.value; save(d);
    });
    root.addEventListener("click", function (e) {
      var ok = e.target.closest("[data-dpok]");
      if (ok) {
        var d = load(), id = ok.getAttribute("data-dpok"); d[id] = d[id] || {}; d[id].ok = !d[id].ok; save(d);
        var idx = PASOS.findIndex(function (p) { return p.id === id; });
        rerender(d[id].ok && idx < PASOS.length - 1 ? PASOS[idx + 1].id : id);
        return;
      }
      if (e.target.closest("#dp-new")) {
        var nb = e.target.closest("#dp-new");
        if (nb.dataset.sure) { save({}); rerender(PASOS[0].id); }
        else { nb.dataset.sure = "1"; nb.textContent = "Tocá de nuevo para borrar"; setTimeout(function () { delete nb.dataset.sure; nb.textContent = "Nuevo paciente"; }, 3000); }
        return;
      }
      if (e.target.closest("#dp-copy")) {
        var txt = resumen() || "Todavía no hay nada marcado ni escrito.";
        var b = e.target.closest("#dp-copy");
        var done = function () { b.textContent = "Copiado ✓"; setTimeout(function () { b.textContent = "Copiar resumen"; }, 1800); };
        try { navigator.clipboard.writeText(txt).then(done, function () { window.prompt("Copiá el resumen:", txt); }); } catch (x) { window.prompt("Copiá el resumen:", txt); }
      }
    });
  }

  window.ARUCIP_DIA = { html: html, wire: wire, pasos: PASOS };
})();
