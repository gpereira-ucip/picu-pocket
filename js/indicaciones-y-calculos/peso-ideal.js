/* Arucip · Peso corporal ideal del paciente obeso en la calculadora de analgosedación (14/12/2026, pedido de Gonzalo).
   - 5 a 18 años: método del IMC del percentil 50 → peso ideal = IMC mediano para edad y sexo × talla² (m).
     IMC mediano: OMS, referencia de crecimiento 5–19 años (2007), tablas simplificadas (valor anual, «Median»).
   - 19 años o más: fórmula de Devine (varón 50 kg, mujer 45,5 kg, + 0,906 kg por cada cm por encima de 152,4 cm).
   - Menores de 5 años: no se calcula; se pide el peso del percentil 50 para la talla leído de la curva.
   Fuentes: OMS 2007 (de Onis, Bull WHO 2007); Pai y Paloucek, Ann Pharmacother 2000 (ecuaciones de peso ideal);
   Gaeta y col., Ital J Pediatr 2022 (dosificación en niños obesos: peso ideal a partir del percentil 50).
   ⚕ Pendiente de revisión médica. */
(function () {
  /* IMC mediano OMS 2007 a los X años exactos (X:0), de 5 a 19 */
  var BMI50 = {
    v: { 5: 15.3, 6: 15.3, 7: 15.5, 8: 15.7, 9: 16.0, 10: 16.4, 11: 16.9, 12: 17.5, 13: 18.2, 14: 19.0, 15: 19.8, 16: 20.5, 17: 21.1, 18: 21.7, 19: 22.2 },
    m: { 5: 15.2, 6: 15.3, 7: 15.4, 8: 15.7, 9: 16.1, 10: 16.6, 11: 17.2, 12: 18.0, 13: 18.8, 14: 19.6, 15: 20.2, 16: 20.7, 17: 21.0, 18: 21.3, 19: 21.4 }
  };
  function bmi50(age, sx) {
    var t = BMI50[sx]; var a = Math.floor(age), f = age - a;
    if (a >= 19) return t[19];
    return t[a] + (t[a + 1] - t[a]) * f; /* interpolación entre años */
  }
  function pci(age, sx, cm) {
    if (!(age >= 0 && cm > 0)) return null;
    if (age < 5) return { k: "chico" };
    if (age >= 19) { var d = (sx === "v" ? 50 : 45.5) + 0.906 * (cm - 152.4); return { w: d, how: "Devine (adulto)" }; }
    var b = bmi50(age, sx); return { w: b * Math.pow(cm / 100, 2), how: "IMC del percentil 50 para la edad (" + b.toFixed(1).replace(".", ",") + " kg/m²) × talla²" };
  }
  window.ARUCIP_PCI = pci;

  function E(id) { return document.getElementById(id); }
  function build() {
    var pw = E("s-pw"); if (!pw || E("s-pci")) return;
    var box = document.createElement("div"); box.id = "s-pci"; box.className = "pci";
    box.innerHTML = '<p class="nt2" style="margin:2px 0 6px"><b>Peso ideal:</b> cargá edad, sexo y talla y la app lo calcula (o escribilo vos abajo).</p>' +
      '<div class="flds"><label class="f"><span>Edad (años)</span><input id="s-ed" type="number" inputmode="decimal" step="any" min="0" placeholder="años"></label>' +
      '<label class="f"><span>Sexo</span><select id="s-sx"><option value="v">Varón</option><option value="m">Mujer</option></select></label>' +
      '<label class="f"><span>Talla (cm)</span><input id="s-ta" type="number" inputmode="decimal" step="any" min="0" placeholder="cm"></label></div>' +
      '<div id="s-pcio" class="pci-o"></div>';
    pw.insertBefore(box, pw.firstChild);
    var calc = function () {
      var o = E("s-pcio"), a = parseFloat(E("s-ed").value), cm = parseFloat(E("s-ta").value), sx = E("s-sx").value;
      var r = pci(a, sx, cm), w = parseFloat(E("s-w") && E("s-w").value);
      if (!r) { o.innerHTML = ""; return; }
      if (r.k === "chico") { o.innerHTML = '<p class="hint">Menores de 5 años: usá el peso del percentil 50 para la talla de la curva de crecimiento y escribilo abajo.</p>'; return; }
      var v = Math.round(r.w * 10) / 10;
      var ip = E("s-p"); if (ip) { ip.value = v; ip.dispatchEvent(new Event("input", { bubbles: true })); }
      var imc = w > 0 ? w / Math.pow(cm / 100, 2) : null;
      o.innerHTML = '<div class="gx-out"><p>Peso ideal: <b>' + String(v).replace(".", ",") + " kg</b> · " + r.how + "</p>" +
        (imc ? "<p>IMC actual: " + imc.toFixed(1).replace(".", ",") + " kg/m² · peso real " + String(w).replace(".", ",") + " kg (" + Math.round(100 * w / v) + " % del ideal)</p>" : "") +
        '<p class="hint" style="margin:4px 0 0">Fuentes: OMS 2007 (IMC por edad 5–19 años); Devine en adultos (Pai y Paloucek 2000); Gaeta 2022. ⚕ Pendiente de revisión médica.</p></div>';
    };
    ["s-ed", "s-ta"].forEach(function (id) { E(id).addEventListener("input", calc); });
    E("s-sx").addEventListener("change", calc);
    if (E("s-w")) E("s-w").addEventListener("input", function () { if (E("s-ta").value) calc(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
  setTimeout(build, 800); setTimeout(build, 2500);
})();
