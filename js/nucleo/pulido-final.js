/* Arucip · pulido final (7/12/2026): íconos en cada opción de «Más». Solo estética. */
(function () {
  var P = {
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="m9 13 2 2 4-4"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18h.01M12 18h.01"/>',
    wave: '<path d="M8 3h8l-1 5H9z"/><path d="M12 8v3"/><path d="M5 15c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0"/><path d="M5 19c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0"/>',
    flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.6 3.2-5.6 3.7-9.3 2.4 1.4 3.6 3.5 3.8 5.3.8-.7 1.3-1.8 1.4-2.9 2.3 1.8 3.6 4.2 3.6 6.9 0 3.6-2.6 6.2-6 6.2z"/>',
    tools: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L4 17v3h3l5.3-5.3a4 4 0 0 0 5.2-5.2L15 12l-3-3z"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.4 3 7.9 7 9.5 4-1.6 7-5.1 7-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M12 8.5 13.2 11 15.5 12 13.2 13 12 15.5 10.8 13 8.5 12 10.8 11z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
    note: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 12h6M9 16h6"/>',
    dl: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M12 7v7M9.5 11.5 12 14l2.5-2.5"/><path d="M11 18.5h2"/>',
    qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',
    gift: '<path d="M4 9h16v4H4zM6 13h12v8H6z"/><path d="M12 9v12"/><path d="M12 9S10.5 4 8 5s0 4 4 4zM12 9s1.5-5 4-4 0 4-4 4z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };
  var MAP = [
    ['[data-go="fav"]', "star", "g"], ['[data-go="ck"]', "clip"], ['[data-go="calc"]', "calc"], ['[data-go="pocus"]', "wave"],
    ['[data-go="burn"]', "flame", "w"], ['[data-go="tools"]:not([data-cat])', "tools"], ['[data-cat="Autocuidado"]', "heart", "w"],
    ['[data-cat="Seguridad y Calidad"]', "shield"], ['[data-cat="IA herramientas y recursos"]', "spark", "g"],
    ['[data-go="bib"]', "flask"], ['[data-go="tips"]', "note"], ['[data-tool="inst"]', "dl"], ['[data-tool="qr"]', "qr"],
    ['[data-tool="new"]', "gift", "g"], ['[data-tool="about"]', "info"]
  ];
  function deco() {
    var m = document.getElementById("v-more");
    if (!m) return;
    MAP.forEach(function (x) {
      var a = m.querySelector(".lk" + x[0]);
      if (!a || a.querySelector(".mx-ic")) return;
      var s = document.createElement("span");
      s.className = "mx-ic" + (x[2] ? " " + x[2] : "");
      s.setAttribute("aria-hidden", "true");
      s.innerHTML = '<svg viewBox="0 0 24 24">' + P[x[1]] + "</svg>";
      a.insertBefore(s, a.firstChild);
    });
  }
  deco();
  var m = document.getElementById("v-more");
  if (m) new MutationObserver(deco).observe(m, { childList: true, subtree: true });
})();

/* Cards (pendiente 95): si hay un peso de paciente cargado y existe esa tarjeta exacta, abrir directo en ese peso.
   Si no hay tarjeta de ese peso exacto no elige otra (redondear es decisión clínica): solo lo avisa. */
(function () {
  var last = null;
  function gw() { try { return String(JSON.parse(localStorage.getItem("arucip") || "{}").gw || "").replace(",", "."); } catch (e) { return ""; } }
  function check() {
    var v = document.getElementById("v-cards"), sel = document.getElementById("cwsel");
    if (!v || v.hidden || !sel) return;
    var w = gw(), n = parseFloat(w);
    var note = document.getElementById("cw-note");
    if (!note) { note = document.createElement("p"); note.id = "cw-note"; note.className = "hint cw-note"; var cwr = v.querySelector(".cwr"); if (cwr) cwr.parentNode.insertBefore(note, cwr.nextSibling); }
    if (!(n > 0)) { if (!note.hidden) note.hidden = true; return; }
    var opt = Array.prototype.find.call(sel.options, function (o) { return parseFloat(o.value) === n; });
    if (opt) {
      if (!note.hidden) note.hidden = true;
      if (last !== w) { last = w; if (sel.value !== opt.value) { sel.value = opt.value; sel.dispatchEvent(new Event("change")); } }
    } else {
      var t = "Peso del paciente cargado: " + w + " kg. No hay tarjeta de ese peso exacto: elegí la que corresponda.";
      if (note.hidden) note.hidden = false;
      if (note.textContent !== t) note.textContent = t;
    }
  }
  new MutationObserver(function (ms) { if (ms.some(function (m) { return m.target.id !== "cw-note"; })) check(); }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["hidden"] });
})();

/* Intubación (8/12, pedido de Gonzalo: «claro y corto»): las discrepancias entre fuentes quedan plegadas,
   con un botón para verlas. El contenido es el mismo. */
(function () {
  function deco() {
    var out = document.getElementById("sr-out"); if (!out) return;
    var dk = out.closest(".dk"); if (!dk || dk.querySelector(".sr-tg")) return;
    dk.classList.add("sr-hide");
    var b = document.createElement("button"); b.type = "button"; b.className = "btn g bsm sr-tg"; b.textContent = "Ver discrepancias entre fuentes";
    b.onclick = function () { var on = dk.classList.toggle("sr-hide"); b.textContent = on ? "Ver discrepancias entre fuentes" : "Ocultar discrepancias entre fuentes"; };
    out.parentNode.insertBefore(b, out.nextSibling);
  }
  var tb = document.getElementById("v-tool");
  if (tb) new MutationObserver(deco).observe(tb, { childList: true, subtree: true });
})();

/* Emergencias en una pantalla (8/12): ABCDE como cinco botones; se abre uno por vez.
   8/12 tarde (Gonzalo: «las letras se cambian de orden, no se entiende»): las cinco letras quedan
   siempre fijas en una fila A-B-C-D-E y lo que se despliega aparece debajo, sin mover las letras. */
(function () {
  var SHORT = { A: "Vía aérea", B: "Respiración", C: "Circulación", D: "Neurológico", E: "Exposición" };
  function sync(w, bar) {
    Array.prototype.forEach.call(bar.children, function (b) {
      var d = w.querySelector(":scope > .abc-" + b.getAttribute("data-l"));
      var on = !!(d && d.open); b.classList.toggle("on", on); b.setAttribute("aria-expanded", on ? "true" : "false");
    });
  }
  function deco() {
    var w = document.querySelector("#v-triage .abc-grid"); if (!w) return;
    var bar = w.previousElementSibling && w.previousElementSibling.classList.contains("abc-bar") ? w.previousElementSibling : null;
    if (!bar) {
      bar = document.createElement("div"); bar.className = "abc-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "ABCDE");
      w.parentNode.insertBefore(bar, w); w.classList.add("abc-tb");
    }
    Array.prototype.forEach.call(w.querySelectorAll(":scope > .abc"), function (d) {
      var L = (d.className.match(/abc-([A-F])\b/) || [])[1] || "";
      if (!L || d.dataset.tb) return; d.dataset.tb = "1";
      var ic = d.querySelector(":scope > summary .abc-i");
      var b = document.createElement("button"); b.type = "button"; b.className = "abc-bt abc-" + L; b.setAttribute("data-l", L);
      b.innerHTML = (ic ? ic.outerHTML : "") + '<span class="abc-tl"><b>' + L + "</b>" + (SHORT[L] || "") + "</span>";
      b.addEventListener("click", function () {
        var open = !d.open;
        Array.prototype.forEach.call(w.querySelectorAll(":scope > .abc[open]"), function (o) { o.open = false; });
        d.open = open; sync(w, bar);
        if (open) setTimeout(function () { var r = d.getBoundingClientRect(); if (r.top > innerHeight * 0.6) d.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30);
      });
      bar.appendChild(b);
      d.addEventListener("toggle", function () {
        if (d.open) Array.prototype.forEach.call(w.querySelectorAll(":scope > .abc[open]"), function (o) { if (o !== d) o.open = false; });
        sync(w, bar);
      });
    });
    /* orden fijo A→E en la fila */
    Array.prototype.slice.call(bar.children).sort(function (a, b) { return a.getAttribute("data-l") < b.getAttribute("data-l") ? -1 : 1; }).forEach(function (b) { bar.appendChild(b); });
    sync(w, bar);
  }
  deco();
  var tb = document.getElementById("tri-body");
  if (tb) new MutationObserver(function () { var w = document.querySelector("#v-triage .abc-grid"); if (w && !w.classList.contains("abc-tb")) deco(); }).observe(tb, { childList: true });
})();

/* Portada (8/12, pedido de Gonzalo: «mejorar el destacado de Más información, no sacarlo; que quede para mostrar a inversores»):
   el botón «Más información y créditos» pasa a ser una tarjeta con lo que tiene la app y quiénes la hacen. Mismo botón, misma acción. */
(function () {
  var b = document.getElementById("cv-more");
  if (!b || b.querySelector(".cm-t")) return;
  var D = window.ARUCIP_DATA || {}, n = (D.CASES || []).length;
  var by = document.querySelector(".cover .cv-by");
  var names = by ? by.textContent.replace(/\.$/, "").split(/,\s*|\s+y\s+/) : [];
  var ini = function (s) { return s.split(/\s+/).filter(function (w) { return /^[A-ZÁÉÍÓÚÑ]/.test(w); }).map(function (w) { return w[0]; }).slice(0, 2).join(""); };
  b.classList.add("cm-card");
  b.innerHTML =
    '<span class="cm-top"><span class="cm-t"><b>Más información y créditos</b><small>Quiénes la hacen, fuentes y novedades</small></span><span class="cm-go" aria-hidden="true">›</span></span>' +
    '<span class="cm-st">' +
      (n ? '<span><b>' + n + '</b><small>motivos de ingreso con guía</small></span>' : "") +
      '<span><b>5–60 kg</b><small>Cards Garrahan por peso</small></span>' +
      '<span><b>PARO</b><small>guiado, con voz</small></span>' +
    "</span>" +
    (names.length ? '<span class="cm-by"><span class="cm-av">' + names.map(function (x) { return '<i title="' + x + '">' + ini(x) + "</i>"; }).join("") + '</span><small>' + names.join(" · ") + "</small></span>" : "");
  if (by) by.classList.add("cm-hidden");
})();

/* Vibración corta al tocar los botones críticos (8/12). Si el teléfono no vibra, no pasa nada. */
(function () {
  var SEL = "#paro, #cv-paro, #em-paro, #pv-epb, #pv-aab, #pv-aal, #pv-shk, #pv-rb button, #pv-x, #pv-mic, #cv-emer";
  document.addEventListener("click", function (e) {
    if (!e.isTrusted || !e.target.closest || !e.target.closest(SEL)) return;
    try { if (navigator.vibrate) navigator.vibrate(e.target.closest("#pv-shk") ? [20, 40, 20] : 25); } catch (x) {}
  }, true);
})();
