/* Arucip · Paro en UNA sola pantalla y órdenes por voz (pedido del 7/12/2026).
   - Pestaña «Paro»: solo lo vital (tiempo, alerta, metrónomo, fase, próximo análisis, ritmo, adrenalina,
     antiarrítmicos, peso e hitos), sin desplazarse. Todo lo demás (guía del ciclo, H y T, ritmos dibujados,
     bradicardia, posparo, debriefing, informe, registro, frecuencia) pasa a «Más información».
   - Órdenes por voz: con el micrófono activo, decir «adrenalina», «amiodarona», «descarga», «desfibrilable»,
     «pulso presente», «parches», «acceso», «intubado», «peso 20», «tiempo» o «resumen» toca el botón que corresponde.
   No cambia dosis ni lógica del paro: solo reacomoda la pantalla y aprieta los mismos botones. */
(function () {
  function init() {
    var ov = document.getElementById("paro-ov");
    var pv = ov && ov.querySelector(".pv");
    var info = document.getElementById("pv-info");
    if (!pv || !info || pv.classList.contains("pv-1s")) return !!pv;
    var E = function (id) { return document.getElementById(id); };
    var box = function (id) { var e = E(id); return e && e.closest(".pv-box"); };
    pv.classList.add("pv-1s");

    /* 1. Próximo análisis dentro de la fila del metrónomo */
    var cyb = box("pv-cy"), met = pv.querySelector(".pv-met");
    if (cyb && met) { cyb.classList.add("pv-cyc"); met.appendChild(cyb); }

    /* 2. Adrenalina y antiarrítmicos lado a lado */
    var epi = box("pv-epb"), aa = box("pv-aab"), act = document.createElement("div");
    act.className = "pv-act";
    if (epi && aa) { epi.parentNode.insertBefore(act, epi); act.appendChild(epi); act.appendChild(aa); }
    var dl = document.createElement("p"); dl.className = "pv-dl"; dl.id = "pv1-epd"; if (epi) epi.insertBefore(dl, E("pv-epb"));
    var dl2 = document.createElement("p"); dl2.className = "pv-dl"; dl2.id = "pv1-aad"; if (aa) aa.insertBefore(dl2, E("pv-aab"));

    /* 3. Peso arriba de los hitos, compacto */
    var wb = box("pv-w"), hb = box("pv-hit");
    if (wb) wb.classList.add("pv-wb");
    if (hb) hb.classList.add("pv-hb");
    if (wb && hb) hb.parentNode.insertBefore(wb, hb);

    /* 4. Lo no vital pasa a «Más información» (mismos elementos, mismos botones) */
    var sec = document.createElement("div"); sec.className = "pv-mv";
    sec.innerHTML = '<h3 class="pv-mvh">Durante el paro</h3>';
    var dos = E("pv-dos"), cpd = E("pv-cpd");
    var dbox = document.createElement("div"); dbox.className = "pv-box"; dbox.innerHTML = '<div class="pv-sec">Dosis para el peso cargado</div>';
    if (dos) dbox.appendChild(dos); if (cpd) dbox.appendChild(cpd);
    [E("pv-cgb"), pv.querySelector(".pv-rate"), dbox].forEach(function (n) { if (n) sec.appendChild(n); });
    Array.prototype.slice.call(pv.children).forEach(function (n) {
      if (n.tagName === "DETAILS") sec.appendChild(n);
    });
    var nt = pv.querySelector(":scope > .pv-nt"); if (nt) sec.appendChild(nt);
    info.insertBefore(sec, info.firstChild);
    /* «Ver cómo se ve cada ritmo» ahora abre la pestaña de información */
    var rth = E("pv-rth");
    if (rth) rth.addEventListener("click", function () { var t = E("pv-tab2"); if (t) t.click(); setTimeout(function () { var d = E("pv-rt"); if (d) { d.open = true; d.scrollIntoView({ block: "start" }); } }, 30); }, true);

    /* 5. Dosis cortas debajo de cada botón (mismas fórmulas y topes que el modo PARO) */
    var sf = function (v) { return isFinite(v) ? parseFloat(v.toPrecision(3)).toString().replace(".", ",") : "–"; };
    function upd() {
      var w = parseFloat((E("pv-w") || {}).value);
      if (w > 0) {
        dl.innerHTML = "<b>" + sf(Math.min(0.1 * w, 10)) + " mL</b> de 1:10.000 (" + sf(Math.min(0.01 * w, 1)) + " mg)" +
          '<span class="pv-prep">Cómo preparar 1:10.000: 1 mL de ampolla (1 mg/mL) + 9 mL de SF = 0,1 mg/mL</span>';
        var an = parseInt(((E("pv-aa") || {}).textContent || "").match(/(\d+)\s*amio/) ? RegExp.$1 : "0", 10) || 0;
        /* AHA 2025: amiodarona 5 mg/kg, máx 300 mg la 1.ª y 150 mg las siguientes, hasta 3 dosis. */
        dl2.innerHTML = (an >= 3 ? "Amio: <b>ya 3 dosis</b>" : "Amio " + (an ? (an + 1) + ".ª " : "") + "<b>" + sf(Math.min(5 * w, an ? 150 : 300)) + " mg</b>") + " · Lido <b>" + sf(Math.min(w, 100)) + " mg</b>";
      } else { dl.innerHTML = 'Cargá el peso para ver la dosis<span class="pv-prep">Cómo preparar 1:10.000: 1 mL de ampolla (1 mg/mL) + 9 mL de SF = 0,1 mg/mL</span>'; dl2.textContent = "Cargá el peso para ver la dosis"; }
    }
    var wi = E("pv-w"); if (wi) wi.addEventListener("input", upd);
    var aac = E("pv-aa"); if (aac) new MutationObserver(upd).observe(aac, { childList: true, characterData: true, subtree: true });
    new MutationObserver(function () { if (!ov.hidden) upd(); }).observe(ov, { attributes: true, attributeFilter: ["hidden"] });
    upd();

    /* AHA 2025 (algoritmo PALS de paro): amiodarona o lidocaína solo en FV/TVsp, después de la 3.ª descarga.
       Hasta que haya un ritmo desfibrilable o una descarga, el recuadro no se muestra y la adrenalina ocupa todo el ancho. */
    var logEl = E("pv-log");
    function aaVis() {
      var t = logEl ? logEl.textContent : "";
      var sh = (t.match(/Descarga n\.º/g) || []).length, des = /Ritmo desfibrilable|Descarga n\.º|Amiodarona n\.º|Lidocaína n\.º/.test(t);
      act.classList.toggle("pv-noaa", !des);
      var h = E("pv1-aah");
      if (!h && aa) { h = document.createElement("p"); h.id = "pv1-aah"; h.className = "pv-dl pv-aah"; aa.insertBefore(h, dl2); }
      if (h) h.textContent = sh < 3 ? "AHA: después de la 3.ª descarga (van " + sh + ")" : "FV/TVsp refractaria: indicado ahora";
    }
    if (logEl) new MutationObserver(aaVis).observe(logEl, { childList: true });
    aaVis();
    voz(ov, E);
    return true;
  }

  /* ---------- Órdenes por voz ---------- */
  function voz(ov, E) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var top = ov.querySelector(".pv-tb");
    if (!top) return;
    var b = document.createElement("button");
    b.type = "button"; b.id = "pv-mic"; b.className = "pv-mic"; b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Voz</span>';
    b.title = "Órdenes por voz";
    top.insertBefore(b, top.firstChild);
    var bar = document.createElement("div"); bar.id = "pv-vc"; bar.className = "pv-vc"; bar.hidden = true; bar.setAttribute("aria-live", "polite");
    var tabs = ov.querySelector(".pv-tabs"); tabs.parentNode.insertBefore(bar, tabs.nextSibling);

    var rec = null, on = false, quietUntil = 0, last = {};
    /* El tiempo de espera entre dosis cuenta también los toques con el dedo, no solo la voz. */
    ["pv-epb", "pv-aab", "pv-aal", "pv-shk"].forEach(function (id) { var el = E(id); if (el) el.addEventListener("click", function (ev) { if (ev.isTrusted) last[id] = Date.now(); }); });
    var nz = function (s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var vis = function (id) { var e = E(id); return e && !e.hidden && e.offsetParent !== null; };
    function show(t, ok) { bar.hidden = false; bar.innerHTML = '<i class="' + (ok ? "ok" : "") + '"></i>' + t; }
    function talk(t) {
      try {
        var s = window.speechSynthesis; if (!s) return;
        var u = new SpeechSynthesisUtterance(t); u.lang = "es-AR";
        /* 9/12 (Gonzalo): la misma voz que la guía del paro («Inicio de RCP»), no otra */
        var v = (window.ARUCIP_PICKVOICE && window.ARUCIP_PICKVOICE()) || (s.getVoices() || []).filter(function (x) { return /^es/i.test(x.lang); })[0]; if (v) { u.voice = v; u.lang = v.lang; }
        quietUntil = Date.now() + 2500; s.speak(u);
      } catch (e) {}
    }
    var P = function () { return window.ARUCIP_PLOG; };
    var addLog = function (t) { var p = P(); if (p && p.add) p.add(t); };
    var nf = function (v) { return String(parseFloat(v.toPrecision(3))).replace(".", ","); };
    var W = function () { var w = parseFloat((E("pv-w") || {}).value); return w > 0 ? w : 0; };
    var cnt = function (re) { var l = E("pv-log"); return l ? (l.textContent.match(re) || []).length : 0; };
    /* Lo que la app dice de cada dosis (mismas fórmulas y topes que el PARO; AHA 2025). */
    function doseSay(id) {
      var w = W(); if (!w) return "Sin peso cargado: decí, por ejemplo, el paciente pesa 20 kilos.";
      if (id === "pv-epb") return "Adrenalina " + nf(Math.min(0.1 * w, 10)) + " mililitros de uno en diez mil, " + nf(Math.min(0.01 * w, 1)) + " miligramos.";
      if (id === "pv-aab") { var n = cnt(/Amiodarona n\.º/g); return "Amiodarona " + nf(Math.min(5 * w, n ? 150 : 300)) + " miligramos."; }
      if (id === "pv-aal") return "Lidocaína " + nf(Math.min(w, 100)) + " miligramos.";
      if (id === "pv-shk") { var s = cnt(/Descarga n\.º/g); return "Descarga " + nf(Math.min((s ? 4 : 2) * w, 200)) + " joules."; }
      return "";
    }
    function press(id, label, cool, raw) {
      var el = E(id);
      if (!el || el.hidden || el.disabled || el.offsetParent === null) { show("Dijiste «" + label + "», pero ahora no corresponde."); return; }
      if (cool && last[id] && Date.now() - last[id] < cool) { show(label + ": ya registrado hace instantes. No se repitió."); talk(label + " ya estaba registrada. No la repetí."); return; }
      var say = doseSay(id);
      addLog("Por voz: «" + (raw || label).trim() + "»");
      last[id] = Date.now(); el.click(); show(label + " ✓ " + say, true); talk(label + " registrada. " + say);
    }
    function hit(h, label) {
      var el = ov.querySelector('#pv-hit [data-h="' + h + '"]');
      if (!el) return;
      if (el.getAttribute("aria-pressed") === "true") { show(label + ": ya estaba marcado."); return; }
      addLog("Por voz: " + label); el.click(); show(label + " ✓", true); talk(label + " registrado");
    }
    function rh(r, label) {
      var el = ov.querySelector('#pv-rb [data-rh="' + r + '"]');
      if (!vis("pv-an") || !el || E("pv-rb").hidden) { show("Dijiste «" + label + "»: se marca en el análisis de ritmo."); return; }
      addLog("Por voz: ritmo " + label.toLowerCase()); el.click(); show(label + " ✓", true); talk(label);
    }
    function act(raw) {
      var t = nz(raw).trim();
      if (!t) return;
      var m;
      /* 9/12 (Gonzalo): decir el ritmo a los 2 minutos y que siga solo, sin tocar. Variantes de cómo lo transcribe el teléfono. */
      t = t.replace(/\bdefibrilable/g, "desfibrilable").replace(/\bdesfibrilables\b/g, "desfibrilable").replace(/\ba e s p\b/g, "aesp").replace(/\ba\. ?e\. ?s\. ?p\.?/g, "aesp");
      if (/\b(no (es )?desfibrilable|desfibrilable no|no (es )?chocable|no se choca|no se descarga|no descargable|asistolia|asistole|aesp|actividad electrica( sin pulso)?|disociacion electromecanica|linea isoelectrica|plano|ritmo no desfibrilable)\b/.test(t)) return rh("ns", "No desfibrilable");
      if (/\b(desfibrilable|chocable|fibrilacion|fibrila|fv|taquicardia ventricular|tv sin pulso|tvsp)\b/.test(t)) return rh("sh", "Desfibrilable");
      /* «Seguimos / continuamos compresiones» durante el análisis, sin decir el ritmo: pedirlo */
      if (vis("pv-an") && !E("pv-rb").hidden && /\b(seguimos|continuamos|continuar|seguir|reanudar|reanudamos|compresiones|masaje)\b/.test(t)) { show("¿Qué ritmo? Decí «no desfibrilable», «desfibrilable» o «tiene pulso».", true); talk("¿Qué ritmo? No desfibrilable, desfibrilable o tiene pulso."); return; }
      if (/\b(pulso presente|tiene pulso|hay pulso|con pulso|recupero pulso|volvio el pulso|rosc|retorno de circulacion)\b/.test(t) && !/\b(no tiene|sin) pulso\b/.test(t)) return rh("rosc", "Pulso presente");
      /* Preguntas: decir la dosis sin registrar nada */
      if (/\b(dosis|cuanto|cuanta|cuantos|cuantas)\b/.test(t)) {
        var q = /amio/.test(t) ? "pv-aab" : /lido|xiloca/.test(t) ? "pv-aal" : /descarga|joule|choque|energia/.test(t) ? "pv-shk" : /adrena|epinef|epi\b/.test(t) ? "pv-epb" : "";
        if (/\b(tiempo|llevamos)\b/.test(t) && !q) { /* sigue abajo */ }
        else { var ds = q ? doseSay(q) : "Decí de qué: adrenalina, amiodarona, lidocaína o descarga."; show(ds, true); talk(ds); return; }
      }
      if (/\b(descarga|descargue|descargamos|descargado|choque|chocamos|desfibrile|desfibrilamos|desfibrilado)\b/.test(t)) return press("pv-shk", "Descarga", 20000, raw);
      if (/\b(adrenalina|epinefrina|adrena|epi)\b/.test(t) && !/\b(prepar|proxima|cuando)/.test(t)) return press("pv-epb", "Adrenalina", 60000, raw);
      if (/\b(amiodarona|amio|atlansil)\b/.test(t)) return press("pv-aab", "Amiodarona", 60000, raw);
      if (/\b(lidocaina|lido|xilocaina)\b/.test(t)) return press("pv-aal", "Lidocaína", 60000, raw);
      if (/\bparches?\b/.test(t)) return hit("Parches colocados", "Parches colocados");
      if (/\b(acceso|intraosea|io|via venosa|via periferica|vena|canalizado|canalizamos)\b/.test(t)) return hit("Acceso IV/IO obtenido", "Acceso IV/IO");
      if (/\boxigeno\b/.test(t)) return hit("Oxígeno al 100%", "Oxígeno al 100 %");
      if (/\b(capnografia|capnografo|capno|etco2|et co2|co2 espirado|dioxido de carbono espirado)\b/.test(t)) return hit("Capnografía colocada", "Capnografía");
      if (/\b(solo|un solo|un) reanimador\b|\btreinta (a|y|por) dos\b|\b30 (a |y )?2\b/.test(t)) { var r3 = E("pv-r30"); if (r3 && r3.getAttribute("aria-pressed") !== "true") { addLog("Por voz: «" + raw.trim() + "»"); r3.click(); show("Un solo reanimador ✓ 30:2", true); talk("Un solo reanimador. Treinta a dos."); } else show("Un solo reanimador: ya estaba marcado."); return; }
      if (/\b(intubad\w*|intubamos|intube\w*|tubo|via aerea (avanzada|invadida|asegurada|definitiva)|invadido|invadida|mascara laringea|supraglotic\w*|ventilacion asincronica|igel|i gel)\b/.test(t)) {
        var adv = E("pv-adv"); if (adv && adv.getAttribute("aria-pressed") !== "true") { addLog("Por voz: «" + raw.trim() + "»"); adv.click(); show("Vía aérea avanzada ✓ Compresiones continuas, una ventilación cada 2 a 3 segundos.", true); talk("Vía aérea avanzada registrada. Compresiones continuas y una ventilación cada 2 a 3 segundos."); } else show("Vía aérea avanzada: ya estaba marcada.");
        return;
      }
      if ((m = t.match(/\b(?:peso|pesa|pesaria)\D{0,15}(\d+(?:[.,]\d+)?)/) || t.match(/\b(\d+(?:[.,]\d+)?)\s*(?:kilos|kilogramos|kg)\b/))) {
        var w = E("pv-w"), kg = m[1].replace(",", ".");
        if (w && parseFloat(kg) > 0 && parseFloat(kg) <= 150) {
          w.value = kg; w.dispatchEvent(new Event("input", { bubbles: true }));
          addLog("Peso cargado por voz: " + kg.replace(".", ",") + " kg");
          var ep = doseSay("pv-epb"); show("Peso " + kg.replace(".", ",") + " kg ✓ " + ep, true); talk("Peso " + kg.replace(".", ",") + " kilos registrado. " + ep);
        }
        return;
      }
      if (/\b(tiempo|cuanto llevamos)\b/.test(t)) { var tt = (E("pv-t") || {}).textContent || ""; var p = tt.split(":"); talk("Llevamos " + (+p[0]) + " minutos y " + (+p[1]) + " segundos"); show("Tiempo de RCP: " + tt, true); return; }
      if (/\bresumen\b/.test(t)) { var sm = E("pv-sum"); if (sm) sm.click(); show("Resumen en voz alta ✓", true); return; }
      show("Escuché «" + raw.trim() + "»: no es una orden.");
    }
    function startRec() {
      if (!SR) { show("Este navegador no reconoce la voz. Probá con Chrome (Android) o Safari (iPhone)."); b.setAttribute("aria-pressed", "false"); return; }
      try {
        rec = new SR(); rec.lang = "es-AR"; rec.continuous = true; rec.interimResults = false; rec.maxAlternatives = 1;
        rec.onresult = function (ev) {
          for (var i = ev.resultIndex; i < ev.results.length; i++) {
            if (!ev.results[i].isFinal) continue;
            var speaking = window.speechSynthesis && window.speechSynthesis.speaking;
            if (speaking || Date.now() < quietUntil) continue; /* no escuchar a la propia app */
            act(ev.results[i][0].transcript);
          }
        };
        rec.onerror = function (e) {
          if (e.error === "not-allowed" || e.error === "service-not-allowed") { on = false; b.setAttribute("aria-pressed", "false"); show("Sin permiso para el micrófono. Habilitalo en el navegador."); }
          else if (e.error === "network") show("El reconocimiento de voz necesita conexión en este teléfono.");
        };
        rec.onend = function () { if (on && !ov.hidden) { try { rec.start(); } catch (x) {} } };
        rec.start(); show("🎙 Te escucho: «adrenalina», «descarga», «peso 20»… (se apaga en Más información)", true);
      } catch (e) { show("No se pudo activar el micrófono."); }
    }
    b.addEventListener("click", function () {
      on = !on; b.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) startRec(); else { try { rec && rec.stop(); } catch (e) {} bar.hidden = true; }
    });
    /* 8/12 (Gonzalo): la voz se activa sola al abrir el PARO, con aviso. Se puede apagar en «Más información». */
    var KEY = "arucip-voz-off";
    var isOff = function () { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } };
    var info = E("pv-info");
    if (info && !E("pv-vopt")) {
      var op = document.createElement("div"); op.className = "pv-box pv-vopt"; op.id = "pv-vopt";
      op.innerHTML = '<label class="pv-vsw"><input type="checkbox" id="pv-vchk"' + (isOff() ? "" : " checked") + '><span><b>Escuchar mi voz al abrir el PARO</b><small>La app escucha órdenes como «adrenalina», «descarga» o «peso 20» y las registra. Destildalo si no querés que use el micrófono; el botón «Voz» lo vuelve a activar cuando quieras.</small></span></label>';
      info.appendChild(op);
      op.querySelector("input").addEventListener("change", function (e) {
        try { if (e.target.checked) localStorage.removeItem(KEY); else localStorage.setItem(KEY, "1"); } catch (x) {}
        if (!e.target.checked && on) { on = false; b.setAttribute("aria-pressed", "false"); try { rec && rec.stop(); } catch (x) {} bar.hidden = true; }
        if (e.target.checked && !on && SR) { on = true; b.setAttribute("aria-pressed", "true"); startRec(); }
      });
    }
    /* Al abrir el análisis de ritmo: aviso visible y hablado de que se puede decir el ritmo */
    var an = E("pv-an");
    if (an && !E("pv-anv")) {
      var hv = document.createElement("p"); hv.id = "pv-anv"; hv.className = "pv-anv";
      hv.innerHTML = "🎙 Decí el ritmo o tocalo: <b>«no desfibrilable»</b>, <b>«desfibrilable»</b> o <b>«tiene pulso»</b>. Con «no desfibrilable» la RCP sigue sola.";
      var rb = E("pv-rb"); if (rb) rb.parentNode.insertBefore(hv, rb);
      var anWas = an.hidden;
      new MutationObserver(function () {
        if (anWas && !an.hidden && on) setTimeout(function () { if (!an.hidden) talk("Decí el ritmo."); }, 2200);
        anWas = an.hidden; hv.hidden = !on || E("pv-rb").hidden;
      }).observe(an, { attributes: true, attributeFilter: ["hidden"] });
      new MutationObserver(function () { hv.hidden = !on || E("pv-rb").hidden; }).observe(E("pv-rb"), { attributes: true, attributeFilter: ["hidden"] });
    }
    var wasHidden = ov.hidden;
    new MutationObserver(function () {
      if (ov.hidden && on) { on = false; b.setAttribute("aria-pressed", "false"); try { rec && rec.stop(); } catch (e) {} bar.hidden = true; }
      if (wasHidden && !ov.hidden && !on && SR && !isOff()) { on = true; b.setAttribute("aria-pressed", "true"); startRec(); }
      wasHidden = ov.hidden;
    }).observe(ov, { attributes: true, attributeFilter: ["hidden"] });
    if (!ov.hidden && !on && SR && !isOff()) { on = true; b.setAttribute("aria-pressed", "true"); startRec(); }
    window.ARUCIP_VOZ = { probar: act };
  }

  if (!init()) { var n = 0, t = setInterval(function () { if (init() || ++n > 40) clearInterval(t); }, 250); }
})();

/* Debriefing al terminar el paro (8/12/2026). Al tocar «Terminar», si hubo registro, se abre una hoja con el resumen
   (duración, adrenalinas, descargas, antiarrítmicos, retorno de circulación) y la guía de debriefing del equipo
   que ya estaba en «Más información» (AHA: debriefing breve después de cada paro). */
(function () {
  function sheet() {
    var P = window.ARUCIP_PLOG; if (!P) return;
    var rec = P.load(); if (!rec || !rec.log || rec.log.length < 2) return;
    var m = P.sum(rec), L = rec.log, dur = L.length ? P.mmss(L[L.length - 1][0]) : "00:00";
    var db = document.getElementById("pv-db");
    var items = db ? Array.prototype.map.call(db.querySelectorAll("li"), function (li) { return li.innerHTML; }) : [];
    var old = document.getElementById("dbf"); if (old) old.remove();
    var d = document.createElement("div"); d.id = "dbf"; d.className = "dbf"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Debriefing del equipo");
    var chip = function (v, l) { return "<span><b>" + v + "</b><small>" + l + "</small></span>"; };
    d.innerHTML = '<div class="dbf-c"><div class="dbf-h"><div><small>Paro terminado</small><b>Debriefing del equipo</b></div><button type="button" class="dbf-x" aria-label="Cerrar">✕</button></div>' +
      '<div class="dbf-s">' + chip(dur, "duración") + chip(m.epi, "adrenalina") + chip(m.sh, "descargas") + chip(m.am + m.li, "antiarrítmico") + chip(m.rosc ? "Sí" : "No", "retorno de circulación") + "</div>" +
      '<div class="dbf-rh"><b>Registro del paro</b><button type="button" class="dbf-sp">▶ Escuchar</button></div>' +
      '<p class="dbf-p">Tildá cada evento que el equipo reconfirma. Lo dicho por voz está marcado.</p>' +
      '<ol class="dbf-ev">' + L.map(function (x, i) {
        var tx = String(x[1]).replace(/<[^>]+>/g, ""), v = /^Por voz/.test(tx);
        return '<li class="' + (v ? "v" : "") + '"><label><input type="checkbox"><span><b>' + P.mmss(x[0]) + "</b> " + tx + "</span></label></li>";
      }).join("") + "</ol>" +
      '<div class="dbf-rh"><b>Debriefing del equipo</b></div>' +
      '<p class="dbf-p">Hacelo cuando el paciente esté estable: 5 a 10 minutos, sin buscar culpables.</p>' +
      '<ul class="dbf-l">' + items.map(function (t) { return '<li><label><input type="checkbox"><span>' + t + "</span></label></li>"; }).join("") + "</ul>" +
      '<div class="dbf-b"><button type="button" class="dbf-cp">Copiar registro</button><button type="button" class="dbf-ok">Listo</button></div></div>';
    document.body.appendChild(d);
    var close = function () { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (x) {} d.remove(); };
    d.querySelector(".dbf-x").onclick = close; d.querySelector(".dbf-ok").onclick = close;
    d.addEventListener("click", function (e) { if (e.target === d) close(); });
    var spk = d.querySelector(".dbf-sp");
    spk.onclick = function () {
      var S = window.speechSynthesis; if (!S) { spk.textContent = "Sin voz en este teléfono"; return; }
      if (S.speaking) { S.cancel(); spk.textContent = "▶ Escuchar"; return; }
      var txt = "Duración " + dur.replace(":", " minutos ") + " segundos. " + L.map(function (x) { var mm = P.mmss(x[0]).split(":"); return "Minuto " + (+mm[0]) + ": " + String(x[1]).replace(/<[^>]+>/g, "").replace(/n\.º/g, "número") + "."; }).join(" ");
      var u = new SpeechSynthesisUtterance(txt); u.lang = "es-AR";
      var vv = (window.ARUCIP_PICKVOICE && window.ARUCIP_PICKVOICE()) || (S.getVoices() || []).filter(function (x) { return /^es/i.test(x.lang); })[0]; if (vv) { u.voice = vv; u.lang = vv.lang; }
      u.onend = function () { spk.textContent = "▶ Escuchar"; };
      S.speak(u); spk.textContent = "■ Detener";
    };
    d.querySelector(".dbf-cp").onclick = function (e) {
      var b = e.currentTarget, t = P.text(rec);
      var ok = function () { b.textContent = "Copiado ✓"; setTimeout(function () { b.textContent = "Copiar registro"; }, 2000); };
      try { navigator.clipboard.writeText(t).then(ok, function () { b.textContent = "No se pudo copiar"; }); } catch (x) { b.textContent = "No se pudo copiar"; }
    };
  }
  function hook() {
    var x = document.getElementById("pv-x"), ov = document.getElementById("paro-ov");
    if (!x || !ov || x.dataset.dbf) return !!x;
    x.dataset.dbf = "1";
    /* Solo cuando se cierra con «Terminar» (no al minimizar): se mira que el overlay se haya ocultado justo después. */
    x.addEventListener("click", function () { setTimeout(function () { if (ov.hidden) sheet(); }, 60); });
    return true;
  }
  if (!hook()) { var n = 0, t = setInterval(function () { if (hook() || ++n > 40) clearInterval(t); }, 250); }
  window.ARUCIP_DEBRIEF = { open: sheet };
})();
