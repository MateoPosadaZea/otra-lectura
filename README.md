# Otra lectura

Desde el 28 de diciembre de 2026 el sitio explica con dibujos cómo funcionan
las cosas. Cada explicación es `explicaciones/<slug>.html`, con estilos y
dibujos compartidos en `comun.css` y `comun.js`, e imagen para compartir en
`og/<slug>.png`. Para sumar una: crear el archivo, agregarla a `EXPLICACIONES`
en `scripts/build.py` y enlazarla en `explicaciones/portada.html`.
El diario está en pausa; lo que sigue describe sus ediciones, que quedan en
`diario.html` con sus direcciones de siempre.

Archivo estático de las ediciones del radar de noticias. El contenido vive en
`ediciones/*.md`; `site/` es HTML generado a partir de ahí y no se edita a mano.

Requisitos: `bash`, `git` y `python3` (3.9 o más). El único conversor de
markdown es Python-Markdown, con la versión fijada en `requirements.txt`.
`build.sh` lo instala en `.venv/` la primera vez.

## Estructura de una edición

`## Carril 1: Radar` (la plantilla arma el índice "En esta edición")
→ `## Carril 2: Asombro` → `## Para conversar` (pregunta y, si aplica,
qué puede hacer un ciudadano) → `## Descartes` → `## Glosario` →
`## Nota metodológica`. El build calcula el tiempo de lectura (~200
palabras por minuto, sin el cierre) y avisa, sin detenerse, si una edición
pasa de `LARGO_MAXIMO` (1.500 palabras). Detalle en `RUTINA.md`.

## Temas que seguimos y pulso

- **Hilos** (`temas/<slug>.html`): un tema con más de una entrada (primera
  vez, seguimientos, actualizaciones) tiene su página con la línea de
  tiempo. El nudo original enlaza a su hilo y "Días anteriores" los
  lista. Se generan solos a partir de `temas`, `seguimiento` y
  `actualizaciones`.
- **Pulso**: al final de cada edición, "¿Cómo le quedó? Liviana / Justa /
  Pesada". Usa el mismo endpoint (`POST /api/ajuste` con `pulso`) y la
  misma clave que las notas; crea un issue `[Pulso] …` que la revisión
  horaria anota en `PULSO.md`. La rutina diaria lo lee para calibrar.

## Editar el texto

El texto de cada edición es editable directamente (contenteditable, solo
con JavaScript), sin botones ni modos: se toca y se escribe encima, o se
selecciona y se borra. Enter no crea párrafos (guarda) y lo pegado entra
como texto plano. Los párrafos tocados se guardan solos 12 segundos
después de dejar de escribir, con Enter o al salir de la página
(`sendBeacon`): por cada párrafo se envía el fragmento "quitar → poner"
con unas palabras de contexto (`POST /api/ajuste` con `cambios`, misma
clave que las notas; la pide una vez en la barra inferior). El glosario también es editable (la lista del final y el
recuadro fijo de la derecha); esos cambios llevan el párrafo marcado
`[Glosario] Término: definición` para ubicarlo en la lista. El Worker
crea un issue `[Edición] …` y la revisión horaria lo aplica al markdown,
en orden de llegada. Los cambios de redacción se aplican tal cual; si un
cambio altera una cifra, fecha o hecho, además se deja una entrada en
`correcciones`.

## Comentarios abiertos al público (listo, apagado)

`COMENTARIOS_ABIERTOS` y `TURNSTILE_SITEKEY` en `scripts/build.py` (hoy
`False` y vacío) y el secreto `TURNSTILE_SECRET` en el Worker. Con los tres,
los lectores comentan sin clave tras una verificación de Turnstile; sus
comentarios llegan como `[Lector] …` y no se aplican solos; corregir el
texto queda para quien tiene la clave. Pasos en `APERTURA.md`.

## Ajustes por voz

El botón **Hablar** (solo si el navegador tiene reconocimiento de voz:
Chrome, Edge, Safari) dicta un ajuste en `es-CO`. Tres segundos de
silencio terminan el dictado; se muestra el texto y se envía solo a los
cuatro segundos (con "Cancelar" y "Enviar ya"), como una nota con la
frase seleccionada si la hay. Sin clave guardada, el texto queda en el
panel de Notas para enviarlo desde ahí.

## Tipos de fuente

Cada fuente del frontmatter puede llevar `tipo`: `academica`, `oficial`,
`datos`, `organizacion`, `prensa` o `referencia`. Si falta, el build lo
deduce del dominio (doi.org, PubMed, SciELO, revistas → académica; .gov,
OMS, CEPAL → oficial; etc.). Al final de cada edición se muestra el conteo
("68 fuentes: 20 académicas, 5 oficiales…") y una marca por fuente.

## Lectura más corta

- "Lo que descarté" sigue en el markdown (la rutina lo usa para no
  repetir temas) pero no se muestra.
- Fuentes, nota metodológica, glosario y Para leer más aparecen plegadas;
  Dos lecturas y la paradoja también, bajo «Para quien quiera más». Se
  abren con un toque y no cuentan en el largo de la edición.
- Desde el 2026-10-24 el techo es de unas 750 palabras visibles y el
  titular, de unas 12 palabras (el build avisa).
- Cada edición trae «Enviar por WhatsApp» (un enlace con el titular, «En
  pocas palabras» y la URL) y, al abrirla, el aviso «Baje para seguir
  leyendo» abajo a la izquierda, que se va al empezar a bajar.
- **Compartir hoy** (`/compartir`): la edición del día con su mensaje de
  WhatsApp listo: un botón para enviarlo y otro para copiarlo. La dirección
  no cambia; el mensaje se renueva solo cada mañana.
- **Agregar a mi calendario**: cada fecha futura de «Lo que viene» (en la
  portada, en las ediciones y en Decisiones) descarga un `.ics` de día
  completo con aviso a las 9 de la mañana del día anterior
  (`site/calendario/`).
- Al final de cada edición, en lugar de la lista de ediciones, hay una
  **Siguiente lectura** (la que comparte más temas o categorías, prefiriendo
  la más reciente) y hasta dos "También le puede interesar".
- Las categorías muestran solo las 6 ediciones más recientes y enlazan al
  archivo por fechas.

## Navegación

- **Portada** (`index.html`): la primera plana, a todo el ancho y directo
  a los titulares. Abre la edición del día con titular grande; al lado, en
  negativo, «Lo que viene»: las próximas fechas, mezclando decisiones
  (campo `decisiones`) con otras fechas que no son políticas (campo
  `viene`: `fecha`, `que`, `quien` opcional); si hay de estas, las
  decisiones ocupan como máximo dos de los cuatro puestos. Arriba va sola la edición del día. Debajo, «Días
  anteriores»: un calendario de un mes a la vista junto a las notas
  recientes, en filas que se leen de izquierda a derecha, de la más reciente
  a la más antigua (sin los repasos de la semana). Tocar un día del
  calendario muestra sus noticias ahí mismo, sin cambiar de página (sin
  JavaScript, el día enlaza a su página); los meses anteriores se abren con
  «← mes».
  Justo después de la edición del día va «Por secciones»: una columna por
  categoría con sus cuatro ediciones más recientes, cada edición una sola
  vez (en su categoría principal). Los títulos pequeños de noticias van en
  la letra del cuerpo; la Instrument Serif queda para los titulares grandes. La cita de Spinoza y la explicación del proyecto están en
  «¿Qué es esto?».
- **Días anteriores** (`archivo.html`): todas las fechas agrupadas por mes,
  con sus temas; con JavaScript, además, un selector "Ir a una fecha".
- **Un día** (`dias/AAAA-MM-DD.html`): las ediciones de esa fecha, con
  paso al día anterior y al siguiente.
- **Categorías** (`categorias/*.html`) y **¿Qué es esto?** (`sobre.html`,
  desde `sobre.md`) en la barra de secciones. Todos los enlaces se ven
  siempre, sin menú desplegable: en pantallas angostas se parten en dos
  filas y los botones bajan a una fila propia.

Accesibilidad y lectura (todo gratis y sin dependencias; lo que usa
JavaScript simplemente no aparece sin él):

- Al bajar, una barra fija con el logotipo pequeño y un botón **Arriba**
  (en el pie hay además un enlace "Volver arriba" que funciona sin JS).
- Lectura para el oído: se lee frase por frase, con respiros entre
  frases, párrafos y títulos. Antes de hablar se limpia el texto: sin
  "punto centrado", flechas, comillas ni paréntesis; °C se dice
  "grados", las cifras en pesos y dólares se dicen completas, y la fecha
  se dice como frase ("Edición 4, del 24 de septiembre"). No se leen
  lugares, categorías, fuentes, glosario ni nota metodológica.
- Respeta `prefers-reduced-motion` y el modo claro/oscuro.

## Agregar una edición

El formato editorial está en `prompt.md` y el técnico en `ESPECIFICACION.md`.

1. Crea `ediciones/AAAA-MM-DD-radar.md`. Si hay dos el mismo día, usa los
   sufijos `-01` y `-02`. El frontmatter:

   ```yaml
   ---
   fecha: 2026-09-24                 # obligatorio, AAAA-MM-DD
   edicion: 4                        # obligatorio, entero
   titulo: "..."                     # obligatorio
   temas: [calor-salud, presupuesto-2027]
   categorias: [salud, economia]     # claves de CATEGORIAS (scripts/build.py)
   lugares: [Colombia, India]
   cruce_mattriz: [alerta de calor legible]
   seguimiento: [presupuesto-2027]   # temas de ediciones anteriores
   nota: "opcional, se muestra bajo el título"
   grabado:                          # opcional; ver scripts/grabado.py
     - archivo: "2026-10-02-radar.webp"   # en imagenes/
       pie: "Ibarra, Ecuador, tras el terremoto de 1868"
       credito: "Grabado de Édouard Riou, 1883 · Dominio público, vía Wikimedia Commons"
       url: "https://commons.wikimedia.org/wiki/File:..."
       alt: "Lo que se ve en la imagen"
   fuentes:
     - medio: "CEPAL"
       titulo: "Panorama Fiscal 2026"
       url: "https://..."            # obligatoria
   actualizaciones:                  # se agregan después de publicar
     - fecha: 2026-10-02
       nudo: "presupuesto-2027"      # opcional: slug del nudo
       texto: "El Congreso aprobó el presupuesto el 1 de octubre..."
   correcciones:                     # se agregan después de publicar
     - fecha: 2026-09-30
       texto: "Se corrigió la cifra de ... : la fuente reporta ..."
   ---
   ```

   - `temas` es libre y específico; `categorias` agrupa el archivo en
     páginas navegables.
   - `seguimiento` se muestra como enlaces a las ediciones anteriores que
     tienen ese slug en `temas`.
   - `fuentes` sale como lista numerada al cierre (antes del glosario).
   - `actualizaciones` con `nudo` aparece al pie de ese nudo; sin
     `nudo`, al final de la edición. `correcciones` va siempre al final.
     **El texto original nunca se edita: la corrección se agrega.** El
     índice y la cabecera marcan las ediciones revisadas con la fecha del
     cambio más reciente.
   - Textos largos entre comillas pueden seguir en la línea siguiente,
     con más sangría.

2. En el cuerpo, la plantilla reconoce estas marcas:

   | Markdown | Se muestra como |
   |---|---|
   | `# Radar · 24 de septiembre de 2026` | se omite (la cabecera sale del frontmatter) |
   | `## Carril 1: Radar`, `## Carril 2: Asombro`, `## Descartes`, `## Glosario` | divisor de carril |
   | `### 1. Nombre del nudo {#slug}` | nudo; `{#slug}` es opcional y es lo que usa `actualizaciones.nudo` (sin él, el slug sale del título) |
   | `### Seguimiento: tema` | nota corta de seguimiento |
   | `**Qué ocurrió.** texto` | subtítulo del nudo |
   | `**Contrapeso.**` | tarjeta con doble borde |
   | `**Antecedente histórico.** *(Conocimiento general.)* …` | sello rojo y fondo rayado (todo el párrafo) |
   | `… *(Conocimiento general:* texto *)*` a mitad de párrafo | solo ese tramo resaltado |
   | `**Sin salida conocida.**` | etiqueta en rojo |
   | `**Conflicto de interés declarado:**` | nota enmarcada |
   | `## Glosario` con `- **Término:** definición` | además, glosario flotante a la derecha (en móvil, botón "Glosario") |

   Una etiqueta es una negrita al inicio del párrafo que termina en punto o
   dos puntos. En el carril de Asombro esa negrita se muestra como título
   corrido.

3. Revisa el resultado con `./build.sh` y abre `site/index.html`.

## Gráficos

Un bloque ` ```grafico ` en el cuerpo de una edición se convierte en un
gráfico interactivo, dibujado en el build: se ve sin JavaScript, sigue el
modo claro u oscuro, muestra el valor al pasar el mouse o tocar, y trae su
tabla en "Ver datos". Tipos: `barras`, `columnas`, `lineas` (hasta 3
series) y `puntos` (admite `escala: log`). Los colores de las series
(`--s1` a `--s3` en `estilo.css`) están validados para daltonismo en ambos
modos. Formato completo en `scripts/graficos.py`:

````markdown
```grafico
tipo: barras
titulo: "Gasto por principio activo"
unidad: "miles de millones"
destacar: "Pembrolizumab"
fuente: "Ministerio de Salud, 2025"
datos:
  - etiqueta: "Pembrolizumab"
    valor: 919
  - etiqueta: "Nivolumab"
    valor: 300
```
````

## Recorridos: historias que se cuentan al bajar

Dos bloques más para que el lector no tenga que atravesar un bloque de
texto cuando la historia tiene una secuencia o una cifra que se entiende
mejor viéndola. Se dibujan en el build y se leen completos sin JavaScript
(como lista); con JavaScript se mueven al bajar, y «reducir movimiento» lo
apaga. Formato completo en `scripts/recorridos.py`.

- ` ```cronologia `: una ruta. Un camino de tinta serpentea entre mojones
  y un caminante lo recorre al bajar; las notas aparecen a uno y otro lado.
  Cada hito lleva `fecha`, `titulo`, `texto` opcional y `estado`: `hecho`
  (piedra), `incumplido` (piedra partida, en rojo) o `pendiente` (bandera).
  De 2 a 12 hitos.
- ` ```pasos `: una cifra queda fija mientras el texto pasa por encima. Con
  `proporcion` (0 a 100), la cifra trae una cuadrícula de 100 figuras de personas que se
  llena paso a paso. De 2 a 6 pasos.

Cada hito o paso tiene como máximo 45 palabras; el texto de estos bloques
no cuenta para el techo de 1.200, así que se usan para reemplazar párrafos,
no para sumar.

````markdown
```cronologia
titulo: "Una reforma con el reloj corrido"
fuente: "Corte Constitucional; La República"
hitos:
  - fecha: "16 de julio de 2024"
    titulo: "Se publica la Ley 2381"
  - fecha: "1 de julio de 2025"
    titulo: "La fecha en que debía empezar"
    estado: incumplido
```

```pasos
titulo: "Bolivia, una renta para casi todos"
fuente: "Udape"
pasos:
  - cifra: "14 de cada 100"
    proporcion: 14
    texto: "Mayores de 60 con pensión por haber cotizado."
  - cifra: "91 de cada 100"
    proporcion: 91
    texto: "Mayores de 60 con la Renta Dignidad."
```
````

## Verificación

`./build.sh` se detiene, sin publicar nada, y dice archivo, campo y motivo si:

- el frontmatter es inválido: falta `fecha`, `edicion` o `titulo`, una
  fecha no existe, hay un campo desconocido, una categoría no existe, o la
  sintaxis está mal (comillas sin cerrar, sangría inesperada);
- una fuente no tiene `url` (o no es http/https);
- un slug de `seguimiento` no aparece en `temas` de ninguna edición
  anterior;
- una actualización apunta a un nudo que no existe en esa edición;
- un bloque `grafico` está mal escrito (tipo, campos o números);
- un bloque `cronologia` o `pasos` está mal escrito (campos, estado,
  proporción, más de 45 palabras por hito o paso, o un «$»);
- en `candidatas.md` una candidata no empieza con `Estado:` o tiene un
  estado inválido.

## Candidatas

`site/candidatas.html` reúne las ideas del campo `cruce_mattriz` de todas
las ediciones, con la edición de origen, la fecha, el estado y su
desarrollo. Se lleva a mano en `candidatas.md`: una sección `## Idea` por
candidata, con la línea `Estado: pendiente | evaluada | descartada | activa`
y los bloques **Qué resolvería.**, **Cómo.**, **Por dónde empezar.** y
**Entregable posible.** Si una candidata no está en el archivo, se muestra
como `pendiente` y sin desarrollo. La página se enlaza desde el pie.

## Indexación

Mientras el proyecto está en calibración, el sitio pide no ser indexado:
`site/robots.txt` con `Disallow: /` y `<meta name="robots" content="noindex,
nofollow">` en todas las páginas. Ambos salen de una sola constante: para
abrirlo a buscadores, cambia `INDEXAR = False` a `True` en
`scripts/build.py` y publica.

Cada página lleva además descripción, Open Graph y tarjeta de X (vista
previa al compartir por WhatsApp, LinkedIn o X), datos estructurados
JSON-LD (`Article` en las ediciones) y la imagen `plantilla/og.png`. La
imagen, la url canónica y `sitemap.xml` necesitan la dirección pública:
pon la url del sitio en `SITIO_URL` (`scripts/build.py`).

## Desplegar

```sh
./deploy.sh "Edición del 23 de septiembre"   # el mensaje es opcional
```

El script hace build, commit (de `ediciones/`, `site/`, `candidatas.md` y
`AJUSTES.md`) y push. Si la verificación falla, no publica nada. Cloudflare
Workers detecta el push y ejecuta `npx wrangler deploy`, que publica `site/`
tal cual según `wrangler.jsonc`. No hay build en Cloudflare: el HTML ya viene
generado.

El sitio es público. Si algún día se quiere privado, se pone Cloudflare
Access delante del Worker; no hay que tocar el código.

## Ajustes

Cada página tiene el panel **Notas**: fijo a la izquierda en pantallas
anchas y como botón flotante abajo a la izquierda en el celular. Se escriben
notas mientras se lee (seleccionando un fragmento del texto, la nota lo
cita), se acumulan en ese navegador aunque se cambie de página, y se envían
todas juntas. Nombre y clave se recuerdan en el dispositivo si se deja
marcada la casilla. Sin JavaScript, el panel funciona como formulario de
una sola nota. El Worker (`src/worker.js`) valida la clave familiar y guarda
cada envío, con todas sus notas, como un issue `[Ajuste] …` en GitHub. Cada hora, de 6 a. m. a 10 p. m. (Colombia),
Claude revisa esos issues:

- corrección de contenido → se agrega en `correcciones` de la edición
  (el texto original no se edita);
- regla de estilo o tono → se agrega a `AJUSTES.md` y rige desde la
  edición siguiente;
- cambio de diseño o funciones del sitio → se implementa en la plantilla,
  el CSS o el build, se prueba y se publica, siempre que sea acotado y
  respete los principios (costo cero, sin frameworks, contenido en
  markdown).

Los cambios grandes o riesgosos (secretos, despliegue, rutinas, borrar
contenido, servicios externos) no se aplican solos: quedan abiertos con
una propuesta para que Mateo decida. Tras cada ajuste aplicado, Claude
comenta en el issue qué cambió y lo cierra.

Configuración, una sola vez, en Cloudflare → Worker `otra-lectura` →
Settings → Runtime variables and secrets (tipo Secret; no en la sección
Build, que solo existe durante el build):

- `GITHUB_TOKEN`: token fine-grained de GitHub, solo para este repo, con
  permiso *Issues: Read and write*.
- `CLAVE_FAMILIA`: la clave que se escribe en el formulario.

## Estructura

```
ediciones/          fuente: una edición por archivo .md
prompt.md           formato editorial del radar
RUTINA.md           instrucciones de la edición diaria automática (5:00 a. m. Colombia)
ESPECIFICACION.md   especificación técnica
plantilla/          base.html, estilo.css y fuentes/ (Instrument Serif, UnifrakturMaguntia e Inter Tight, OFL)
scripts/build.py    markdown → HTML, verificación, candidatas
scripts/frontmatter.py  lector del frontmatter (subconjunto de YAML, sin dependencias)
scripts/graficos.py bloques ```grafico → gráficos HTML/SVG
scripts/recorridos.py bloques ```cronologia y ```pasos → historias que se cuentan al bajar
ayuda.md            página "Cómo participar" (instrucciones para lectores)
sobre.md            página "¿Qué es esto?"
PULSO.md            registro de valoraciones Liviana / Justa / Pesada
APERTURA.md         pasos para abrir el sitio al público (Turnstile, indexación)
candidatas.md       estado de las candidatas (editable a mano)
build.sh            prepara .venv y ejecuta el build
deploy.sh           build + commit + push
site/               salida generada (se publica tal cual)
wrangler.jsonc      Cloudflare Workers: site/ como estáticos y /api/* al Worker
src/worker.js       recibe el formulario de ajustes y crea el issue en GitHub
AJUSTES.md          reglas de estilo acumuladas a partir de los ajustes
```
