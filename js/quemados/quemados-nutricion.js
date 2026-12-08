/* Quemados · acceso a la nutrición (8/12/2026, Gonzalo: «en quemados falta lo de las fórmulas lácteas con el Schofield + 30»).
   No agrega contenido clínico nuevo: abre la calculadora «Fórmulas lácteas» ya en modo «Paciente quemado»
   (factor 1,3 = Schofield + 30 %, como ya calcula la app) con el peso cargado en Quemados, y la guía
   «Nutrición del gran quemado (GAP Garrahan 2026)» que ya estaba en Herramientas. */
(function () {
  function E(id) { return document.getElementById(id); }
  function build() {
    var nb = E("b-nb"); if (!nb || E("b-nut")) return;
    var d = document.createElement("details");
    d.className = "card inf sed"; d.id = "b-nut";
    d.innerHTML = '<summary><div class="sh"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v3.5L6.5 12A5.5 5.5 0 0 0 12 21a5.5 5.5 0 0 0 5.5-9L14 6.5V3"/><path d="M7.5 14h9"/></svg></span><b>Nutrición: fórmulas lácteas (Schofield + 30 %)</b><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></div></summary>' +
      '<div class="calc"><p class="nt2">Meta calórica del paciente quemado: requerimiento por <b>Schofield × 1,3</b> (Schofield + 30 %), y el volumen de fórmula o leche para cubrirla. Se abre la calculadora «Fórmulas lácteas» ya en «Paciente quemado», con el peso que cargaste acá.</p>' +
      '<button type="button" class="btn" id="b-nut-go" style="width:100%;margin:6px 0 8px">Calcular la fórmula láctea</button>' +
      '<button type="button" class="btn ghost" data-tool="gapq" style="width:100%">Nutrición del gran quemado por fases (GAP Garrahan)</button>' +
      '<p class="nt2" style="margin-top:8px">En la fase aguda (primeras 24–72 h) la meta es trófica, no el aporte completo: ver la guía por fases.</p></div>';
    nb.parentNode.insertBefore(d, nb.nextSibling);
    E("b-nut-go").addEventListener("click", function () {
      var w = E("b-w") ? E("b-w").value : "";
      var a = document.createElement("a"); a.setAttribute("data-go", "calc"); a.setAttribute("data-open", "c-leche"); a.href = "#";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () {
        var c = E("m-c"); if (c) { c.value = "quemado"; c.dispatchEvent(new Event("change", { bubbles: true })); }
        var mw = E("m-w"); if (mw && w && !mw.value) { mw.value = w; mw.dispatchEvent(new Event("input", { bubbles: true })); }
        var cl = E("c-leche"); if (cl) { cl.open = true; cl.scrollIntoView({ block: "start" }); }
      }, 250);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
  setTimeout(build, 800);
})();
