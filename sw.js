/* Arucip · service worker (funcionamiento sin conexión)
 * Estrategia: RED PRIMERO. El caché es solo respaldo sin conexión.
 * - Cada carga con conexión revalida con el servidor (cache:'no-cache' => 304 liviano si no hubo cambios).
 * - Si la red tarda más de TIMEOUT_MS o falla, responde con la copia guardada.
 * - El contenido nuevo NO depende de cambiar este archivo: no hace falta subir versión al publicar.
 *   Solo editá ASSETS si agregás o quitás archivos.
 * Idea y base: Jorge Selandari. */
var CACHE = "arucip";
var TIMEOUT_MS = 4000;
var ASSETS = ["./", "index.html", "css/hubs.css", "css/nucleo/estilos-base.css", "css/nucleo/barra-peso-y-red.css", "css/nucleo/identidad-visual.css", "css/nucleo/herramientas-checklists.css", "css/nucleo/herramientas-guias.css", "css/quemados/ajustes-quemados.css", "css/nucleo/retoques-v20.css", "css/nucleo/tablet-y-accesos.css", "css/nucleo/capas-diseno-v33-v34.css", "css/portada.css", "js/data.js", "js/indicaciones-y-calculos/dia-paso-a-paso.js", "js/indicaciones-y-calculos/peso-ideal.js", "js/hubs.js", "js/estudios-complementarios/estudios-guias.js", "js/estudios-complementarios/estudios-guias-2.js", "js/estudios-complementarios/seguimiento-lab.js", "js/estudios-complementarios/estudios.js", "css/nucleo/pulido-final.css", "js/nucleo/pulido-final.js", "css/emergencias/paro-una-pantalla.css", "css/emergencias/emergencias-compacta.css", "js/emergencias/paro-una-pantalla.js", "css/emergencias/modo-emergencia.css", "js/emergencias/modo-emergencia.js", "js/academico/academico.js", "js/portada.js", "js/buscador.js", "js/migrate.js", "js/datos/noimg.js", "js/datos/cards.js", "js/datos/pocus-img.js", "js/pals-algoritmos/pals-cuerpo-extrano.js", "js/pals-algoritmos/pals-equipos.js", "js/pals-algoritmos/pals-opioides.js", "js/pals-algoritmos/pals-shock.js", "js/pals-algoritmos/pals-respiratorio.js", "js/pals-algoritmos/pals-taquicardia.js", "js/pals-algoritmos/pals-bradicardia.js", "js/indicaciones-y-calculos/tablas-calculadoras.js", "js/quemados/quemados-nutricion.js", "js/quemados/siluetas-quemados.js", "js/nucleo/sinonimos-buscador.js", "js/nucleo/audio-iphone.js", "js/nucleo/decimales-coma-o-punto.js", "js/nucleo/herramientas-internet-y-peso.js", "js/nucleo/peso-en-calculadoras.js", "js/nucleo/peso-sincronizado.js", "js/nucleo/pestana-activa.js", "js/nucleo/endocrino-en-calculadoras.js", "js/nucleo/registro-service-worker.js", "js/nucleo/portada-de-apertura.js", "js/nucleo/personas-intervinientes.js", "js/nucleo/textos-acerca-e-instalar.js", "js/formulas-y-preparaciones/formulas-leches.js", "js/notas-practicas/notas-practicas.js", "js/notas-practicas/asincronias-ventilador.js", "js/formulas-y-preparaciones/formulas-rapidas.js", "js/pocus-ecografia/notas-unidad.js", "js/pocus-ecografia/accesos-vasculares.js", "js/hemoderivados/guia-nhsbt.js", "js/idiomas/motor-i18n.js", "js/idiomas/traducciones-1.js", "js/idiomas/traducciones-2.js", "js/idiomas/frances-aleman.js", "js/idiomas/frances-aleman-2.js", "js/idiomas/frances-aleman-3.js",  "js/idiomas/frances-aleman-4.js",
  "assets/emblem-ar-ucip.png", "assets/logo-emblem-light.png", "assets/logo-emblem-dark.png", "assets/logo-wordmark-light.png", "assets/logo-wordmark-dark.png", "assets/qr-app.svg", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(ASSETS.map(function (u) { return c.add(new Request(u, { cache: "reload" })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function fromCache(req) {
  return caches.match(req, { ignoreSearch: true }).then(function (hit) {
    return hit || (req.mode === "navigate" ? caches.match("index.html") : undefined);
  });
}
function networkFirst(e) {
  var req = e.request, network = fetch(req, { cache: "no-cache" });
  e.waitUntil(network.then(function (res) {
    if (!res.ok) return;
    var copy = res.clone();
    return caches.open(CACHE).then(function (c) { return c.put(req, copy); });
  }).catch(function () {}));
  return new Promise(function (resolve) {
    var done = false;
    function finish(r) { if (!done) { done = true; resolve(r); } }
    var t = setTimeout(function () { fromCache(req).then(function (h) { if (h) finish(h); }); }, TIMEOUT_MS);
    network.then(function (res) {
      clearTimeout(t);
      if (res.ok) finish(res); else fromCache(req).then(function (h) { finish(h || res); });
    }).catch(function () {
      clearTimeout(t);
      fromCache(req).then(function (h) { finish(h || Response.error()); });
    });
  });
}
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(networkFirst(e));
});
