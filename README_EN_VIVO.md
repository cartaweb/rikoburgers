# Menú de Riko Burgers — versión EN VIVO (lee la base del negocio)

La misma página de siempre, pero los datos ya no vienen de la plataforma de menús:
al abrir, la página lee **productos, categorías, horarios y datos del negocio**
directo de la base de Supabase del negocio (`rgqsiogdccmtqswbuvch`).

## Qué cambia al verla

- **86 productos** en vez de 51: en la base cada variante es un producto aparte
  (Papas Supremas ×5, Canasticas ×3, Burritos ×3, Tacos ×3, Quesadillas ×3,
  Cheeseburger doble/triple, Bacon doble/triple). Ya no hay que elegir
  TAMAÑO, TIPO o RELLENO: cada variante se pide directo, igual que vende el bot.
- **24 productos sin descripción** (las 5 Papas Supremas y los 19 productos
  nuevos: los 16 EXTRAS y los 3 Pa Picar nuevos): en la base no tienen
  descripción todavía. En cuanto se llenen en la base, aparecen solos.
- **Horarios de la base**: vie/sáb/dom cierra 11:50 PM (la página vieja decía 12:00 AM).
- **Mapa de la base**: el enlace es el de la base, no el de la página vieja.
- **Recomendados de la base** (5): Riko Burger, Big Riko, Chimi Riko,
  Papas supremas de pollo y tocino, BBQ Chicken Crisp.
- **Modo Admin**: el botón 🔒 Admin del pie pide solo la contraseña
  del usuario admin (el correo es fijo: rikoburgers@menu.com; se crea en
  Supabase, ver "Modo Admin" abajo). Con la
  sesión abierta aparece una barra para editar el menú desde la propia
  página, sin entrar a Supabase: productos, categorías, ajustes, colores,
  horarios, tarifas de delivery, ruleta y mínimo de delivery. Sin login, el
  cliente no ve nada de esto.

## Funciones nuevas del pedido (lo que necesita el bot)

- **Servicio**: A domicilio / Para llevar / En el local.
- **Pago**: Efectivo / Transferencia / Tarjeta. La tarjeta a domicilio lleva
  un recargo del 7% solo sobre la comida (no sobre el delivery); en el
  local y para llevar no lleva recargo. El resumen muestra la línea
  "Recargo tarjeta (7% sobre la comida)" y el total a pagar, y el mensaje
  de WhatsApp lleva el recargo y el total. El delivery lleva el Verifone
  para cobrar con tarjeta.
- **Efectivo**: pide "¿Con cuánto pagas?" y muestra el cambio al momento.
- **Transferencia**: se elige el banco (Reservas, Popular o BHD); el número
  de cuenta lo pasa el bot por WhatsApp al confirmar (nunca sale en la página).
- **A domicilio, siempre con el pin**: se quitó la opción de escribir la
  dirección. El cliente toca "Enviar mi ubicación" y el pedido lleva el enlace
  de Google Maps, como antes. Si no es a domicilio, el botón de ubicación
  desaparece.
- **Coste del delivery al dar la ubicación**: debajo del botón aparece el
  coste estimado según la distancia (tabla de tarifas de la base, leída en
  vivo; si no se puede leer, usa la tabla guardada). Si son más de 7 km, dice
  que no se hace delivery hasta ahí y no deja enviar el pedido.
- **Mínimo RD$50** para delivery: si el pedido es menos, avisa y no lo deja enviar.
- **Sin comentarios por producto**: el bot no acepta personalizaciones, así
  que se quitó ese campo.
- **Etiqueta en el banner** (esquina inferior derecha): dice el total de
  productos del menú ("86 productos"), calculado de la base, no escrito a mano.
  Cuenta también los agotados, porque también se ven en el menú.
- **Producto agotado**: si un producto se acaba, sigue viéndose en el menú
  con una pequeña etiqueta roja "Agotado" en la esquina de la foto, en gris
  y sin poder pedirlo (no abre la vista ni se agrega al pedido). Para
  marcarlo, el dueño escribe por WhatsApp "Se acabó el Trevi" o lo pone en
  `disponible=false` en la tabla `productos`; para volver a tenerlo, "ya hay
  Trevi". El menú lo refleja al entrar o al volver a la pestaña. La ruleta
  nunca cae en un plato agotado: completa sus 15 con otros platos.
- **Ofertas por día**: lunes, con cualquier hamburguesa/chimi/perro (menos
  Cheeseburger), los Nuggets de pollo salen GRATIS ("Lunes de Nuggets");
  martes, igual pero los Palitos de mozzarella GRATIS ("Martes de Palitos").
  El regalo es uno adicional a RD$0 y se ve en el resumen como gratis.
  Solo el regalo, o solo Cheeseburger, no da regalo.
- **Tiempo estimado**: el pedido muestra "Tiempo estimado: 15 a 35 minutos
  aproximadamente" (en el panel y en Información).
- **Carrito persistente**: si se recarga la página, el carrito sigue ahí
  (productos, cantidades y opciones). Al vaciarlo a propósito, se borra.
- **Ruleta de la suerte**: al entrar al menú aparece una ventana flotante
  con la ruleta y la frase "¡DEJA QUE LA SUERTE ELIJA TU PLATO!". Solo se
  muestra sola la primera vez: después de mostrarse, al recargar ya no
  aparece; el botón "Ruleta" la abre a propósito cuando se quiera. Abajo:
  "Cerrar" en gris y "Jugar" en naranja. La ruleta tiene siempre 15 platos
  (sin bebidas ni cervezas): Riko Burger, Big Riko, Chimi Riko, Papas
  supremas de pollo y tocino, BBQ Chicken Crisp, Cheeseburger, Bacon
  Cheeseburger, Mister Chicken, Don Perro, Chimi Supremo, Baby Back Burger,
  La Italiana, Angus Burger, Papas fritas y Cajita para niños. Al girar
  suena (tics mientras gira y una melodía al caer) y muestra el plato con
  su foto, nombre y precio, con un botón "Ver plato" para pedirlo. Al
  cerrar, la ventana se encoge hacia el botón "Ruleta" (el que antes decía
  "Información", en la fila de botones) y ese botón palpita. El botón
  "Información" ahora está en la esquina superior derecha del banner.
- El mensaje de WhatsApp ya lleva todo (servicio, pago, paga con, banco, pin
  y delivery estimado) para que el bot confirme de una vez, sin preguntar.
  El total del menú es solo la comida; el delivery va aparte, como estimado.

## Distancia exacta del delivery (igual que el bot)

- Al dar la ubicación, el menú le pregunta al servidor (n8n, flujo
  "Menu — Distancia delivery") la distancia real por carretera con Google
  Routes, la misma que usa el bot. El coste que aparece es "Delivery: RD$X"
  (sin "estimado").
- El servidor elige la llave de Routes con la regla de Jason (la de mayor uso
  de hoy menor a 90; empate, la primera por orden) y suma el uso. Son las
  mismas 4 llaves del bot: 90 usos al día cada una, 360 en total, compartidos
  con el bot. Cada cálculo del menú gasta 1 uso de ese pool.
- Si el servidor no responde o tarda más de 10 segundos, el menú cae al
  cálculo por línea recta y muestra "Delivery estimado: RD$X · el bot te
  confirma el total exacto.", como antes. El bot siempre confirma el total
  exacto al pedir.
- La URL del endpoint está en `js/app.js` (constante `DISTANCIA_URL`).

## Modo Admin (editar el menú desde la página)

- **Entrar**: botón 🔒 Admin (al pie de la página) → solo la contraseña del
  usuario admin. La sesión queda guardada en el navegador; al salir, "Salir"
  en la barra cierra la sesión.
- **Qué se puede editar** (todo se guarda en la base y se ve solo, sin
  recargar la página):
  - **Productos**: picar un producto (o "＋ Agregar") para cambiar nombre,
    precio, descripción, categoría, foto, Agotado (lo quita de la venta pero
    se sigue viendo con la etiqueta roja) y Visible (lo saca del menú);
    para cambiar la foto, toca el recuadro de la imagen y elige una foto
    nueva; botones ▲ ▼ para moverlo dentro de su categoría; borrar lo saca
    del menú (no borra la fila, la marca `activo=false`).
  - **Categorías**: botón "+ Categoría" para agregar, picar el nombre para
    renombrar; borrar solo si no tiene productos; botones ▲ ▼ para moverlas.
  - **Ajustes**: nombre, WhatsApp, Instagram, link de Maps, descripción,
    banner, subtítulo, horarios del local y de delivery por día, y el mínimo
    de delivery (hoy RD$50).
  - **Colores**: primario, secundario, fondo y texto (se guardan en la base).
  - **Ruleta**: elegir los 15 platos (con casillas, en orden). Si la base
    trae menos de 15, la página completa con la lista de siempre.
  - **Tarifas**: precio y tiempo de cada tramo de delivery.
- **El logo no se cambia desde el Admin** (es un archivo del repo,
  `assets/img/logo.jpg`); la foto de un producto se cambia tocando su
  recuadro en el editor y eligiendo una foto nueva.
- **Si un cambio no se guarda**, la página avisa: "No se pudo guardar:
  revisa que el usuario admin exista y que el SQL de escritura esté pegado
  en Supabase".

## Para que funcione el Admin hacen falta 2 pasos (de Jason)

1. **Crear el usuario admin en Supabase**: Authentication → Users →
   Add user, con el correo rikoburgers@menu.com y la contraseña que él quiera.
2. **Pegar el SQL de escritura** (archivo `escritura_admin_menu.sql`, en la
   carpeta de parches del proyecto): Supabase → SQL Editor → pega el
   archivo → Run. Eso crea la columna `orden` en productos, las columnas
   de banner/subtítulo/tema/ruleta en negocio, alinea el orden de las
   categorías con el de la página (Cervezas y Bebidas al final) y permite
   escribir SOLO al usuario logueado (`authenticated`). El rol `anon`
   sigue solo con lectura. El archivo se puede pegar dos veces sin error.
   Sin este paso, el Admin entra pero no puede guardar nada.

## Para que funcione hacen falta 2 pasos (ya hechos en este zip)

1. **Pegar el SQL en Supabase** (archivo `lectura_publica_menu.sql`, en la
   carpeta de parches del proyecto): abre la base del negocio en Supabase →
   SQL Editor → pega el archivo → Run. Eso abre solo la lectura del menú.
   (Ya pegado el 2026-11-30.)
2. **La llave pública (anon) ya está en `js/app.js`** (la puso Jason el
   2026-11-30). Esa llave solo puede leer el menú. NUNCA pegues la llave
   "service_role" en la página.

Si falta la llave o no hay conexión, la página muestra la foto instantánea
que trae guardada (el menú de hoy, 86 productos) hasta que pueda leer la base.

## Publicar

Sube esta carpeta a GitHub Pages (puede reemplazar el contenido del repo
`menu-rd/rikoburgers` o ir a un repo nuevo). No hace falta nada más: es una
página estática, igual que la actual.

## Arreglo 2026-11-30: Guardar ajustes no guardaba (causa encontrada)

Al pulsar "Guardar ajustes" no salía ningún mensaje y el cuadro se quedaba
abierto. No era el SQL ni el usuario: era un error en el código de la página.
Al leer los horarios de delivery, el código buscaba elementos llamados
`data-h2m`, `data-h2o`, `data-h2c`, pero el cuadro los crea como `data-hm2`,
`data-ho2`, `data-hc2`. Al no encontrarlos, el guardado se rompía antes de
llegar a la base y no mostraba ningún aviso. Arreglado en `patch-admin.py`
(la lectura ahora usa el sufijo correcto y, si algo falla al leer el cuadro,
sale el aviso de error en vez de quedarse colgado). Pruebas: 168/168.

También se arregló en el mismo zip: cuando la ruleta nunca se ha guardado
desde el Admin (`ruleta_platos` vacío en la base), el menú la trataba como
"definida" con lista vacía; ahora vuelve a la lista fija de 15 como debe ser.

Ojo: en la base, La Italiana está marcada agotada (`disponible=false`, así
la dejó Jason) y los horarios de delivery SÍ existen (18:00–22:50 lun/mar/jue,
18:00–23:50 vie/sáb/dom, miércoles cerrado). Si en Ajustes salen como
"Cerrado" es porque la página no está leyendo la base: revisa la conexión.
