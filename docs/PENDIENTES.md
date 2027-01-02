## Pedido de Gonzalo 8/12 (tarde): estudios complementarios por cuadro (HECHO en parte, v0.71)
- [x] 16 cuadros con qué pedir y qué tener en cuenta, con fuente PubMed. Gases paso a paso, prequirúrgico, valores útiles.
- [x] v0.75: 46 cuadros con estudios.
- [x] v0.79: crup/vía aérea alta y coqueluche.
- [ ] Faltan: cardiopatías congénitas, posoperatorio cardíaco, arritmias, FQ, partes blandas, dispositivos, dengue/hantavirus, tétanos, HTE no traumática, hidrocefalia, posop. neuroquirúrgico, delirium, trauma de tórax/abdomen, golpe de calor, mordeduras, síndrome nefrótico, abdomen agudo, NEC, anemia/drepanocitosis, trasplante de médula, cáusticos, alcohol y drogas, trasplantes, ORL, dependencia tecnológica, paliativos, apneas del lactante, deterioro en sala, traslado.
- [ ] ⚕ Revisión médica de todo el bloque nuevo.

## Pedido de Gonzalo 8/12 (mañana): emergencias sin desplazarse, paro según PALS, voz y estética (HECHO, v0.66–0.68)
- [x] Emergencias casi en una pantalla; portada en una pantalla; tarjeta de créditos; amiodarona AHA 2025; antiarrítmicos solo en desfibrilable; voz con sinónimos, dosis habladas, peso y registro; debriefing para escuchar y reconfirmar; dosis por peso en modo emergencia; vibración; pulido.
- [ ] Fuente de cada dosis a un toque en todas las herramientas (hoy: PARO y modo emergencia dicen AHA 2025; Cards, Garrahan).
- [ ] Probar la voz en teléfonos reales (Android con y sin conexión, iPhone).

## Pedido de Gonzalo 8/12: Quemados según Benaim (HECHO, v0.64)
- [x] Profundidad A eritematosa / A flictenular / AB / B con equivalencia en grados; los cuatro en el mapa; Garcés con Artigas en menores de 2 años.
- [ ] ⚕ Confirmar con Gonzalo: cortes de gravedad de Garcés (hoy los del Garrahan) y si el score DEMI original usa «AB» o «AB-B».

## Pedido de Gonzalo 8/12: sugerencias recibidas (HECHO, v0.63)
- [x] Modo emergencia / modo completo en la portada. [x] PARO en una pantalla sin scroll, lo no vital en «Más información». [x] Voz: la app ya hablaba; ahora también recibe órdenes por voz. [x] Más › Académico.
- [ ] Académico: actualizar fechas de SATI 2027, SAP 2027, SLACIP y ESPNIC cuando se publiquen (editar CONG en js/academico/academico.js, siempre con fuente).
- [ ] Modo emergencia: que Gonzalo confirme la lista de accesos (hoy 13) y el orden.
- [ ] Voz: probar en teléfonos reales (Android con y sin conexión, iPhone).

## Pedido de Gonzalo 7/12: pulido para mostrar esta semana (HECHO, v0.62)
- [x] Encabezado compacto, botonera, íconos en Más, Ajustes en tarjeta, transiciones, portada animada, Cards abre en el peso del paciente (ítems 95, 133, 135). Ver CHANGELOG.
- Regla para la tarea diaria: los retoques de estética nuevos van en css/nucleo/pulido-final.css (va último). No volver a poner el encabezado grande fuera de la portada.

## Pedido de Gonzalo 4/12: botonera de 3 botones y Más (HECHO)
- [x] Emergencias y motivos de ingreso (igual) · Actividad diaria y cálculos (une Indicaciones diarias y Cálculos) · Estudios complementarios (nuevo) · Más (con Uso frecuente adentro).
- [ ] Estudios complementarios: Gonzalo está pensando qué laboratorio y estudios extra pedir. Hoy muestra lo que ya dicen las guías «Al recibirlo». Falta, cuando él lo defina (⚕, con fuente): laboratorio de ingreso, controles de rutina y periodicidad, imágenes, estudios extra según la sospecha. No inventar.

## Pedido de Gonzalo 30/11 (en curso)
- [x] Botón 1 «Emergencias y motivos de ingreso» (ver CHANGELOG 30/11).
- [ ] Motivos: escribir para cada caso un campo `abc:{A:[…],B:[…],…}` propio (hoy el orden por letra es automático por palabras clave). Empezar por los `top:1`. ⚕ Sin dosis; revisión de Gonzalo.
- [ ] Posoperatorio: revisar qué cirugías están y que cada una abra su ABCDE adaptado.
- [x] Renal: «Deshidratación grave» ya estaba como «Shock hipovolémico (deshidratación, hemorragia)» (reposición en alícuotas con reevaluación, sin dosis); el 1/12 se sumó también al grupo Renal e hidroelectrolítico y sigue en Cardiovascular. ⚕ Pendiente de revisión médica.
- [ ] Indicaciones y cálculos (Gonzalo lo está definiendo): separar «Cálculos» y «Actividad diaria» (indicaciones del día). Paciente nuevo / en seguimiento. Todo en desplegables tipo checklist (Cuidados generales, Gases y respirador, Inotrópicos y vasoactivos…). Gases: cargar pH, pO₂, pCO₂, HCO₃, EB, Na, Cl, albúmina en orden y que nombre el trastorno (ej. acidosis metabólica hiperclorémica con acidemia). Respirador: ayudar a armar el setting. Vasoactivos: elegir la droga de una lista y usar la calculadora que ya existe, sin escribir a mano. La documentación del paciente, al final y simple. No implementar hasta que Gonzalo cierre la idea.
  - Analgosedación: no decir «droga» (en todo caso «fármaco»); llevar directo a las calculadoras de analgosedación con el peso del paciente ya cargado.
  - Antibióticos: no un campo «antibiótico, dosis, intervalo» para escribir a mano; que ayude de verdad.
  - Líquidos y balance: sumar solo el volumen (ml y ml/kg) de inotrópicos, analgosedación, antibióticos, etc. ya cargados; plan de hidratación parenteral con basales; hidratación con leche (fórmulas lácteas); ritmo diurético esperado para balance neutro y egresos.
  - La «Hoja de indicaciones» actual no ayuda: rehacerla para que acompañe y calcule.
  - Tercer botón: «Cálculos» (calculadoras), fácil de encontrar, con el peso del paciente fijado para todas; evaluar sumar una calculadora científica simple.

ARUCIP · PENDIENTES Y PLAN DE TRABAJO
Lista original del 6/11/2026 (v0.53) · estados revisados el 11/11/2026 (v0.61). Lo más nuevo está en «ACTUALIZACIÓN», acá abajo.

PRIORIDAD 0: pedido de Gonzalo del 17/11/2026 (por pedido de Jorge): TODA la app modular y DOS IDIOMAS NUEVOS

A) Estructura modular completa, con carpetas de nombres que una persona entienda sin saber programar.
   Objetivo: que Jorge pueda abrir, por ejemplo, la carpeta de POCUS y tocar solo eso. No cambia nada de lo que ve el usuario.
   Estructura destino (una carpeta por sector de la app; nombres en castellano, sin tildes ni espacios):
   - js/nucleo/ (arranque, portada, menú, buscador, botonera, modo oscuro, service worker)
   - js/emergencias/ (panel de emergencia, modo PARO, signos vitales PALS)
   - js/motivos-de-ingreso/ (casos, triage, guías «Al recibirlo»)
   - js/indicaciones-y-calculos/ (calculadoras, infusiones, hoja del día y balance, leches y fórmulas)
   - js/pals-algoritmos/ (bradicardia, taquicardia, shock, respiratorio, opioides, cuerpo extraño, equipos)
   - js/quemados/
   - js/pocus-ecografia/ (imágenes y guías de ecografía)
   - js/cards-medicacion-por-peso/
   - js/escalas/
   - js/notas-practicas/ y js/formulas-y-preparaciones/
   - js/idiomas/ (en.js, pt.js, fr.js, de.js; hoy en js/i18n/)
   - css/ con un archivo por sector.
   Reglas: mover de a un bloque por commit, sin cambiar ni una coma del contenido; después de cada bloque, smoke.js y offline.js en «Todo bien», arucip.html regenerado y cada archivo en ASSETS de sw.js. Lo ya movido a js/datos/ y js/i18n/ se reubica en estas carpetas. Crear docs/MAPA.md: una tabla «qué hay en cada carpeta» en castellano simple, para Jorge. Que index.html quede solo como esqueleto que carga las partes.
   Ritmo: esta prioridad va primero. Cada corrida hace todos los bloques que pueda, de a uno, con commit y push después de cada uno (si se corta, no se pierde nada).

B) Idiomas nuevos: francés y alemán (hoy: español, inglés y portugués).
   - Primero la infraestructura: selector con FR y DE; si falta una frase, se muestra en inglés (y si tampoco está, en español). Marcar en la app «traducción en progreso».
   - Después, traducir por tandas, empezando por lo que más se ve: menú, botonera, portada, emergencias, motivos de ingreso. Cada tanda en js/idiomas/fr.js y de.js.
   - Las dosis, unidades y números NO se traducen ni se tocan. Términos médicos con la denominación usual en cada idioma.
   - Avance anotado acá (cuántas claves de cuántas en cada idioma).

PRIORIDAD 1: pedido de Gonzalo del 11/11/2026, 19:42 (indicaciones diarias)

Hecho el 11/11 noche: herramienta «Hoja del día: indicaciones y balance» (index.html, T.diario), primera en «Indicaciones y cálculos». Falta, en este orden, una cosa por corrida:
1. ⚕ Antibióticos por patología: qué cubre, dosis, dosis máxima por peso o edad, ajuste en injuria renal y concentración habitual por mL. Fuentes: guías del Garrahan y guías internacionales; si coinciden, citar la de mayor peso; si no, Garrahan. Las concentraciones salen de los «fiotips» que Gonzalo va a mandar (todavía no llegaron: NO inventar). Mostrarlo dentro de la sección 5 de la Hoja del día.
2. ⚕ Inotrópicos: recomendación según patología (con fuente citada), en la sección 3.
3. ⚕ Analgosedación: combinaciones útiles con calculadora (dosis solo con fuente citada), en la sección 4. La nota de sinergia opioide + paracetamol/AINE ya está, sin dosis.
4. ⚕ Albúmina en quemados y situaciones anexas (con fuente citada; sin dosis inventadas).
5. Bug «no anda la leche concentrada»: no se pudo reproducir; pedirle a Gonzalo qué fórmula, qué datos y qué ve.
6. Bug «no anda bien el predictivo»: no se pudo reproducir; pedirle palabras concretas que no encuentra.
7. Hoja del día, mejoras: PVC y gases en gráfico; varios pacientes (hoy guarda uno solo); exportar en PDF.

ESTRUCTURA MODULAR (decisión de Gonzalo del 12/11/2026; idea y prueba de Jorge: github.com/arucip/modular1)

Qué es: en vez de tener casi todo dentro de index.html, cada parte va en su archivo. No cambia nada de lo que ve el usuario. Sirve para tocar una parte sin riesgo de romper otra, para que la app abra más rápido y para que cada cambio se vea claro en GitHub. No se adopta la copia de Jorge tal cual porque parte de una versión vieja (le falta lo del 9 al 12/11); se aplica la misma idea sobre esta rama. Reglas en el README.
- [HECHO 12/11] Datos pesados a js/datos/: NOIMG (noimg.js), CARDS (cards.js), IMG e IMGX (pocus-img.js). index.html pasó de 7,9 MB a 3,3 MB. Contenido idéntico byte a byte; smoke y offline en «Todo bien».
- [HECHO 16/11, corrida extra] (1) parcial: 96 `Object.assign` de en/pt de index.html (v0.3 a 0.49) pasaron a js/i18n/traducciones-1.js; el diccionario final de en y pt quedó idéntico (verificado clave por clave). [HECHO 17/11] Los de v0.50 en adelante pasaron a js/i18n/traducciones-2.js; (1) está completo.
- [PENDIENTE] Qué sigue, un bloque por corrida y solo cuando no haya trabajo en las prioridades clínicas: (1) traducciones en/pt (los Object.assign de I18N) a js/i18n/; (2) fichas de «Fórmulas y preparaciones» y «Notas prácticas»; (3) algoritmos PALS (palsFlow y T.bradi, T.taqui, T.recresp, T.recshock, T.opio) a js/pals.js; (4) escalas y calculadoras por aparato; (5) estilos de index.html a css/. Ojo en (3) y (4): es código, no solo datos; verificar el orden de carga.
- [A CHARLAR ENTRE LOS TRES] De la prueba de Jorge quedan por decidir: cargar cada herramienta recién al abrirla (hoy se carga todo al inicio), guardar las fórmulas como texto en JSON, e imágenes como archivos .jpg/.webp en vez de texto base64 (ahorra cerca de un 25 % de peso).

ISSUES (decisión de Gonzalo del 12/11/2026): Jorge, Eduardo y Gonzalo cargan sugerencias y errores en https://github.com/gpereira-ucip/picu-pocket/issues. Gonzalo los conversa con Claude y recién entonces pasan a esta lista. (D) Falta que Jorge y Eduardo lo acepten y que, si se quiere un formulario guiado para cargar issues, Gonzalo autorice subir las plantillas a main (solo funcionan desde la rama principal).

PRIORIDAD 2: pedido de Gonzalo del 11/11/2026 (manual PALS)

Gonzalo pidió sumar todo lo útil del Libro del proveedor SVAP/PALS 2023. Lo hecho y la lista de lo que falta, con las notas clínicas ya redactadas, están en **docs/PALS.md** (sección «Pendiente: para la tarea diaria»). Tomá **un ítem por corrida**, en orden, antes que el resto de esta lista. Redacción y diseño propios; nada copiado del libro; todo ⚕.

ACTUALIZACIÓN (v0.54): cambios respecto de la lista de abajo
- Corrida 11/12 (07:40): corrida anterior (v0.82) revisada: pruebas OK; 87 de 87 guías; prioridades 2 y 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): séptimo bloque de «css por sector»: los dos <style> de la línea 509 pasaron a css/nucleo/herramientas-checklists.css y herramientas-guias.css, mismo texto y lugar en la cascada; CSS de arucip.html idéntico (verificado). Smoke, offline y arucip.html en «Todo bien». Qué sigue: queda el <style> grande de ~línea 41 de index.html; escalas y calculadoras por aparato; FR/DE tanda 5.
- Corrida 10/12 (07:40): corrida anterior (Actividad diaria paso a paso, v0.81) revisada: pruebas OK; 87 de 87 guías; prioridades 2 y 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): sexto bloque de «css por sector»: capa de identidad visual pasó de index.html a css/nucleo/identidad-visual.css, mismo texto y lugar en la cascada. Smoke, offline y arucip.html en «Todo bien». Qué sigue: quedan <style> en index.html (el grande de ~línea 41 y los de la línea 509); escalas y calculadoras por aparato; FR/DE tanda 5.
- Corrida 20/12 (07:40): corrida anterior (v0.94) revisada: pruebas OK (smoke y offline); 87 de 87 guías; prioridades 2 y 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): cuarto script inline de index.html (peso único en las calculadoras, #gw-card, 19 líneas) pasó a js/nucleo/peso-en-calculadoras.js, mismo texto y lugar de carga (en ASSETS de sw.js). Sin cambios clínicos ni de estética. Qué sigue: el script de peso compartido (siguiente `load`, ~línea 3233), el de pestañas, el grande de ~línea 120, i18n y portada, de a uno; FR/DE tanda 5.
- Corrida 19/12 (07:40): corrida anterior (v0.93) revisada: pruebas OK (smoke y offline); 87 de 87 guías; todos los motivos con ≥4 enlaces (prioridades 2 y 3 sin trabajo). Paso del día (prioridad 4 / modular 0 A): tercer script inline de index.html (audio iPhone, ARUCIP_SND) pasó a js/nucleo/audio-iphone.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Sin cambios clínicos ni de estética. Qué sigue: el script grande de la línea ~120 de index.html, i18n y portada, de a uno; FR/DE tanda 5.
- Corrida 18/12 (07:40): corrida anterior (v0.92) revisada: pruebas OK (smoke y offline); 87 de 87 guías; todos los motivos con ≥4 enlaces (prioridades 2 y 3 sin trabajo). Paso del día (prioridad 4 / modular 0 A): segundo script inline de index.html (decimales con coma o punto, 13 líneas) pasó a js/nucleo/decimales-coma-o-punto.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Sin cambios clínicos ni de estética. Qué sigue: script de audio iPhone (línea ~8), el grande de la línea ~120, i18n y portada, de a uno; FR/DE tanda 5.
- Corrida 17/12 (07:40): corrida anterior (v0.91) revisada: pruebas OK; 87 de 87 guías; todos los motivos con ≥4 enlaces (prioridades 2 y 3 sin trabajo). Paso del día (prioridad 4 / modular 0 A): primer script inline de index.html (herramientas con internet + peso visible + «Nuevo paciente», 27 líneas) pasó a js/nucleo/herramientas-internet-y-peso.js, mismo texto y mismo lugar de carga (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética. Qué sigue: los demás scripts inline de index.html (el grande de la línea ~133, i18n, portada), de a uno y probando el orden de carga; FR/DE tanda 5.
- Corrida 16/12 (07:40): corrida anterior (v0.90) revisada: pruebas OK; 87 de 87 guías; todos los motivos tienen ≥4 enlaces (prioridades 2 y 3 sin trabajo). Paso del día (prioridad 4 / modular 0 A): octavo bloque de «css por sector»: el <style> grande de index.html (466 líneas) pasó a css/nucleo/estilos-base.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js); CSS de arucip.html idéntico salvo un salto de línea. Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética. Qué sigue: index.html ya no tiene <style>; escalas y calculadoras por aparato; FR/DE tanda 5.
- Corrida 15/12 (07:40): corrida anterior (v0.89) revisada: pruebas OK; 87 de 87 guías. Paso del día (prioridad 3): enlaces nuevos (campo t) en fex, mas, tmd, pvo, dep, det, solo a herramientas existentes. ⚕ revisar pertinencia. Nota para Gonzalo: la v0.89 (otra sesión) tocó pulido-final.css (botones de cuerpo extraño y «Modo emergencia» en 360 px): son correcciones de desborde, no de estética; confirmá que estén bien. Qué sigue: más enlaces (todos los casos ya tienen ≥4); si no, ítems no clínicos de modularización.
- Corrida 7/12 (07:40): corrida anterior revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): quinto bloque de «css por sector»: capas de diseño v33 y v34 pasaron de index.html a css/nucleo/capas-diseno-v33-v34.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js). Sin cambios clínicos ni de estética. Qué sigue: más bloques de css por sector (quedan <style> en index.html, el grande de la línea ~509 y el de identidad visual); escalas y calculadoras por aparato; FR/DE tanda 5.
- Corrida 4/12 (07:40): corrida anterior revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): cuarto bloque de «css por sector»: tablet en dos columnas y accesos rápidos editables (.qa-*, @media 900px) pasaron de index.html a css/nucleo/tablet-y-accesos.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética. Qué sigue: más bloques de css por sector (quedan <style> en index.html); escalas y calculadoras por aparato; FR/DE tanda 5.
- Corrida 3/12 (07:40): corrida anterior revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): tercer bloque de «css por sector»: los retoques de estética v20 (.tabs, .card, .bcv, .bdc, etc.) pasaron de index.html a css/nucleo/retoques-v20.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js). Smoke y offline en «Todo bien». Sin cambios clínicos ni de estética. Qué sigue: más bloques de css por sector (quedan varios <style> en index.html); escalas y calculadoras por aparato; FR/DE tanda 5.
- Corrida 2/12 (07:40): corrida anterior (shock hipovolémico en Renal) revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): segundo bloque de «css por sector»: los ajustes de la botonera lateral de quemados (#b-cs,#b-an,.bside,.bdc) pasaron de index.html a css/quemados/ajustes-quemados.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js). Smoke, offline y arucip.html en «Todo bien». Sin cambios clínicos ni de estética. Qué sigue: más bloques de css por sector; escalas y calculadoras por aparato; FR/DE tanda 5.
- Corrida 30/11 (07:40): corrida anterior (FR/DE tanda 4) revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): primer bloque de «css por sector»: el estilo de la insignia de red, la barra de peso y «nuevo paciente» (.netb, .blive .bta, #wbar, .gw-new) pasó de index.html a css/nucleo/barra-peso-y-red.css, mismo texto y mismo lugar en la cascada (en ASSETS de sw.js; tests/offline.js ahora lee solo los .css de css/). Smoke, offline y arucip.html en «Todo bien». Sin cambios clínicos ni de estética. Qué sigue: más bloques de css por sector; escalas y calculadoras por aparato; FR/DE tanda 5.
- Corrida 28/11 (07:40): corrida anterior (FR/DE tanda 3) revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / idiomas): francés y alemán, tanda 4: tarjetas de Emergencias (triángulo, ABCDE, «lo que sigue»), 32 frases por idioma, en js/idiomas/frances-aleman-4.js (en ASSETS de sw.js). Sin dosis ni números. ⚕ A REVISAR: traducción asistida, la tienen que leer hablantes de fr/de del medio médico. Sin cambios de estética. Qué sigue: novedades AHA 2025 y guías «Al recibirlo» en fr/de; escalas y calculadoras por aparato; css por sector.
- Corrida extendida 27/11 (pedido de Gonzalo): corrida anterior (respiratorio) revisada: pruebas OK. Tanda 1: los pasos de T.taqui y T.bradi pasaron a js/pals-algoritmos/pals-taquicardia.js (PALS_TAQUI) y pals-bradicardia.js (PALS_BRADI), sin cambiar el contenido; las dosis quedaron en el código (en ASSETS de sw.js). Con esto los algoritmos PALS (modular 0 A, ítem 3) están completos. Tanda 2: la tabla de sinónimos del filtro de herramientas (SYN) pasó a js/nucleo/sinonimos-buscador.js (ARUCIP_SINONIMOS), sin cambios. Tanda 3: los datos de siluetas del mapa de quemaduras (SIL y SPEC, ~21 KB) pasaron a js/quemados/siluetas-quemados.js, sin cambios. Tanda 4: el objeto de tablas D de las calculadoras (~18 KB) pasó a js/indicaciones-y-calculos/tablas-calculadoras.js, sin cambios. Tanda 5: francés y alemán, tandas 2 y 3 (grupos, motivos de ingreso, textos fijos de Emergencias, aparatos e Indicaciones y cálculos; ver sección «Francés y alemán»). Qué sigue: escalas y calculadoras por aparato; css por sector; idiomas FR/DE por tandas.
- Corrida 27/11 (07:40): corrida anterior (shock) revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): los pasos del algoritmo «Problema respiratorio: gravedad y tipo» (T.recresp) pasaron a js/pals-algoritmos/pals-respiratorio.js (PALS_RESP), sin cambiar el contenido (en ASSETS de sw.js; smoke, offline y arucip.html en «Todo bien»). Sin cambios clínicos ni de estética. Qué sigue: T.taqui y T.bradi, de a uno.
- Corrida 26/11 (07:40): corrida anterior revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): los pasos del algoritmo «Shock: reconocimiento y tipo» (T.recshock) pasaron a js/pals-algoritmos/pals-shock.js (PALS_SHOCK), sin cambiar el contenido (en ASSETS de sw.js). Qué sigue: T.recresp, T.taqui y T.bradi, de a uno.
- Corrida 25/11 (07:40): corrida anterior (accesos vasculares ecoguiados) revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): los pasos del algoritmo «Emergencia por opioides» (T.opio) pasaron a js/pals-algoritmos/pals-opioides.js (PALS_OPIO), sin cambiar el contenido (en ASSETS de sw.js; smoke, offline y arucip.html en «Todo bien»). Sin cambios clínicos ni de estética. Qué sigue: pasos de T.recshock, T.recresp, T.taqui y T.bradi (mismo método), escalas y calculadoras por aparato, CSS por sector, francés/alemán (tandas).
- Corrida 24/11 (07:40): corrida anterior (fórmulas rápidas) revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): la guía «Accesos vasculares ecoguiados» de POCUS (~40 KB, en index.html) pasó a js/pocus-ecografia/accesos-vasculares.js, sin cambiar el contenido (en ASSETS de sw.js; smoke, offline y arucip.html en «Todo bien»). Sin cambios clínicos ni de estética. Qué sigue: algoritmos PALS (T.bradi, T.taqui, T.recresp, T.recshock, T.opio), escalas y calculadoras por aparato, CSS por sector, francés/alemán (tandas).
- Corrida 23/11 (07:40): corrida anterior (notas prácticas) revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): la tabla de «Fórmulas rápidas» y preparaciones (BB, Más › Otras recomendaciones) pasó a js/formulas-y-preparaciones/formulas-rapidas.js, sin cambiar el contenido (en ASSETS de sw.js; smoke, offline y arucip.html en «Todo bien»). Sin cambios clínicos ni de estética. Qué sigue: algoritmos PALS (T.bradi, T.taqui, T.recresp, T.recshock, T.opio), escalas y calculadoras por aparato, CSS por sector, francés/alemán (tandas).
- Corrida 22/11 (07:40): corrida anterior (notas de la unidad de POCUS) revisada: pruebas OK; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): las notas prácticas (TIPS en index.html, ~800 KB) pasaron a js/notas-practicas/notas-practicas.js, sin cambiar el contenido (en ASSETS de sw.js; smoke, offline y arucip.html en «Todo bien»). Sin cambios clínicos ni de estética. Qué sigue: fichas de «Fórmulas y preparaciones» (BB), luego css por sector.
- Corrida 21/11 (07:40): corrida anterior (ABCDE y Motivos de ingreso) revisada: pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo. Paso del día (prioridad 4 / modular 0 A): las 5 notas de la unidad dentro de POCUS (NOTAS) pasaron a js/pocus-ecografia/notas-unidad.js, sin cambiar el contenido (en ASSETS de sw.js; smoke, offline y arucip.html en «Todo bien»). Sin cambios clínicos ni de estética. Qué sigue: fichas de «Fórmulas y preparaciones» y luego css por sector.
- Corrida 19/11 (07:40): corrida anterior revisada (pruebas OK; 87 de 87 guías; enlaces completos; prioridades 1 a 3 sin trabajo). Paso del día (prioridad 4 / modular 0 A): la tabla FORMULAS (leches y fórmulas) pasó a js/formulas-y-preparaciones/formulas-leches.js, sin cambiar ni una coma (en ASSETS de sw.js; smoke, offline y arucip.html en «Todo bien»). Sin cambios clínicos ni de estética. Qué sigue: las notas prácticas (NOTAS) y fichas de «Fórmulas y preparaciones», luego css por sector.
- Corrida 18/11 (07:40): corrida anterior (hemoderivados) revisada: pruebas OK; 87 de 87 guías. Paso del día (prioridad 3): «Hemoderivados por edad» (t:hemoder) enlazada desde los 14 lugares de js/data.js que ya enlazaban «Transfusión» (casos y grupos). Sin contenido clínico nuevo ni cambios de estética; smoke, offline y arucip.html en «Todo bien». Qué sigue: prioridad 4 / modular (2) fichas de «Fórmulas y preparaciones» y «Notas prácticas».
- Corrida 17/11 (07:40): prioridades 1 a 3 sin trabajo (pruebas OK; 87 de 87 guías). Paso del día: prioridad 0 A, primer bloque: js/i18n/ pasó a js/idiomas/ (sin tocar contenido; sw.js, index.html y README actualizados; smoke, offline y arucip.html en «Todo bien») y docs/MAPA.md creado. Qué sigue: js/datos/ y js/data.js por sector, de a un bloque.
- Corrida 17/11 (especial): prioridad 0 A, segundo bloque: js/datos/pals-cuerpo-extrano.js y pals-equipos.js pasaron a js/pals-algoritmos/ (smoke, offline y arucip.html en «Todo bien»). Bloques de A hechos: 2; faltan: js/datos (cards, pocus, noimg), data.js por sector, buscador/portada/hubs/migrate a nucleo, css por sector, notas y fórmulas, y B (francés y alemán).
- Corrida 17/11 mañana: prioridades 1 a 3 sin trabajo (pruebas OK; 87 de 87 guías; enlaces completos). Paso del día: ítem de estructura modular (1) completo: los 8 `Object.assign` en/pt restantes (modo PARO, portada, créditos) pasaron a js/i18n/traducciones-2.js (en `ASSETS` de sw.js). Diccionarios en y pt idénticos clave por clave (5760 y 5478 claves). Sin cambios clínicos ni de estética. Qué sigue: modular (2) fichas de «Fórmulas y preparaciones» y «Notas prácticas» a archivos propios. Preguntas abiertas para Gonzalo: ¿biblioteca de ritmos ECG y tabla de asma?
- Corrida 16/11 (segunda; la anterior ya había hecho el ítem 5): prioridades 1 a 3 sin trabajo (pruebas OK; 87 de 87 guías). Paso del día: ítem 6 de docs/PALS.md (posparo): comparado con «Cuidados posparo» de la app, no falta nada; anotado en PALS.md. Sin cambios en la app. Qué sigue: con PALS.md agotado salvo el ítem 1 (ECG, espera respuesta de Gonzalo) y la tabla de asma (sin fuente), proponer: estructura modular (1) traducciones en/pt a js/i18n/. Pregunta abierta para Gonzalo: ¿biblioteca de ritmos ECG y tabla de asma?
- Corrida 16/11 mañana: prioridades 1 a 3 sin trabajo (pruebas OK; 87 de 87 guías; enlaces completos). Paso del día: ítem 5 de docs/PALS.md (parcial): línea cualitativa de gravedad del crup en la guía «Al recibirlo» del motivo «vaa» (⚕ A REVISAR: leve/moderado/grave). La tabla de asma por gravedad no se redactó (umbrales numéricos sin fuente a mano). Qué sigue: PALS.md ítem 6 (posparo, comparar y anotar diferencias). Pregunta abierta para Gonzalo: ¿quiere la tabla de asma y la biblioteca de ritmos ECG?
- Corrida 14/11 mañana: prioridades 1 a 3 sin trabajo (último commit revisado: pruebas OK; 87 de 87 guías; enlaces completos). Paso del día: ítem 4 de docs/PALS.md, «Equipos de alto rendimiento en la reanimación (PALS)» (T.equipo; datos en js/datos/pals-equipos.js; Más › Herramientas › Multisistémico; enlazada desde el motivo de paro; buscable). Sin dosis, no clínico. ⚕ A REVISAR: funciones y conductas del equipo. Qué sigue: PALS.md ítem 5 (asma/crup, comparar antes de agregar) y 6 (posparo, comparar y anotar diferencias); el ítem 1 (ritmos ECG) sigue esperando que Gonzalo diga si lo quiere.
- Corrida 13/11 mañana: prioridades 1 a 3 sin trabajo (último commit —doble nomenclatura de quemados— revisado: pruebas OK; 87 de 87 guías; enlaces completos). Paso del día: ítem 3 de docs/PALS.md, «Cuerpo extraño en la vía aérea: paso a paso (PALS)» (T.cuerpo; datos en js/datos/pals-cuerpo-extrano.js según la regla modular; enlazada desde el motivo «vaa»; buscable). Sin dosis. ⚕ A REVISAR POR MÉDICO: toda la secuencia, en especial las maniobras por edad y la mención de visualización directa con pinza de Magill en el inconsciente. Qué sigue: PALS.md ítem 4 (equipos de alto rendimiento), 5 y 6.
- Corrida 12/11 mañana: prioridades 1 a 3 de la tarea diaria sin trabajo (corrida anterior bien, 87 de 87 guías, enlaces completos). Paso del día: ítem 2 de docs/PALS.md, «Emergencia por opioides: paso a paso (PALS)» (index.html, T.opio; Más › Herramientas › Multisistémico; enlazada desde el motivo «Alcohol, drogas de abuso y opioides»; entra en el buscador por opioides, naloxona, sobredosis, miosis). Sin dosis: la de naloxona se lee en «Intoxicaciones: antídotos por peso». ⚕ A REVISAR POR MÉDICO: toda la secuencia (en especial «primero ventilar, después naloxona» y que en el paro sin pulso la naloxona no demore la RCP). Se salteó el ítem 1 de PALS.md (biblioteca de ritmos ECG) por ser grande y de dibujo: que Gonzalo diga si lo quiere y cómo. Los ítems 1 a 4 de la PRIORIDAD 1 piden dosis con fuente y los «fiotips» que todavía no llegaron: la tarea diaria no los toma (regla «sin dosis nuevas»); 5 y 6 esperan datos de Gonzalo. Qué sigue para la tarea diaria: PALS.md ítem 3 (cuerpo extraño), 4 (equipos de alto rendimiento), 5 y 6.
- Corrida 11/11 noche: docs/VALIDACION.md nuevo (ítem 58, parcial): las 87 guías «Al recibirlo» con el mismo texto que muestra la app, agrupadas por aspecto, cada una con casilla para tildar y lugar para «Revisó», «Fecha» y «Observaciones». Se genera con node tools/build_validacion.js, que al regenerar conserva los tildes y lo anotado; si el texto de una guía cambia después de validada, vuelve a quedar sin tildar (con --check avisa si el archivo quedó desactualizado). Estado: 0 de 87 validadas; lo que falta es que Jorge y Eduardo la revisen (D). No se tocó la app, ni contenido clínico, ni estética.
- Corrida 11/11 (2.ª): (a) tests/offline.js nuevo (ítem 35): chequea que todo archivo local que usa la app exista y esté en ASSETS de sw.js y, en un navegador con el service worker activo, corta la red y recarga: la app abre y navega igual, sin imágenes rotas (POCUS, Cards, QR) ni pedidos fallidos. Resultado: todo bien, no hubo que tocar sw.js. Falta probarlo en un teléfono real instalado (va con el ítem 3, (D)). (b) Corregido: la descripción del manifest (lo que muestra el teléfono al instalar) todavía decía «Funciona sin conexión.»; se quitó esa frase y la prueba nueva lo vigila. Para que llegue a la PWA de Jorge hay que volver a publicar en arucip/pruebas. (c) Nota: la carpeta src/ (fuentes viejas de la v0.4x, no se usan para armar la app) conserva textos viejos, incluida esa frase; no se tocó. Propuesta: borrarla o moverla a un archivo aparte, con el OK de Gonzalo. Sin cambios clínicos ni de estética.
- Corrida 11/11 mañana: (a) tests/smoke.js ahora falla si una guía «Al recibirlo» o un texto de Emergencias trae una dosis (número + unidad tipo mg/kg, mL/kg, J/kg…): ítem 77, parcial (cubre js/data.js; no audita las herramientas viejas de index.html). (b) ⚕ A REVISAR POR MÉDICO: la única dosis que hay en las guías es anterior a la regla y quedó como excepción explícita del chequeo: Shock séptico, «Fluidos en alícuotas de 10–20 mL/kg con reevaluación después de cada una». No se tocó; que el servicio diga si se deja, se cambia o se reemplaza por «según la herramienta». (c) README: tabla de estructura al día (css/portada.css, js/portada.js, js/buscador.js, tests, tools). (d) Esta lista: estados viejos corregidos (no cambió ningún acuerdo) y plan por día reemplazado por «Qué sigue». Sin cambios clínicos ni de estética.
- Corrida 10/11 noche: CHANGELOG.md creado (ítem 13). tests/smoke.js informa las herramientas sin ningún caso (ítem 10): solo quedan las de Más/Autocuidado/IA/app (maslach, bienestar, mindf, salud, violencia, collapse, iar1, simu, ialado, inst, qr, plan, new, about), que no son clínicas y no corresponden a casos. Sin cambios clínicos ni de estética.
- Corrida 10/11 (mensajes de Gonzalo del 9/11): (a) «Indicaciones y cálculos» reordenada como pidió: Cuidados generales (⚕ en preparación, lo redacta el servicio) · EAB y electrolitos · Setting del respirador · Inotrópicos y vasoactivos · Analgosedación · Antibióticos (⚕ en preparación) · resto (js/data.js IND; los grupos con «pend» se muestran como texto en preparación). Las fórmulas/herramientas enlazadas son las que ya existían; no se redactó contenido clínico. (b) «No anda la leche concentrada»: probado en navegador (Calcular meta y Aporte actual con B!, D!, PRE!…): calcula bien volumen y nutrientes; NO se pudo reproducir. Pedir a Gonzalo en qué pantalla y con qué datos falla. (c) «No anda bien el predictivo»: probado (tec, tce, sepsis, asma, bronq, kawasaki, sri, pards, cad, lra…) y devuelve lo esperado; NO se pudo reproducir. Pedir ejemplos concretos de lo que no encuentra (ítems 90 y 19). (d) «Albúmina en quemados y situaciones anexas»: pendiente, es contenido clínico ⚕ (indicaciones/dosis) a redactar y validar por el servicio; sin dosis inventadas.
- Corrida 10/11 mañana: README con «Cómo agregar un caso, una guía o un enlace» y «Cómo se arma arucip.html» (ítems 8 y 12). Sin cambios de contenido clínico ni de estética. Las 87 guías y los enlaces ya están completos; lo que sigue de código sin depender de otros: ítem 13 (CHANGELOG), 10 (herramientas sin ningún caso).
- 18 [HECHO] Buscador general predictivo en la portada (js/buscador.js).
- 20 [PARCIAL] Sinónimos de signos y síntomas cargados (⚕ a revisar); faltan siglas.
- 21 [PARCIAL] Etiquetas: ya hay signos/síntomas → motivos; falta etiquetar herramientas por capítulo.
- 30, 31, 90 [HECHO] Botonera definida con Jorge: Emergencias · Motivos de ingreso · Indicaciones y cálculos · Favoritos · Más.
  «Aparatos y sistemas» quedó dentro de Motivos de ingreso; Autocuidado y Calidad y seguridad, dentro de Más.
- 9 [HECHO] Pruebas en tests/smoke.js. 11 [HECHO] Novedades y versión 0.54.
- Nuevo ⚕: revisar las asociaciones signo/síntoma → motivo (SYMP en js/data.js).
- Nuevo: «Indicaciones diarias» y «Estudios: qué pedir y cuándo» requieren redacción y validación del servicio.
- Nuevo: reporte de eventos y normas dentro de Calidad y seguridad (idea de Jorge, sin diseñar).
- Motivos de ingreso con guía propia: 71 de 87.
- Corrida 7/11 mañana: guías nuevas (⚕ pendientes de revisión médica, sin dosis) para golpe de calor/hipotermia/electrocución, mordeduras y picaduras, estado hiperosmolar, error congénito del metabolismo, insuficiencia suprarrenal y nefrótico complicado.
- Corrida 6/11 noche: guías «Al recibirlo» nuevas (⚕ pendientes de revisión médica, sin dosis) para muerte encefálica, delirium, trauma raquimedular, sospecha de maltrato, inhalación de humo/CO/cianuro y ahogamiento. Lo ambiental que falta: golpe de calor/hipotermia/electrocución y mordeduras/picaduras.
- Corrida 8/11: guías «Al recibirlo» nuevas (⚕ pendientes de revisión médica, sin dosis) para rabdomiólisis, abdomen agudo, pancreatitis, NEC/obstrucción, desnutrición/realimentación y soporte nutricional (77 de 87). Faltan 10: HLH, TMO, cáusticos, CO, plaguicidas, alcohol/opioides, cirugía mayor, trasplante, paliativos y traslado crítico.
- Corrida 8/11 (2.º lote): HLH, TMO, cáusticos/hidrocarburos y monóxido de carbono (81 de 87). Faltan 6: plaguicidas, alcohol/opioides, cirugía mayor, trasplante, paliativos y traslado crítico.
- Corrida 8/11 (3.er lote): plaguicidas, alcohol/opioides, cirugía mayor, trasplante, paliativos y traslado crítico: las 87 tienen guía «Al recibirlo» (⚕ todas pendientes de revisión médica).
- Corrida 8/11 (4.º lote): enlaces nuevos (campo t) en 23 casos que tenían 2–3 herramientas (trq, epc, cat, hid, me, gol, mal, hip, nat, nef, rab, hda, pan, nec, lis, cid, ane, hlh, tph, tcc, tco, top, apn), solo a herramientas ya existentes. ⚕ revisar que la asociación sea pertinente.
- Corrida 9/11 mañana: enlaces nuevos (campo t) en 13 casos (pcr, lra, suh, sup, ecm, fha, hda, neu, ana, acv, tos, end, ehh), solo a herramientas ya existentes (hiperkalemia, hipoglucemia, intubación, SRI, lactato, etc.). ⚕ revisar que la asociación sea pertinente. Las 87 guías «Al recibirlo» ya existen; todos los casos tienen 4 o más herramientas; «Cards» y el pase I-PASS ya llegan a todos por la base común (BASE).
- Corrida 9/11 noche: se agregó a tests/smoke.js el chequeo de integridad de data.js (ids repetidos, grupos inexistentes, casos sin guía). Sin cambios de contenido clínico ni de estética.
- Pedido de Gonzalo (9/11): Emergencias toma parte de la estructura del algoritmo de enfoque sistemático del PALS (PDF que mandó): la tarjeta «¿ABC o CAB?» pasó a «Enfoque sistemático: paso a paso» (impresión inicial → ¿necesita intervención inmediata? → ¿respira y tiene pulso? → evaluar–identificar–intervenir → paro/posparo), con redacción propia, sin dosis; el ABCDE quedó bajo «Evaluación primaria» y «Después del ABC» → «Después de evaluar». ⚕ Revisar con el equipo. Sigue pendiente el ítem 100 (peso, checklist por letra) y verificar derechos antes de incluir el PDF.
- Pedido de Gonzalo (9/11): Emergencias suma «Novedades de las guías AHA 2025 (pediatría)» (TRIAGE.nov en js/data.js), tomada del PDF «Aspectos destacados de las Guías de la AHA 2025» que mandó: resumen cualitativo con palabras propias, sin dosis ni valores numéricos. ⚕ Revisar con el equipo (en especial lo de TSV, CO₂ espirado y presión diastólica en RCP). Pendiente: verificar derechos antes de incluir los PDF; el resto del PDF (adultos, neonatal) no se incorporó.
- Pedido de Gonzalo (9/11): «‹ Volver» en TODAS las pantallas: las secundarias (Checklists, Calculadoras, Herramientas, Quemados, Fórmulas, POCUS, Cards, Notas) no lo tenían. Ahora vuelven a la pantalla desde la que se llegó (js/portada.js, atributo data-sb; pruebas en tests/smoke.js). Las herramientas individuales ya tenían su Volver. Ojo: si aparece otra pantalla nueva, agregarla a la lista SEC.
- Pedido de Gonzalo (8/11): pie de la portada rehecho a pedido suyo (cambio visual autorizado): se quitó «Basada en AR-UCIP» y «Personas intervinientes»; ahora hay botón «Más información y créditos» (abre Acerca de esta versión, que incluye ahora el listado de personas) y firma «Realizada por Gonzalo G. Pereira, con Jorge Selandari y Eduardo Motto». El logo de la Fundación Garrahan enlaza a fundaciongarrahan.org.ar (⚕ no clínico: confirmar que es la URL correcta).
- 8/11: PWA subida a arucip/pruebas (main) y script tools/publicar_pruebas.sh. Falta (D) activar GitHub Pages en Settings → Pages (rama main, carpeta raíz) y probar la instalación en Android/iOS. Items 2 y 3 destrabados.
- 8/11: ícono nuevo (alternativa B: emblema + ARUCIP, colores de la portada) en icon-*.png y apple-touch-icon.png, v0.56. Ojo: tools/make_assets.js regenera los íconos viejos si se vuelve a correr; no usarlo para íconos.
- 8/11 (pedido de Jorge vía Gonzalo): portada achicada (tamaños según alto de pantalla; logo a la izquierda de ARUCIP en pantallas bajas) v0.57; «Auspicio» → «Agradecimientos: Agradecemos la colaboración desinteresada de la Fundación Garrahan» (⚕ no clínico: Jorge/Gonzalo confirmar el texto). PENDIENTE: código QR en la portada (Jorge lo pide para ver el espacio del diseño): definir a qué apunta (¿https://arucip.github.io/pruebas/?) y dónde va.
- 8/11: Gonzalo eligió el ícono A (solo emblema, sin letras) en lugar del B; v0.58.
- 8/11: [HECHO] QR para compartir la app (Más › La app › Compartir la app (QR); apunta a https://arucip.github.io/pruebas/; assets/qr-app.svg). Si cambia la URL, regenerar el QR. Quitado «Basada en AR-UCIP» del cartel «Antes de empezar». v0.59.
- 8/11 (pedido de Gonzalo): portada v0.60: botonera igual a la barra inferior de la app (misma posición y formato); buscador más grande con título «Buscá en toda la app». El texto sobre la Fundación Garrahan queda a cargo de Jorge.
- 8/11 (v0.61): [HECHO] buscador con siglas (ACR en js/buscador.js, ⚕ a revisar), «Volver» en pantallas principales, sin «Frecuentes», leches sin decimales por toma, triángulo de evaluación (SVG propio, ⚕), ¿ABC o CAB? (⚕) y sin bloque PARO/PALS repetido (PALS quedó como enlace). Pendiente de esos pedidos: botones del mismo tamaño, Cards con el peso cargado (requiere «paciente actual»), botones de la secuencia ABC (no se tocaron; confirmar con Gonzalo qué quiso decir).

Referencias:  [HECHO]  [PARCIAL]  [PENDIENTE]
⚕ = necesita revisión de un médico antes de darse por bueno. No se agregaron dosis nuevas.
(D) = depende de otra persona (Jorge, Eduardo, administrador de GitHub u otro).

==========================================================================
RESUMEN DEL ESTADO
==========================================================================
Hecho hasta hoy:
- Nombre Arucip en toda la app (sin "Picu Pocket" visible).
- Portada nueva: logo (cabeza con engranajes + ARUCIP con bastón de Esculapio), botón "Entrar",
  interruptor de modo claro/oscuro, botón EMERGENCIA (abre el modo PARO), ECG animado, los 5 botones
  de la botonera y "Con la colaboración de Fundación Garrahan".
- Logo nuevo en la portada y en el encabezado de todas las pantallas (versión clara y oscura).
- Botón de emergencia del encabezado arreglado (se veía opaco).
- Botonera inferior: Emergencias (con las Cards adentro) · Aparatos y sistemas · Motivos de ingreso
  · Favoritos · Más.
- Favoritos: apartados y herramientas fijados como tarjetas, con estrella para fijar y desfijar.
  "Quemados" viene fijado de ejemplo.
- Se quitó "Funciona sin conexión" y las palabras "Biblia" y "Tips".
  La Biblia pasó a "Fórmulas y preparaciones" y Tips a "Notas prácticas"; ambos están en Más,
  dentro del apartado "Otras recomendaciones".
- Personas intervinientes: Equipo (Jorge Selandari, Eduardo Motto, Gonzalo G. Pereira), con roles cortos.
- Motivos de ingreso: 87 en 12 grupos, todas con guía "Al recibirlo" propia (⚕ a revisar).
- Service worker "red primero" (idea de Jorge): no hace falta subir la versión del caché al publicar.
- Íconos de la app de Jorge instalados.
- Pruebas automáticas (Playwright): sin errores de consola y sin enlaces rotos.

Estado de la publicación:
- Todo está subido a la rama de trabajo ccr-3af3e921-vfklyp (v0.61, 87 guías) y arucip.html se regenera desde ahí.
- PWA subida a arucip/pruebas (8/11) con tools/publicar_pruebas.sh. (D) Falta confirmar GitHub Pages activo y
  probar la instalación en Android/iOS.

==========================================================================
A. TÉCNICO (1–45)
==========================================================================
 1. [HECHO]     Portada, botonera y favoritos subidos a la rama de trabajo.
 2. [HECHO]     PWA subida a arucip/pruebas (8/11); se publica con tools/publicar_pruebas.sh.
 3. [PARCIAL]   (D) Confirmar GitHub Pages activo (arucip/pruebas) y probar la instalación como app en Android e iOS.
 4. [PENDIENTE] Definir una sola rama de trabajo: hoy hay un diseño en una rama y el contenido en otra.
 5. [PENDIENTE] Dejar "main" (PICU Pocket) congelada con una etiqueta v0.49.
 6. [HECHO]     Service worker red primero (falta probarlo con una actualización real una vez publicado).
 7. [PENDIENTE] Aviso dentro de la app: "Hay versión nueva, recargá".
 8. [HECHO]     Script de armado reproducible (tools/build_html.py), documentado en el README (10/11).
 9. [HECHO]     Pruebas automáticas en tests/smoke.js.
10. [HECHO]     Chequeo de integridad de data.js: tests/smoke.js ya verifica ids repetidos, grupos inexistentes, casos sin guía y referencias rotas (9/11). Falta: herramientas sin ningún caso.
11. [HECHO]     "Novedades" y versión al día (0.61).
12. [HECHO]     README con cómo agregar un caso, una guía o una herramienta, paso a paso.
13. [HECHO]     CHANGELOG.md por versión (10/11).
14. [PENDIENTE] (D) docs/COMO-REPLICAR.md: proceso Jotform → app (falta la página de Jotform guardada).
15. [PENDIENTE] (D) Inventario del contenido de Jotform contra la app: qué falta y qué difiere.
16. [PENDIENTE] Fuente por ítem (autor, enlace, fecha) en data.js.
17. [PENDIENTE] Campo "revisado por / fecha" en cada contenido clínico.
18. [HECHO]     Búsqueda global con texto predictivo en la portada (js/buscador.js).
19. [HECHO]     Búsqueda tolerante a acentos y a un error de tipeo.
20. [HECHO]     Siglas y sinónimos en la búsqueda (⚕ revisar ACR, SYMP_SYN y ALIAS). Gonzalo avisó que «no anda bien»: faltan sus ejemplos.
21. [PARCIAL]   Capítulos como etiquetas: un tema con varias etiquetas, no carpetas (pedido de Jorge).
22. [PARCIAL]   Favoritos gestionados por el usuario: hecho para apartados de "Más" y herramientas.
               Falta poder fijar casos de Motivos de ingreso y capítulos de Aparatos y sistemas.
23. [PENDIENTE] Campo "paciente actual": peso, edad, género y talla, todos opcionales (pedido de Jorge).
24. [PENDIENTE] Botón "cambió de paciente", que borra esos datos.
25. [PENDIENTE] Las calculadoras toman el peso y la edad del paciente actual.
26. [PENDIENTE] Datos del paciente solo en el dispositivo, con aviso de privacidad.
27. [PENDIENTE] Formulario de prompt para IAR1: los 4 campos, prompt mínimo, detallado y texto libre (pedido de Jorge).
28. [PENDIENTE] Copiar o compartir el prompt armado.
29. [PENDIENTE] Revisión de privacidad: ningún dato identificable en los prompts.
30. [HECHO]     Botonera acordada con Jorge: Emergencias · Motivos de ingreso · Indicaciones y cálculos · Favoritos · Más.
31. [HECHO]     Migrar a la estructura definitiva sin perder enlaces (Cards ya está dentro de Emergencias).
32. [PENDIENTE] Enlaces directos a cada caso y herramienta (por ejemplo #casos/shs).
33. [PENDIENTE] Botón compartir enlace de una herramienta.
34. [PARCIAL]   Lista de "recientes" (ya existe dentro de Favoritos).
35. [PARCIAL]   Verificar que todo funcione sin conexión, incluidas imágenes de POCUS y Cards. Hecho en navegador de prueba (tests/offline.js, 11/11); falta en teléfono real (D, con el ítem 3).
36. [PENDIENTE] Bajar el peso del HTML (hoy unos 8 MB) optimizando imágenes.
37. [PENDIENTE] Subconjunto de las fuentes Montserrat para reducir peso.
38. [PENDIENTE] Medir el arranque en un celular de gama baja.
39. [PENDIENTE] Accesibilidad técnica: roles ARIA, foco y teclado.
40. [PENDIENTE] Probar en iOS Safari: sonido, voz del PARO y app instalada.
41. [PENDIENTE] Probar en tablet y en horizontal.
42. [PENDIENTE] Traducir portada, Emergencias, Aparatos y sistemas, Motivos de ingreso y Favoritos a inglés y portugués.
43. [PENDIENTE] (D) Conteo de uso sin datos personales (criterio "número suficiente de usuarios").
44. [PENDIENTE] (D) Diseño técnico de registro y licencias para el plan de monetización.
45. [PENDIENTE] (D) Diseño y riesgos de la "actualización a app vacía" que propuso Jorge.
46. [PENDIENTE] Revisar textos de ayuda que aún nombren "Triage", "Cards" o "Casos" con los nombres viejos.
47. [PENDIENTE] Quitar entradas viejas de traducción que ya no se usan (limpieza del código).

==========================================================================
B. CLÍNICO (48–87)
==========================================================================
Guías "Al recibirlo": los ítems 48 a 56 están ESCRITOS (87 de 87); lo que queda en todos es la revisión médica ⚕ (ítem 58):
48. [HECHO]     ⚕ Neurológico: posoperatorio neuroquirúrgico, encefalopatía hipóxico-isquémica, muerte encefálica y procuración, delirium.
49. [HECHO]     ⚕ Trauma: tórax y abdomen, raquimedular, sospecha de maltrato.
50. [HECHO]     ⚕ Ambiental: humo/CO/cianuro, ahogamiento, golpe de calor/hipotermia/electrocución, mordeduras y picaduras.
51. [HECHO]     ⚕ Endocrino: estado hiperosmolar, error congénito del metabolismo, insuficiencia suprarrenal, trastornos del sodio.
52. [HECHO]     ⚕ Renal: síndrome urémico hemolítico, nefrótico complicado, rabdomiólisis.
53. [HECHO]     ⚕ Digestivo: abdomen agudo, pancreatitis, enterocolitis necrotizante, desnutrición y realimentación, soporte nutricional.
54. [HECHO]     ⚕ Hemato-oncológico: HLH y complicaciones de trasplante de médula.
55. [HECHO]     ⚕ Tóxico: intoxicación medicamentosa, cáusticos, monóxido de carbono, plaguicidas, alcohol y opioides.
56. [HECHO]     ⚕ Posoperatorio y otros: cirugía mayor, trasplante, cuidados paliativos, deterioro en sala, traslado crítico.
   (A revisar por un médico: las 87 guías, incluidas las de vía aérea quirúrgica, apneas,
    dependencia tecnológica, partes blandas, inmunocomprometido e infección asociada a dispositivos.)
57. [HECHO]     Sumar herramientas enlazadas a los casos que hoy tienen 3 o menos.
58. [PARCIAL]   ⚕ (D) Revisión médica de las 87 guías ya escritas. La lista de validación para Jorge y Eduardo ya está: docs/VALIDACION.md (11/11); falta que la revisen y tilden (0 de 87).
59. [PENDIENTE] Marca visible en cada guía: "validada" o "pendiente de validación".
60. [PENDIENTE] ⚕ "Banderas rojas" por caso (cuándo escalar).
61. [PENDIENTE] ⚕ "Diagnósticos que no hay que perder" por caso.
62. [PENDIENTE] ⚕ "Qué pedir" (laboratorio e imágenes) por caso, sin dosis.
63. [PENDIENTE] ⚕ Metas hemodinámicas y ventilatorias por caso (valores a validar).
64. [HECHO]     Enlazar cada caso con sus Cards (anafilaxia, arritmias, hiperkalemia…).
65. [HECHO]     Enlazar "Al recibirlo" con el pase I-PASS (base común BASE).
66. [PENDIENTE] ⚕ Revisar con el equipo cada paso del ABC de Emergencias.
67. [PENDIENTE] (D) Armar los capítulos que propuso Jorge en Aparatos y sistemas: Sedoanalgesia, HEN y renal,
    Respiratorio, Cardiovascular y ECMO, Trauma, Quemados y piel, Imágenes, Multisistémicos, IA.
68. [PENDIENTE] Mover PIA a Cardiovascular (hoy "queda colgado").
69. [PENDIENTE] Etiquetas cruzadas: POCUS en cada capítulo y en Imágenes, PIM3 en Calidad y Multisistémicos,
    cronómetro en Respiratorio y Cardiovascular.
70. [PENDIENTE] Capítulo Calidad y Seguridad: PIM3, PELOD, checklists, I-PASS y reporte de incidentes.
71. [PENDIENTE] Ampliar Autocuidado (a Jorge le parece lo que más gusta).
72. [PENDIENTE] Capítulo "IA herramientas y recursos".
73. [PENDIENTE] ⚕ Validar cada fórmula de las calculadoras contra su fuente.
74. [PENDIENTE] Mostrar la fuente y la versión de cada fórmula.
75. [PENDIENTE] ⚕ Alertas de rango en peso, edad y talla (hay que definir los rangos).
76. [PENDIENTE] Estimación de peso y edad coherente entre herramientas.
77. [PARCIAL]   Auditoría: que ninguna pantalla muestre una dosis que no esté ya validada en la app. Hecho para guías y Emergencias (chequeo automático, 11/11); falta index.html.
78. [PENDIENTE] ⚕ Auditoría de todas las dosis existentes contra sus fuentes.
79. [PENDIENTE] Fecha de "última revisión" visible en cada herramienta.
80. [PENDIENTE] Pantalla de fuentes y bibliografía.
81. [PENDIENTE] Aviso de uso clínico más visible y con versión.
82. [PENDIENTE] (D) Documentar los "casos de uso" para IAR1 que mencionó Jorge.
83. [PENDIENTE] ⚕ Revisar la recepción del quemado con la UCI 65.
84. [PENDIENTE] "Al recibirlo" genérico, reutilizable en cualquier caso.
85. [PENDIENTE] ⚕ Revisar el modo PARO (textos, secuencia, voz en los 3 idiomas) con el equipo.
86. [PENDIENTE] ⚕ Revisar los textos de referencias cruzadas que cambiaron de nombre ("Fórmulas y preparaciones",
    "Notas prácticas"): la redacción quedó torpe en algunas frases.
87. [PENDIENTE] ⚕ Confirmar la cita de la fuente "UTIP FIO" (antes decía "UTIP FIO TIPS").

==========================================================================
C. DISEÑO (88–122)
==========================================================================
 88. [PENDIENTE] (D) Aprobación final de la portada: logo, panel, botones.
 89. [HECHO]     Encabezado unificado con el logo nuevo (claro y oscuro) en todas las pantallas.
 90. [HECHO]     Botonera definitiva de 5 botones (ver punto 30).
 91. [PENDIENTE] Set de íconos propio y coherente para la botonera.
 92. [PENDIENTE] Pantalla "Hoy" con accesos y recientes.
 93. [PENDIENTE] Motivos de ingreso: buscador arriba, grupos como tarjetas y "Frecuentes".
 94. [PENDIENTE] Vista de caso con pasos numerados y tildables.
 95. [PENDIENTE] Modo "lectura rápida" (3 líneas) y modo detalle.
 96. [PENDIENTE] Botón EMERGENCIA compacto y accesible desde cualquier pantalla.
 97. [PENDIENTE] Herramientas enlazadas ordenadas por uso, con chips por tipo.
 98. [PENDIENTE] Filtros por etiqueta (chips) en Aparatos y sistemas y en Motivos de ingreso.
 99. [PENDIENTE] Estados vacíos y mensajes de error amigables.
100. [PENDIENTE] Presentación de 3 pasos la primera vez.
101. [PENDIENTE] Diseño del campo "paciente actual".
102. [PENDIENTE] Formulario de IAR1 en pasos, con vista previa.
103. [PENDIENTE] Diseño de Calidad y Seguridad.
104. [PENDIENTE] Diseño de Autocuidado.
105. [PARCIAL]   Favoritos: tarjetas fijadas y estrella (hecho). Falta reordenar arrastrando.
106. [PENDIENTE] Navegación: migas de pan y botón "volver" consistente.
107. [PENDIENTE] Gestos: deslizar entre pestañas.
108. [PENDIENTE] Zonas táctiles de 44 px como mínimo y separación entre botones críticos.
109. [PENDIENTE] Contraste AA en claro y oscuro.
110. [PENDIENTE] Tamaño de letra ajustable (A− / A+).
111. [PENDIENTE] Modo de alto contraste y para daltónicos.
112. [PENDIENTE] Tablet y horizontal en dos columnas.
113. [PENDIENTE] Modo "guardia nocturna" (oscuro con rojos atenuados).
114. [PENDIENTE] Imprimir o exportar un caso a PDF.
115. [PENDIENTE] Rediseño de "Acerca de" y créditos.
116. [PENDIENTE] Pantalla visual de novedades y actualización.
117. [PENDIENTE] Guía de instalación ilustrada para iOS y Android.
118. [PENDIENTE] (D) Pantalla "Volver a ARUCIP" con los íconos de Jorge (para el sitio pago).
119. [PENDIENTE] Guía de estilo (docs/DISEÑO.md): colores, componentes y reglas de "no tocar".
120. [PENDIENTE] Página de prueba con todos los componentes.
121. [PENDIENTE] Congelar el diseño aprobado: lista de elementos protegidos y revisión tuya antes de cualquier cambio visual.
122. [PENDIENTE] Estrella para fijar en Favoritos también en cada caso y en cada capítulo.

==========================================================================
D. ESTÉTICA (123–152)
==========================================================================
123. [PENDIENTE] (D) Logo en SVG vectorial o PNG con transparencia real (hoy se recortó de un JPG: bordes algo blandos).
124. [PENDIENTE] (D) Versión 3D del logo: necesita el archivo original con fondo transparente.
125. [PENDIENTE] Variantes del logo: claro, oscuro, monocromo y favicon.
126. [PENDIENTE] Íconos de la app con el logo nuevo (hoy están los de Jorge).
127. [PENDIENTE] Pantalla de carga con el logo.
128. [PENDIENTE] Paleta final documentada: azul, terracota, dorado, crema.
129. [PENDIENTE] Tipografía: escala y jerarquía.
130. [PENDIENTE] Sombras y profundidad consistentes.
131. [PENDIENTE] (D) Botón EMERGENCIA idéntico a tu referencia (hoy es una aproximación; falta la imagen exacta).
132. [PENDIENTE] ECG: velocidad y latido más naturales, con variante verde en oscuro.
133. [PENDIENTE] Animación de entrada de la portada (respeta "reducir movimiento").
134. [PENDIENTE] Microinteracciones: pulsación y tildado.
135. [PENDIENTE] Transiciones entre pantallas.
136. [PENDIENTE] Ilustraciones suaves para los estados vacíos.
137. [PENDIENTE] El ornamento dorado como separador único y consistente.
138. [PENDIENTE] Tarjetas con radios, bordes y fondos uniformes.
139. [PENDIENTE] Chips y etiquetas con colores por sistema (cardio, respiratorio, neuro…).
140. [PENDIENTE] Íconos por sistema en un solo estilo de línea.
141. [PENDIENTE] Revisión pantalla por pantalla del modo oscuro.
142. [PENDIENTE] Textura sutil en el fondo crema.
143. [PENDIENTE] Imágenes de POCUS y Cards con bordes y leyendas uniformes.
144. [PENDIENTE] Alertas con color y forma, no solo color.
145. [PENDIENTE] Barra tricolor en los encabezados de sección.
146. [PENDIENTE] (D) Logo de Garrahan: confirmar el permiso de uso y ajustar tamaño y aire.
147. [PENDIENTE] Capturas con marco de teléfono para presentar.
148. [PENDIENTE] Imagen para compartir por WhatsApp.
149. [PENDIENTE] Resumen de una página en PDF para Jorge y Eduardo.
150. [PENDIENTE] Revisión de tono: voseo coherente en toda la app.
151. [PENDIENTE] Revisión ortográfica global.
152. [PENDIENTE] Revisión estética final contra tus capturas, con lista de aprobación.

==========================================================================
QUÉ SIGUE (la rutina automática corre a las 07:40 y a las 21:40, SIN fecha de fin: pedido de Gonzalo, 10/11/2026)
==========================================================================
Regla: ningún cambio de diseño sube a la rama sin aprobación; primero se muestra en un HTML aparte.
Las prioridades 1 a 3 de la rutina están completas (87 guías, enlaces, pruebas). Lo que la rutina puede seguir
haciendo sola, de a un paso por corrida (propuesta; nada de esto está implementado):
- 77: extender la auditoría de dosis a index.html (solo listar qué pantalla muestra qué dosis y su fuente; no cambiar nada).
- 47 y 46: limpieza de traducciones sin uso y de textos con nombres viejos (hoy no hay ninguno visible; quedan claves internas).
- 32: enlaces directos a cada caso (#casos/shs). Es funcional, no visual, pero cambia la navegación: necesita el OK de Gonzalo.
- 16 y 17: campos «fuente» y «revisado por / fecha» en data.js (estructura vacía, para que el servicio los complete).
- src/: carpeta de fuentes viejas que ya no se usa (tiene textos con nombres viejos): borrarla o archivarla, con el OK de Gonzalo.
- 59: cuando haya guías tildadas en docs/VALIDACION.md, mostrar «validada / pendiente de validación» en cada guía. Es un cambio visible: necesita el OK de Gonzalo y se muestra primero en un HTML aparte.
- Una lista de validación igual para Emergencias (enfoque sistemático, triángulo, novedades AHA 2025; ítem 66) y para SYMP (signos y síntomas → motivos).
Lo que NO puede avanzar sin personas:
- Revisión médica ⚕ de todo lo clínico (58, 60–63, 66, 73, 78, 85) y el contenido que redacta el servicio (106–111).
- Respuestas de Gonzalo: ejemplos de «no anda el predictivo» y «no anda la leche concentrada»; ítem 113 (mensaje cortado);
  ítem 102 (tubo con/sin balón); OK para 23–26 (paciente actual) y 103–105, 109 (planilla), que requieren diseño.
- Diseño y estética (88–152) y monetización (43–45).

==========================================================================
LO QUE DEPENDE DE OTRAS PERSONAS
==========================================================================
- Jorge y Eduardo: botonera definitiva, capítulos de Aparatos y sistemas, validación médica de todas las guías,
  monetización, logo original con transparencia real, imagen exacta del botón de emergencia.
- Administrador de la organización "arucip" en GitHub: confirmar GitHub Pages activo en arucip/pruebas.
- Gonzalo: pasar la página de Jotform guardada y los ejemplos de lo que no anda (predictivo, leche concentrada).

==========================================================================
C. PEDIDOS DE GONZALO (WhatsApp 7/11, 22:03–22:37) · a respetar y avanzar de a lotes
==========================================================================
Acordado: en los créditos se escribe «Gonzalo G. Pereira» (ya aplicado en el código).
Los puntos de diseño/estética los pidió Gonzalo mismo, pero se muestran primero en un HTML aparte antes de cambiar la app (regla del README).
Todo contenido clínico nuevo: ⚕ pendiente de revisión médica; sin dosis salvo las que valide el servicio.

Buscador y navegación
 90. [PARCIAL]   (hecho con siglas/sinónimos; Gonzalo avisó que no anda bien, faltan ejemplos) Buscador predictivo bueno: «tec» debe llevar a «traumatismo encéfalo craneano» (siglas, sinónimos, tildes, errores). En Motivos de ingreso debe andar a la perfección.
 91. [HECHO]     Portada: sacar la línea inferior «Basada en AR-UCIP» (la app es Arucip).
 92. [HECHO]     Botón «Volver» en todas las pantallas menos la portada, al lugar inmediatamente anterior.
 93. [PENDIENTE] Todos los botones del mismo tamaño.
 94. [HECHO]     Motivos de ingreso: sacar el apartado «Frecuentes»; dejar el buscador predictivo.
 95. [PENDIENTE] Cards: si ya hay un peso de paciente cargado (ej. 30 kg), al abrir Cards ir directo a ese peso.

Calculadora de leches
 96. [HECHO]     Los mL no pueden tener decimales: redondeo lógico; si es estético y necesario, mostrar el valor exacto chico aclarando que es redondeo.

Emergencias
 97. [HECHO]     (⚕ revisar) Incluir el triángulo de evaluación pediátrica. Gonzalo mandó una imagen de referencia (triángulo: azul = apariencia, verde = trabajo respiratorio, rojo = circulación a la piel). Dibujarlo propio en SVG, sin copiar la imagen (posibles derechos del PALS), y mostrarlo primero en un HTML aparte. Aclarar que «apariencia» = estado neurológico, con tildes. Si la combinación requiere reanimación, el botón se titula «Paro».
 98. [PARCIAL]   Quitar el apartado redundante de «Paro» y los botones de la secuencia ABC; aclarar cuándo hacer CAB (secuencia de paro).
 99. [PENDIENTE] Buscar bibliografía para agregar «F» de fluidos en quemados y «F» de familia en general (quemados: fluidos y familia). Verificar si figura SAMPLE.
100. [PENDIENTE] Reemplazar «Evaluación y algoritmos»: pedir el peso del paciente y calcular todo lo que sigue en función de él; no se pasa de letra hasta resolver la anterior; checklist por letra; aclarar «evaluar–intervenir» del PALS; adjuntar el PDF de PALS (verificar licencia/derechos antes de incluirlo).
101. [PENDIENTE] Circulación: agregar la guía ecográfica para colocar un acceso vascular.
102. [A VERIFICAR POR MÉDICO] Tubo endotraqueal: Gonzalo indicó que el con balón es ~0,5 más chico que el sin balón. Su mensaje escribe la misma cuenta (edad/4 + 3,5) para ambos: confirmar con él. Referencia habitual: con balón edad/4 + 3,5; sin balón edad/4 + 4.

Indicaciones y cálculos (mini programa de planilla del paciente)
103. [PENDIENTE] Lista de pacientes (nombre, cama o HC; guardado opcional) y, al tocar uno, se despliega su planilla por horarios de 2 h (periodicidad modificable): ingresos y egresos, ritmo diurético, otras pérdidas (DVE, vómitos, etc.), ingresos enterales vs parenterales. Solo se ve el paciente elegido.
104. [PENDIENTE] Aporte de líquidos por kg y por m², contando los líquidos de los antibióticos y recordando el mantenimiento de accesos (mL/h de la arteria, etc.).
105. [PENDIENTE] Contador de rescates de analgosedación.
106. [PENDIENTE] ⚕ Apartado de medidas generales de cuidados (cabecera, protecciones, quién requiere o no protección gástrica, etc.).
107. [PENDIENTE] ⚕ Guía de infectología: antibióticos según fiebre y estado del paciente (lo redacta y valida el servicio).
108. [PENDIENTE] ⚕ Cada cuánto pedir laboratorios (lo define el servicio).
109. [PENDIENTE] Registro de gases en sangre por paciente con horario, correlación con capnografía y datos del respirador (volumen minuto).
110. [PENDIENTE] ⚕ Nutrición parenteral: cálculos y cuándo se indica.
111. [PENDIENTE] ⚕ Quemados con inhalación: tiosulfato (indicaciones, cálculo y cuánto pasar); dosis a validar por médicos antes de incluir.

Aparatos y sistemas · cardio
112. [PENDIENTE] ⚕ Marcapasos: explicación. Tipos de cirugía cardiovascular y qué hacer en cada una para el seguimiento posoperatorio (ej. cambio del soplo); cosas de ECMO a tener en cuenta.
113. [PENDIENTE] Un último punto de Gonzalo quedó cortado («La posibilidad…»): preguntarle cuál era.

## Hemoderivados por edad (17/11)
- [ ] Cargar el apartado neonatal de plasma, crioprecipitado y plaquetas de Baby Blood Assist cuando Gonzalo mande las capturas (no copiar texto: redactar con palabras propias). ⚕

## Ex «Plan de desarrollo: 13 objetivos» (sacado de Más el 20/11, pedido de Gonzalo)
10 de 13 hechos. Quedan:
- [ ] COMFORT-B: faltan los textos de cada puntaje. ⚕
- [ ] Comunicar malas noticias (SPIKES). ⚕
- [ ] Ajuste de dosis renal y en hemofiltración. ⚕ (sin dosis de memoria: necesita fuente)

## Francés y alemán (estado 20/11)
- [x] Infraestructura: fr y de en el selector, con respaldo en inglés (campo fb:"en" en js/idiomas/frances-aleman.js) y aviso «traducción en curso».
- [x] Tanda 1: portada, botonera, ajustes, botones comunes y aviso inicial.
- [x] Tanda 2 (27/11): 12 grupos, sus descripciones y los 87 motivos de ingreso en fr y de (js/idiomas/frances-aleman-2.js; 111 frases por idioma; ⚕ traducción asistida, la revisan hablantes del idioma y del medio). Queda en español: los textos que la app arma uniendo varios (p. ej. «14 motivos · descripción» en la lista de grupos, o «Grupo · Grupo» bajo cada motivo) y las guías «Al recibirlo».
- [x] Tanda 3 (27/11): textos fijos de Emergencias (enfoque sistemático, ABCDE, enlaces), de Aparatos y sistemas y de Indicaciones y cálculos (41 frases por idioma; js/idiomas/frances-aleman-3.js). ⚕ traducción asistida. Queda: el contenido de cada tarjeta de Emergencias (TRIAGE) y las guías «Al recibirlo».
- [x] Tanda 4 (28/11): tarjetas de Emergencias (triángulo, ABCDE, «lo que sigue»; 32 frases por idioma; js/idiomas/frances-aleman-4.js). ⚕ traducción asistida. Quedan en español las 12 novedades AHA 2025 y las guías «Al recibirlo».
- [ ] Tanda 5 en adelante: copiar en fr y de, por tandas, las claves de js/idiomas/traducciones-1.js y -2.js (empezar por Emergencias y Motivos de ingreso). Sin tocar dosis ni números.

- [ ] (5/12, actualizado 8/12) Quedan menciones antiguas de «Biblia»/«Tips»/«Funciona sin conexión» solo en `src/` (fuentes legacy ocultas, incluida la clave de traducción de `src/data/12-i18n-es-en-pt/000-i18n.js`). No se ven en pantalla; limpiar de a poco cuando se toque ese sector. (8/12: sacadas de `js/idiomas/traducciones-1.js` las dos entradas huérfanas en/pt de «Portada: «Funciona sin conexión»…», que ya no se usaban.)
- [ ] Propuesta (no implementada): cuando Gonzalo defina «Estudios complementarios» y «Actividad diaria y cálculos», cargar su contenido ⚕ con fuente; hasta entonces las prioridades 2 y 3 de la corrida diaria están completas (87/87 «Al recibirlo» y enlaces).
- Corrida 14/12: corrida anterior (v0.87) revisada: pruebas OK; 87 de 87 guías (faltan 0). Paso del día: v0.88, 4 motivos con enlaces nuevos a herramientas existentes (campo t: hta, tet, abd, des). Qué sigue: más enlaces (motivos con 4) o ítem no clínico de PENDIENTES; lo clínico espera a Gonzalo.
- Corrida 13/12: corrida anterior (v0.86) revisada: pruebas OK; 87 de 87 guías (faltan 0). Paso del día: v0.87, 4 motivos con enlaces nuevos a herramientas existentes (campo t). Qué sigue: más enlaces (motivos con 4) o ítem no clínico de PENDIENTES; lo clínico espera a Gonzalo.
- Corrida 12/12: guías «Al recibirlo» 87 de 87 (faltan 0). Paso del día: v0.86, 4 motivos con enlaces nuevos a herramientas existentes (campo t). Qué sigue: más enlaces (motivos con 4) o ítem no clínico de PENDIENTES; lo clínico espera a Gonzalo.
- Corrida 21/12 (07:40): corrida anterior (v0.95) revisada: smoke OK; 87 de 87 guías (faltan 0). Paso del día (prioridad 3): v0.96, 4 motivos con enlaces nuevos a herramientas existentes (campo t: nut, pmy, ptx, trs). Queda 1 motivo con 4 enlaces (pal: cuidados paliativos; no se agregó nada para no forzar una asociación dudosa). Qué sigue: ítem no clínico de PENDIENTES o modularización; lo clínico espera a Gonzalo.
- Corrida 22/12 (07:40): corrida anterior (v0.96) revisada: smoke OK; 87 de 87 guías (faltan 0); enlaces sin lote claro (solo «pal» con 4). Paso del día (prioridad 4 / modular 0 A): el motor de idiomas pasó de index.html a js/idiomas/motor-i18n.js, mismo texto y lugar de carga; selector probado en es/en/pt/fr/de. A revisar por Gonzalo: la página pública (rama main) está en la v0.89; el README pide publicarla y esta tarea prohíbe tocar main, así que no se publicó. Qué sigue: scripts inline que quedan (créditos, el principal, portada), de a uno; FR/DE tanda 5.
- Corrida 23/12 (07:40): corrida anterior (v0.97) revisada: smoke y offline OK; 87 de 87 guías (faltan 0). Paso del día (prioridad 4 / modular 0 A): los créditos pasaron de index.html a js/nucleo/personas-intervinientes.js, mismo texto y lugar de carga. Sigue pendiente que Gonzalo decida cuándo publicar en main. Qué sigue: scripts inline que quedan (los chicos de navegación, el principal, portada), de a uno; FR/DE tanda 5.
- Corrida 24/12 (07:40): corrida anterior (v0.98) revisada: smoke OK; 87 de 87 guías (faltan 0). Paso del día (prioridad 4 / modular 0 A): el script de peso sincronizado pasó de index.html a js/nucleo/peso-sincronizado.js, mismo texto y lugar de carga. Sigue pendiente que Gonzalo decida cuándo publicar en main. Qué sigue: scripts inline de navegación, el principal y portada, de a uno; FR/DE tanda 5.
- Corrida 25/12 (07:40): corrida anterior (v0.99) revisada: smoke y offline OK; 87 de 87 guías (faltan 0); enlaces sin lote claro (solo «pal» con 4). Paso del día (prioridad 4 / modular 0 A): el script de pestaña activa pasó de index.html a js/nucleo/pestana-activa.js, mismo texto y lugar de carga. Sigue pendiente que Gonzalo decida cuándo publicar en main. Qué sigue: el script que ubica «c-endo» en Calculadoras, el principal y portada, de a uno; FR/DE tanda 5.
- Corrida 27/12 (07:40): corrida anterior (v0.100) revisada: pruebas OK; 87 de 87 guías (faltan 0). Encontrado: la app mostraba «0.89» desde la v0.90. Paso del día (prioridad 1): v0.101 con el número correcto y control en smoke.js. A revisar por Gonzalo: la página pública (rama main) sigue en la v0.89; el README pide publicarla y esta tarea prohíbe tocar main, así que no se publicó (para actualizarla: `bash tools/publicar_pagina.sh`, con tu autorización). Qué sigue: scripts inline que quedan (el principal, portada), de a uno; FR/DE tanda 5.
- Corrida 28/12 (07:40): corrida anterior (v0.101) revisada: smoke OK (index y arucip.html); 87 de 87 guías (faltan 0); enlaces sin lote claro. Paso del día (prioridad 4 / modular 0 A): v0.102, el script que ubica «c-endo» en Calculadoras pasó a js/nucleo/endocrino-en-calculadoras.js. A revisar por Gonzalo: la página pública (rama main) sigue atrasada (v0.89); no se publicó porque esta tarea prohíbe tocar main (`bash tools/publicar_pagina.sh`, con tu autorización). Qué sigue: scripts inline que quedan (registro del service worker, portada, principal), de a uno; FR/DE tanda 5.
- Corrida 29/12 (07:40): corrida anterior (v0.102) revisada: smoke (index y arucip.html) y offline OK; 87 de 87 guías (faltan 0). Encontrado: el armado pisaba las fechas de versiones viejas en «Novedades» (0.85 y 0.78 aparecían como 28/12). Paso del día (prioridad 1): v0.103 lo corrige y smoke.js lo controla. A revisar por Gonzalo: la página pública (rama main) sigue en la v0.89; no se publicó porque esta tarea prohíbe tocar main (`bash tools/publicar_pagina.sh`, con tu autorización). Qué sigue: scripts inline que quedan (registro del service worker, portada, principal), de a uno; FR/DE tanda 5.
- Corrida 30/12 (07:40): corrida anterior (v0.103) revisada: smoke OK; 87 de 87 guías (faltan 0); enlaces sin lote claro. Paso del día (prioridad 4 / modular 0 A): v0.104, el registro del service worker pasó a js/nucleo/registro-service-worker.js. A revisar por Gonzalo: la página pública (rama main) sigue atrasada (v0.89); no se publicó porque esta tarea prohíbe tocar main (`bash tools/publicar_pagina.sh`, con tu autorización). Qué sigue: scripts inline que quedan (portada, principal), de a uno; FR/DE tanda 5.
- Corrida 31/12 (07:40): corrida anterior (v0.104) revisada: smoke OK; 87 de 87 guías (faltan 0); enlaces sin lote claro. Paso del día (prioridad 4 / modular 0 A): v0.105, el script de apertura de la portada pasó a js/nucleo/portada-de-apertura.js. A revisar por Gonzalo: la página pública (rama main) sigue en la v0.89; no se publicó porque esta tarea prohíbe tocar main (`bash tools/publicar_pagina.sh`, con tu autorización). Qué sigue: los dos scripts grandes inline (el principal), por partes; FR/DE tanda 5.
- Corrida 1/1/2027 (07:40): corrida anterior (v0.105) revisada: smoke y offline OK; 87 de 87 guías (faltan 0); enlaces sin lote claro. Paso del día (prioridad 4 / modular 0 A): v0.106, el texto de «Asincronías paciente-ventilador» pasó a js/notas-practicas/asincronias-ventilador.js. A revisar por Gonzalo: la página pública (rama main) sigue en la v0.89; no se publicó porque esta tarea prohíbe tocar main (`bash tools/publicar_pagina.sh`, con tu autorización). Qué sigue: más bloques de texto del script principal (p. ej. «Acerca de», «Instalar la app»), de a uno; FR/DE tanda 5.
- Corrida 2/1/2027 (07:40): corrida anterior (v0.106) revisada: smoke y offline OK; 87 de 87 guías (faltan 0); enlaces sin lote claro. Paso del día (prioridad 4 / modular 0 A): v0.107, los textos de «Acerca de» e «Instalar la app» pasaron a js/nucleo/textos-acerca-e-instalar.js. A revisar por Gonzalo: la página pública (rama main) sigue en la v0.89; no se publicó porque esta tarea prohíbe tocar main (`bash tools/publicar_pagina.sh`, con tu autorización). Qué sigue: más bloques de texto o de datos del script principal, de a uno; FR/DE tanda 5.
