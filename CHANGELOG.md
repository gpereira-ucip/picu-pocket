# Arucip · CHANGELOG

Resumen por versión (el detalle está en el README y en docs/PENDIENTES.md).
⚕ = contenido clínico pendiente de revisión médica. No se agregaron dosis nuevas.

## 02/01/2027 · v0.107 · Código por sector (Acerca de e Instalar la app)
- Los textos de «Acerca de esta versión» e «Instalar la app» (unos 11 mil caracteres dentro de index.html) pasaron a js/nucleo/textos-acerca-e-instalar.js, sin cambiar el contenido (comparado antes y después, también en arucip.html). En ASSETS de sw.js. Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 01/01/2027 · v0.106 · Código por sector (asincronías paciente-ventilador)
- El texto de «Asincronías paciente-ventilador» (7 mil caracteres dentro de index.html) pasó a js/notas-practicas/asincronias-ventilador.js, sin cambiar el contenido (comparado antes y después, también en arucip.html). En ASSETS de sw.js. Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 31/12/2026 · v0.105 · Código por sector (apertura de la portada)
- El script que abre y cierra la portada (17 líneas de index.html) pasó a js/nucleo/portada-de-apertura.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 30/12/2026 · v0.104 · Código por sector (registro del service worker)
- El script que registra el service worker (1 línea de index.html) pasó a js/nucleo/registro-service-worker.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 29/12/2026 · v0.103 · Fechas correctas en Novedades
- Cada armado de arucip.html le ponía la fecha del día también a versiones viejas: la 0.85 y la 0.78 figuraban como del 28/12 (son del 11/12 y 8/12). Corregido; `tools/build_html.py` ahora cambia solo la fecha de la versión actual y `tests/smoke.js` lo controla. Sin cambios clínicos ni de estética.

## 28/12/2026 · v0.102 · Código por sector (endocrino en Calculadoras)
- El script que ubica las herramientas de endocrino (CAD y EHH) dentro de Calculadoras (1 línea de index.html) pasó a js/nucleo/endocrino-en-calculadoras.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 27/12/2026 · v0.101 · La app muestra la versión correcta
- Entre la v0.90 y la v0.100 la app siguió diciendo «Versión 0.89» (en Más, en Novedades y en el correo de «Reportar un error»). Ahora muestra 0.101 (también se corrigieron las claves de inglés y portugués, que apuntaban a «0.2»).
- Novedades suma un bloque de la 0.101. `tests/smoke.js` falla si la versión de la app no coincide con la primera del CHANGELOG. Sin cambios clínicos ni de estética.

## 25/12/2026 · v0.100 · Código por sector (pestaña activa)
- El script que marca la pestaña activa de la botonera (1 línea de index.html) pasó a js/nucleo/pestana-activa.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 24/12/2026 · v0.99 · Código por sector (peso sincronizado)
- El script que sincroniza el peso entre los campos de la app (11 líneas de index.html) pasó a js/nucleo/peso-sincronizado.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 23/12/2026 · v0.98 · Código por sector (créditos)
- El script de personas intervinientes (ARUCIP_CREDITS, index.html) pasó a js/nucleo/personas-intervinientes.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 22/12/2026 · v0.97 · Código por sector (motor de idiomas)
- El motor de idiomas (ARUCIP_I18N, 113 líneas de index.html) pasó a js/idiomas/motor-i18n.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 21/12/2026 · v0.96 · Más enlaces entre motivos y herramientas
- data.js (campo t): soporte nutricional (+ electrolitos), posoperatorio de cirugía mayor (+ WAT-1), trasplante (+ acceso vascular), traslado crítico (+ acceso vascular). Solo enlaces a herramientas existentes; sin contenido clínico nuevo ni dosis. 87 de 87 guías «Al recibirlo» completas. ⚕ revisar que la asociación sea pertinente.

## 20/12/2026 · v0.95 · Código por sector (cuarto script inline)
- El script «peso único en las calculadoras» (tarjeta #gw-card, 19 líneas de index.html) pasó a js/nucleo/peso-en-calculadoras.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 19/12/2026 · v0.94 · Código por sector (tercer script inline)
- El script de audio para iPhone (ARUCIP_SND: el sonido respeta el botón de silencio, ~7 líneas del <head> de index.html) pasó a js/nucleo/audio-iphone.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 18/12/2026 · v0.93 · Código por sector (segundo script inline)
- El script de decimales con coma o punto (ARUCIP_NUM, 13 líneas del <head> de index.html) pasó a js/nucleo/decimales-coma-o-punto.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 17/12/2026 · v0.92 · Código por sector (primer script inline)
- El script «herramientas que requieren internet + peso visible + Nuevo paciente» (27 líneas de index.html) pasó a js/nucleo/herramientas-internet-y-peso.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética.

## 16/12/2026 · v0.91 · css por sector (octavo bloque)
- El <style> grande de index.html (466 líneas) pasó a css/nucleo/estilos-base.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js). CSS resultante de arucip.html idéntico. Sin cambios clínicos ni de estética.

## 15/12/2026 · v0.90 · Más enlaces entre motivos y herramientas
- data.js (campo t): falla de extubación (+ setting del respirador), masa mediastínica (+ acceso vascular), intoxicación medicamentosa (+ Glasgow, lactato), vía aérea quirúrgica/ORL (+ analgosedación), dependencia tecnológica (+ EAB), deterioro en sala (+ shock y problema respiratorio: reconocimiento). Solo enlaces a herramientas existentes; sin contenido clínico nuevo ni dosis. 87 de 87 guías «Al recibirlo» completas. ⚕ revisar que la asociación sea pertinente.

## 0.89 · 14/12/2026
- Peso ideal en analgosedación para obesos (OMS 2007 IMC p50 5–18 años; Devine adultos — Pai y Paloucek 2000; Gaeta 2022). ⚕ Pendiente de revisión médica.
- Cuerpo extraño (algoritmos PALS): botones con texto largo ya no desbordan.
- Portada: «Modo emergencia» sin cortar en pantallas de 360 px.

## 14/12/2026 · v0.88 · Más enlaces entre motivos y herramientas
- data.js (campo t): emergencia hipertensiva (+ acceso vascular, electrolitos), tétanos/botulismo (+ EAB), abdomen agudo (+ shock: reconocimiento y tipo, electrolitos), desnutrición grave (+ electrolitos, acceso vascular). Solo enlaces a herramientas existentes; sin contenido clínico nuevo ni dosis. 87 de 87 guías «Al recibirlo» completas. ⚕ revisar que la asociación sea pertinente.

## 13/12/2026 · v0.87 · Más enlaces entre motivos y herramientas
- data.js (campo t): encefalopatía hipóxico-isquémica (+ EAB, lactato), trauma raquimedular (+ shock: reconocimiento y tipo), Guillain-Barré (+ EAB), partes blandas (+ shock: reconocimiento y tipo). Solo enlaces a herramientas existentes; sin contenido clínico nuevo ni dosis. 87 de 87 guías «Al recibirlo» completas.

## 12/12/2026 · v0.86 · Enlaces entre motivos y herramientas
- data.js (campo t): taponamiento (+ shock: reconocimiento y tipo, lactato), neumotórax/derrame (+ analgosedación, EAB), hiperkalemia (+ acceso vascular), ahogamiento (+ ecografía pulmonar, Glasgow). Solo enlaces a herramientas existentes; sin contenido clínico nuevo ni dosis. 87 de 87 guías «Al recibirlo» completas.

## 11/12/2026 · v0.85 · Anticuerpos irregulares y balance nitrogenado
- js/estudios-complementarios/seguimiento-lab.js: recordatorio L-M-V de anticuerpos irregulares (práctica del servicio; fundamento BSH/Milkins 2013: muestra ≤3 días si transfusión en los últimos 3 meses) en Quemados (tarjeta b-lab), paso a paso del día y Estudios (que, tph, ptx). T.balN: balance nitrogenado (proteínas/6,25 − urea urinaria×0,467 − pérdidas no urinarias que define el servicio) y seguimiento nutricional (Mehta 2017; Rousseau 2013). ⚕ pendiente de revisión.

## 11/12/2026 · v0.84 · Modo emergencia: una sola tarjeta de peso
- modo-emergencia.js: tarjeta única (peso + dosis de paro). Al entrar pide el peso (resaltado) y ofrece «Usar N kg» si hay uno anterior; las dosis aparecen cuando el peso está confirmado.
- Barra de modos solo en la pantalla principal del modo emergencia (body.em-home); sin hueco arriba en las subpantallas.

## 11/12/2026 · v0.83 · css por sector (séptimo bloque)
- Los dos <style> de la línea 509 de index.html (estilos de checklists y de guías/herramientas, 359 líneas) pasaron a css/nucleo/herramientas-checklists.css y css/nucleo/herramientas-guias.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js). CSS resultante de arucip.html idéntico al anterior. Sin cambios clínicos ni de estética.

## 10/12/2026 · v0.82 · css por sector (sexto bloque)
- La capa «identidad visual» (<style> final de index.html) pasó a css/nucleo/identidad-visual.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js). Sin cambios clínicos ni de estética.

## 9/12/2026 · v0.81 · Actividad diaria: paso a paso, todo y cálculos
- js/indicaciones-y-calculos/dia-paso-a-paso.js: 9 pasos del día según el orden de trabajo de Gonzalo (I-PASS → plan → contingencias → interconsultores → enfermería → ABCDE → entorno y equipos → respirador → indicaciones). Casillas y notas en localStorage («arucip-dia»), «Copiar resumen», «Nuevo paciente» con doble toque. Guía de proceso, sin dosis nuevas.
- hubs.js renderInd: segmentos Paso a paso / Todo desglosado / Cálculos (por aparato o por tipo).

## 9/12/2026 · v0.80 · PARO: ritmo por voz, sexto hito y una sola voz
- Voz: variantes de «no desfibrilable» (defibrilable, no chocable, AESP deletreado, actividad eléctrica…); «seguimos/compresiones» sin ritmo pide el ritmo; «capnografía» y «un solo reanimador» por voz. Aviso visible y hablado al abrir el análisis.
- Hito «Capnografía (ETCO₂)». Guía del ciclo con altura máxima 21vh y desplazamiento interno (la de inicio se ve completa).
- talk() y «Escuchar» del debriefing usan pickVoice() de la app (window.ARUCIP_PICKVOICE): misma voz que la guía.
## 9/12/2026 · v0.79 · Estudios: vía aérea alta y tos convulsa
- estudios-guias-2.js: vaa (Bjornson, CMAJ 2013) y tos (Coquaz-Garoudet, Ann Intensive Care 2021). ⚕ pendiente de revisión médica. Sin dosis.

## 8/12/2026 · v0.78 · Quemados: nutrición a la vista
- js/quemados/quemados-nutricion.js: tarjeta «Nutrición: fórmulas lácteas (Schofield + 30 %)» después de b-nb; abre c-leche en modo quemado (factor 1,3 ya existente) con el peso de Quemados, y T.gapq. Sin contenido clínico nuevo. b:nut en data.js.

## 8/12/2026 · v0.77 · 58 cuadros
- Estudios: pcr/hie (Topjian 2019), neu y pnt (Bradley 2011), del (Smith 2022).

## 8/12/2026 · v0.76 · 53 cuadros y accesos en Actividad diaria
- Estudios: tto, apn, gol, hid, nef, tap, hp (Holmes 2013, Tieder 2016, Epstein 2019, Jayanth 2021, Vivarelli 2023, Pérez-Casares 2017, Abman 2016).
- data.js: t:gasi y t:labv en EAB; bloque «Prequirúrgico y laboratorio». Nombres de las herramientas nuevas en D.LBL.t.

## 8/12/2026 · v0.75 · Estudios complementarios: 46 cuadros
- js/estudios-complementarios/estudios-guias-2.js: 29 cuadros más con fuente PubMed y DOI (Ralston 2014, Mahesh 2022, PALICC-2 2023, WAO 2020, AHA Kawasaki 2017, ACR MIS-C 2022, AHA miocarditis 2021, NASPGHAN falla hepática 2022, Novak 2023, NASPGHAN pancreatitis 2018, Coiffier 2008, Gando 2016, HLH-2004, Endocrine Society 2016, Greer 2023, Leonhard 2019, ASPEN 2020, AAP HTA 2017, KDIGO 2012, Szugye 2020, Szpilman 2012, Dart 2023, Eddleston 2008, Pearson 2015, Bockenhauer 2014). ⚕ pendiente de revisión médica.

## 8/12/2026 · v0.74 · PARO: preparación de adrenalina 1:10.000 a la vista
- Línea «Cómo preparar 1:10.000» en el recuadro de adrenalina (mismo texto que ya tenía la app en la guía completa). Contador «0 dadas». Ajuste para pantallas bajas.

## 8/12/2026 · v0.73 · Logo completo lleva a la portada
- js/portada.js: todo .ph-main (cabeza + palabra ARUCIP) es botón a la portada.

## 8/12/2026 · v0.72 · PARO: voz siempre activa y pantalla sin cortes
- Voz: se activa sola al abrir el PARO (aviso «Te escucho…»); opción para apagarla en Más información (localStorage «arucip-voz-off»).
- Cuadro de guía sin altura máxima (no se corta); hitos en grilla de 2 columnas sin deslizar; «sin dosis» → «ninguna dada». Probado en 390×844, 360×740 y 412×915.

## 8/12/2026 · v0.71 · Estudios complementarios por cuadro (PubMed)
- js/estudios-complementarios/estudios-guias.js: guías por cuadro (laboratorio, imágenes, otros, tené en cuenta) con fuente y DOI; herramientas T.gasi (gases paso a paso, Berend NEJM 2014), T.preq (prequirúrgico, ECG y coagulograma; Tobias 2018, Bhasin 2014, BSH 2017, Dickinson 2005) y T.labv (valores útiles). ⚕ pendiente de revisión médica.
- Fuentes por cuadro: AHA/ASA 2019, PECARN 2024, ACS-COT/ACEP/NAEMSP 2018, Fidkowski 2009, BTF 2019, AES 2016, ESCMID 2016, SSC 2020, ISPAD 2022, PES 2015, Häberle 2019, Lehrnbecher 2023, AAP 2015, Boyer 2022.
- Cada motivo de ingreso muestra «Estudios complementarios: qué pedir» cuando hay guía.
- index.html expone window.ARUCIP_T para que los módulos sumen herramientas.
- Motivos de ingreso: botones de igual altura, ícono al costado y nombre corto.

## 8/12/2026 · v0.70 · Checklists en modo emergencia y POCUS en Estudios
- Modo emergencia: botón 15 «Checklists» con hoja para elegir los checklists importantes (abren los que ya tiene la app).
- Estudios complementarios: bloque «Ecografía a la cabecera (POCUS)» que abre cada sección de POCUS.

## 8/12/2026 · v0.69 · ABCDE fijo y modo emergencia sin desplazarse
- ABCDE: fila fija A-B-C-D-E (antes la letra abierta se iba al final y cambiaba el orden); el contenido se despliega debajo.
- Modo emergencia: botón «Quemado» (abre «Recepción del paciente quemado», contenido ya existente); grilla de 3 columnas con botones chicos; dosis de paro plegadas hasta tocarlas; entra en una pantalla en 390×844 y 360×740.

## 8/12/2026 · v0.68 · Pulido general
- Menos aire entre «‹ Volver» y el título en todas las pantallas; botón «Anclar»/«Anclado» de una línea (el título completo queda como ayuda); filas de Más compactas (subtítulo en una línea).

## 8/12/2026 · v0.67 · Paro según PALS, voz con dosis y registro, portada fija
- PARO (pantalla única): el recuadro de antiarrítmicos se oculta hasta que el registro tiene «Ritmo desfibrilable», una descarga o un antiarrítmico (AHA 2025: amiodarona o lidocaína en FV/TVsp, tras la 3.ª descarga; se muestra «van N»).
- Voz: dosis habladas con las mismas fórmulas y topes del PARO; preguntas de dosis sin registrar; peso por voz («pesa/peso N», «N kilos») documentado; vía aérea avanzada con sinónimos (intubado, invadida, asegurada, máscara laríngea, i-gel, supraglótico); cada orden queda en el registro como «Por voz: …». window.ARUCIP_PLOG.add(t) expuesto para eso.
- Debriefing: registro completo para escuchar y tildar (reconfirmar); lo dicho por voz marcado.
- Portada: entra en 844 y 740 px sin desplazarse (sin el rótulo del buscador, botones de modo en una línea, tarjeta de créditos compacta; en pantallas bajas se ocultan los datos).
- Modo emergencia: «Dosis de paro para este peso» (copia la tabla de dosis del PARO).
- Vibración corta en botones críticos.

## 8/12/2026 · v0.66 · Emergencias en una pantalla, amiodarona AHA 2025, debriefing y voz con sinónimos
- Emergencias (js/hubs.js + css/emergencias/emergencias-compacta.css): título solo para lectores de pantalla, «Volver» junto al buscador, accesos rápidos de una línea, triángulo compacto (dibujo + tres lados), «¿A dónde va? ¿ABCDE o masaje?» plegado, ABCDE en 5 botones (uno abierto por vez), «Motivos de ingreso» y «Más guías» plegados. De ~3200 px a ~1130 px.
- Portada: «Más información y créditos» como tarjeta (motivos con guía, Cards 5–60 kg, PARO con voz, autores con iniciales). Botones de modo con título en una línea.
- PARO: amiodarona según el algoritmo PALS 2025 de la AHA (5 mg/kg, máx 300 mg la 1.ª y 150 mg las siguientes, hasta 3 dosis). Antes ponía tope 300 mg en todas. Corregido en registro, guía por ciclo, dosis, frases y pantalla única. Lidocaína 1 mg/kg (tope 100 mg) sin cambios.
- PARO: hoja de debriefing al «Terminar» (resumen + guía del equipo para tildar + copiar registro).
- Voz: sinónimos y espera de 60 s también para lo tocado con el dedo.

## 8/12/2026 · Corrida diaria
- Revisión de la corrida anterior: pruebas en orden; 87 de 87 guías «Al recibirlo» y enlaces completos. Se sacaron de `js/idiomas/traducciones-1.js` dos entradas de traducción huérfanas (en/pt) que mencionaban «Funciona sin conexión» y ya no se usaban. Sin cambios clínicos ni visuales.

## 8/12/2026 · v0.65 · Intubación clara y corta (pedido de Gonzalo)
- El tubo sale de la edad (real o estimada), con las fórmulas que pidió Gonzalo: con balón = edad ÷ 4 + 3,5; sin balón = edad ÷ 4 + 4 (redondeo al medio número de abajo, como antes); fijación en el labio = tubo × 3 cm. Menores de 2 años o sin edad: tarjeta Garrahan por peso (hasta 35 kg). Se quitó «No figura» y «Edad (opcional)».
- Paso 1 «Tubo y equipo»: tres números grandes; fórmulas, fuentes y discrepancias plegadas («Cómo se calcula y fuentes» y botón «Ver discrepancias entre fuentes» para el resto de la herramienta). Texto de entrada más corto y el enlace al checklist abajo.

## 8/12/2026 · v0.64 · Quemados: profundidad según Benaim (pedido de Gonzalo)
- Error encontrado: el mapa mezclaba dos criterios. Llamaba «A» al 1.er grado y tenía oculto el botón de 2.º superficial, así que una quemadura con ampollas (A flictenular) no se podía marcar como tal: quedaba fuera de la SCQ si se marcaba A, o sobrestimada si se marcaba AB.
- Ahora sigue la clasificación original de Benaim (Bolgiani, Serra, Benaim; Manual de Cirugía del Trauma, AAC, cap. 22): A eritematosa = 1.er grado (no cuenta en SCQ); A flictenular = 2.º superficial; AB = 2.º profundo, que evoluciona a AB-A o AB-B; B = 3.er grado (4.º si llega a músculo o hueso). Los cuatro se marcan en el mapa.
- Garcés: A flictenular × 1, AB × 2, B × 3 (igual cálculo que antes con las categorías bien nombradas) y, en menores de 2 años, la modificación de Artigas (A × 2 y + 20). Cortes del Garrahan (0–60/61–90/91–120/>120) y nota con los cortes chilenos.
- Tabla nueva «Profundidad: Benaim y grados». Textos de SCQ, ABA, Galveston/Parkland, DEMI y Fórmulas rápidas al día.

## 8/12/2026 · v0.63 · Modo emergencia, PARO en una pantalla, voz y Académico (sugerencias que recibió Gonzalo)
- Portada: botones «Modo emergencia» y «Modo completo». El modo emergencia (js/emergencias/modo-emergencia.js) muestra solo PARO, peso del paciente y 13 accesos a contenido que la app ya tenía; sin barra de abajo (tiene la suya: Emergencia · Modo completo).
- PARO en una sola pantalla en un teléfono de 844 px de alto (js/emergencias/paro-una-pantalla.js + css): fila metrónomo/fase/próximo análisis, adrenalina y antiarrítmicos lado a lado con la dosis corta (mismas fórmulas y topes), peso e hitos en una fila. Durante el análisis de ritmo se ocultan peso e hitos. La guía del ciclo, H y T, ritmos, bradicardia, posparo, debriefing, informe, registro, frecuencia y dosis completas pasan a «Más información» (mismos elementos, mismos botones).
- Órdenes por voz (Web Speech API): botón «Voz» en el PARO. Ignora lo que dice la propia app y no repite un fármaco dentro de 60 s. En Android suele necesitar conexión.
- Más › Académico (js/academico/academico.js): congresos verificados el 8/12/2026 con su fuente; los que ya pasaron se ocultan solos.
- Pruebas nuevas en tests/smoke.js para las cuatro cosas.

## 7/12/2026 · v0.62 · Pulido para mostrar (pedido de Gonzalo: «que quede como una app paga»)
- Encabezado compacto en todas las pantallas (antes Emergencias y las guías mostraban el grande; la portada ya lo tiene).
- Botonera: ancho de cada botón según el largo del nombre, letra un poco más grande y botón activo resaltado.
- Más: ícono para cada opción; Ajustes como tarjeta propia; el texto ya no se pisa con la flecha.
- «‹ Volver» más discreto; transición suave al cambiar de pantalla y entrada animada de la portada (respetan «reducir movimiento»).
- Estudios complementarios: buscador con lupa, como el resto de la app.
- Cards (pendiente 95): si hay peso de paciente cargado y existe la tarjeta de ese peso exacto, abre en ese peso; si no existe, lo avisa y no elige otra.
- Archivos nuevos: css/nucleo/pulido-final.css y js/nucleo/pulido-final.js (últimos en la cascada; solo estética). Sin cambios clínicos.

## 07/12/2026 · Corrida diaria
- Revisión de la corrida anterior: pruebas en orden; 87 de 87 guías «Al recibirlo» y enlaces completos. Estructura modular: las capas de diseño v33 y v34 pasaron a css/nucleo/capas-diseno-v33-v34.css, mismo texto y mismo lugar en la cascada (sin cambios clínicos ni de estética).

## 05/12/2026 · Corrida diaria
- Revisión de la corrida anterior: pruebas en orden. Se sacó la palabra «Biblia» de un texto de ayuda de Pediatría («Dosis y energía»); sin cambios clínicos ni visuales. Los 87 motivos tienen «Al recibirlo» y enlaces completos.

## 4/12/2026 · Botonera de 3 botones y Más (pedido de Gonzalo)
- Botonera y portada: Emergencias y motivos de ingreso · Actividad diaria y cálculos · Estudios complementarios · Más.
- «Actividad diaria y cálculos» une Indicaciones diarias y Cálculos (las calculadoras quedan primeras, con el peso del paciente).
- Nuevo «Estudios complementarios»: estudios por motivo de ingreso tomados de las guías «Al recibirlo», buscador, enlaces para interpretar resultados y lo que falta «En preparación» (⚕). Sin contenido clínico nuevo.
- «Uso frecuente» pasa a estar dentro de Más.

## 04/12/2026 · Corrida diaria
- Revisión de la corrida anterior: pruebas en orden; 87 de 87 guías «Al recibirlo» y todos los motivos con enlaces. Estructura modular: los estilos de tablet en dos columnas y accesos rápidos editables pasaron a css/nucleo/tablet-y-accesos.css (mismo texto y mismo lugar en la cascada; sin cambios visibles ni clínicos).

## 03/12/2026 · Corrida diaria
- Revisión de la corrida anterior: pruebas en orden; 87 de 87 guías «Al recibirlo» y enlaces completos. Estructura modular: los retoques de estética v20 (barra de pestañas, tarjetas, botonera de quemados) pasaron a css/nucleo/retoques-v20.css, mismo texto y mismo lugar en la cascada (sin cambios visibles ni clínicos).

## 02/12/2026 · Triángulo nuevo y hoja del día plegada (pedido de Gonzalo)
- Triángulo de evaluación pediátrica redibujado: tres sectores limpios con los colores del PALS, Apariencia en la punta y Esfuerzo respiratorio y Coloración abajo, con el nombre dentro de cada sector.
- Hoja del día: las secciones 1 a 6 (cuidados generales, gases, vasoactivos, analgosedación, antibióticos, líquidos y balance) arrancan plegadas y se abren tocando el título; quedan abiertas mientras cargás datos.

## 02/12/2026 · Corrida diaria
- Revisión de la corrida anterior: tests y HTML en orden. Estructura modular: los ajustes de estilo de la botonera lateral de quemados pasaron a css/quemados/ajustes-quemados.css (sin cambios visibles ni clínicos).

## 01/12/2026 · Corrida diaria
- Revisión de la corrida anterior: tests y HTML en orden. Los 87 motivos ya tienen guía «Al recibirlo» y todos tienen enlaces.
- «Shock hipovolémico (deshidratación, hemorragia)» ahora también aparece en el grupo Renal e hidroelectrolítico (sin cambios de contenido). ⚕

## 01/12/2026 · Nutrición del gran quemado (GAP Garrahan 2026, pedido de Gonzalo)
- Herramienta nueva «Nutrición del gran quemado (GAP Garrahan 2026)» en Indicaciones › Hidroelectrolítico y Nutricional, enlazada desde la F del quemado.
- Con peso, edad, sexo y fase calcula la tasa metabólica en reposo por Schofield (1985, FAO/OMS/UNU; coeficientes verificados), la meta de energía de la fase, las proteínas y el flujo máximo de glucosa en parenteral.
- Desplegables con fases, macronutrientes y glucemia, enteral y parenteral, monitoreo y fármacos (con las dosis de la guía, por pedido de Gonzalo). Guía en revisión en el hospital (oct/nov 2026); citada completa. ⚕ Pendiente de revisión médica.

## 01/12/2026 · Correcciones de Gonzalo a Emergencias
- Triángulo con el estilo anterior (colores del PALS, etiquetas afuera): la punta es solo Apariencia; abajo Esfuerzo respiratorio y Coloración.
- Cada lado del triángulo es desplegable con su explicación (tono, interacción, consuelo, mirada, llanto o voz; ruidos, posturas, tiraje, aleteo; palidez, piel moteada, cianosis).
- En lugar de la tabla de combinaciones: «¿A dónde va el paciente?» (estable: puede esperar · inestable: atención inmediata en box · crítico: sala de reanimación) y «¿ABCDE o masaje cardíaco?», chequeado con fuentes: SEUP, Protocolos de Urgencias de Pediatría 4.ª ed. 2024, caps. 1 (Triaje) y 2 (Estabilización inicial, TEP, ABCDE); AHA 2025, algoritmos PALS de bradicardia con pulso y BLS pediátrico. ⚕ Pendiente de revisión médica.
- Quemado: la F es «Fluid resuscitation» (ABC of burns, BMJ 2004; ABLS, American Burn Association). La familia va aparte, con su fuente (TNCC, ENA: «F = signos vitales completos y presencia de la familia»).
- Letras: B · Buena ventilación, D · Déficit neurológico (con dolor), E · Exposición y entorno.
- Trauma y quemados: los quemados van primero, en su propio bloque.
- Quemado guiado por ABCDEF: la C solo accesos y hemodinamia clínica (sin la reanimación del quemado); la D con pupilas, Glasgow y dolor; en la E aparecen directo los datos del paciente y el mapa para pintar; la F es fluidoterapia (Parkland o Galveston y basales) y familia. ⚕ Pendiente de revisión médica.

## 30/11/2026 · Emergencias y motivos de ingreso en un solo botón (pedido de Gonzalo)
- Botonera de 5 (pedido de Gonzalo): Emergencias y motivos de ingreso · Indicaciones diarias · Cálculos · Uso frecuente · Más, con los nombres completos. La portada también. «Indicaciones diarias» todavía muestra la pantalla de antes: se rehace según docs/PENDIENTES.md.
- Favoritos pasa a «Uso frecuente»: se ancla con un pin (sin estrella).
- Triángulo de evaluación pediátrica: en la punta solo «Apariencia»; abajo «Esfuerzo respiratorio» y «Coloración» (ya no «Circulación»).
- Letras ABCDE: vuelve el dibujo y queda «A · Vía aérea» en una línea (corrección de Gonzalo).
- Triángulo redibujado (Apariencia arriba) y tabla de combinaciones: qué orienta cada lado alterado y cuándo reanimar (botón PARO). ⚕ Pendiente de revisión médica.
- Plegables: Motivos de ingreso («Orientar el diagnóstico»), Enfoque sistemático, Después de evaluar y Novedades AHA 2025.
- Accesos rápidos: Cards, Peso estimado (abre solo esa calculadora, con «Ver todo») y Signos vitales. Sin Pase de guardia ni Checklist.
- Grupos con nombres cortos y sin «N motivos»: Alteración respiratoria, Infectológico y sepsis, Trauma y quemados, CAD y otras alteraciones endocrinas o metabólicas.
- Cada motivo se recorre con el ABCDE: los puntos de recepción y las herramientas se ordenan por letra (los que traen «A:», «B:»… van a su letra; el resto por palabras clave, ⚕ a revisar). Botón PARO en cada motivo.
- Quemados: en la E, botón «Pintar las quemaduras en el mapa» que abre solo el mapa (Lund-Browder).
- Abrir una herramienta desde Emergencias o desde un motivo muestra solo esa tarjeta (Calculadoras, Checklists, POCUS, Quemados), con «Ver todo».

## Sin versión · 25/11/2026
- «Acerca de esta versión»: queda un solo título «Equipo», con cada persona y su rol (se sacó la lista repetida de arriba).
- La versión muestra la fecha de actualización al lado, por ejemplo «0.61 (25 de noviembre de 2026)», en Más y en Novedades. tools/build_html.py la pone al día sola en cada build.

## 0.61 (8–10/11/2026)
- 20/11 (pedido de Gonzalo): Emergencias › Evaluación primaria: los botones del ABCDE pasan de la letra sola a tarjetas con ícono, color propio y subtítulo (A vía aérea, B pulmones, C corazón, D cerebro, E cuerpo). Motivos de ingreso: sale «Otros recursos» (Analgesia, Procedimientos y Calidad siguen en Indicaciones y cálculos).
- 20/11: francés y alemán aparecen en el selector de idioma (Más › Ajustes). Primera tanda traducida: portada, botonera, ajustes y botones comunes; lo que todavía no está traducido se ve en inglés (aviso en pantalla). Se sigue por tandas en las corridas diarias. Archivo: js/idiomas/frances-aleman.js.
- 20/11 (pedido de Gonzalo): sale de Más el «Plan de desarrollo: 13 objetivos» (10 de 13 hechos). Los 3 que faltan (textos de COMFORT-B, SPIKES y ajuste renal) quedan en docs/PENDIENTES.md.
- 19/11 (pedido de Gonzalo): en Fórmulas lácteas, al cambiar la leche el volumen queda fijo (el que cubría las necesidades con la primera leche, que asegura también el líquido) y se ve cuántas calorías, proteínas y demás aporta la leche nueva con ese mismo volumen, con el porcentaje de la meta. Botón «Volver a calcular el volumen por la meta»; si se cambian datos del paciente, se recalcula solo.
- 17/11 (sugerencia de Leonel Fuentes): herramienta nueva «Hemoderivados por edad (NHS)» en la carpeta `js/hemoderivados/`: umbrales y dosis de glóbulos rojos, plasma, crioprecipitado, plaquetas y complejo protrombínico para neonatos, niños y adultos, resumidos en castellano de las apps del NHS británico (Blood Components y Baby Blood Assist), en g/dL y /µL, con calculadora de volumen de glóbulos rojos. Enlazada desde Transfusiones por peso. Falta el apartado neonatal de plasma y plaquetas (esperando capturas de Baby Blood Assist). ⚕ pendiente de revisión médica.
- 17/11 (pedido de Gonzalo): Quemados, el tipo B ahora dice «3.er y 4.º grado» (espesor total y lo que se extiende por debajo de la piel: grasa, músculo). ⚕ pendiente de revisión médica.
- 14/11: herramienta nueva «Equipos de alto rendimiento en la reanimación (PALS)» (funciones, comunicación en circuito cerrado, conductas del equipo; ⚕ sin dosis), enlazada desde Paro.
- 13/11 (pedido de Gonzalo): Quemados, el porcentaje de cada grado va en su propio renglón (se superponía con el texto). En Indicaciones, el acceso «Electrolitos y ácido-base» pasa a llamarse «Electrolitos» para no repetir «Estado ácido-base».
- 13/11: nueva herramienta «Cuerpo extraño en la vía aérea: paso a paso (PALS)» (Más › Herramientas › Multisistémico; enlazada desde «Obstrucción de vía aérea alta»; buscable por atragantamiento, Heimlich). Sin dosis. ⚕ pendiente de revisión médica.
- 12/11 (pedido de Gonzalo): en Quemados, el selector donde se pinta la quemadura y los totales muestran doble nomenclatura: «A - 1.er grado», «AB - 2.º grado», «B - 3.er grado».
- 12/11 (aviso de Jorge): en los motivos de consulta ya no se repite dos veces un acceso que también está en «Siempre a mano» (por ejemplo, Cards en Arritmias).
- Buscador con siglas, «Volver» en todas las pantallas, triángulo de evaluación, «Enfoque sistemático: paso a paso» (PALS) y novedades AHA 2025 en Emergencias (⚕).
- «Indicaciones y cálculos» reordenada: cuidados generales · EAB y electrolitos · respirador · inotrópicos · analgosedación · antibióticos (⚕ varios «en preparación»).
- Los 87 motivos de ingreso tienen guía «Al recibirlo» (⚕) y 4 o más herramientas enlazadas.
- Pruebas: chequeo de integridad de data.js en tests/smoke.js; README con cómo agregar casos y cómo se arma arucip.html.
- 11/11: las pruebas fallan si una guía «Al recibirlo» o Emergencias trae una dosis; README y PENDIENTES al día (sin cambios en la app).
- 11/11 noche (pedido de Gonzalo): «Hoja del día: indicaciones y balance» (tool diario): checklist de cuidados generales (⚕), tabla de gases y respirador con PaCO₂−EtCO₂, inotrópicos, analgosedación («primero la analgesia», ⚕), antibióticos, ingresos/egresos/PVC con líquidos totales, mL/kg, ritmo diurético y balance; nombre/HC solo en el dispositivo; compartir, mail y copiar. «Indicaciones y cálculos» empieza por ahí y suma «Fórmulas y preparaciones» en el día a día. Sin dosis nuevas.
- 11/11: prueba de funcionamiento sin conexión (tests/offline.js); la descripción del manifest ya no dice «Funciona sin conexión».
- 11/11 (noche): docs/VALIDACION.md, la lista de las 87 guías para la revisión médica, generada con tools/build_validacion.js (sin cambios en la app).
- 11/11 (pedido de Gonzalo, con el Libro del proveedor SVAP/PALS 2023): triángulo de evaluación con el esquema del manual (apariencia, esfuerzo respiratorio, circulación); «Signos vitales normales por edad (PALS)» reemplaza la tabla PALS 2018: FC despierto y dormido, FR, presión sistólica, diastólica y media, límite de hipotensión y chequeo de los valores del paciente (⚕).
- 11/11: «Bradicardia con pulso» y «Taquicardia con pulso» como algoritmos paso a paso (preguntas Sí/No, camino recorrido, dosis por peso con topes), con diseño y redacción propios basados en PALS 2020; enlazados desde Arritmias y en Más › Herramientas › Cardiovascular (⚕). Sin dosis nuevas: son las que ya tenía la app.
- 11/11: «Problema respiratorio: gravedad y tipo (PALS)» y «Shock: reconocimiento y tipo (PALS)», paso a paso y sin dosis, enlazados desde insuficiencia respiratoria, bronquiolitis y los motivos de shock (⚕).
- 11/11: cotejo de dosis PALS 2020 contra la app (docs/PALS.md); dos discrepancias marcadas ⚠ en la ficha de TSV (2.ª dosis de adenosina y energía de cardioversión), sin cambiar el dato original.
- 12/11: «Emergencia por opioides: paso a paso (PALS)», sin dosis, en Más › Herramientas › Multisistémico y enlazada desde el motivo de alcohol, drogas de abuso y opioides (⚕).
- 12/11: estructura modular, primer paso (idea de Jorge): imágenes y Cards pasan de index.html a js/datos/ (index.html de 7,9 MB a 3,3 MB), sin cambios de contenido ni de aspecto. Pedidos y errores, de acá en adelante por issues de GitHub.

## 0.57–0.60 (8/11/2026)
- Portada achicada, agradecimiento a la Fundación Garrahan, QR para compartir la app, buscador más grande, ícono A (solo emblema).

## 0.54–0.56
- Botonera definida con Jorge: Emergencias · Motivos de ingreso · Indicaciones y cálculos · Favoritos · Más.
- Buscador general predictivo en la portada (js/buscador.js); PWA publicada en pruebas.

## 0.53
- Portada nueva (logo, EMERGENCIA, ECG, modo claro/oscuro).

## 0.52
- Service worker «red primero»; íconos de la app de Jorge.

## 0.51
- Barra inferior nueva y 87 motivos de ingreso en 12 grupos.

## 0.50
- Renombrado «PICU Pocket» → «Arucip».
