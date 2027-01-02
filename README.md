# Arucip (antes Picu Pocket)

## REGLAS PARA QUIEN TRABAJE EN ESTE REPOSITORIO (leer primero)
- **No tocar la estética sin que Gonzalo lo pida**: logo, colores, tipografías, botones, portada, panel de emergencia, ECG y tarjetas están aprobados. Cualquier cambio visual se muestra primero en un HTML aparte.
- **Página pública (desde el 8/12/2026):** la app se publica en https://gpereira-ucip.github.io/picu-pocket/ (GitHub Pages sale de `main`). Después de cada versión probada: `bash tools/publicar_pagina.sh` (copia a `main` solo los archivos de la app). El trabajo se sigue haciendo en la rama `ccr-3af3e921-vfklyp`; a `main` solo se publica con ese script.
- **Botonera (4/12/2026, pedido de Gonzalo): 3 botones y Más**: Emergencias y motivos de ingreso · Actividad diaria y cálculos (las calculadoras van adentro) · Estudios complementarios (qué laboratorio, imágenes u otros estudios pedir; `js/estudios-complementarios/estudios.js`) · Más (con «Uso frecuente» adentro). No cambiarla sin su pedido.
- (Antes, 30/11: Emergencias y motivos de ingreso · Indicaciones diarias · Cálculos · Uso frecuente · Más (antes «Favoritos», ahora con pin para anclar). Motivos de ingreso va dentro de Emergencias, plegado debajo del ABCDE («Orientar el diagnóstico»). Gonzalo está por redefinir Indicaciones y cálculos (separar «Cálculos» y «Actividad diaria»): no la cambies sin su pedido.)
- (Antes: Emergencias · Motivos de ingreso · Indicaciones y cálculos · Favoritos · Más, acordada con Jorge Selandari.) Autocuidado y Calidad y seguridad van dentro de «Más» (no son botones de acceso rápido).
- No aparecen las palabras «Biblia», «Tips» ni «Funciona sin conexión». Lo que no se pudo reubicar está en Más › Otras recomendaciones.
- Sin dosis nuevas. Todo contenido clínico nuevo va marcado ⚕ «pendiente de revisión médica».
- Cada versión nueva cambia el número en la app (`index.html`: `var VER`, la tarjeta «Novedades de esta versión» y el bloque de Novedades; y la clave «Versión de prueba N» de `js/idiomas/motor-i18n.js`) y va primera en `CHANGELOG.md` (lo controla `tests/smoke.js`).
- Antes de subir: `NODE_PATH=$(npm root -g) node tests/smoke.js` debe terminar en «Todo bien».
- Pendientes y plan: ver `docs/PENDIENTES.md`.
- **El HTML que se le entrega al usuario es SIEMPRE `arucip.html` generado desde este repositorio**: `python3 tools/build_html.py` (después subirlo con el commit). Ningún otro HTML representa a Arucip.
- Trabajá y subí en lotes chicos (commit + push después de cada lote): si la sesión se corta por falta de uso disponible, no se pierde nada.
- **Publicación (PWA en GitHub Pages)**: el sitio de Jorge es `arucip/pruebas` (rama `main`, raíz). Después de subir cambios a esta rama, publicar con `tools/publicar_pruebas.sh <clon de pruebas>` (cada ejecución = una versión nueva, con el commit de origen). Requiere agregar `arucip/pruebas` a la sesión (add_repo, con push).
- **17/11/2026: la estructura modular completa y los idiomas francés y alemán son PRIORIDAD 0** (ver docs/PENDIENTES.md): carpetas por sector con nombres descriptivos, mapa en docs/MAPA.md.
- **Estructura modular (decisión de Gonzalo del 12/11/2026, a partir de la prueba `arucip/modular1` de Jorge)**: de acá en adelante cada parte de la app va en su propio archivo y `index.html` se va achicando de a poco. Reglas: (1) todo lo NUEVO (datos, herramientas, textos largos) se escribe en un archivo propio dentro de `js/` o `js/datos/`, no dentro de `index.html`; (2) lo que ya está en `index.html` se saca de a un bloque por vez, sin cambiar ni una coma del contenido, y solo si después pasan `tests/smoke.js` y `tests/offline.js`; (3) todo archivo nuevo se agrega a `ASSETS` en `sw.js`; (4) `arucip.html` sigue siendo un solo archivo: `tools/build_html.py` vuelve a meter todo adentro. El plan y lo que falta separar están en `docs/PENDIENTES.md` («ESTRUCTURA MODULAR»).
- **Pedidos y errores por issues (decisión de Gonzalo del 12/11/2026)**: Jorge, Eduardo y Gonzalo cargan cada sugerencia o cosa que no funciona como un issue en https://github.com/gpereira-ucip/picu-pocket/issues (uno por tema). Gonzalo los revisa y los conversa con Claude; **ningún issue se implementa solo**: las tareas programadas no toman issues por su cuenta si Gonzalo no lo indicó en `docs/PENDIENTES.md`.
- Cada corrida programada empieza sin memoria de las conversaciones con Gonzalo: lo acordado está en este README y en `docs/PENDIENTES.md`. Si se acuerda algo nuevo, se escribe ahí.


Ayuda rápida para cuidados intensivos pediátricos. PWA sin dependencias que funciona sin conexión.
Basada en AR-UCIP (Argentina). Autor: Gonzalo G. Pereira.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | App completa (HTML, estilos y lógica base). |
| `css/portada.css` | Capa visual: logotipo, botones y portada (aprobada: no tocar). |
| `css/nucleo/barra-peso-y-red.css` | Estilo de la insignia de red, la barra de peso y «nuevo paciente», separado de `index.html` el 30/11 (sin cambios). |
| `css/nucleo/retoques-v20.css` | Retoques de estética v20 (pestañas, tarjetas, botonera de quemados), separados de `index.html` el 3/12 (sin cambios). |
| `css/nucleo/estilos-base.css` | Estilos base de la app (el `<style>` grande de `index.html`), separados el 16/12 (sin cambios). |
| `css/nucleo/identidad-visual.css` | Capa de identidad visual (bastón de Esculapio, paleta), separada de `index.html` el 10/12 (sin cambios). |
| `css/nucleo/herramientas-checklists.css`, `css/nucleo/herramientas-guias.css` | Estilos de checklists y de guías/herramientas (.pv-*), separados de `index.html` el 11/12 (sin cambios). |
| `css/nucleo/tablet-y-accesos.css` | Tablet y horizontal en dos columnas y accesos rápidos editables, separados de `index.html` el 4/12 (sin cambios). |
| `css/nucleo/capas-diseno-v33-v34.css` | Capas de diseño v33 y v34 (tipografía, tarjetas, botones, paleta), separadas de `index.html` el 7/12 (sin cambios). |
| `css/quemados/ajustes-quemados.css` | Ajustes de la botonera lateral de quemados, separados de `index.html` el 2/12 (sin cambios). |
| `css/hubs.css` | Estilos de Emergencias, Motivos de ingreso e Indicaciones y cálculos. |
| `js/data.js` | Datos de Emergencias (`TRIAGE`), aparatos (`SYS`), Motivos de ingreso (`CASES`, `GROUPS`, `SYMP`) e Indicaciones y cálculos (`IND`). Se edita acá para agregar casos. |
| `js/datos/noimg.js`, `js/datos/cards.js`, `js/datos/pocus-img.js`, `js/pals-algoritmos/pals-cuerpo-extrano.js`, `js/pals-algoritmos/pals-equipos.js` | Solo datos, separados de `index.html` el 12/11: imágenes de las fichas de procedimientos (`NOIMG`), Cards por peso (`CARDS`) e imágenes de POCUS (`IMG`, `IMGX`); y, desde el 13/11, los nodos del algoritmo de cuerpo extraño (`PALS_CUERPO`) y, desde el 14/11, el texto de equipos de alto rendimiento (`PALS_EQUIPO`). Se cargan antes del código de `index.html`. |
| `js/idiomas/motor-i18n.js` | Motor de idiomas (`ARUCIP_I18N`: selector, traducción de la pantalla y textos base es/en/pt), separado de `index.html` el 22/12 (sin cambios). Se carga antes de los diccionarios. |
| `js/idiomas/traducciones-1.js`, `js/idiomas/traducciones-2.js` | Diccionario en/pt (los `Object.assign` de `I18N`): el 1 con v0.3 a 0.49 (separado el 16/11) y el 2 con v0.50 en adelante: modo PARO, portada y créditos (separado el 17/11). Se cargan justo después del script de i18n, en ese orden. |
| `js/notas-practicas/notas-practicas.js` | Notas prácticas por tema (`ARUCIP_NOTAS_PRACTICAS`), separadas de `index.html` el 22/11. Se cargan antes del código de `index.html`. |
| `js/notas-practicas/asincronias-ventilador.js` | Texto de «Asincronías paciente-ventilador» (`ARUCIP_ASINC`), separado de `index.html` el 1/1/2027 (sin cambios). Se carga antes del código de `index.html`. |
| `js/pocus-ecografia/accesos-vasculares.js` | Guía «Accesos vasculares ecoguiados» de POCUS (`ARUCIP_POCUS_ACCESOS`), separada de `index.html` el 24/11. |
| `js/formulas-y-preparaciones/formulas-rapidas.js` | Tabla `BB` (fórmulas rápidas y preparaciones), separada de `index.html` el 23/11. Se carga antes del código de `index.html`. |
| `js/formulas-y-preparaciones/formulas-leches.js` | Tabla `FORMULAS` (leches y fórmulas), separada de `index.html` el 19/11. Se carga antes del código de `index.html`. |
| `js/pals-algoritmos/pals-opioides.js` | Pasos del algoritmo «Emergencia por opioides» (`PALS_OPIO`), separados de `index.html` el 25/11. Se carga antes del código de `index.html`. |
| `js/pals-algoritmos/pals-shock.js` | Pasos del algoritmo «Shock: reconocimiento y tipo» (`PALS_SHOCK`), separados de `index.html` el 26/11. Se carga antes del código de `index.html`. |
| `js/pals-algoritmos/pals-respiratorio.js` | Pasos del algoritmo «Problema respiratorio: gravedad y tipo» (`PALS_RESP`), separados de `index.html` el 27/11. Se carga antes del código de `index.html`. |
| `js/pals-algoritmos/pals-taquicardia.js` | Pasos del algoritmo «Taquicardia con pulso» (`PALS_TAQUI`), separados de `index.html` el 27/11. Las dosis y la calculadora siguen en `T.taqui`. Se carga antes del código de `index.html`. |
| `js/pals-algoritmos/pals-bradicardia.js` | Pasos del algoritmo «Bradicardia con pulso» (`PALS_BRADI`), separados de `index.html` el 27/11. Las dosis y la calculadora siguen en `T.bradi`. Se carga antes del código de `index.html`. |
| `js/nucleo/decimales-coma-o-punto.js` | Decimales con coma o punto en los campos numéricos (`ARUCIP_NUM`), separado de `index.html` el 18/12 (sin cambios). Se carga en `<head>`. |
| `js/nucleo/peso-en-calculadoras.js` | Tarjeta de peso único que alimenta todas las calculadoras, separada de `index.html` el 20/12 (sin cambios). |
| `js/nucleo/peso-sincronizado.js` | Peso sincronizado entre los campos de peso de la app y las herramientas (se guarda y precarga), separado de `index.html` el 24/12 (sin cambios). |
| `js/nucleo/pestana-activa.js` | Marca en el `<body>` la pestaña activa de la botonera (`data-v`), separada de `index.html` el 25/12 (sin cambios). |
| `js/nucleo/endocrino-en-calculadoras.js` | Pone las herramientas de endocrino (CAD y EHH) dentro de Calculadoras, separada de `index.html` el 28/12 (sin cambios). |
| `js/nucleo/registro-service-worker.js` | Registro del service worker (`sw.js`), separado de `index.html` el 30/12 (sin cambios). |
| `js/nucleo/portada-de-apertura.js` | Abre la portada al entrar (una vez por sesión) y al tocar el logo, separada de `index.html` el 31/12 (sin cambios). |
| `js/nucleo/textos-acerca-e-instalar.js` | Textos de «Acerca de esta versión» (`ARUCIP_ACERCA`) e «Instalar la app» (`ARUCIP_INSTALAR`), separados de `index.html` el 2/1/2027 (sin cambios). Se carga antes del código de `index.html`. |
| `js/nucleo/personas-intervinientes.js` | Personas intervinientes y agradecimientos (`ARUCIP_CREDITS`, `ARUCIP_CRED`), separadas de `index.html` el 23/12 (sin cambios). Para sumar a alguien se edita acá. |
| `js/nucleo/audio-iphone.js` | Sonido en iPhone que respeta el botón de silencio (`ARUCIP_SND`), separado de `index.html` el 19/12 (sin cambios). Se carga en `<head>`. |
| `js/nucleo/herramientas-internet-y-peso.js` | Aviso de herramientas que requieren internet, peso del paciente visible y «Nuevo paciente», separado de `index.html` el 17/12 (sin cambios). |
| `js/nucleo/sinonimos-buscador.js` | Sinónimos del filtro de herramientas (`SYN`), separados de `index.html` el 27/11. Se carga antes del código de `index.html`. |
| `js/quemados/siluetas-quemados.js` | Datos de las siluetas del mapa de quemaduras (`SIL`, `SPEC`), separados de `index.html` el 27/11. Se carga antes del código de `index.html`. |
| `js/indicaciones-y-calculos/tablas-calculadoras.js` | Tablas de las calculadoras y escalas (`D`), separadas de `index.html` el 27/11. Se carga antes del código de `index.html`. |
| `js/idiomas/frances-aleman-2.js` | Francés y alemán, tanda 2 (27/11): nombres de los 12 grupos y los 87 motivos de ingreso. Se carga después de `frances-aleman.js`. |
| `js/idiomas/frances-aleman-3.js` | Francés y alemán, tanda 3 (27/11): textos fijos de Emergencias, aparatos y sistemas e Indicaciones y cálculos. Se carga después de `frances-aleman-2.js`. |
| `js/idiomas/frances-aleman-4.js` | Francés y alemán, tanda 4 (28/11): tarjetas de Emergencias (triángulo, ABCDE, «lo que sigue»). Se carga después de `frances-aleman-3.js`. |
| `js/estudios-complementarios/estudios.js` | Botón «Estudios complementarios» (4/12): junta, por motivo de ingreso, las frases de las guías «Al recibirlo» que nombran estudios; lo que falta redactar figura «En preparación» (⚕). |
| `js/hubs.js` | Arma las pantallas de Emergencias, Motivos de ingreso e Indicaciones y cálculos con enlaces a lo que ya tiene la app. |
| `js/buscador.js` | Buscador general predictivo de la portada (siglas, sinónimos, tildes y un error de tipeo). |
| `js/portada.js` | Lógica de la portada, «‹ Volver» de las pantallas secundarias y traducciones. |
| `js/migrate.js` | Migra datos locales `picu-*` → `arucip-*` (se carga en `<head>`). |
| `tests/smoke.js` | Pruebas (Playwright): integridad de `data.js`, enlaces, botonera, buscador, «Volver», palabras prohibidas y guías sin dosis. |
| `tests/offline.js` | Prueba sin conexión: todo lo que usa la app está en `ASSETS` de `sw.js` y, sin red, abre y navega igual. `NODE_PATH=$(npm root -g) node tests/offline.js`. Correrla si se agregan o quitan archivos. |
| `tools/build_html.py` | Arma `arucip.html` (un solo archivo) desde el repositorio. |
| `tools/publicar_pruebas.sh` | Publica la PWA en `arucip/pruebas`. |
| `tools/build_validacion.js` | Arma `docs/VALIDACION.md`: las guías «Al recibirlo» para que los médicos tilden cuáles quedan validadas. Conserva los tildes y lo anotado al regenerar. |
| `CHANGELOG.md`, `docs/PENDIENTES.md` | Resumen por versión; pendientes y acuerdos. |
| `assets/arucip-mark.svg` | Logotipo: «P» de UCIP con la vara de Esculapio (fuente de los íconos). |
| `assets/arucip-mark-alt.svg` | Logotipo alternativo (cabeza con engranajes, libro y estetoscopio), sin usar todavía. |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | PWA / sin conexión. Al publicar, cambiar `CACHE` en `sw.js`. |

## Notas de la v0.50
- Renombrado «PICU Pocket» → «Arucip» (UI, manifest, service worker, claves de almacenamiento). Las menciones a ARUCIP como fuente clínica no se tocaron.
- Portada con acceso directo a PARO, logotipo nuevo, botones rediseñados e íconos nuevos.
- Pendiente: la URL pública (`gpereira-ucip.github.io/picu-pocket`) sigue usando el nombre del repositorio; renombrar el repo a `arucip` requiere hacerlo en GitHub y actualizar esas 3 referencias en `index.html`.

## v0.51
- Barra inferior nueva: Triage (ABC), Sistemas, Casos, Cards y Más. Checklists, Cálculos, POCUS y Quemados pasaron a «Más» y se llega a ellos desde las secciones nuevas.
- Casos: 87 motivos (87 con guía «Al recibirlo» propia) de ingreso a UCIP en 12 grupos, con qué hacer al recibir al paciente y las herramientas útiles (incluye recepción del quemado, shock séptico e insuficiencia cardíaca).
- Portada: los botones replican la barra inferior; se quitó «Entrar».
- Créditos: Jorge Selandari, Eduardo Motto y Gonzalo G. Pereira, en ese orden.
- Las secciones nuevas están en español; las herramientas que enlazan conservan su traducción.

## v0.52
- Service worker «red primero» (idea de Jorge): ya no hace falta subir la versión de CACHE al publicar; solo editar ASSETS si se agregan o quitan archivos.
- Íconos de la app (PWA) reemplazados por los que mandó Jorge Selandari (cabeza con engranajes, «AR-UCIP»), «por ahora». Los de «Volver a ARUCIP» quedan en `assets/volver/` (sin usar todavía), junto con `icon-349` y `icon-maskable-640` en `assets/`.
- Pendientes que salieron de la charla con Jorge (para acordar con él y Eduardo antes de tocar): botones inferiores (Emergencias, Favoritos, Aspectos y Sistemas, Calidad y Seguridad, Autocuidado), capítulos como etiquetas, campo «paciente actual» (peso/edad/género/talla), formulario de prompt a IAR1, texto predictivo en la búsqueda.

## v0.53 · portada nueva
- Portada rehecha según el diseño que pidió Gonzalo: emblema de la cabeza con engranajes, título ARUCI + P con vara de Esculapio, tagline, botón «Entrar», panel con interruptor de modo claro/oscuro, botón EMERGENCIA (abre el modo PARO) y ECG animado, y «Con la colaboración de» Fundación Garrahan.
- Se toca el logo del encabezado para volver a verla. El ECG respeta «reducir movimiento».
- Se quitaron de la portada los 5 accesos (están en la barra inferior de la app).

## Pendiente de diseño · propuesta de Jorge (a acordar con Jorge y Eduardo antes de implementar)
Nueva barra inferior propuesta:
1. **Buscador general en la portada** con predictivo que funcione bien (busca en toda la app).
2. **Emergencias**: correcto como está, con la secuencia PALS.
3. **Motivo de ingreso a la unidad**: un solo botón dividido por aspectos (reemplaza la diferencia entre «aparatos y sistemas» y «cuadros clínicos»; junta Sistemas y Casos). Con buscador predictivo propio de aparatos, signos, síntomas, etc.
4. **Indicaciones y cálculos** (título tentativo), para el día a día asistencial: balances, indicaciones diarias, periodicidad de estudios complementarios, qué solicitar y cuándo. Sería el botón más práctico para el personal en actividad.
5. **Favoritos / uso frecuente**: fijar botones o secciones para personalizar la app según la tarea diaria más frecuente.
6. **Más**, ordenado. Autocuidado y Calidad y Seguridad NO llevan botón de acceso rápido: van como espacio claro dentro de «Más». Idea abierta: ponderar un reporte de eventos, normas, etc.

Nota clínica: «Indicaciones diarias» y «periodicidad de estudios» son contenido nuevo que debe redactar o validar un médico del servicio; no se inventa.

## v0.54 · botonera de Jorge
- Barra: **Emergencias** (PARO, Secuencia PALS, Cards, buscador y ABC) · **Motivos de ingreso** (por aspecto, con las herramientas de cada aparato y buscador por signo, síntoma, aparato o motivo) · **Indicaciones y cálculos** (balances, nutrición, analgosedación, infusiones, pase y escalas; «indicaciones diarias» y «estudios: qué pedir y cuándo» quedan como pendientes de redacción médica) · **Favoritos** (apartados y herramientas fijados como tarjetas) · **Más** (ordenado: herramientas, Autocuidado, Calidad y seguridad, IA, otras recomendaciones, la app).
- Portada: buscador general predictivo (`js/buscador.js`) con tolerancia a acentos y a un error de tipeo.
- `js/data.js`: `SYMP` (signos y síntomas → motivos, ⚕ a revisar), `SYMP_SYN`, `ALIAS`, `SYSMAP`, `IND`.

## Cómo agregar un caso, una guía o un enlace a una herramienta (paso a paso)
Todo el contenido de Motivos de ingreso está en `js/data.js`. No hace falta tocar `js/hubs.js` ni el diseño.
1. **Caso nuevo**: en `CASES` (después del bloque del grupo que corresponda) agregar
   `{ id: "xyz", n: "Nombre visible", g: ["cv"], rec: ["punto 1", "punto 2"], t: ["t:pals", "c:inf"] }`.
   - `id`: corto, único (el chequeo de integridad de `tests/smoke.js` falla si se repite).
   - `g`: ids de `GROUPS` donde aparece (deben existir).
   - `rec`: guía «Al recibirlo», cualitativa y **sin dosis nuevas**. Todo contenido clínico nuevo es ⚕ pendiente de revisión médica: anotarlo en `docs/PENDIENTES.md`.
   - `t`: herramientas ya existentes con el formato `tipo:id` (ver el comentario al inicio de `data.js`: `t:` herramienta, `k:` checklist, `c:` calculadora, `p:` POCUS, `b:` quemados, `x:` secciones). Lo de `BASE` se agrega solo.
2. **Guía en un caso existente**: completar o editar su campo `rec`.
3. **Enlace a una herramienta**: agregar `"tipo:id"` al campo `t` del caso. Solo a herramientas que ya existen; una referencia rota hace fallar las pruebas.
4. **Signos y síntomas**: `SYMP` (síntoma → ids de casos), con sinónimos en `SYMP_SYN` y siglas en `ALIAS`.
5. Probar: `NODE_PATH=$(npm root -g) node tests/smoke.js` (debe terminar en «Todo bien»).
6. Si cambió el nombre o la guía (`rec`) de algún caso: `node tools/build_validacion.js` (actualiza `docs/VALIDACION.md` sin perder lo que tildaron los revisores).
7. Commit + push a la rama de trabajo.

## Cómo se arma arucip.html (reproducible)
`python3 tools/build_html.py` lee `index.html`, incrusta `css/*.css`, `js/*.js` y las imágenes de `assets/` (base64) y escribe `arucip.html` en la raíz; sale con error si queda alguna referencia sin incrustar. Después: `node tests/smoke.js arucip.html` y subir `arucip.html` con el commit. Los íconos NO se regeneran con `tools/make_assets.js` (pisaría los actuales).
