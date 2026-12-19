# Ajustes de estilo y tono

Reglas que se van sumando a partir de los ajustes enviados desde el
formulario del sitio. La revisión horaria las agrega aquí cuando un ajuste
es general (no solo una corrección puntual), y la rutina diaria las aplica
al escribir cada edición. Si una regla choca con `prompt.md`, prevalece la
de este archivo.

Formato: una regla por viñeta, con la fecha y el ajuste que la originó.

## Reglas vigentes

- 2026-09-24 · Pedido de Mateo ("no queremos causar desgaste a nuestros
  lectores"): ediciones cortas (ver las reglas del 2026-09-28 y del 2026-10-05, que las
  reemplaza en largo y número de temas); cerrar con "Para
  conversar" (una pregunta y, si aplica, qué puede hacer un ciudadano).
  El objetivo es entender y conversar, no acumular información.
- 2026-09-25 · Pedido de Mateo ("quitar términos como descabezados, mucho
  cuidado con eso, ese tipo de términos no usarlos"): lenguaje sobrio y
  preciso, nunca bélico, crudo, despectivo ni de jerga policial o militar.
  No usar "descabezar/descabezamiento", "kingpin", "capo", "abatir", "dar de
  baja", "neutralizar", "golpe" (en sentido militar), "guerra contra…",
  "sicario" si hay alternativa descriptiva, ni coloquialismos como "plata".
  Decir, por ejemplo, "estrategia centrada en los jefes de los grupos
  criminales"; las muertes se nombran como hechos, sin dramatizar.
- 2026-09-25 · Mayúsculas según la RAE: títulos y subtítulos con mayúscula
  solo inicial (y nombres propios); meses, días y cargos en minúscula
  ("el presidente"); instituciones con mayúscula (Gobierno, Congreso, JEP).
- 2026-09-25 · Gráficos: cada nudo lleva un gráfico cuando el texto
  tiene cifras comparables (misma magnitud y misma base) o una evolución en
  el tiempo; nunca con cifras de bases distintas ni inventadas. Si no hay
  cifras que lo justifiquen, no se pone. Nombres de barras cortos.
- 2026-09-25 · Sin emojis ni iconos de ese tipo (💬, 🎤, ⏱, ▶, ✓…) ni en las
  ediciones ni en el sitio: solo texto.
- 2026-09-25 · Pedido de Mateo: la etiqueta del mecanismo se llama
  **El cómo, en síntesis.** (no "El cómo, en corto").
- 2026-09-25 · Pedido de Mateo ("queremos fomentar la profundidad, no la
  lectura rápida y efímera"): no hay sección "En tres minutos" ni
  resúmenes para leer de afán. La apuesta es la curaduría, el análisis, las
  fuentes y las ayudas (glosario, gráficos, historia); el techo de largo es
  para no desgastar, no para simplificar.
- 2026-09-25 · Pedido de Mateo: el "Cruce con Mattriz" no se muestra en las
  ediciones. Se sigue escribiendo en el markdown (y las ideas nuevas en
  `cruce_mattriz` y `candidatas.md`), pero la plantilla lo quita del
  artículo y lo archiva en la página de Candidatas. Si no hay cruce, basta
  omitirlo.
- 2026-09-25 · Pedido de Mateo ("fuentes de académicos, de papers
  científicos… que la mayoría no sean de la prensa de acá; muchas tienen
  sus posturas e ideologías; ir más allá"): el barrido puede tomar más
  tiempo. Prensa solo para el hecho; análisis, cifras de fondo, soluciones
  y contrapeso desde estudios revisados por pares, evaluaciones de impacto,
  documentos oficiales y bases de datos. Meta: cada nudo con al menos
  una fuente académica y una oficial o de datos, y al menos la mitad de las
  fuentes no de prensa. Cada fuente lleva `tipo`. Ver RUTINA.md, sección 3.
- 2026-09-25 · Pedido de Mateo ("temas de mayor impacto en la sociedad";
  en calibración): la selección se ordena por un puntaje de impacto
  (alcance, gravedad, duración, cercanía, decisión en curso; 1 a 3 cada
  uno; gravedad y cercanía valen doble, máximo 21; reemplazado por el
  puntaje del 2026-10-22, ver abajo). Al menos un tema
  colombiano de alto impacto. El tema puede ser estructural con un hecho
  reciente que lo reactive. La nota metodológica
  muestra el puntaje de elegidos y descartados. Ver RUTINA.md, sección 2b.
- 2026-09-25 · Pedido de Mateo: "fricción" pasa a llamarse **nudo**, con
  una definición precisa de cuatro condiciones (se repite o persiste,
  tiene un mecanismo, alguien lo puede cambiar, causa daño comprobable).
  Si falla una, no entra. El filtro va antes del puntaje de impacto. Ver
  prompt.md, "Qué entra al Radar". En el frontmatter, `actualizaciones`
  usa `nudo` (se acepta `friccion` en ediciones viejas).
- 2026-09-26 · Pedido de Mateo: se quitan del sitio las herramientas de
  comentar, hablar, corregir el texto y valorar la edición; los ajustes se
  hacen directamente con Claude. El sitio arranca en modo día (claro); el
  modo noche solo con el botón. La portada abre con la frase, una
  explicación corta y "Leer la edición de hoy".
- 2026-09-26 · Pedido de Mateo: sin título «Radar» en pantalla (los nudos
  abren la edición) y sin el paréntesis de lugares en los títulos
  («(Colombia → Países Bajos)»); los lugares se explican en el texto.
  Nada de citas de medios entre paréntesis dentro del texto («(Infobae)»,
  «(El Tiempo, Infobae…)»): la fuente se nombra con naturalidad cuando
  importa («según la Contraloría») y todas quedan en Fuentes. Cada sigla o
  entidad se explica la primera vez que aparece, dentro de la frase
  («la Adres, la entidad que administra el dinero de la salud pública»).
- 2026-09-26 · Pedido de Mateo: la nota metodológica (y "Lo que
  descartamos") se escribe en primera persona del plural: «hicimos»,
  «trabajamos», «no pudimos abrir». Sin jerga técnica (nada de
  «WebFetch», «la red bloqueó»): «no pudimos abrir el documento completo».
- 2026-09-26 · Pedido de Mateo: el botón de noche/día lleva ícono (luna y
  sol, dibujados en SVG, no emojis). Es la excepción a «sin íconos».
- 2026-09-26 · Pedido de Mateo: **tono con humor**. Crítico pero divertido,
  para recordar, comentar y opinar; fácil de entender, sin complicarlo.
  - La gracia sale de lo absurdo que ya traen los hechos, con ironía seca
    («el negocio ideal sería un seguro de salud sin enfermos»). Nada de
    chistes inventados.
  - Se ríe de los sistemas y las paradojas, nunca de las víctimas ni de
    personas por su aspecto, origen o condición. Parejo con todos los
    lados políticos.
  - Nunca a costa del dato: la frase irónica va junto a la cifra
    verificada, no en su lugar.
  - Dosis (ajustada el mismo día, pedido de Mateo): el humor acompaña toda
    la lectura, no solo el final. Repartido a lo largo de cada nudo (dos a
    cuatro toques: en el título si se presta, en «Qué pasó», en «Por qué se
    repite», en «Quién lo está resolviendo»…), también en Asombro y en la
    pregunta de «Para conversar». Frases cortas, que se lean de paso, sin
    frenar la explicación. Temas de violencia, muertes o tragedias van sin
    humor.
  - Cierre fijo antes de «Para conversar»: **La paradoja del día**, dos a
    cuatro líneas sobre lo más absurdo de la edición.
  - Lenguaje llano: nada de jerga académica («diferencias en diferencias»,
    «subcompensación», «margen operativo»); decir qué encontró el estudio
    en palabras de todos los días.
- 2026-09-26 · Pedido de Mateo: vuelve la corrección sobre el texto, y
  solo eso. Botón «Corregir» arriba; pide usuario y contraseña (la clave
  familiar) una vez; todo el texto de la página es editable; «Guardar»
  envía los cambios como «[Edición]» y la revisión horaria los aplica.
- 2026-09-28 · Pedido de Mateo ("la paradoja del día y Para conversar se
  pierden, no se llega hasta abajo"): **un solo tema por edición**, el de
  mayor impacto. Sin segundo nudo, sin Asombro y sin seguimientos de otros
  temas (las novedades de temas viejos van como `actualizaciones` en su
  edición original). Orden: el tema → La paradoja del día → Para
  conversar. Después, un recuadro plegado «¿Le interesa ver las fuentes?»
  y, solo si existe una edición relacionada con el tema, «¿Le gustaría
  seguir leyendo?» con esa lectura; si no la hay, «Eso es todo por hoy» y
  ninguna otra noticia. Techo: unas 1.000 palabras de lectura.
- 2026-09-29 · Pedido de Mateo: se quita la opción Escuchar (las voces del
  dispositivo sonaban robóticas). Si vuelve, que sea una sola voz pausada,
  colombiana y natural, grabada o generada por edición; no las voces del
  navegador. También: letra de 18 px en móvil para leer más fácil.
- 2026-09-29 · Pedido de Mateo (idea del libro *Imaginar la democracia*):
  cada edición lleva la sección «## Quién decide y cuándo», entre el nudo y
  la paradoja, con tres etiquetas: **Quién decide.** **Cuándo.** **Cómo
  participar.** El objetivo es que el lector sepa dónde se toma la decisión
  y por dónde puede entrar. Si no hay fecha o canal de participación, se
  dice con franqueza. Techo de la edición: unas 1.100 palabras.
- 2026-09-29 · Pedido de Mateo: el primer sábado de cada mes la edición es
  «Imaginemos»: se toma un nudo ya tratado y se propone un diseño concreto
  de cómo podría funcionar mejor (qué se probó, la propuesta, cuánto
  costaría, qué podría salir mal, quién tendría que aprobarla). Ver
  RUTINA.md, «Días livianos y domingo». La primera sale el sábado 3 de
  octubre de 2026.
- 2026-09-29 · Los editores aprobaron el borrador «Imaginemos: una regla del
  gas que dure más que un gobierno» (borradores/2026-10-03-imaginemos-gas.md)
  como la edición del sábado 3 de octubre de 2026. Ese día la rutina lo
  publica en vez de escribir otra (ver RUTINA.md, paso 1.7).
- 2026-09-29 · Pedido de Mateo (idea 4 de *Imaginar la democracia*):
  seguimiento de decisiones. Cada edición registra en `decisiones` quién
  tiene que decidir qué y para cuándo; la rutina diaria revisa las que
  vencen y anota si se tomaron, se aplazaron o nadie las tomó. El sitio
  tiene una página «Decisiones» (enlace al pie) con todas, agrupadas por
  estado, y cada edición muestra el estado de la suya.
- 2026-09-29 · Pedido de Mateo (idea 2 de *Imaginar la democracia*): en
  temas que dividen opiniones, la sección «## Dos lecturas» después del
  nudo, con las dos posturas principales en su mejor versión, mismo
  espacio y sin decir cuál gana. Techo de la edición: unas 1.200 palabras.
- 2026-09-29 · Pedido de Mateo: la imagen para compartir (Open Graph) cambia
  según la página. Cada edición muestra su título, número, fecha y
  categorías; cada día, el título de su edición; las demás páginas, su
  título y descripción. La portada conserva la imagen general. Se generan
  solas en el build (scripts/og.py, con Pillow); no hay que hacer nada.
- 2026-09-30 · Pedido de Mateo: explicar como si el lector fuera un niño
  (rige desde el 1 de octubre; modelo: la edición 11, sobre Air-e). Cada
  nudo empieza con **En pocas palabras** (dos o tres frases que dicen de
  qué se trata). Luego un ejemplo cotidiano que haga de puente (la tienda
  de barrio, la recarga del celular), frases cortas, una idea por frase,
  cifras traducidas a escala humana ("de cada 100 pesos, cobra 76"; "más
  de cinco veces") y cada término técnico explicado ahí mismo, no solo en
  el glosario. Etiquetas sencillas: En pocas palabras, Qué pasó, Cómo
  llegamos aquí, Ya pasó antes, ¿Hay salida?, Pero ojo. Menos datos, mejor
  elegidos: si una cifra o un estudio no ayuda a entender, va a la nota
  metodológica o se queda por fuera. El rigor no baja: mismas fuentes,
  mismas marcas de no verificado.
- 2026-10-01 · Pedido de Mateo: el sitio se abre a los buscadores
  (`INDEXAR = True`): robots.txt permite rastrear, el sitemap se anuncia y
  se quita el noindex. Search Console verificado por Mateo con el dominio.
  Los comentarios siguen cerrados al público (ver APERTURA.md).
- 2026-10-02 · Pedido de Mateo: cada viernes, además de la edición del
  día, sale «La semana»: una síntesis que redondea las ediciones de lunes
  a viernes, el hilo que las une, lo que hay que tener presente y las
  decisiones que vienen. Sin datos nuevos. Ver RUTINA.md, sección 6.
- 2026-10-02 · Pedido de Mateo: se quitan del pie de página los enlaces
  «Cómo se usa» y «Candidatas» (las páginas siguen existiendo).
- 2026-10-02 · Mateo: «La semana» debe ser práctica, no pretenciosa. Nada
  de «el hilo que las une» ni moralejas: repaso de lo que pasó, qué
  recordar y qué viene, con una pregunta sencilla. Unas 400 a 600 palabras.
- 2026-10-02 · Pedido de Mateo: nueva sección «De lo que nadie habla»,
  para temas que incomodan o duelen y que no se tocan en la mesa. Se
  tratan buscando entender el patrón y qué se puede hacer, sin escándalo,
  sin identificar víctimas y siempre con líneas de ayuda. Ver RUTINA.md,
  sección 7. Primera edición: violencia sexual y el silencio de quienes
  saben (2 de octubre).
- 2026-10-02 · Pedido de Mateo: cada edición cierra con «Para leer más»
  (uno a tres libros sobre el tema). Primero se elige el libro por el
  tema; si está en Santo & Seña (librería de la familia del editor), se
  enlaza allí, y siempre se dice esa relación en una línea. Ver RUTINA.md,
  «Para leer más». Rige desde el 3 de octubre; prueba en la edición 15.
- 2026-10-02 · Mateo: en «Para leer más» no va la línea de aviso sobre
  Santo & Seña en cada edición; basta con la explicación en «¿Qué es esto?».
- 2026-10-02 · Pedido de Mateo: cada edición lleva un grabado de época bajo
  el título, en tinta y papel del sitio, con pie (lugar, hecho, año) y
  crédito con enlace a la fuente. Referente: los periódicos de Red Dead
  Redemption. Solo dominio público o licencia libre (Wikimedia Commons);
  nunca se presenta como imagen del hecho actual. Ver RUTINA.md, «Grabado
  de época». Primera: edición 13 (Ibarra, 1868, de Édouard Riou).
- 2026-10-05 · Pedido de Mateo ("si es un tema, un tema; si realmente con
  este criterio son dos, dos; si son tres, tres"): el día puede tener de
  uno a tres temas, cada uno en su edición, solo si cada uno mueve la
  aguja (17 puntos o más); nunca se rellena. Puede entrar un tema de
  contexto que no es nudo pero toca a Colombia por canales concretos
  (ejemplo: las elecciones de Brasil). La portada los muestra en retícula
  de periódico: el principal arriba, los demás en columnas. Ver RUTINA.md,
  sección 2b, y prompt.md, «Temas de contexto». Primera: 5 de octubre
  (agua y El Niño; Brasil).
- 2026-10-07 · Pedido de Mateo (sobre la edición de desaparecidos: "es de
  esas noticias que son más desesperanzadoras"): en los temas duros, el
  título no se queda solo en la brecha o el daño, y «En pocas palabras»
  dice también lo que sí funciona o la salida posible, con su fuente.
  Sin maquillar el problema ni prometer lo que no está probado. Cuando
  hay una decisión pendiente, se le hace seguimiento y se cuenta el
  resultado, también si es bueno. Rige desde la edición 24.
- 2026-10-07 · Pedido de Mateo ("no veo mucho noticias del mundo… con los
  mismos filtros y explicaciones… que muevan la aguja… si hay algo
  importante, si no no"): el barrido incluye siempre el mundo. Un tema de
  otro país entra con los mismos filtros y el umbral de 17 puntos; su
  cercanía se puntúa por el canal real por el que llega a Colombia
  (precios, clima, salud, migración, seguridad, tecnología), no por la
  distancia, y ese canal se explica en «En pocas palabras». Máximo uno al
  día; si ninguno llega, no entra. Ver RUTINA.md, sección 2b, y prompt.md,
  «Temas del mundo».
- 2026-10-08 · Pedido de Mateo ("lo más importante es cómo se ha resuelto
  esto en otras partes del mundo"; "¿por qué se conecta esto con esto?";
  "en algunos temas, un poco más de humor"). Tres reglas, desde la
  edición siguiente:
  1. Soluciones primero: el problema va corto y la salida lleva más
     espacio, con lo que ya funcionó en la historia de Colombia y en
     otros países. «En pocas palabras» cierra con la salida y «Para
     conversar» agrega «Qué podríamos hacer».
  2. «Cómo se conecta»: toda edición con seguimiento, o con un tema
     vecino el mismo día, explica en una o dos frases por qué se conecta,
     con enlace. El build avisa si falta. 2026-10-12, Mateo: «está muy
     hecho para mí, que conozco el contexto, no para el lector que apenas
     llega». Se llama ahora «Lo que ya habíamos contado», se escribe para
     quien llega por primera vez (el tema anterior en palabras llanas y
     con fecha, enlace en «ver esa edición», sin jerga interna) y el sitio
     lo muestra al cerrar la historia, antes de «Qué hacer con esto».
  3. Humor donde cabe: ironía sobre instituciones y sobre nosotros
     mismos, y analogías cotidianas, en temas que no duelen. Nunca contra
     víctimas, nunca en violencia, muertes, desaparecidos, salud mental
     ni «De lo que nadie habla». El humor no reemplaza datos. Mateo
     (2026-10-08): «que se siga viendo elegante, con los términos»:
     vocabulario preciso, sin muletillas ni frases dirigidas al lector;
     una ironía bien puesta, no un chiste por párrafo.
  Prueba: la edición 25 (diésel) se reescribió con las tres reglas.
  Ver prompt.md, «Soluciones primero», «Cómo se conecta» y «Registro y
  estilo».
- 2026-10-08 · Pedido de Mateo ("¿para qué me sirve a mí esto?"; "qué
  hacer, qué decisiones hay que ir pensando, cómo prepararse, no dejarse
  meter el cuento, patrones, memoria, que no se nos olvide"). Desde la
  edición siguiente:
  1. Sección obligatoria «Qué hacer con esto»: Para ir pensando, Cómo
     prepararse, Ojo con el cuento y, si cabe, Qué podríamos exigir.
     Reemplaza el «Qué puede hacer usted» de Para conversar.
  2. Escepticismo con los anuncios: un anuncio no es un hecho; si la
     promesa es vieja, se dice desde cuándo y cuántos plazos incumplió
     (`prometido_desde` e `incumplidos` en `decisiones`).
  3. Página Memoria (memoria.html): reúne sola las promesas que siguen
     esperando y todos los «Ojo con el cuento» de las ediciones, para que
     no se olviden con los días. Enlazada en el pie y en Decisiones.
  Prueba: ediciones 24 y 25. Mateo: «lo veo muy al final, puede que ni
  lleguen»: el sitio muestra «Qué hacer con esto» justo después de «En
  pocas palabras» (en el markdown se sigue escribiendo al final).
  2026-10-12, Mateo: arriba choca con quien apenas empieza a leer. Ahora
  el sitio lo muestra al cerrar la historia principal, antes de «Dos
  lecturas» y «Quién decide», y deja bajo «En pocas palabras» un enlace
  discreto («Qué hacer con esto ↓») que baja hasta allí.
- 2026-10-09 · Pedido de Mateo (datos curiosos que enseñan: la anestesia,
  Semmelweis, Haber-Bosch, el contenedor, las gafas, la hoja de cálculo;
  "lo útil es ver qué tenían en común"): cuando el tema lo permita, «Ya
  pasó antes» cuenta una inflexión con el dato que la muestra y un
  párrafo **El patrón.** con lo que enseña para hoy. Solo si conecta de
  verdad; cifras verificadas, conjeturas marcadas. La página Memoria
  recoge sola esos patrones en «Lo que enseña la historia». Una pieza
  propia los sábados queda para después, si sobra material. Ver
  prompt.md, «Inflexiones», y RUTINA.md, plantilla del Radar.
- 2026-10-12 · Pedido de Mateo («la de hoy, desesperanzadora… una
  noticia pesada para empezar el día; debe haber algo como curiosidades,
  datos curiosos, historia»): desde el 2026-10-13 la edición diaria lleva
  «El dato curioso» (60 a 100 palabras, con fuente) justo después de «En
  pocas palabras» del primer nudo, en un recuadro liviano. Mejor si toca
  el tema del día. El build avisa si falta. Ver prompt.md.
- 2026-10-12 · Pedido de Mateo: buscador. La página Buscar (enlazada en
  Secciones y en el pie) busca por palabra clave en títulos, temas,
  lugares, resúmenes y texto de todas las ediciones, sin importar tildes.
  El build genera solo el índice (buscar.json); no usa servicios externos.
- 2026-10-15 · Comentario de un lector, vía Mateo (el título de la edición
  33 «está muy amarillista»): títulos sobrios. El título describe el hecho
  y, si se puede, la salida, sin dramatizar: nada de «otra vez», «de
  nuevo», «escándalo», «caos», exclamaciones ni coloquialismos que
  exageren («dos tubos»). La fuerza la pone el dato, no el adjetivo.
  Rige desde la edición 34. El mismo día se revisaron los títulos de
  todas las ediciones publicadas y se cambiaron los que dramatizaban o
  usaban metáforas poco claras (once ediciones, además de la 33).
- 2026-10-15 · Pedido de Mateo («un botón en cada noticia… seguir
  leyendo, es más intuitivo»): en la portada y en cada día, cada edición
  cierra con un botón «Seguir leyendo →» que abre la edición completa. El
  título sigue siendo enlace; el botón no necesita JavaScript.
- 2026-10-15 · Pedido de Mateo (sobre la edición de Cartagena: «no
  necesariamente era subir una de Cartagena; si lo amerita, sí, si no,
  no»): dónde está o qué pregunta un editor no decide los temas. Una
  pregunta suya ("¿cómo está tal ciudad?") no se convierte en candidato
  sugerido para la edición; los temas salen solo de la definición de
  nudo y el puntaje, como siempre. Un tema regional entra si gana por
  puntaje frente a los nacionales.
- 2026-10-17 · Pedido de Mateo («estoy sintiendo las noticias muy
  pesadas… mucho bloque de texto que solo hacen que la gente baje»):
  cuando la historia lo amerita, se cuenta con un recorrido en vez de
  párrafos. Una secuencia de fechas (promesas, plazos, fallos, cortes que
  se repiten) va en un bloque ` ```cronologia `; una cifra que cambia o una
  proporción («14 de cada 100» frente a «91 de cada 100») va en un bloque
  ` ```pasos `. Como máximo uno de cada tipo por nudo, con datos que estén
  en las fuentes, y reemplazando texto, no sumándolo. Si la historia no
  tiene secuencia ni cifra que mostrar, no se fuerza. Formato en el README
  («Recorridos») y en `scripts/recorridos.py`.

- 2026-10-17 · Pedido de Mateo («solo mostramos una… podemos mostrar más,
  así sean de días pasados, porque de lo contrario se pierden»): bajo la
  edición del día, la portada muestra la plana «Días anteriores», una
  retícula de periódico antiguo con las 11 notas más recientes de días
  pasados (sin los repasos de la semana). La primera abre a dos columnas
  con su grabado y capitular, otra la acompaña con el suyo y el resto va en
  columnas de texto con filete. El enlace a todos los días anteriores
  queda al final.

- 2026-10-18 · Pedido de Mateo («sigamos estas retículas… nos falta
  arriesgarnos un poco más»; «el periódico es full width… démosle el espacio
  que merece, y así mismo al título»; «la gente quiere llegar y ver las
  noticias de una vez»): la portada es una primera plana a todo el ancho.
  Sin epígrafe ni descripción (pasan a «¿Qué es esto?»): banda con fecha y
  número de edición, la edición del día con titular grande, el recuadro en negativo «Lo que se decide» con las próximas
  decisiones con fecha, y las notas de días anteriores en columnas con
  filete, con grabado una de cada tres.
- 2026-10-18 · Mateo preguntó por qué esos colores y pidió probar otros: el
  gris cálido venía del rediseño del 24 de septiembre (referente: The Paper
  Portfolio). Se probaron seis paletas sobre la portada; primero quedó la
  sepia y, a pedido de Mateo, queda el papel prensa (papel #efe7d6, tinta
  #16130f, rojo #a1231b), más contrastado que el gris. Los titulares siguen
  en Instrument Serif (se probó Playfair Display y Mateo prefirió la de
  siempre). Los grabados, íconos e imágenes para compartir se
  tiñen con la misma tinta y papel (`scripts/grabado.py`, `scripts/og.py`).
- 2026-10-18 · Mateo: «algo más claro, menos críptico». La edición del
  domingo se titula «Lo que pasó esta semana · <fechas>» en vez de «La
  semana en limpio» (RUTINA.md, «Días livianos y domingo»).
- 2026-10-20 · Mateo: «se ve bonita pero un poco pesado de leer». El dato
  curioso pasa de Instrument Serif en cursiva a la letra del cuerpo (Manrope),
  recta. La Instrument Serif queda para titulares y frases cortas (bajada,
  paradoja), no para párrafos.
- 2026-10-21 · Mateo: «no sé si estamos apuntándole a donde queremos
  ir… el filtro debe ser mucho más crítico». Las últimas 20 ediciones
  eran todas problemas de Colombia con la misma forma. Rige desde la
  edición del 2026-10-22 (prompt.md, «Proporción» y «Qué entra al
  Radar»; RUTINA.md, sección 2b):
  - **Pregunta de entrada** antes de todo filtro: ¿seguirá importando en
    diez años?, ¿cambia la vida de muchas personas aunque no haga ruido?,
    ¿alguien puede hacer algo, incluido el lector? Si falla dos, no entra.
  - **Tres puertas**: nudo (lo que falla y se repite), avance (lo que
    mejora y qué lo sostiene) y cambio de fondo (una tendencia larga). Va
    en el campo `puerta` del frontmatter.
  - **Puntaje nuevo** (máximo 24): alcance + 2 × peso en la vida + 2 ×
    horizonte + cercanía + margen de acción + mirada propia. El umbral
    para un segundo o tercer tema pasa de 17 a 19.
  - **Mezcla de lunes a sábado**: al menos un avance, un cambio de fondo y
    un tema del mundo; máximo tres nudos.
  - El caso individual que ya cubren todos los medios deja de ser tema
    del día: va a `actualizaciones` o a «Lo que descartamos».
- 2026-10-22 · Mateo: «dejar solo la noticia del día en la parte superior…
  un calendario amigable… volvamos a mostrar todas las categorías… que se
  vea la variedad pero también el orden». En la portada, arriba va sola la
  edición del día (sin las dos notas que la acompañaban); «Días anteriores»
  lleva un calendario de un mes a la vista, con los días con edición
  enlazados; al final, «Por secciones», una columna por categoría con sus
  cuatro ediciones más recientes. En la cabecera, las categorías se ven en
  cualquier ancho (antes, por debajo de 1.500 px, quedaban dentro del menú).
- 2026-10-22 · Mateo: «que no redirija a otra página cuando se cambia el
  día… organízalas en orden cronológico… el header como estaba antes, sin
  la hamburguesa». Tocar un día del calendario muestra sus noticias en la
  misma portada (cada día trae sus notas ya en la página; sin JavaScript,
  el día enlaza a su página). Las notas de días anteriores van en filas que
  se leen de izquierda a derecha, de la más reciente a la más antigua. La
  cabecera muestra siempre todos los enlaces, sin menú desplegable.
- 2026-10-23 · Mateo: «se ve desorganizado… que queden siempre alineadas»,
  «esa tipografía del título de las noticias en ese tamaño no se lee muy
  bien», «esta sección puede ir antes de la del calendario» y «quitar el
  ¿qué es esto? de abajo… y poner a ese lado el número de la edición». Las
  notas de días anteriores van sin grabado y alineadas por filas (fecha,
  título, resumen y «Seguir leyendo» a la misma altura). Los títulos
  pequeños de noticias (portada, secciones, archivo, búsqueda, temas)
  pasan a Manrope en negrita; la Instrument Serif queda para los titulares
  grandes. «Por secciones» va justo después de la edición del día, antes
  de «Días anteriores». La banda de la fecha lleva a la derecha el número
  de la edición, sin el enlace a «¿Qué es esto?» (ya está en la cabecera).
- 2026-10-23 · Mateo: «en Colombia no se lee mucho… hay que adaptarnos…
  que no se canse después de un par de líneas». Rige desde la edición del
  2026-10-24 (RUTINA.md, sección 4, «Para que se lea»; prompt.md, «Registro
  y estilo»): titular de 8 a 12 palabras; «En pocas palabras» en tres
  frases (qué pasa, por qué le importa, qué se puede hacer); abrir con una
  persona o escena real; párrafos de dos o tres líneas; subtítulos en
  pregunta; unas 750 palabras visibles; Dos lecturas, la paradoja y Para
  leer más plegadas («Para quien quiera más»); un gráfico o recorrido casi
  siempre. En el sitio, cada edición trae «Escuchar» (la voz del propio
  dispositivo, si tiene una en español) y «Enviar por WhatsApp» (titular,
  las tres frases y el enlace).
- 2026-10-23 · Mateo, con la idea de un amigo: «más noticias de ciencia,
  deporte, tecnología, que no solo fuera política… el deporte más allá de
  los resultados, las historias, los hitos». Rige desde el 2026-10-24: la
  mezcla de la semana pide además un tema de ciencia o tecnología; los
  sábados (salvo «Imaginemos») son de ciencia y tecnología o de una
  historia del deporte, más livianos; nuevas categorías Tecnología y
  Deporte; el recuadro de la portada pasa a «Lo que viene» y mezcla las
  decisiones con otras fechas (campo `viene`), con máximo dos decisiones
  de cuatro cuando haya otras (prompt.md, «Más allá de la política»;
  RUTINA.md, 2 y 2b).
- 2026-10-23 · Mateo: «apliquemos todo esto… en todas las noticias que
  tenemos actualmente». Las 35 ediciones de noticias publicadas hasta el 23
  de octubre se reescribieron con el formato «Para que se lea»: titular de
  9 a 12 palabras, «En pocas palabras» en tres frases, rótulos en pregunta,
  párrafos cortos y unas 750 palabras visibles (unas 950 en las primeras,
  que traían varios temas). Sin datos nuevos: solo se reorganizó y se
  recortó lo ya verificado; las fuentes, las decisiones y las secciones de
  cierre quedaron intactas. Cuando una afirmación marcada como no
  verificada salió del texto, salió con su marca. Los repasos semanales
  no se tocaron. El build ahora reconoce como rótulo una negrita que
  termina en «?».
- 2026-10-23 · Mateo: «este botón no se entiende muy bien… se ve
  desorganizado, si son botones que se vean iguales todos». Todas las
  secciones plegadas (Dos lecturas, la paradoja, Para leer más, fuentes,
  glosario, nota metodológica) usan el mismo botón: una caja del ancho del
  texto con el título, una línea que dice qué hay adentro y «+» o «−» a la
  derecha. Se quitó el rótulo «Para quien quiera más».
- 2026-10-23 · Mateo: «colocar más pequeño el pie de foto, que pueden
  confundirse con que sea la noticia». El pie del grabado va en letra
  pequeña y cursiva (ya no en mayúsculas espaciadas), y el crédito, más
  pequeño aún, en su propia línea.
- 2026-10-23 · Mateo: «ajustar el estado hover de estos botones, que el
  texto sea blanco… unificarlos». En los botones de categoría de cada
  edición, toda la caja es el enlace y tiene un solo estado al pasar el
  puntero: fondo de tinta y letra clara.
- 2026-10-23 · Mateo: «un texto que diga baje para seguir leyendo… hay que
  ser lo más obvio posible» y «quitemos la opción de escuchar por ahora».
  Al abrir una edición aparece abajo a la izquierda «↓ Baje para seguir
  leyendo» (lleva al comienzo del texto y se desvanece al empezar a
  bajar). Se quitó el botón «Escuchar»; queda «Enviar por WhatsApp».
- 2026-10-28 · Mateo: «¿es posible crear recordatorios o que compartir a
  WhatsApp se automatice?… probémoslo». WhatsApp no deja publicar solo en
  grupos o canales sin la API de pago de Meta, así que el envío queda a un
  toque: la página **Compartir hoy** (`/compartir`) trae cada mañana el
  mensaje de la edición del día, con «Enviar por WhatsApp» y «Copiar el
  mensaje». Recordatorios para los lectores: cada fecha futura de «Lo que
  viene» tiene «Agregar a mi calendario» (un `.ics` de día completo con
  aviso a las 9 de la mañana del día anterior), en la portada, en la
  edición y en Decisiones. Sin servicios externos ni costo.
- 2026-11-05 · Mateo: «están un poco random, no sé cómo lo del sarampión
  va a afectar en 10 o 50 años… eso es lo que buscamos: cosas que
  realmente sean relevantes, que cambien el curso de la humanidad». Rige
  desde la edición del 2026-11-05 y prevalece sobre prompt.md («Qué entra
  al Radar») y RUTINA.md (sección 2b):
  - **El horizonte es eliminatorio.** Antes de cualquier otro filtro, el
    tema debe contestar que sí a: «¿Esto cambia el rumbo de cómo vive la
    gente, en Colombia o en el mundo, dentro de 10 a 50 años?». Si no, no
    entra, aunque pase las otras preguntas. En el puntaje, solo entra un
    tema con horizonte 3; un brote, un trámite, un impuesto puntual o un
    dato de coyuntura no llegan a 3.
  - **Se buscan transformaciones, no episodios.** Prioridad a lo que mueve
    el curso de las cosas: energía, clima, inteligencia artificial y
    tecnología, ciencia y medicina que cambian lo posible, población
    (envejecimiento, natalidad, migración), agua y alimentos, ciudades, y
    las instituciones que deciden todo eso. El hecho del día es solo la
    puerta de entrada a esa tendencia, y el texto debe decir en una frase
    qué cambia en 10 a 50 años y con qué evidencia (una serie o una
    proyección institucional).
  - **La mezcla de la semana ya no manda.** Es una preferencia para
    desempatar: nunca justifica elegir un tema más flojo. Si no hay un
    avance, un tema del mundo o uno de ciencia que pase el horizonte, se
    repite la puerta y se dice en la nota metodológica.
  - **Los nudos, solo si son estructurales:** que su mecanismo, si no se
    desata, siga dañando a millones durante décadas.
- 2026-11-14 · Mateo: «usemos inter tight… de ahora en adelante» y
  «apliquemos [Inter Tight] en la web también, nueva tipografía para
  textos, párrafos». La letra del cuerpo y de todo lo que no es titular
  (párrafos, rótulos, menús, botones, cifras de gráficos) pasa de Manrope a
  Inter Tight (OFL, servida desde el sitio). La Instrument Serif sigue en
  los titulares y la UnifrakturMaguntia en el logo. La medida de la columna
  no cambia: con Inter Tight da unos 66 caracteres por línea. Lo mismo rige
  para las piezas de redes, sin bordeados alrededor del texto.
- 2026-11-14 · Mateo: «hay cosas por mejorar a nivel tipográfico.
  Interlíneas, jerarquías y combinaciones». Con Inter Tight: interlineado
  del texto de 1,7 a 1,55 y más aire entre párrafos; los subtítulos del
  nudo («¿Por qué?», «Pero ojo», «El dato curioso») pasan de versalitas sans
  diminutas a la serif en 1,5em, un nivel claro entre el titular y el texto;
  las versalitas sans quedan para datos de servicio (fecha, edición,
  rótulos, enlaces). Pies de foto más legibles, menos palabras partidas con
  guion, la línea de la fecha sin palabras sueltas y los resúmenes de la
  portada alineados a la izquierda (justificados abrían huecos).
- 2026-11-14 · Mateo: «colocar esa primera letra… con esos adornos y
  arabescos antiguos… le darían su toque»; aprobada la muestra («Perfecto,
  mucho mejor»). Capitular ornamentada al abrir cada edición (primera letra de
  «En pocas palabras») y en el resumen de la portada: lettrines del siglo XVI
  de la edición de Rabelais de Marty-Laveaux (dominio público, Wikimedia
  Commons; scripts/capitulares.py), pintadas con el color de la tinta. La
  colección no trae J, K, U, W, X ni Y: con esas letras, el párrafo queda sin
  capitular.
- 2026-11-16 · Mateo: «creo que la diferencia va a estar en la explicación,
  como si tuviéramos 5 años». Rige desde la edición siguiente, en el texto y
  en los guiones de redes. Explicar como a un amigo inteligente que no sabe
  nada del tema: la claridad de un niño, sin tratar a nadie como niño.
  - **Empezar por la pregunta que haría cualquiera** («¿Cómo sabe un país de
    quién es cada pedazo de tierra?»), no por la sigla o la cifra.
  - **Una comparación con algo de la casa** para la idea central (el catastro
    es el inventario de la casa del país). Que sea exacta: si no hay una
    comparación honesta, mejor ninguna.
  - **Cifras a escala humana:** «de cada 100 hectáreas, unas 41», no
    «41,3%»; el porcentaje exacto queda en el gráfico y en las fuentes.
  - **Cero jerga sin explicar:** si aparece una palabra técnica, en la misma
    frase se dice qué es.
  - **Siempre el «¿y a mí qué?»:** en qué toca la vida de quien lee.
- 2026-11-16 · Mateo: «la idea es ir mejorando cada reel hasta tener algo
  cada vez más sólido, un storytelling más convincente, más ilustrativo y por
  lo tanto más explicativo»; aprobado («sí a ambos»). Dirección de los
  reels, desde el guion de la edición siguiente:
  - **Gancho en tres segundos:** la primera pantalla es la pregunta o el
    contraste que obliga a quedarse. Nada de presentar el tema ni el medio.
  - **Un asunto, una meta, un giro:** cada reel cuenta una sola historia y
    tiene un momento en que cambia (el «pero», el «entonces»). Lo que no
    sirve a esa historia se queda en el sitio.
  - **El final responde al principio:** la última escena antes del cierre
    retoma la pregunta inicial y la contesta, o la deja en manos de quien
    mira.
  - **Mostrar antes que decir:** cada idea con un visual (mapa, cuadrícula,
    línea de tiempo, documento, gráfico); como mucho dos pantallas de solo
    texto.
  - **Ritmo variado:** alternar pantallas cortas (una frase, una cifra) con
    pantallas que explican; nunca tres seguidas del mismo tipo.
  - **Tres estructuras antes de escribir:** probar tres órdenes posibles
    (cronológico, pregunta y respuesta, contraste) y quedarse con el del
    giro más claro.
  - **Medida:** de 8 a 10 escenas, unos 60 a 75 segundos. El generador da a
    cada pantalla el tiempo de leerla (una letra cada 1/15 s más respiro).
- 2026-11-17 · Mateo: «ampliemos a fotos de museos de dominio público».
  Las imágenes de las ediciones y de los reels pueden venir, además de
  Wikimedia Commons, de las colecciones abiertas del Art Institute of
  Chicago, el Cleveland Museum of Art y el Met (scripts/museo.py), solo
  obras de dominio público o CC0: grabados, dibujos, pinturas y fotografías
  históricas. Cada imagen lleva su crédito con autor, año y museo, y sigue
  la regla de evocar sin engañar: nunca se presenta como foto del hecho de
  hoy. Para los reels se arma un banco temático en redes/banco/.
- 2026-11-26 · Mateo: «veo muchas noticias locales que se pierden, que no
  dan ganas de ingresar… National Geographic, Wired, otros noticieros más
  globales… contar historias, otro tipo de historias… siento un poco
  aburridas las noticias». Rige desde la edición del 2026-11-27 y manda
  sobre cualquier regla anterior que choque (prompt.md, RUTINA.md 2b):
  - **Primero las ganas de leer.** Antes de puntuar, cada candidato
    responde: ¿alguien que no sigue las noticias abriría esto por
    curiosidad? Si la respuesta honesta es no, no entra, por importante
    que sea. En el puntaje, la cercanía a Colombia se reemplaza por
    **ganas de leer** (1: solo le interesa a quien sigue el tema; 3: da
    ganas de contárselo a alguien) y vale doble.
  - **Mirada global por defecto.** Ya no se prefiere el tema colombiano a
    igual puntaje. De lunes a sábado, como mucho **dos** ediciones sobre
    Colombia, y como mucho **un** nudo (un problema que se repite). No hace
    falta un «canal hacia Colombia» para que entre un tema del mundo.
  - **Nueva puerta: historia** (`puerta: historia`). Una historia real
    contada como historia: personas, un lugar, un descubrimiento, un
    misterio que se resolvió, una hazaña, una idea que cambió algo, la
    naturaleza, la tecnología, el deporte, la cultura, el pasado que
    explica el presente. Al menos **tres historias** por semana (de lunes
    a sábado). Lugar de búsqueda: National Geographic, Wired, Smithsonian,
    BBC Future, The Atlantic, Quanta, Nature y Science (noticias), Aeon,
    Rest of World, The Guardian, El País, Atlas Obscura y similares; la
    revista da la pista y la historia se confirma con la fuente primaria
    (el estudio, el museo, el documento).
  - **Forma de la historia.** Empieza con una escena o una persona, no con
    una cifra. Avanza con un giro (el «pero», el «entonces») y cierra
    respondiendo la pregunta del principio. Lleva **En pocas palabras.**
    (lo exige el sitio) y luego subtítulos libres; nada de la plantilla
    del nudo. «Quién decide y cuándo», «Dos lecturas» y «Qué hacer con
    esto» solo si de verdad aplican. Se mantienen «Pero ojo.» (lo que no
    se sabe o se exagera), «Para conversar», «Para leer más», las fuentes
    y las marcas de no verificado. Unas 700 palabras.
  - **El rigor no baja.** Nada inventado ni novelado: cada escena, cita y
    detalle sale de una fuente. Si no se sabe qué pensó o dijo alguien,
    no se escribe.
  - **Cómo convive con el horizonte (regla del 2026-11-05).** Las
    historias no pasan por el horizonte eliminatorio ni por la pregunta de
    entrada: su filtro es que den ganas de leer, que enseñen algo que dura
    y que todo se pueda confirmar. Las otras puertas (nudo, avance, fondo)
    siguen con el horizonte, y además deben dar ganas de leer. Las tres
    historias de la semana son obligatorias, no un desempate: si falta,
    tienen prioridad sobre el puntaje.

- 2026-12-16 · Mateo: «Las noticias están muy ridículas… ya nadie lee, ya
  nadie quiere leer nada, ¿qué lee la gente?». Aceptó probar ediciones más
  cortas y más cercanas a la vida diaria. Rige desde la edición del
  2026-12-16 y manda sobre la regla del 2026-11-26 donde choquen:
  - **Más corto.** Unas **350 palabras** visibles en el texto principal
    (techo: 450). Lo que no quepa, fuera: menos secciones, menos
    contexto, una sola idea por edición. «En pocas palabras.» en dos
    frases. Glosario, cronología y nota metodológica solo si de verdad
    hacen falta y cortos; las fuentes y las marcas de no verificado se
    mantienen.
  - **Primero el «¿y a mí qué?».** El primer párrafo dice qué cambia para
    quien lee: el bolsillo, la salud, la casa, los hijos, el trabajo, el
    barrio, o qué puede aprender o hacer con esto. El dato curioso, si va,
    va después.
  - **Más cerca.** De lunes a sábado, **dos o tres** ediciones sobre algo
    que toque la vida diaria en Colombia (precios, salario, servicios,
    salud, transporte, educación, seguridad, clima). Las del mundo siguen,
    pero solo si se puede decir en una frase por qué le importan a alguien
    aquí.
  - **Una persona y un final.** Cada edición tiene a alguien con nombre (o
    un caso concreto) y cierra con una respuesta clara o con lo que la
    persona puede hacer.
  - **Se mantiene:** el rigor (nada inventado), la regla del nudo, como
    mucho un nudo por semana y la prohibición de «plata» y del dólar
    literal. Las tres historias por semana bajan a **al menos dos**.

- 2026-12-19 · Mateo: «¿Qué nos debería preocupar hoy como seres humanos?…
  no solo preocupar o alertarnos: qué nos debería interesar, cuál debería
  ser la conversación… ¿salvar el mundo? No, no lo es». Y luego: «una
  mejor selección y curaduría de los temas. Historias que valga la pena
  contar… que pasaron hace un tiempo atrás, que se han perdido entre tanta
  información… transformadoras… que te dan esa otra mirada, que hacen
  click con algo y se quedan contigo… sin importar de qué momento de
  nuestra historia sean… que yo entre y me emocione lo que hay para
  leer». Rige desde la edición del 2026-12-21 (el domingo 20 conserva su
  formato) y se suma a la regla del 2026-12-16, que sigue mandando en
  largo y forma:
  - **La pregunta de cada día.** Antes de puntuar: *¿qué nos debería
    importar hoy como seres humanos?* No para salvar el mundo, sino para
    que quien lea entienda algo que antes no entendía y sepa qué hacer o
    de qué hablar con eso. Cada candidato pasa tres preguntas; si falla
    una, no entra:
    1. **¿Le toca a alguien de carne y hueso?** A quien lee, a su
       familia, a su barrio, en estos meses o en estos años; o a la gente
       de una historia que nos dice algo de nosotros.
    2. **¿Deja algo para entender o decidir?** Si solo produce angustia,
       no entra. Si deja una herramienta, una pregunta mejor o un «ah, por
       eso pasa», sí.
    3. **¿Vale la pena hablarlo en la mesa?** Si nadie lo comentaría en la
       comida, no es nuestro tema.
    El asombro (un descubrimiento curioso) también cuenta, pero como
    elección consciente y dentro de una historia, no como relleno.
  - **Las grandes conversaciones.** Casi todo lo que importa cae en pocas:
    el agua, el clima y la energía; la salud y el cuidado (envejecer,
    quién cuida a quién); el trabajo y lo que le hace la tecnología; en
    qué creer (la confianza en la información); cómo convivimos. No hay
    que cubrirlas todas: cada edición es un hilo de alguna, y la nota
    metodológica dice de cuál.
  - **Historias perdidas.** De las historias de la semana (al menos dos),
    **al menos una** es una historia del pasado, de cualquier época, que
    se perdió entre tanta información y que cambia la manera de ver algo
    de hoy. **No necesita gancho noticioso**: basta con que pase las tres
    preguntas. La prueba es doble: ¿hace click con algo que quien lee ya
    vive o sabe?, y ¿se le va a quedar una semana después? Si la respuesta
    honesta a cualquiera es no, se cambia.
  - **Curaduría, no prisa.** Las historias salen de un banco que se
    prepara con tiempo, `HISTORIAS.md`: candidatas ya investigadas, con
    sus fuentes, la otra mirada que dan y por qué se quedan. Cada mañana
    se elige del banco o se trae una mejor; la que se usa se marca como
    publicada y la que no pasa la verificación se marca como descartada,
    con el motivo. Cada día se comparan al menos cinco candidatos antes de
    elegir, y los «Descartes» dicen por qué perdieron.
  - **Se mantiene:** el formato corto (unas 350 palabras, techo 450), el
    «¿y a mí qué?» al principio (en una historia, la frase que dice por
    qué importa hoy), el rigor (cada escena y detalle con fuente, nada
    novelado), la regla del nudo y la mezcla de la semana.
