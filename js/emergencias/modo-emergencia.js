/* Arucip · Modo emergencia (pedido de Gonzalo del 7/12/2026).
   Dos formas de usar la app desde la portada:
   - «Modo emergencia»: una sola pantalla con lo esencial para las primeras horas de un paciente crítico,
     sin barra de abajo ni distractores. Todo lo que abre es contenido que la app ya tenía.
   - «Modo completo»: la app de siempre, con toda la información desarrollada.
   La selección de herramientas es de diseño (qué mostrar primero); no agrega contenido clínico. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var IC = {
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M8 11h2l1-2 2 4 1-2h2"/>',
    card: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    vital: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    tube: '<path d="M7 3v8a5 5 0 0 0 10 0V3"/><path d="M12 16v5M9 21h6"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    slow: '<path d="M3 12h5l1.5-4 3 8 1.5-4H21"/><path d="M17 5l3 3-3 3"/>',
    fast: '<path d="M2 12h3l1-3 2 6 1-3h2l1-3 2 6 1-3h2l1-3 2 6 1-3h1"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    lung: '<path d="M12 4v8M12 12c-2 0-3-2-5-2-2 0-3 3-3 6 0 2 1 4 3 4 3 0 5-2 5-5M12 12c2 0 3-2 5-2 2 0 3 3 3 6 0 2-1 4-3 4-3 0-5-2-5-5"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    sugar: '<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 12h6M12 9v6"/>',
    flame: '<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z"/>',
    check: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 12l2 2 4-4"/>',
    shock: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'
  };
  /* [título, subtítulo, ícono, tipo, destino] · tipo: tool | go | case */
  var TILES = [
    ["Cards", "Medicación por peso", "card", "go", "cards"],
    ["Signos vitales", "Normales por edad", "vital", "tool", "pals"],
    ["Intubación", "Secuencia rápida", "tube", "tool", "sri"],
    ["Shock", "Reconocer y tipo", "shock", "tool", "recshock"],
    ["Shock séptico", "Al recibirlo", "drop", "case", "shs"],
    ["Bradicardia", "Con pulso", "slow", "tool", "bradi"],
    ["Taquicardia", "Con pulso", "fast", "tool", "taqui"],
    ["Quemado", "Recepción ABCDEF", "flame", "case", "que"],
    ["Status", "Epiléptico", "brain", "tool", "stat"],
    ["Anafilaxia", "Paso a paso", "alert", "tool", "anaf"],
    ["Cuerpo extraño", "Vía aérea", "lung", "tool", "cuerpo"],
    ["Intoxicaciones", "Antídotos", "flask", "tool", "tox"],
    ["Glasgow", "Por edad", "eye", "tool", "gcs"],
    ["Checklists", "Intubar, trasladar…", "check", "cklist", ""],
    ["Hipoglucemia", "Grave", "sugar", "case", "hip"]
  ];
  var svg = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[k] + "</svg>"; };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };

  function gw() { try { return String(JSON.parse(localStorage.getItem("arucip") || "{}").gw || ""); } catch (e) { return ""; } }
  function setW(v) {
    var g = document.getElementById("gw");
    if (g) { g.value = v; g.dataset.wt = "1"; g.dispatchEvent(new Event("input", { bubbles: true })); }
    else { try { var s = JSON.parse(localStorage.getItem("arucip") || "{}"); s.gw = v; localStorage.setItem("arucip", JSON.stringify(s)); } catch (e) {} }
  }

  var wOk = false; /* peso confirmado en esta entrada al modo emergencia */
  function wCard() {
    var w = gw(), has = wOk && parseFloat(w) > 0;
    return '<div class="em-wc' + (has ? " em-wc-ok" : " em-wc-need") + '" id="em-wc">' +
      '<label class="em-w"><span id="em-wl">' + (has ? "Peso del paciente" : "Anotá el peso del paciente") + '</span><input id="em-w" type="number" inputmode="decimal" step="any" min="0" placeholder="—" value="' + (has ? esc(w) : "") + '"><em>kg</em></label>' +
      (!has && parseFloat(w) > 0 ? '<button type="button" class="em-wprev" id="em-wprev">¿Es el mismo paciente? Usar ' + esc(String(w).replace(".", ",")) + " kg</button>" : "") +
      '<details class="em-dz" id="em-dz"' + (has ? "" : " hidden") + '><summary><b>Ver las dosis de paro para este peso</b></summary><div class="em-dzb" id="em-dzb"></div><p class="hint">Mismas dosis que el PARO (AHA 2025). Verificá siempre con la guía.</p></details></div>';
  }
  function refreshW() {
    var c = document.getElementById("em-wc"); if (!c) return;
    var w = gw(), has = wOk && parseFloat(w) > 0;
    c.className = "em-wc" + (has ? " em-wc-ok" : " em-wc-need");
    var l = document.getElementById("em-wl"); if (l) l.textContent = has ? "Peso del paciente" : "Anotá el peso del paciente";
    var d = document.getElementById("em-dz"); if (d) d.hidden = !has;
    var pv = document.getElementById("em-wprev"); if (pv && has) pv.remove();
  }
  function render() {
    var v = document.getElementById("v-emer");
    if (!v) return;
    v.innerHTML =
      '<div class="em-hd"><h2>Modo emergencia</h2></div>' +
      '<button type="button" class="em-paro" id="em-paro"><span class="em-pi">' + svg("heart") + '</span><span><b>PARO · RCP</b><small>Metrónomo, ritmo, adrenalina y descargas</small></span></button>' +
      /* 11/12 (Gonzalo): una sola tarjeta de peso. Al entrar pide «Anotá el peso del paciente»; anotado, dice
         «Peso del paciente» y ahí mismo se abren las dosis de paro. Ya no hay dos barras que repiten el peso. */
      wCard() +
      '<div class="em-g">' + TILES.map(function (t) {
        var attr = t[3] === "cklist" ? 'data-em-ck="1"' : t[3] === "tool" ? 'data-tool="' + t[4] + '"' : t[3] === "go" ? 'data-em-go="' + t[4] + '"' : 'data-em-case="' + t[4] + '"';
        return '<a href="#" class="em-t" ' + attr + '><span class="em-i">' + svg(t[2]) + '</span><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + "</small></a>";
      }).join("") + "</div>" +
      '<p class="hint em-ft">⚕ Pendiente de revisión médica · el peso se usa en toda la app.</p>';
  }

  /* Botón «Checklists» (8/12, pedido de Gonzalo): elegir entre los checklists importantes de la app. */
  var CKS = [["intub", "Intubación", "tube"], ["tras", "Traslado", "card"], ["vasc", "Acceso vascular", "drop"], ["extub", "Extubación", "lung"],
    ["pleur", "Tubo de avenamiento pleural", "lung"], ["tr65", "Traslado UCI 65 (quemados)", "flame"], ["ipass", "Pase de guardia (I-PASS)", "check"]];
  function ckSheet() {
    var o = document.getElementById("em-cks");
    if (!o) { o = document.createElement("div"); o.id = "em-cks"; o.className = "em-cks"; document.body.appendChild(o); }
    o.innerHTML = '<div class="em-ckb" role="dialog" aria-label="Checklists"><div class="em-ckh"><b>Checklists</b><button type="button" class="em-ckx" aria-label="Cerrar">✕</button></div>' +
      CKS.map(function (c) { return '<a href="#" class="em-ckr" data-go="ck" data-open="d-' + c[0] + '"><span class="em-i">' + svg(c[2]) + "</span><b>" + esc(c[1]) + "</b></a>"; }).join("") +
      '<a href="#" class="em-ckr em-cka" data-go="ck"><b>Ver todos los checklists</b></a></div>';
    o.hidden = false;
  }

  /* Dosis de paro por peso: usa el mismo cálculo del PARO (se le pasa el peso y se copia su tabla de dosis). */
  function dz() {
    var b = document.getElementById("em-dzb"), sm = null, pw = document.getElementById("pv-w"), src = document.getElementById("pv-dos");
    if (!b || !pw || !src) return;
    var w = gw();
    if (!(parseFloat(w) > 0)) { b.innerHTML = '<p class="hint">Cargá el peso arriba para ver adrenalina, descargas, antiarrítmicos y más.</p>'; if (sm) sm.textContent = "Cargá el peso"; return; }
    if (pw.value !== w) { pw.value = w; pw.dispatchEvent(new Event("input", { bubbles: true })); }
    b.innerHTML = src.innerHTML; if (sm) sm.textContent = String(w).replace(".", ",") + " kg";
  }
  /* 11/12 (Gonzalo): la barra «Emergencia / Modo completo» solo en la pantalla principal del modo emergencia.
     Dentro de una herramienta no ocupa lugar: con «‹ Volver» se regresa a la pantalla principal y ahí se cambia de modo. */
  function updHome() { var v = document.getElementById("v-emer"); document.body.classList.toggle("em-home", !!(v && !v.hidden)); }
  new MutationObserver(function (m) { for (var i = 0; i < m.length; i++) if (m[i].target.classList && m[i].target.classList.contains("view")) { updHome(); return; } })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["hidden"], subtree: true });
  function enter() {
    document.body.classList.add("emer");
    wOk = false; render(); setTimeout(dz, 30); setTimeout(updHome, 0);
    if (window.ARUCIP_GO) window.ARUCIP_GO("emer");
    try { sessionStorage.setItem("arucip-modo", "emer"); } catch (e) {}
  }
  function exit() {
    document.body.classList.remove("emer");
    try { sessionStorage.removeItem("arucip-modo"); } catch (e) {}
    var t = document.querySelector('.tabs button[data-v="triage"]'); if (t) t.click();
  }

  function setup() {
    var main = document.getElementById("v-est");
    if (!main || document.getElementById("v-emer")) return;
    var sec = document.createElement("section");
    sec.className = "view"; sec.id = "v-emer"; sec.hidden = true;
    main.parentNode.insertBefore(sec, main.nextSibling);

    /* Barra inferior propia del modo emergencia */
    var bar = document.createElement("nav");
    bar.className = "em-bar"; bar.setAttribute("aria-label", "Modo emergencia");
    bar.innerHTML = '<button type="button" id="em-home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v9H4z"/></svg>Emergencia</button>' +
      '<button type="button" id="em-exit"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>Modo completo</button>';
    document.body.appendChild(bar);

    /* Portada: dos botones de modo */
    var panel = document.getElementById("cv-panel");
    if (panel && !document.getElementById("cv-modes")) {
      var m = document.createElement("div");
      m.className = "cv-modes"; m.id = "cv-modes";
      m.innerHTML = '<button type="button" class="cv-mode cv-me" id="cv-emer"><span class="cv-mi">' + svg("shock") + '</span><span><b>Modo emergencia</b><small>Lo esencial, sin distracciones</small></span></button>' +
        '<button type="button" class="cv-mode" id="cv-full"><span class="cv-mi">' + svg("card") + '</span><span><b>Modo completo</b><small>Toda la información desarrollada</small></span></button>';
      panel.parentNode.insertBefore(m, panel);
    }

    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target : null; if (!t) return;
      if (t.closest("#cv-emer") || t.closest("#cv-full")) {
        var em = !!t.closest("#cv-emer");
        var n = document.querySelector('#cover .cv-n[data-tab="triage"]');
        if (n) n.click();
        var k = 0, cv = document.getElementById("cover");
        var w = setInterval(function () {
          if ((cv && !cv.hidden) && ++k < 40) return;
          clearInterval(w);
          setTimeout(function () { if (em) enter(); else if (document.body.classList.contains("emer")) exit(); }, 80);
        }, 50);
        return;
      }
      if (t.closest("#em-home")) { if (window.ARUCIP_GO) window.ARUCIP_GO("emer"); return; }
      if (t.closest("#em-exit")) { exit(); return; }
      if (t.closest("#em-paro")) { var p = document.getElementById("paro"); if (p) p.click(); return; }
      var g = t.closest("[data-em-go]"); if (g) { e.preventDefault(); window.ARUCIP_GO(g.getAttribute("data-em-go")); return; }
      if (t.closest("[data-em-ck]")) { e.preventDefault(); ckSheet(); return; }
      var ck = document.getElementById("em-cks");
      if (ck && !ck.hidden && (t.closest(".em-ckx") || t === ck || t.closest(".em-ckr"))) { ck.hidden = true; if (!t.closest(".em-ckr")) { e.preventDefault(); return; } }
      var c = t.closest("[data-em-case]"); if (c) { e.preventDefault(); window.ARUCIP_HUBS && window.ARUCIP_HUBS.openCase(c.getAttribute("data-em-case")); return; }
    });
    document.addEventListener("input", function (e) { if (e.target && e.target.id === "em-w") { setW(e.target.value); wOk = parseFloat(e.target.value) > 0; refreshW(); setTimeout(dz, 30); } });
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("#em-wprev")) { wOk = true; var i = document.getElementById("em-w"); if (i) i.value = gw(); refreshW(); setTimeout(dz, 30); }
    });
    /* Si se toca la barra normal (no debería verse), sale del modo */
    document.addEventListener("click", function (e) { if (e.isTrusted && e.target.closest && e.target.closest(".tabs button") && document.body.classList.contains("emer")) { document.body.classList.remove("emer"); try { sessionStorage.removeItem("arucip-modo"); } catch (x) {} } }, true);

    render();
    try { if (sessionStorage.getItem("arucip-modo") === "emer") { var cv = document.getElementById("cover"); if (!cv || cv.hidden) enter(); } } catch (e) {}
    window.ARUCIP_EMER = { enter: enter, exit: exit };
  }
  if (document.readyState === "complete") setup(); else window.addEventListener("load", setup);
})();
