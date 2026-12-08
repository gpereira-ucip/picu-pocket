/* Arucip · Estudios complementarios: guías por cuadro, gases paso a paso, prequirúrgico y valores de laboratorio.
   Pedido de Gonzalo (8/12/2026): «por cuadro, qué estudios pedir y qué tener en cuenta; cómo interpretar un ácido-base;
   prequirúrgico (ECG y coagulograma, apto o no apto); valores como el amonio». Buscado en PubMed; cada bloque cita su fuente.
   ⚕ Todo es contenido nuevo: pendiente de revisión médica antes de usarlo como protocolo. */
(function () {
  var T = window.ARUCIP_T;
  if (!T) return;

  /* ---------- Fuentes (PubMed, con DOI) ---------- */
  var REF = {
    aha19: ["Ferriero DM y col. Management of Stroke in Neonates and Children. AHA/ASA Scientific Statement. Stroke 2019", "10.1161/STR.0000000000000183"],
    pecarn: ["Leonard JC y col. PECARN prediction rule for cervical spine imaging. Lancet Child Adolesc Health 2024", "10.1016/S2352-4642(24)00104-4"],
    smr: ["Fischer PE y col. Spinal Motion Restriction in the Trauma Patient. Joint Position Statement ACS-COT/ACEP/NAEMSP. Prehosp Emerg Care 2018", "10.1080/10903127.2018.1481476"],
    inh: ["Fidkowski CW y col. Inhalation burn injury in children. Paediatr Anaesth 2009", "10.1111/j.1460-9592.2008.02884.x"],
    btf: ["Kochanek PM y col. Guidelines for the Management of Pediatric Severe TBI, 3.ª ed. Neurosurgery 2019", "10.1093/neuros/nyz051"],
    aes: ["Glauser T y col. Treatment of Convulsive Status Epilepticus. American Epilepsy Society. Epilepsy Curr 2016", "10.5698/1535-7597-16.1.48"],
    esc: ["van de Beek D y col. ESCMID guideline: acute bacterial meningitis. Clin Microbiol Infect 2016", "10.1016/j.cmi.2016.01.007"],
    ssc: ["Weiss SL y col. Surviving Sepsis Campaign International Guidelines for Children. Pediatr Crit Care Med 2020", "10.1097/PCC.0000000000002198"],
    ispad: ["Glaser N y col. ISPAD 2022: Diabetic ketoacidosis and hyperglycemic hyperosmolar state. Pediatr Diabetes 2022", "10.1111/pedi.13406"],
    pes: ["Thornton PS y col. Pediatric Endocrine Society: persistent hypoglycemia in neonates, infants and children. J Pediatr 2015", "10.1016/j.jpeds.2015.03.057"],
    ucd: ["Häberle J y col. Guidelines for urea cycle disorders, first revision. J Inherit Metab Dis 2019", "10.1002/jimd.12100"],
    fn: ["Lehrnbecher T y col. Fever and Neutropenia in Pediatric Patients With Cancer and HCT: 2023 Update. J Clin Oncol 2023", "10.1200/JCO.22.02224"],
    abuse: ["Christian CW, AAP. The evaluation of suspected child physical abuse. Pediatrics 2015", "10.1542/peds.2015-0356"],
    suh: ["Boyer O, Niaudet P. Hemolytic-Uremic Syndrome in Children. Pediatr Clin North Am 2022", "10.1016/j.pcl.2022.07.006"],
    ab: ["Berend K y col. Physiological approach to assessment of acid-base disturbances. N Engl J Med 2014", "10.1056/NEJMra1003327"],
    preop: ["Tobias JD. Preoperative anesthesia evaluation. Semin Pediatr Surg 2018", "10.1053/j.sempedsurg.2018.02.002"],
    coag: ["Bhasin N, Parker RI. Diagnostic outcome of preoperative coagulation testing in children. Pediatr Hematol Oncol 2014", "10.3109/08880018.2014.905667"],
    plq: ["Estcourt LJ y col. Guidelines for the use of platelet transfusions (BSH). Br J Haematol 2017", "10.1111/bjh.14423"],
    ecg: ["Dickinson DF. The normal ECG in childhood and adolescence. Heart 2005", "10.1136/hrt.2004.057307"]
  };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  function refs(keys) {
    if (!keys || !keys.length) return "";
    return '<p class="hint gx-src">Fuente (PubMed): ' + keys.map(function (k) {
      var r = REF[k]; return r ? esc(r[0]) + ' · <a href="https://doi.org/' + r[1] + '" target="_blank" rel="noopener">doi ' + r[1] + "</a>" : "";
    }).join(" — ") + "</p>";
  }
  var PEND = '<p class="hint">⚕ Contenido nuevo, pendiente de revisión médica. Orienta; no reemplaza el criterio clínico ni el protocolo de tu servicio.</p>';

  /* ---------- Estudios por cuadro ---------- */
  /* l: laboratorio · i: imágenes · o: otros estudios · t: tené en cuenta · r: fuentes */
  var EX = {
    acv: {
      l: ["Hemograma, coagulograma (TP, KPTT), glucemia, ionograma, función renal y hepática, grupo y factor.", "Según sospecha: estudio de trombofilia, toxicológico, β-hCG en adolescentes; en drepanocitosis, % de HbS urgente."],
      i: ["RMN de cerebro con difusión y angio-RM de cerebro y cuello, de urgencia (de elección).", "Si no hay RMN rápida: TAC sin contraste para descartar sangrado (y angio-TC)."],
      o: ["ECG y ecocardiograma (fuente embólica cardíaca)."],
      t: ["Hipoglucemia, convulsión con parálisis posictal y migraña pueden simular un ACV: medí glucemia siempre.", "Trombólisis o trombectomía solo en centro con equipo de ACV pediátrico y dentro de la ventana.", "Mantené normoglucemia, normotermia y normovolemia; tratá las convulsiones."],
      r: ["aha19"]
    },
    trm: {
      l: ["Hemograma, grupo y factor, coagulograma, gases y lactato, glucemia (como en todo politrauma)."],
      i: ["Regla PECARN 2024. Alto riesgo → TAC de columna cervical: Glasgow 3–8 o no responde, A-B-C alterado, déficit neurológico focal (parestesias, debilidad).", "Riesgo no despreciable → Rx de columna cervical (o según el algoritmo): dolor de cuello, Glasgow 9–14, TEC o trauma de torso importante, dolor en la línea media del cuello.", "Sin ningún factor: no hace falta imagen; se puede retirar el collar con examen clínico.", "RMN si hay déficit neurológico con TAC normal o sospecha de lesión ligamentaria o medular."],
      o: [],
      t: ["Restricción de movimiento espinal: collar del tamaño correcto, alineación neutra y movilización en bloque. La tabla rígida es solo para el traslado: retirala apenas se pueda.", "En menores de 8 años el occipucio es prominente: poné un realce bajo hombros y torso para que el cuello no quede flexionado.", "Hipotensión con bradicardia sugiere shock neurogénico, pero descartá antes el sangrado. Evitá hipotensión e hipoxia."],
      r: ["pecarn", "smr"]
    },
    inh: {
      l: ["Gases arteriales con cooximetría: carboxihemoglobina (COHb) y metahemoglobina.", "Lactato: muy alto con acidosis (≥ 8 mmol/L) en un incendio en lugar cerrado sugiere cianuro.", "Hemograma, ionograma, función renal, glucemia; CK si hubo quemadura eléctrica o compresión; β-hCG en adolescentes."],
      i: ["Rx de tórax (al inicio suele ser normal; repetir según evolución)."],
      o: ["ECG (el CO produce isquemia y arritmias).", "Fibrobroncoscopía: confirma la lesión inhalatoria."],
      t: ["El saturómetro NO detecta el CO: puede marcar 100 % con COHb alta. Pedí cooximetría.", "Oxígeno al 100 % con reservorio hasta normalizar la COHb.", "Hollín, voz ronca, estridor o quemadura facial: vía aérea precoz por el edema que progresa."],
      r: ["inh"]
    },
    que: {
      l: ["Hemograma, ionograma, función renal, glucemia, albúmina, gases y lactato, grupo y factor.", "Si hubo humo en lugar cerrado: cooximetría (COHb). Si fue eléctrica: CK y orina (mioglobinuria)."],
      i: ["Rx de tórax si hay sospecha de inhalación o trauma asociado."],
      o: ["ECG en quemadura eléctrica."],
      t: ["Ver también «Inhalación de humo / monóxido de carbono / cianuro», la superficie quemada y los fluidos, y «Nutrición: fórmulas lácteas (Schofield + 30 %)» en Quemados."],
      r: ["inh"]
    },
    tec: {
      l: ["Hemograma, coagulograma (la coagulopatía es frecuente), grupo y factor.", "Ionograma con sodio seriado y osmolaridad (sobre todo si recibe salino hipertónico), glucemia, gases (PaCO₂)."],
      i: ["TAC de cerebro sin contraste urgente; repetir si empeora.", "Evaluá columna cervical (ver «Trauma raquimedular»)."],
      o: ["EEG si no despierta o hay sospecha de convulsiones no convulsivas."],
      t: ["Evitá la hiperventilación profiláctica (PaCO₂ < 30 mmHg) en las primeras 48 h.", "Evitá hipotensión, hipoxia, hipertermia e hiponatremia.", "Tratá la hipertensión endocraneana según la guía (cabecera, sedoanalgesia, salino hipertónico)."],
      r: ["btf"]
    },
    ee: {
      l: ["Glucemia capilar ya (y corregir).", "Ionograma con calcio y magnesio, hemograma, función hepática y renal, gases.", "Toxicológico y niveles de antiepilépticos si los toma."],
      i: ["TAC o RMN si es focal, hubo trauma, no recupera la conciencia o es el primer episodio sin causa clara (cuando esté estable)."],
      o: ["Punción lumbar si hay fiebre o sospecha de infección del SNC (después de estabilizar).", "EEG si no recupera la conciencia: descartar estado no convulsivo."],
      t: ["No demores el tratamiento por los estudios: benzodiazepina a los 5 minutos de crisis."],
      r: ["aes"]
    },
    men: {
      l: ["Hemocultivos antes del antibiótico (sin demorarlo).", "Hemograma, PCR o procalcitonina, glucemia (para comparar con la del LCR), ionograma (sodio: SIHAD), coagulograma.", "LCR: citoquímico, Gram, cultivo y PCR (multiplex o específicas)."],
      i: ["TAC antes de la punción solo si hay signos de hipertensión endocraneana, foco neurológico, convulsión reciente, inmunocompromiso o Glasgow bajo."],
      o: [],
      t: ["Si la punción se demora, empezá el antibiótico igual (y la dexametasona si corresponde).", "No punzar con inestabilidad hemodinámica, coagulopatía o signos de herniación."],
      r: ["esc"]
    },
    shs: {
      l: ["Hemocultivos antes del antibiótico (dentro de la primera hora, sin demorarlo).", "Lactato, gases, hemograma, PCR o procalcitonina, glucemia, ionograma con calcio iónico, función renal y hepática, coagulograma.", "Cultivos según el foco (orina, LCR, secreciones, catéter)."],
      i: ["Según el foco: Rx de tórax, ecografía abdominal."],
      o: ["POCUS: función cardíaca y volemia para guiar fluidos e inotrópicos."],
      t: ["Repetí el lactato para ver la respuesta al tratamiento.", "Hipoglucemia e hipocalcemia empeoran el shock: corregilas."],
      r: ["ssc"]
    },
    sep: {
      l: ["Hemocultivos, hemograma, PCR o procalcitonina, lactato, gases, glucemia, ionograma, función renal y hepática, coagulograma; cultivos según el foco."],
      i: ["Según el foco."],
      o: [],
      t: ["Reevaluá seguido: la sepsis puede progresar a shock."],
      r: ["ssc"]
    },
    cad: {
      l: ["Glucemia, gases venosos (pH, bicarbonato), β-hidroxibutirato en sangre (o cetonuria si no hay).", "Ionograma con anión gap, urea y creatinina, fósforo, calcio, magnesio, hemograma, HbA1c.", "Sodio corregido = Na medido + 2 × [(glucemia mg/dL − 100) / 100]. Osmolalidad efectiva = 2 × Na + glucemia/18."],
      i: ["TAC de cerebro solo si se sospecha edema cerebral y no demora el tratamiento."],
      o: ["ECG si el potasio está alterado (ondas T)."],
      t: ["Controles: glucemia cada hora; ionograma y gases cada 2–4 h.", "El sodio corregido debe subir a medida que baja la glucemia; si baja, riesgo de edema cerebral.", "Cefalea, bradicardia, HTA o deterioro del sensorio: pensá en edema cerebral y tratalo sin esperar la TAC."],
      r: ["ispad"]
    },
    ehh: {
      l: ["Glucemia (> 600 mg/dL), osmolalidad (> 320), gases (pH > 7,25 y bicarbonato > 15 en el estado hiperosmolar puro), cetonas, ionograma, función renal, CK (rabdomiólisis), calcio, fósforo, magnesio."],
      i: [],
      o: ["ECG."],
      t: ["Puede haber formas mixtas con cetoacidosis. Riesgo de trombosis y de rabdomiólisis."],
      r: ["ispad"]
    },
    hip: {
      l: ["«Muestra crítica» en el momento de la hipoglucemia, antes de corregir si se puede sin demorar: glucemia plasmática, bicarbonato, β-hidroxibutirato, lactato.", "Guardar plasma extra para: insulina, péptido C, ácidos grasos libres, cortisol, hormona de crecimiento, carnitina y acilcarnitinas, amonio; primera orina para ácidos orgánicos y tóxicos."],
      i: [],
      o: [],
      t: ["Confirmá con glucemia de laboratorio: el glucómetro tiene un error de ±10–15 mg/dL en ese rango.", "Hipoglucemia sin cetonas: pensá en hiperinsulinismo o defecto de oxidación de ácidos grasos.", "Tratamiento: dextrosa 200 mg/kg IV (2 mL/kg de dextrosa al 10 %) y luego infusión. Meta > 70 mg/dL en trastornos persistentes."],
      r: ["pes"]
    },
    ecm: {
      l: ["Gases con anión gap, glucemia, lactato, amonio, cetonas (sangre u orina), ionograma, función hepática, CK, ácido úrico.", "Muestras de la crisis (antes de tratar si se puede): aminoácidos en plasma, acilcarnitinas (gota seca), ácidos orgánicos y ácido orótico en orina. Congelar plasma y orina extra."],
      i: [],
      o: [],
      t: ["Amonio: tomarlo de sangre que fluya libre, en hielo y procesar en menos de 30 minutos (si no, da falsamente alto).", "Amonio alto: > 100 µmol/L en neonatos o > 50 µmol/L después del período neonatal. Con valores muy altos o en ascenso, consultá ya por depuración extracorpórea.", "Suspendé las proteínas, dale glucosa en dosis altas (evitar el catabolismo) y consultá al centro de errores congénitos."],
      r: ["ucd"]
    },
    inm: {
      l: ["Hemocultivo de cada lumen del catéter central (± periférico).", "Hemograma con recuento de neutrófilos, función renal y hepática, ionograma, PCR; urocultivo si no demora el antibiótico."],
      i: ["Rx de tórax solo si hay síntomas respiratorios."],
      o: [],
      t: ["Antibiótico empírico dentro de los 60 minutos de llegar.", "Clasificá el riesgo; reevaluá a las 48–72 h con los cultivos."],
      r: ["fn"]
    },
    mal: {
      l: ["Hemograma y coagulograma (TP, KPTT, plaquetas; si hay sangrado: fibrinógeno, factor VIII y IX, von Willebrand).", "Hepatograma, amilasa y lipasa, orina completa (hematuria). Transaminasas > 80 UI/L: pedí TAC de abdomen con contraste.", "Toxicológico si hay alteración del sensorio."],
      i: ["Menores de 2 años: serie esquelética completa (y repetirla a las 2 semanas). Considerarla entre 2 y 5 años.", "Neuroimagen en lactantes con signos neurológicos, lesiones faciales o fracturas, aun sin síntomas."],
      o: ["Fondo de ojo (hemorragias retinianas) si hay lesión intracraneal o es lactante."],
      t: ["Documentá las lesiones (fotos, medidas) y hacé la denuncia según la normativa local.", "Descartá enfermedades que imitan el maltrato (coagulopatías, osteogénesis imperfecta)."],
      r: ["abuse"]
    },
    suh: {
      l: ["Hemograma con frotis (esquistocitos), plaquetas, LDH, haptoglobina, bilirrubina, reticulocitos, Coombs directo (negativo).", "Urea, creatinina, ionograma (potasio), gases, calcio, fósforo, ácido úrico, orina completa.", "Coprocultivo y búsqueda de E. coli productor de toxina Shiga (PCR stx).", "Glucemia y lipasa (compromiso pancreático); troponina si hay compromiso cardíaco."],
      i: ["Ecografía renal y abdominal."],
      o: [],
      t: ["Evitá antibióticos y antidiarreicos en la diarrea por toxina Shiga.", "Si no hubo diarrea o recae, pensá en SUH atípico (complemento)."],
      r: ["suh"]
    }
  };
  /* Alias: cuadros que comparten la misma guía */
  EX.pol = { l: ["Hemograma, grupo y factor, coagulograma, gases y lactato, glucemia, ionograma, función renal, hepatograma, amilasa, orina completa, β-hCG en adolescentes."], i: ["eFAST en la evaluación primaria; Rx de tórax y pelvis; TAC según mecanismo y examen.", "Columna cervical: regla PECARN (ver «Trauma raquimedular»)."], o: [], t: ["Transaminasas elevadas o hematuria orientan a lesión abdominal."], r: ["pecarn"] };

  window.ARUCIP_EST_EX = { EX: EX, REF: REF, html: function (id) {
    var x = EX[id]; if (!x) return "";
    var sec = function (t, a) { return a && a.length ? '<div class="gx-s"><b>' + t + '</b><ul class="hub-ul">' + a.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>" : ""; };
    return '<div class="gx">' + sec("Laboratorio", x.l) + sec("Imágenes", x.i) + sec("Otros estudios", x.o) + sec("Tené en cuenta", x.t) + refs(x.r) + "</div>";
  } };

  /* ---------- Herramienta: interpretar gases paso a paso ---------- */
  var F = function (id, l, ph) { return '<label class="f"><span>' + l + '</span><input data-c="' + id + '" type="number" inputmode="decimal" step="any" placeholder="' + (ph || "") + '"></label>'; };
  function num(b, id) { var e = b.querySelector('[data-c="' + id + '"]'); if (!e) return NaN; return parseFloat(String(e.value).replace(",", ".")); }
  var r1 = function (v) { return (Math.round(v * 10) / 10).toString().replace(".", ","); };
  T.gasi = { t: "Interpretar gases (ácido-base) paso a paso", c: { html:
    '<div class="card"><div class="body" style="padding-top:18px"><h3 class="th">Cargá el gas</h3>' +
    F("ph", "pH", "7,40") + F("pc", "PaCO₂ (mmHg)", "40") + F("hc", "Bicarbonato (mEq/L)", "24") +
    '<h3 class="th" style="margin-top:12px">Para el anión gap (opcional)</h3>' + F("na", "Sodio (mEq/L)", "140") + F("cl", "Cloro (mEq/L)", "104") + F("al", "Albúmina (g/dL)", "4") +
    '<label class="f"><span>Si es respiratorio, ¿desde cuándo?</span><select data-c="cr"><option value="a">Agudo (horas)</option><option value="c">Crónico (días)</option></select></label>' +
    '<div data-o="gx"></div></div></div>' +
    '<div class="card"><div class="body" style="padding-top:18px"><h3 class="th">Los pasos</h3><ol class="hub-ul">' +
    "<li><b>pH:</b> &lt; 7,35 acidemia · &gt; 7,45 alcalemia.</li>" +
    "<li><b>Trastorno primario:</b> acidemia con HCO₃ bajo = acidosis metabólica; con PaCO₂ alta = acidosis respiratoria. Alcalemia con HCO₃ alto = alcalosis metabólica; con PaCO₂ baja = alcalosis respiratoria.</li>" +
    "<li><b>Compensación esperada:</b> acidosis metabólica: PaCO₂ = 1,5 × HCO₃ + 8 (± 2) (Winter). Alcalosis metabólica: PaCO₂ sube 0,7 por cada 1 de HCO₃. Respiratoria aguda: el HCO₃ cambia 1 (acidosis) o 2 (alcalosis) por cada 10 de PaCO₂; crónica: 3,5–4 y 4–5. Si no cae en lo esperado, hay un trastorno mixto.</li>" +
    "<li><b>Anión gap</b> = Na − (Cl + HCO₃). Normal ≈ 12 ± 2. Corregilo por albúmina: + 2,5 × (4 − albúmina).</li>" +
    "<li><b>Delta/delta</b> (si el gap está alto) = (AG − 12) / (24 − HCO₃): &lt; 1 suma acidosis hiperclorémica; 1–2 acidosis con gap pura; &gt; 2 suma alcalosis metabólica.</li></ol>" +
    '<p class="hint"><b>Gap alto:</b> lactato, cetoacidosis, insuficiencia renal, tóxicos (metanol, etilenglicol, salicilatos), errores congénitos. <b>Gap normal (hiperclorémica):</b> diarrea, acidosis tubular renal, exceso de solución fisiológica.</p>' +
    refs(["ab"]) + PEND + "</div></div>",
    init: function (b) {
      var run = function () {
        var o = b.querySelector('[data-o="gx"]'); if (!o) return;
        var ph = num(b, "ph"), pc = num(b, "pc"), hc = num(b, "hc"), na = num(b, "na"), cl = num(b, "cl"), al = num(b, "al");
        var cr = (b.querySelector('[data-c="cr"]') || {}).value || "a";
        if (!(ph > 6 && ph < 8 && pc > 0 && hc > 0)) { o.innerHTML = '<p class="hint">Cargá pH, PaCO₂ y bicarbonato.</p>'; return; }
        var L = [], st = ph < 7.35 ? "Acidemia" : ph > 7.45 ? "Alcalemia" : "pH normal";
        var prim = "", exp = "", mix = "";
        var mA = hc < 22, rA = pc > 45, mB = hc > 26, rB = pc < 35;
        if (ph < 7.35) prim = mA && rA ? "mixto-aa" : mA ? "met-a" : rA ? "resp-a" : "";
        else if (ph > 7.45) prim = mB && rB ? "mixto-bb" : mB ? "met-b" : rB ? "resp-b" : "";
        else prim = mA && rB ? "mixto-n1" : mB && rA ? "mixto-n2" : "";
        var NOM = { "met-a": "Acidosis metabólica", "resp-a": "Acidosis respiratoria", "met-b": "Alcalosis metabólica", "resp-b": "Alcalosis respiratoria" };
        if (prim === "met-a") { var e = 1.5 * hc + 8; exp = "PaCO₂ esperada " + r1(e - 2) + "–" + r1(e + 2) + " mmHg"; if (pc > e + 2) mix = "PaCO₂ más alta que la esperada: se suma acidosis respiratoria."; else if (pc < e - 2) mix = "PaCO₂ más baja que la esperada: se suma alcalosis respiratoria."; else mix = "Compensación respiratoria adecuada."; }
        if (prim === "met-b") { var e2 = 40 + 0.7 * (hc - 24); exp = "PaCO₂ esperada " + r1(e2 - 2) + "–" + r1(e2 + 2) + " mmHg"; if (pc > e2 + 2) mix = "PaCO₂ más alta que la esperada: se suma acidosis respiratoria."; else if (pc < e2 - 2) mix = "PaCO₂ más baja que la esperada: se suma alcalosis respiratoria."; else mix = "Compensación respiratoria adecuada."; }
        if (prim === "resp-a") { var k = cr === "c" ? 0.35 : 0.1, e3 = 24 + k * (pc - 40); exp = "HCO₃ esperado (" + (cr === "c" ? "crónica" : "aguda") + ") ≈ " + r1(e3) + " mEq/L"; if (hc > e3 + 2) mix = "HCO₃ más alto que el esperado: se suma alcalosis metabólica."; else if (hc < e3 - 2) mix = "HCO₃ más bajo que el esperado: se suma acidosis metabólica."; else mix = "Compensación metabólica adecuada."; }
        if (prim === "resp-b") { var k2 = cr === "c" ? 0.4 : 0.2, e4 = 24 - k2 * (40 - pc); exp = "HCO₃ esperado (" + (cr === "c" ? "crónica" : "aguda") + ") ≈ " + r1(e4) + " mEq/L"; if (hc > e4 + 2) mix = "HCO₃ más alto que el esperado: se suma alcalosis metabólica."; else if (hc < e4 - 2) mix = "HCO₃ más bajo que el esperado: se suma acidosis metabólica."; else mix = "Compensación metabólica adecuada."; }
        L.push("<b>1 · " + st + "</b> (pH " + String(ph).replace(".", ",") + ")");
        if (NOM[prim]) L.push("<b>2 · Trastorno primario:</b> " + NOM[prim]);
        else if (prim === "mixto-aa") L.push("<b>2 ·</b> HCO₃ bajo y PaCO₂ alta: acidosis mixta (metabólica + respiratoria).");
        else if (prim === "mixto-bb") L.push("<b>2 ·</b> HCO₃ alto y PaCO₂ baja: alcalosis mixta (metabólica + respiratoria).");
        else if (prim === "mixto-n1") L.push("<b>2 ·</b> pH normal con HCO₃ y PaCO₂ bajos: trastorno mixto (acidosis metabólica + alcalosis respiratoria).");
        else if (prim === "mixto-n2") L.push("<b>2 ·</b> pH normal con HCO₃ y PaCO₂ altos: trastorno mixto (alcalosis metabólica + acidosis respiratoria).");
        else L.push("<b>2 ·</b> Sin trastorno primario evidente con estos valores.");
        if (exp) L.push("<b>3 · " + exp + ".</b> " + mix);
        if (na > 0 && cl > 0) {
          var ag = na - (cl + hc), agc = al > 0 ? ag + 2.5 * (4 - al) : ag;
          L.push("<b>4 · Anión gap:</b> " + r1(ag) + (al > 0 ? " · corregido por albúmina " + r1(agc) : "") + " mEq/L → " + (agc > 14 ? "elevado" : agc < 8 ? "bajo" : "normal"));
          if (agc > 14 && hc < 24) { var dd = (agc - 12) / (24 - hc); L.push("<b>5 · Delta/delta:</b> " + r1(dd) + " → " + (dd < 1 ? "se suma acidosis hiperclorémica (gap normal)." : dd > 2 ? "se suma alcalosis metabólica." : "acidosis con gap alto pura.")); }
        }
        o.innerHTML = '<div class="gx-out">' + L.map(function (x) { return "<p>" + x + "</p>"; }).join("") + "</div>";
      };
      b.oninput = b.onchange = run; run(); return function () { b.oninput = b.onchange = null; };
    } } };

  /* ---------- Herramienta: prequirúrgico ---------- */
  T.preq = { t: "Prequirúrgico: qué pedir, ECG y coagulograma", c: { html:
    '<div class="card"><div class="body" style="padding-top:18px"><h3 class="th">Qué pedir</h3><ul class="hub-ul">' +
    "<li><b>Niño sano, cirugía menor:</b> no hacen falta estudios de rutina. La historia clínica y el examen deciden.</li>" +
    "<li><b>Hemograma:</b> menores de 6 meses, sospecha de anemia, enfermedad crónica o cirugía con sangrado esperable.</li>" +
    "<li><b>Coagulograma (TP, KPTT) y plaquetas:</b> antecedentes personales o familiares de sangrado, hepatopatía, anticoagulantes, o cirugía de alto riesgo de sangrado (neurocirugía, cardíaca, amigdalectomía según el servicio).</li>" +
    "<li><b>Grupo y factor, pruebas cruzadas:</b> si se espera pérdida de sangre importante.</li>" +
    "<li><b>Ionograma y función renal:</b> diuréticos, enfermedad renal, nutrición parenteral, vómitos o diarrea.</li>" +
    "<li><b>Glucemia:</b> diabetes, ayuno prolongado en lactantes, enfermedad metabólica.</li>" +
    "<li><b>ECG:</b> cardiopatía, soplo patológico, síncope o palpitaciones, muerte súbita familiar, fármacos que alargan el QT.</li>" +
    "<li><b>β-hCG:</b> adolescentes según la normativa del servicio.</li></ul>" + refs(["preop"]) + "</div></div>" +
    '<div class="card"><div class="body" style="padding-top:18px"><h3 class="th">Coagulograma: ¿apto?</h3><ul class="hub-ul">' +
    "<li><b>TP o KPTT prolongado:</b> repetilo antes de suspender. En niños, la mitad se normaliza al repetir (muestra mal tomada, poca sangre, heparina del catéter).</li>" +
    "<li><b>KPTT aislado prolongado:</b> la causa más frecuente es el anticoagulante lúpico transitorio (pos viral), que <b>no</b> sangra. Si persiste, pedí corrección con plasma y factores VIII, IX, XI y XII. El factor XII bajo tampoco sangra.</li>" +
    "<li><b>Historia de sangrado positiva</b> (sangrado de encías, nariz, hematomas, sangrado en cirugías previas, familia): consultá a hematología aunque el coagulograma sea normal. La enfermedad de von Willebrand puede tener KPTT normal.</li>" +
    "<li><b>Plaquetas</b> (umbrales de la guía británica de transfusión): ≥ 50 000/mm³ para la mayoría de las cirugías y procedimientos invasivos; ≥ 100 000/mm³ para neurocirugía y cirugía ocular posterior; ≥ 40 000/mm³ para punción lumbar; ≥ 80 000/mm³ para anestesia raquídea o peridural.</li>" +
    "<li><b>Apto / no apto</b> lo define el anestesiólogo y el cirujano: esto orienta qué revisar antes de llamar.</li></ul>" + refs(["coag", "plq"]) + "</div></div>" +
    '<div class="card"><div class="body" style="padding-top:18px"><h3 class="th">ECG básico antes de anestesia</h3><ol class="hub-ul">' +
    "<li><b>Ritmo sinusal:</b> una P antes de cada QRS, P positiva en DI y aVF. La arritmia sinusal respiratoria es normal.</li>" +
    "<li><b>Frecuencia:</b> según la edad (ver «Signos vitales»). Taquicardia de &gt; 220 en lactantes o &gt; 180 en niños sin variabilidad sugiere taquicardia supraventricular.</li>" +
    "<li><b>PR:</b> corto con onda delta (QRS empastado al inicio) = preexcitación (Wolff-Parkinson-White): avisar. PR largo con P que no conducen = bloqueo AV de 2.º o 3.er grado: no apto sin cardiología.</li>" +
    "<li><b>QRS:</b> ancho para la edad (más de 0,08–0,09 s en niños pequeños o 0,10 s en adolescentes) o bloqueo de rama completo: consultar. El bloqueo incompleto de rama derecha (rSR′ en V1) suele ser normal.</li>" +
    "<li><b>QTc</b> (Bazett: QT / √RR): &gt; 0,46 s es prolongado; 0,44–0,46 s es límite. Un QT largo cambia los fármacos anestésicos: avisar.</li>" +
    "<li><b>Eje y voltajes:</b> el recién nacido tiene predominio derecho normal (eje a la derecha, R alta en V1). Una T positiva en V1 entre la primera semana y la adolescencia sugiere hipertrofia del ventrículo derecho.</li>" +
    "<li><b>ST:</b> la repolarización precoz es normal en adolescentes. Elevación del ST en V1–V2 con imagen de bloqueo de rama derecha (patrón de Brugada) o signos de isquemia: no apto sin cardiología.</li></ol>" +
    '<p class="hint"><b>Para consultar con cardiología antes de la cirugía:</b> preexcitación, QT largo, Brugada, bloqueo AV de 2.º o 3.er grado, hipertrofia ventricular, arritmias, isquemia, o un síntoma (síncope, dolor de pecho con esfuerzo).</p>' +
    refs(["ecg"]) + PEND + "</div></div>",
    init: function () { return function () {}; } } };

  /* ---------- Herramienta: valores de laboratorio útiles ---------- */
  var row = function (a, b, c) { return '<div class="lv"><b>' + a + "</b><p>" + b + "</p><small>" + c + "</small></div>"; };
  T.labv = { t: "Valores de laboratorio útiles y de alarma", c: { html:
    '<div class="card"><div class="body" style="padding-top:18px"><p class="sub">Valores de orientación: usá siempre los de referencia de tu laboratorio.</p>' +
    '<div class="lv-l">' +
    row("Glucemia", "70–100 mg/dL. Hipoglucemia: &lt; 60 mg/dL en lactantes y niños pequeños.", "Meta &gt; 70 mg/dL en trastornos persistentes; en neonatos de riesgo &gt; 50 (&lt; 48 h) y &gt; 60 (&gt; 48 h). Confirmá con laboratorio.") +
    row("β-hidroxibutirato", "En hipoglucemia: &lt; 1,5 mmol/L = cetonas inadecuadamente bajas.", "Hipoglucemia sin cetonas: hiperinsulinismo o defecto de oxidación de ácidos grasos.") +
    row("Amonio", "Alto: &gt; 100 µmol/L en neonatos; &gt; 50 µmol/L después.", "Sangre que fluya libre, en hielo, procesar en &lt; 30 min. Valores muy altos o en ascenso: urgencia (depuración extracorpórea).") +
    row("Lactato", "Normal &lt; 2 mmol/L.", "Repetilo para ver la respuesta al tratamiento. Muy alto en un incendio: pensá en cianuro.") +
    row("Anión gap", "≈ 12 ± 2 mEq/L.", "Corregilo por albúmina: + 2,5 × (4 − albúmina g/dL).") +
    row("Sodio corregido (CAD)", "Na + 2 × [(glucemia − 100) / 100].", "Debe subir mientras baja la glucemia.") +
    row("Osmolalidad", "275–295 mOsm/kg. Calculada: 2 × Na + glucemia/18 + urea/6.", "Gap osmolar (medida − calculada) &gt; 10: pensá en metanol, etilenglicol o manitol.") +
    row("Carboxihemoglobina", "Normal &lt; 3 % (hasta 10 % en fumadores).", "El saturómetro no la detecta: pedí cooximetría.") +
    row("Plaquetas para procedimientos", "Cirugía ≥ 50 000; neurocirugía ≥ 100 000; punción lumbar ≥ 40 000; peridural ≥ 80 000.", "Guía británica de transfusión de plaquetas.") +
    "</div>" + refs(["pes", "ucd", "ab", "ispad", "inh", "plq"]) + PEND + "</div></div>",
    init: function () { return function () {}; } } };

  /* Nombres para los accesos de los hubs */
  var DD = window.ARUCIP_DATA;
  if (DD && DD.LBL) { DD.LBL.t = DD.LBL.t || {}; DD.LBL.t.gasi = T.gasi.t; DD.LBL.t.preq = T.preq.t; DD.LBL.t.labv = T.labv.t; }

  /* Estilos mínimos */
  var st = document.createElement("style");
  st.textContent = ".gx{margin:4px 0 10px;padding:10px 12px;border-radius:14px;background:color-mix(in srgb,var(--acc,#1F4E5F) 6%,var(--surf,#fff));border:1px solid color-mix(in srgb,var(--acc,#1F4E5F) 18%,transparent)}" +
    ".gx-s{margin:0 0 6px}.gx-s>b{display:block;font:800 .8rem var(--disp,Montserrat,system-ui);text-transform:uppercase;letter-spacing:.04em;color:var(--acc,#1F4E5F);margin:4px 0 2px}" +
    ".gx-s .hub-ul{margin:0;padding-left:18px}.gx-src{font-size:.72rem!important;margin:6px 0 0!important;overflow-wrap:anywhere}.gx-src a{color:var(--acc)}" +
    ".gx-out{margin-top:12px;padding:12px;border-radius:14px;background:color-mix(in srgb,var(--acc,#1F4E5F) 8%,var(--surf,#fff))}.gx-out p{margin:4px 0;line-height:1.4}" +
    ".lv-l{display:grid;gap:8px;margin-top:8px}.lv{padding:10px 12px;border-radius:14px;border:1px solid var(--line,rgba(0,0,0,.1));background:var(--surf,#fff)}.lv b{display:block;font:800 .92rem var(--disp,Montserrat,system-ui)}.lv p{margin:3px 0;font-size:.88rem;line-height:1.4}.lv small{display:block;font-size:.78rem;line-height:1.35;color:var(--mut)}";
  document.head.appendChild(st);
})();
