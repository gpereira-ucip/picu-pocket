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
        dl.innerHTML = "<b>" + sf(Math.min(0.1 * w, 10)) + " mL</b> de 1:10.000 (" + sf(Math.min(0.01 * w, 1)) + " mg)";
        dl2.innerHTML = "Amio <b>" + sf(Math.min(5 * w, 300)) + " mg</b> · Lido <b>" + sf(Math.min(w, 100)) + " mg</b>";
      } else { dl.textContent = "Cargá el peso para ver la dosis"; dl2.textContent = "Cargá el peso para ver la dosis"; }
    }
    var wi = E("pv-w"); if (wi) wi.addEventListener("input", upd);
    new MutationObserver(function () { if (!ov.hidden) upd(); }).observe(ov, { attributes: true, attributeFilter: ["hidden"] });
    upd();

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
    var nz = function (s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var vis = function (id) { var e = E(id); return e && !e.hidden && e.offsetParent !== null; };
    function show(t, ok) { bar.hidden = false; bar.innerHTML = '<i class="' + (ok ? "ok" : "") + '"></i>' + t; }
    function talk(t) {
      try {
        var s = window.speechSynthesis; if (!s) return;
        var u = new SpeechSynthesisUtterance(t); u.lang = "es-AR";
        var v = (s.getVoices() || []).filter(function (x) { return /^es/i.test(x.lang); })[0]; if (v) { u.voice = v; u.lang = v.lang; }
        quietUntil = Date.now() + 2500; s.speak(u);
      } catch (e) {}
    }
    function press(id, label, cool) {
      var el = E(id);
      if (!el || el.hidden || el.disabled) { show("Dijiste «" + label + "», pero ahora no corresponde."); return; }
      if (cool && last[id] && Date.now() - last[id] < cool) { show(label + ": ya registrado hace instantes. No se repitió."); return; }
      last[id] = Date.now(); el.click(); show(label + " ✓", true); talk(label + " registrada");
    }
    function hit(h, label) {
      var el = ov.querySelector('#pv-hit [data-h="' + h + '"]');
      if (!el) return;
      if (el.getAttribute("aria-pressed") === "true") { show(label + ": ya estaba marcado."); return; }
      el.click(); show(label + " ✓", true); talk(label);
    }
    function rh(r, label) {
      var el = ov.querySelector('#pv-rb [data-rh="' + r + '"]');
      if (!vis("pv-an") || !el || E("pv-rb").hidden) { show("Dijiste «" + label + "»: se marca en el análisis de ritmo."); return; }
      el.click(); show(label + " ✓", true); talk(label);
    }
    function act(raw) {
      var t = nz(raw).trim();
      if (!t) return;
      var m;
      if (/\b(no desfibrilable|asistolia|aesp|actividad electrica sin pulso)\b/.test(t)) return rh("ns", "No desfibrilable");
      if (/\b(desfibrilable|fibrilacion|taquicardia ventricular)\b/.test(t)) return rh("sh", "Desfibrilable");
      if (/\b(pulso presente|tiene pulso|recupero pulso|volvio el pulso|rosc|retorno de circulacion)\b/.test(t) && !/\b(no tiene|sin) pulso\b/.test(t)) return rh("rosc", "Pulso presente");
      if (/\b(descarga|descargue|descargamos|choque)\b/.test(t)) return press("pv-shk", "Descarga", 20000);
      if (/\badrenalina\b/.test(t) && !/\b(prepar|proxima|cuando)/.test(t)) return press("pv-epb", "Adrenalina", 60000);
      if (/\bamiodarona\b/.test(t)) return press("pv-aab", "Amiodarona", 60000);
      if (/\blidocaina\b/.test(t)) return press("pv-aal", "Lidocaína", 60000);
      if (/\bparches?\b/.test(t)) return hit("Parches colocados", "Parches colocados");
      if (/\b(acceso|intraosea|via venosa|via periferica)\b/.test(t)) return hit("Acceso IV/IO obtenido", "Acceso IV/IO");
      if (/\boxigeno\b/.test(t)) return hit("Oxígeno al 100%", "Oxígeno al 100 %");
      if (/\b(intubad|tubo|via aerea avanzada)/.test(t)) {
        var adv = E("pv-adv"); if (adv && adv.getAttribute("aria-pressed") !== "true") { adv.click(); show("Vía aérea avanzada ✓", true); talk("Vía aérea avanzada"); } else show("Vía aérea avanzada: ya estaba marcada.");
        return;
      }
      if ((m = t.match(/\bpeso\D{0,12}(\d+(?:[.,]\d+)?)/))) {
        var w = E("pv-w"); if (w) { w.value = m[1].replace(",", "."); w.dispatchEvent(new Event("input", { bubbles: true })); show("Peso " + m[1] + " kg ✓", true); talk("Peso " + m[1] + " kilos"); }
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
        rec.start(); show("Escuchando. Decí: adrenalina, descarga, desfibrilable, pulso presente, peso 20…", true);
      } catch (e) { show("No se pudo activar el micrófono."); }
    }
    b.addEventListener("click", function () {
      on = !on; b.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) startRec(); else { try { rec && rec.stop(); } catch (e) {} bar.hidden = true; }
    });
    new MutationObserver(function () { if (ov.hidden && on) { on = false; b.setAttribute("aria-pressed", "false"); try { rec && rec.stop(); } catch (e) {} bar.hidden = true; } }).observe(ov, { attributes: true, attributeFilter: ["hidden"] });
    window.ARUCIP_VOZ = { probar: act };
  }

  if (!init()) { var n = 0, t = setInterval(function () { if (init() || ++n > 40) clearInterval(t); }, 250); }
})();
