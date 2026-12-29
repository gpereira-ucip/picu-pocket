/* Arucip · prueba de humo con Playwright.
   Uso:  node tests/smoke.js [ruta-al-html]   (por defecto ./index.html)
   Comprueba: sin errores de consola, enlaces entre casos/indicaciones y herramientas, botones de la portada,
   buscador predictivo, Favoritos, «Más» y que no aparezcan palabras que se decidió quitar. */
const { chromium } = require("playwright");
const path = require("path");
const file = path.resolve(process.argv[2] || "index.html");
const URL = "file://" + file;
let fails = 0;
const ok = (c, m) => { console.log((c ? "OK   " : "FALLA") + " " + m); if (!c) fails++; };

(async () => {
  const b = await chromium.launch();
  const errs = [];
  async function open(w) {
    const ctx = await b.newContext({ viewport: { width: w || 390, height: 844 } });
    const p = await ctx.newPage();
    p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    p.on("pageerror", (e) => errs.push(String(e)));
    await p.goto(URL); await p.waitForTimeout(700);
    return p;
  }
  const view = (p) => p.evaluate(() => document.querySelector(".view:not([hidden])").id);
  const ack = (p) => p.evaluate(() => { const o = document.getElementById("ack-ok"); if (o) o.click(); });

  let p = await open();
  /* la versión que muestra la app es la primera del CHANGELOG (entre v0.90 y v0.100 quedó clavada en 0.89) */
  const fs = require("fs");
  const ult = fs.readFileSync(path.join(__dirname, "..", "CHANGELOG.md"), "utf8").match(/^## .*?v?(\d+\.\d+)(?= ·)/m)[1];
  const src = fs.readFileSync(file, "utf8");
  ok(src.includes('var VER="' + ult + '"') && src.includes("Versión de prueba " + ult + " (") && src.includes("Versión " + ult + " ("),
     "la app muestra la versión " + ult + " del CHANGELOG");
  /* la fecha que actualiza el armado es solo la de la versión actual; las viejas de Novedades quedan fijas */
  const marcadas = [...src.matchAll(/(\d+\.\d+) \(<span class=\\?"vfecha\\?">/g)].map((m) => m[1]);
  ok(marcadas.length > 0 && marcadas.every((v) => v === ult), "solo la versión actual lleva fecha automática (" + marcadas.join(", ") + ")");
  /* enlaces */
  const bad = await p.evaluate(() => {
    const D = window.ARUCIP_DATA, out = [];
    const chk = (c, r) => {
      const [t, id] = r.split(":"); let k = true;
      if (t === "t") k = !!document.querySelector('[data-tool="' + id + '"]');
      else if (t === "k") k = !!document.getElementById("d-" + id);
      else if (t === "c") k = !!document.getElementById("c-" + id);
      else if (t === "p") k = !!document.getElementById("pc-" + id);
      else if (t === "b") k = !!document.getElementById("b-" + id);
      else if (t === "x") k = !!(D.LBL.x && D.LBL.x[id]);
      if (!k) out.push(c + " " + r);
    };
    D.CASES.forEach((c) => c.t.forEach((r) => chk(c.id, r)));
    D.IND.forEach((g) => (g.t || []).forEach((r) => chk("IND", r)));
    D.SYS.forEach((s) => s.t.forEach((r) => chk("SYS " + s.id, r)));
    const ids = new Set(D.CASES.map((c) => c.id));
    Object.keys(D.SYMP).forEach((s) => D.SYMP[s].forEach((i) => { if (!ids.has(i)) out.push("SYMP " + s + " " + i); }));
    return out;
  });
  const integ = await p.evaluate(() => {
    const D = window.ARUCIP_DATA, out = [], seen = {}, gids = new Set(D.GROUPS.map((g) => g.id));
    D.CASES.forEach((c) => {
      if (seen[c.id]) out.push("id repetido " + c.id); seen[c.id] = 1;
      if (!c.n) out.push("sin nombre " + c.id);
      (c.g || []).forEach((g) => { if (!gids.has(g)) out.push("grupo inexistente " + c.id + " " + g); });
      if (!c.g || !c.g.length) out.push("sin grupo " + c.id);
      if (!c.rec || !c.rec.length) out.push("sin guía Al recibirlo " + c.id);
    });
    return out;
  });
  const huer = await p.evaluate(() => {
    const D = window.ARUCIP_DATA, used = new Set();
    const add = (a) => (a || []).forEach((r) => { const [t, id] = r.split(":"); if (t === "t") used.add(id); });
    D.CASES.forEach((c) => add(c.t)); D.IND.forEach((g) => add(g.t)); D.SYS.forEach((s) => add(s.t));
    return [...new Set([...document.querySelectorAll("[data-tool]")].map((e) => e.dataset.tool))].filter((i) => !used.has(i));
  });
  console.log("     herramientas sin ningún caso/grupo que las enlace (informativo):", huer.length ? huer.join(", ") : "ninguna");
  /* ítem 77: las guías «Al recibirlo» y Emergencias no llevan dosis (número + unidad de dosis).
     Excepción conocida y anterior a la regla: alícuotas de fluidos en shock séptico (⚕ a validar). */
  const dosis = await p.evaluate(() => {
    const D = window.ARUCIP_DATA, out = [];
    const re = /\d+(?:[.,]\d+)?\s*(?:mg|mcg|µg|μg|ug|ng|g|mL|ml|L|mEq|mmol|UI|U|J|gammas?)(?:\s*\/\s*(?:kg|m2|m²|h|min|d[ií]a|dosis))+/i;
    const re2 = /\d+(?:[.,]\d+)?\s*(?:mg|mcg|µg|μg|mEq|UI|J)(?![a-záéíóú])/i;
    const PERM = ["Fluidos en alícuotas de 10–20 mL/kg"];
    const ver = (donde, x) => { if (typeof x !== "string") return; if ((re.test(x) || re2.test(x)) && !PERM.some((k) => x.indexOf(k) === 0)) out.push(donde + ": " + x.slice(0, 60)); };
    D.CASES.forEach((c) => (c.rec || []).forEach((x) => ver(c.id, x)));
    (function walk(o, k) { if (typeof o === "string") ver("TRIAGE " + k, o); else if (o && typeof o === "object") Object.keys(o).forEach((j) => walk(o[j], k || j)); })(D.TRIAGE, "");
    return out;
  });
  ok(dosis.length === 0, "guías «Al recibirlo» y Emergencias sin dosis" + (dosis.length ? ": " + dosis.join(" | ") : ""));
  ok(integ.length === 0, "integridad de data.js (ids, grupos, guías)" + (integ.length ? ": " + integ.join(", ") : ""));
  ok(bad.length === 0, "enlaces e ids válidos" + (bad.length ? ": " + bad.join(", ") : ""));
  const stat = await p.evaluate(() => ({ n: ARUCIP_DATA.CASES.length, rec: ARUCIP_DATA.CASES.filter((c) => c.rec).length }));
  console.log("     motivos:", stat.n, "con guía propia:", stat.rec);

  /* portada */
  ok(await p.evaluate(() => !document.getElementById("cover").hidden), "la portada se muestra al abrir");
  ok(await p.evaluate(() => getComputedStyle(document.getElementById("cv-go")).display === "none"), "no hay botón «Entrar»");
  await p.click("#cv-thm"); const m1 = await p.evaluate(() => document.documentElement.dataset.mode);
  await p.click("#cv-thm"); const m2 = await p.evaluate(() => document.documentElement.dataset.mode);
  ok(m1 === "dark" && m2 === "light", "interruptor claro/oscuro");
  const ecg = async () => p.evaluate(() => getComputedStyle(document.querySelector("#cv-ecg .pk-ecg svg")).transform);
  const e0 = await ecg(); await p.waitForTimeout(250);
  ok(e0 !== (await ecg()), "el ECG se mueve");

  /* buscador de la portada */
  const top = async (q) => { await p.fill("#cv-search input", q); await p.waitForTimeout(150); return p.evaluate(() => [...document.querySelectorAll("#cv-search li .ps-t")].map((x) => x.textContent)); };
  ok((await top("fieb"))[0] === "Fiebre", "predictivo: «fieb» → Fiebre");
  ok((await top("disnea"))[0] === "Dificultad respiratoria", "predictivo: sinónimo «disnea»");
  ok((await top("shok")).some((x) => /Shock/.test(x)), "predictivo: error de tipeo «shok»");
  { const tb = (await top("balance")).slice(0, 2).join(" | "); ok(/Hoja del día/.test(tb) && /Actividad diaria y cálculos/.test(tb), "predictivo: «balance» → Hoja del día y Actividad diaria y cálculos (" + tb + ")"); }
  await p.fill("#cv-search input", "shock septico"); await p.waitForTimeout(150); await p.click("#cv-search li"); await p.waitForTimeout(900);
  ok((await p.evaluate(() => document.querySelector("#v-casos h2").textContent)) === "Shock séptico", "elegir un motivo lo abre");

  /* botones de la portada */
  for (const [tab, v] of [["triage", "v-triage"], ["ind", "v-ind"], ["est", "v-est"], ["more", "v-more"]]) {
    p = await open(); await p.click("[data-tab=" + tab + "]"); await p.waitForTimeout(800);
    ok((await view(p)) === v && (await p.evaluate(() => document.getElementById("cover").hidden)), "botón de portada → " + v);
  }
  p = await open(); await p.click("#cv-paro"); await p.waitForTimeout(800);
  ok(await p.evaluate(() => { const o = document.getElementById("paro-ov"); return !!o && getComputedStyle(o).display !== "none"; }), "EMERGENCIA abre el modo PARO");

  /* app */
  p = await open(); await p.click("[data-tab=triage]"); await p.waitForTimeout(700); await ack(p);
  ok((await p.evaluate(() => [...document.querySelectorAll(".tabs button")].map((x) => x.textContent.trim()))).join("|") === "Emergencias y motivos de ingreso|Actividad diaria y cálculos|Estudios complementarios|Más", "botonera (4/12): Emergencias y motivos de ingreso · Actividad diaria y cálculos · Estudios complementarios · Más");
  ok(await p.evaluate(() => document.querySelectorAll("#v-est .est-c").length > 20 && document.querySelectorAll("#v-est [data-est-case]").length > 20), "Estudios complementarios: estudios por motivo de ingreso");
  await p.evaluate(() => window.ARUCIP_GO("calc")); await p.waitForTimeout(200);
  ok((await p.evaluate(() => document.querySelector(".tabs [aria-current=true]").dataset.v)) === "ind", "Cálculos queda dentro de Actividad diaria y cálculos");
  await p.evaluate(() => window.ARUCIP_GO("fav")); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.querySelector(".tabs [aria-current=true]").dataset.v === "more" && !!document.querySelector('#v-more [data-go="fav"]')), "Uso frecuente queda dentro de Más");
  await p.click(".tabs [data-v=est]"); await p.waitForTimeout(300);
  await p.evaluate(() => { document.querySelector("#v-est [data-est-case=shs]").closest("details").open = true; }); await p.click("#v-est [data-est-case=shs]"); await p.waitForTimeout(400);
  ok((await view(p)) === "v-casos" && (await p.evaluate(() => document.querySelector("#v-casos h2").textContent)) === "Shock séptico", "Estudios complementarios abre la guía del motivo");
  await p.click(".tabs [data-v=triage]"); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !!document.getElementById("cv-emer") && !!document.getElementById("cv-full")), "portada: botones Modo emergencia y Modo completo");
  await p.evaluate(() => window.ARUCIP_EMER.enter()); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !document.getElementById("v-emer").hidden && document.querySelectorAll("#v-emer .em-t").length >= 10 && getComputedStyle(document.querySelector(".tabs")).display === "none"), "Modo emergencia: lo esencial, sin la barra de abajo");
  await p.evaluate(() => window.ARUCIP_EMER.exit()); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !document.body.classList.contains("emer") && !document.getElementById("v-triage").hidden), "Modo completo vuelve a Emergencias y motivos");
  ok(await p.evaluate(() => !!document.querySelector('#v-more [data-go="acad"]') && document.querySelectorAll("#v-acad .ac-k").length >= 4), "Más › Académico con próximos congresos");
  ok(await p.evaluate(() => !!document.querySelector("#paro-ov .pv.pv-1s") && !!document.getElementById("pv-mic") && document.querySelector("#pv-info .pv-mv #pv-cgb") !== null), "Paro en una pantalla: lo no vital en «Más información» y botón de voz");
  ok(await p.evaluate(() => !!document.querySelector("#v-triage #em-paro") && !!document.querySelector("#v-triage .tri-svg") && !!document.querySelector('#v-triage [data-tool="pals"]')), "Emergencias tiene triángulo, botón PARO y Secuencia PALS");
  await p.click("#v-triage [data-go=cards]"); await p.waitForTimeout(300);
  ok((await view(p)) === "v-cards" && (await p.evaluate(() => document.querySelector(".tabs [aria-current=true]").dataset.v)) === "triage", "Cards se abre dentro de Emergencias");
  await p.click(".tabs [data-v=triage]"); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { const t = document.querySelector("#v-triage .tri-svg").textContent; return /Apariencia/.test(t) && /Coloración/.test(t) && !/Circulación/.test(t); }), "triángulo: Apariencia arriba, Esfuerzo respiratorio y Coloración abajo");
  ok(await p.evaluate(() => document.querySelectorAll("#v-triage .abc .abc-i").length === 5 && document.querySelectorAll("#v-triage .abc .abc-k").length === 5 && !document.querySelector("#em-mot").open), "ABCDE con letra grande y motivos plegados");
  await p.click("#em-mot summary"); await p.waitForTimeout(200);
  ok(await p.evaluate(() => ![...document.querySelectorAll("#em-mot .tile")].some((x) => /motivos/.test(x.textContent))), "grupos sin «N motivos»");
  await p.fill("#cs-search input", "asma"); await p.waitForTimeout(200);
  ok((await p.evaluate(() => document.querySelector("#cs-search li .ps-t").textContent)).startsWith("Crisis asm"), "buscador de Motivos: «asma»");
  await p.fill("#cs-search input", ""); await p.click("#em-mot [data-grp=cv]"); await p.waitForTimeout(200);
  ok(await p.evaluate(() => /herramientas de este aparato/i.test(document.querySelector("#v-casos").innerText)), "cada aspecto trae las herramientas del aparato");
  await p.evaluate(() => window.ARUCIP_HUBS.openCase("que")); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelectorAll("#v-casos .abc").length === 6 && !!document.querySelector("#v-casos .abc-E .em-slot #b-ch") && !!document.querySelector("#v-casos .abc-F .em-slot #b-fl")), "quemado: ABCDEF, el mapa para pintar dentro de la E y la fluidoterapia en la F");
  ok(await p.evaluate(() => !/Parkland/.test(document.querySelector("#v-casos .abc-C").textContent)), "quemado: la C no trae la reanimación del quemado");
  await p.click(".tabs [data-v=triage]"); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !!document.querySelector("#v-burn #b-ch") && !!document.querySelector("#v-burn #b-fl")), "el mapa vuelve a Quemados al salir del motivo");
  ok(await p.evaluate(() => document.querySelectorAll("#v-triage .tri-l").length === 3 && document.querySelectorAll("#v-triage .tlv").length === 3), "triángulo: lados desplegables y a dónde va el paciente");
  await p.click(".tabs [data-v=triage]"); await p.waitForTimeout(300);
  await p.click('#v-triage .em-qb[data-open="c-age"]'); await p.waitForTimeout(500);
  ok(await p.evaluate(() => { const vis = (el) => el && getComputedStyle(el).display !== "none"; return !document.getElementById("v-calc").hidden && vis(document.getElementById("c-age")) && [...document.querySelectorAll("#v-calc details.card")].filter(vis).length === 1; }), "Peso estimado abre solo esa calculadora");
  await p.click("#v-calc .solo-all"); await p.waitForTimeout(200);
  ok(await p.evaluate(() => [...document.querySelectorAll("#v-calc details.card")].filter((el) => getComputedStyle(el).display !== "none").length > 3), "«Ver todo» muestra todas las calculadoras");
  await p.click(".tabs [data-v=ind]"); await p.waitForTimeout(300);
  ok((await p.evaluate(() => document.querySelectorAll("#v-ind .dp-s").length)) === 9, "Actividad diaria: paso a paso con 9 pasos");
  await p.evaluate(() => { const b = document.querySelector('#v-ind [data-ind="todo"]'); if (b) b.click(); }); await p.waitForTimeout(200);
  ok((await p.evaluate(() => document.querySelectorAll("#v-ind .hl").length)) > 15, "Indicaciones y cálculos con accesos");
  await p.evaluate(() => { const b = document.querySelector('#v-ind [data-ind="paso"]'); if (b) b.click(); });
  await p.evaluate(() => window.ARUCIP_GO("fav")); await p.waitForTimeout(300);
  ok((await p.evaluate(() => [...document.querySelectorAll("#v-fav .fv b")].map((x) => x.textContent))).includes("Quemados"), "Favoritos: Quemados viene fijado");
  await p.click(".tabs [data-v=more]"); await p.waitForTimeout(300);
  await p.click("#v-more [data-fav-go=\"cat:Autocuidado\"]"); await p.evaluate(() => window.ARUCIP_GO("fav")); await p.waitForTimeout(200);
  ok((await p.evaluate(() => [...document.querySelectorAll("#v-fav .fv b")].map((x) => x.textContent))).includes("Autocuidado"), "se puede fijar Autocuidado");
  await p.click(".tabs [data-v=more]"); await p.click('#v-more a[data-cat="Autocuidado"]'); await p.waitForTimeout(400);
  ok((await p.evaluate(() => [...document.querySelectorAll("#tl > details[open] summary b")].map((x) => x.textContent))).includes("Autocuidado"), "Más › Autocuidado abre esa categoría");

  /* palabras que no deben verse */
  const words = [];
  for (const v of ["triage", "casos", "ind", "est", "fav", "more", "tools", "bib", "tips", "ck", "calc", "pocus", "burn", "cards"]) {
    await p.evaluate((x) => window.ARUCIP_GO(x), v);
    await p.evaluate(() => document.querySelectorAll(".view:not([hidden]) details").forEach((d) => (d.open = true)));
    const t = await p.evaluate(() => document.body.innerText);
    (t.match(/.{0,30}(biblia|\btips\b|picu pocket|funciona sin conexi).{0,30}/gi) || []).forEach((m) => words.push(v + ": " + m));
  }
  ok(words.length === 0, "sin «Biblia», «Tips», «Picu Pocket» ni «Funciona sin conexión»" + (words.length ? ": " + words.slice(0, 3).join(" | ") : ""));

  /* «Volver» en pantallas secundarias */
  p = await open(); await p.click("[data-tab=triage]"); await p.waitForTimeout(500); await ack(p);
  await p.evaluate(() => window.ARUCIP_GO("cards")); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !!document.querySelector("#v-cards [data-sb]")), "Cards tiene «Volver»");
  await p.click("#v-cards [data-sb]"); await p.waitForTimeout(300);
  ok((await view(p)) === "v-triage", "Volver desde Cards lleva a Emergencias");
  await p.click('.tabs button[data-v="more"]'); await p.waitForTimeout(200);
  await p.evaluate(() => window.ARUCIP_GO("calc")); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !!document.querySelector("#v-calc [data-sb]")), "Calculadoras tiene «Volver»");
  await p.click("#v-calc [data-sb]"); await p.waitForTimeout(300);
  ok((await view(p)) === "v-more", "Volver desde Calculadoras lleva a donde se estaba");
  for (const v of ["ck", "tools", "burn", "bib", "pocus", "tips"]) {
    await p.evaluate((x) => window.ARUCIP_GO(x), v); await p.waitForTimeout(150);
    ok(await p.evaluate((x) => !!document.querySelector("#v-" + x + " .back"), v), "«Volver» en " + v);
  }
  ok(errs.length === 0, "sin errores de consola" + (errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""));
  await b.close();
  console.log(fails ? "\n" + fails + " prueba(s) con falla" : "\nTodo bien");
  process.exit(fails ? 1 : 0);
})();
