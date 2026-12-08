# Cómo hacer los reels animados de iando (y errores que no se repiten)

Aprendido con Jesús el 1 y el 2 de diciembre de 2026, con la calle de Toni y la clínica de Carla.
Referencia buena: `estetica-carla/` (escena.html, frases.js, sfx.py) → `reels/historia-estetica-carla.mp4`.
Hay que cumplir esta guía ANTES de enseñarle un vídeo a Jesús.

## 1. Guion
- Estructura en 4 pasos:
  1. **Apuestas:** personaje, lo que pierde y un reloj.
  2. **Gran pregunta:** se plantea pronto y no se resuelve enseguida.
  3. **Giro:** él cree A y resulta que es B.
  4. **Solución.**
- **Cierre en bucle:** se vuelve a la escena del principio, ya resuelta, y termina con «Comenta YO».
- **Nada de «en el próximo vídeo…».** Jesús lo quitó: no se promete lo que no está hecho.
- **No se dice ni se etiqueta que la historia es inventada** (Jesús, 2-12-2026: ilustra lo que pasa en cualquier negocio sin este servicio). Pero **nunca** se presenta como caso real o cliente nuestro («una clienta nuestra», «historia real»), ni se inventan resultados o cifras, ni se usan nombres de negocios reales.
- **Primer fotograma = personaje + problema ya a la vista** (peluquería 3-12-2026: abría con un reloj solo y en el primer segundo se fue el 35 %). Nada de planos de ambiente ni objetos sueltos al principio. Si el problema es una llamada, el aviso de «Llamada entrante» y el timbre van desde el fotograma 0.
- **Cierre sin tarjeta quieta** (4-12-2026: la gente se iba en el «Comenta YO» opaco del final): el «Comenta YO» va en una franja abajo que no tapa la escena, la escena sigue moviéndose (cámara que se aleja, personaje trabajando), el último plano es el MISMO que el primero para que el bucle no se note, y el vídeo termina 0,4 s después de la voz (`cola.txt` con 0.4 en la carpeta de la escena).
- **Primer plano cerrado** (autoescuela 5-12-2026: con el coche entero de lejos se fue el 42 % en 3 s; en el taller, el 30 %): caras y objeto del problema (el móvil sonando) grandes desde el fotograma 0, no el escenario entero.
- **La solución nunca empieza con una captura quieta** (autoescuela 5-12-2026: la curva cayó justo cuando salió la web quieta 4 s con «Te montamos una web…»). En el primer segundo de la captura el dedo toca algo y la pantalla cambia (p. ej., toca «Pedir cita» y la página baja hasta las horas). Frase de entrada a la solución, corta.
- **Lo que se aprende de cada reel se aplica al siguiente** (Jesús, 5-12-2026).
- **Arranque: la pregunta y el contraste en los 2-3 primeros segundos.** En Carla, la curva de retención cayó del 57 % al 40 % entre el segundo 5 y el 9, con el arranque lento («Jueves, seis de la tarde…») y el «Carla no existe». Del segundo 9 al 55 la curva fue casi plana: la historia retiene, el arranque es lo que hay que afinar.
- **Medir cada reel:** retención (tasa de salto, tiempo medio y curva en la app). `leer-redes` guarda `tasa_salto`, `media_visionado_ms` y `visionado_total_ms` a diario.
- **Lo que hace el servicio, tal cual:** web de citas y recordatorio **por correo** (no por WhatsApp).

## 2. Lo que dice la voz, se ve
- **Cada frase de la voz tiene su imagen.** Si la voz dice «Carla está cenando con su familia», se ve la cena, no el móvil de antes.
- Antes de animar, hacer una tabla frase → qué se ve. Al revisar, comprobar frase a frase.
- **Los dibujos cuadran con lo que se dice:**
  - sexo del personaje;
  - no sale un botón de «Reservar» si la voz dice que no se puede reservar;
  - no sale un cartel de «Reservado» en una mesa que nadie ha reservado;
  - no hay una clienta en el sillón si el aviso dice que no ha venido;
  - las posturas se entienden a la primera: un mecánico «debajo del coche» va tumbado en su camilla con el coche levantado sobre borriquetas, no con unas piernas pintadas encima de la carrocería (parecía metido en el maletero). Lo que está detrás de algo se dibuja antes, para que quede tapado.

## 3. Imagen
- **Pantalla completa**, sin franja aparte para los subtítulos.
- **Sin fondo morado:** cada reel lleva el color de su sector (opción `degradado`). Nunca empieza con una escena de solo texto.
- **Protagonista centrado y entero.**
  - Usar el encuadre automático `plano(id, llenar, y)`, que mide el elemento en el dibujo.
  - Nunca poner la cámara con coordenadas a mano.
- **Carteles y textos: o enteros o fuera del plano.** Nunca «Estética Ca…» ni «tro Luna».
  - Si un cartel estorba, se cambia el dibujo (más pequeño, recolocado).
- **Detrás del móvil grande,** el fondo se oscurece y se desenfoca: que no asomen trozos raros.
- **Subtítulos:**
  - **sincronizados palabra a palabra:** cada palabra aparece cuando la voz la dice, nunca la frase entera antes de tiempo (pedido por Jesús el 2-12-2026);
  - los tiempos se sacan con `herramientas/redes/tiempos_palabras.py voz.wav frases.js palabras.js`, que alinea el guion con la voz usando las pausas y las sílabas;
  - en trozos cortos (6 palabras como mucho, cortando en la puntuación);
  - sobre una pastilla oscura semitransparente;
  - con la palabra clave en amarillo.
- **El reloj de la historia,** abajo a la izquierda. Al hacerse grande (rebobinado o avance) no se monta sobre otros textos.
- **El cierre «Comenta YO»** va opaco: no se ve el cartel por detrás.
- **El suelo y el cielo** cubren todo el dibujo, sin franjas de otro color.

## 4. Movimiento
- **Nunca más de 1,5 s sin que pase algo:** cámara, gesto, objeto o sonido.
- **Cámara que viaja entre planos limpios.** El barrido rápido va entre medias, desenfocado.
- **Personajes vivos:** respiran, parpadean, miran, se encogen de hombros, se rascan, sudan, comen.
- **Un solo escenario por historia,** con varios sitios por los que viaja la cámara (centro, competencia, casa).

## 5. Sonido
- **Los efectos siempre por debajo de la voz.**
- **Rebobinado y avance:**
  - con el propio audio del vídeo al revés o acelerado, a volumen bajo;
  - DESPUÉS de la frase, sin pisar la voz;
  - nada de sonidos sintetizados estridentes.
- **Efectos sintetizados** (sin derechos): tictac, barridos, «pops», golpe, campanita, tecleo y vibración.

## 6. Portada
- **Desde el 3-12-2026, la portada sale de la propia escena** (`herramientas/redes/portada_escena.py escena.html salida.jpg '<json>'`): un instante congelado, sin subtítulos, con el color del sector y un texto de 2-4 palabras que deja la pregunta abierta («Otra vez él…»). Nada de titulares que cuenten el reel.
- **Que no se repitan en el perfil:** se alternan cara (primer plano con emoción), objeto (un móvil sonando, una agenda vacía) y escena. Nunca dos seguidas del mismo tipo ni del mismo color.
- **El texto dentro del recorte 3:4 de la cuadrícula** (la franja central de 1440 px): comprobarlo con una simulación del perfil antes de enseñarla.
- Configuración de cada portada en `configs/<slug>-portada-escena.json`.
- **Portada gancho aparte**, con `portada_gancho.py`. Va en el campo portada (Instagram la usa como cover_url).
- **NUNCA dentro del vídeo.** A Jesús le pareció raro.

## 7. Capturas de la web
- **Siempre capturas reales de la demo del sector,** sacadas con `captura_demo.py`.
- **La base de datos va simulada:** nunca se crea una reserva ni se envía un correo de verdad.

## 8. Revisión obligatoria antes de enseñarlo
1. **Hoja de contacto con un fotograma cada 0,5 s** de TODO el vídeo, y mirarla entera.
2. **Fotogramas grandes con una cruz amarilla en el centro** para comprobar que el protagonista está centrado.
3. **Lista de comprobación:**
   - cortes de carteles;
   - solapes de textos;
   - elementos sueltos (un dedo que se queda en pantalla);
   - imagen que no cuadra con la voz;
   - franjas de color.
4. **Arreglar y volver a revisar.** No se envía nada a Jesús con un fallo conocido sin decírselo.

## Móvil grande con capturas (8-12-2026, Jesús: «el móvil no se ve completo, este problema ya lo hemos tenido»)
- Las capturas del móvil grande se sacan SIEMPRE a pantalla de móvil (390x844 a 2x → 780x1688) con `movil/montar.py --probar`, como en autoescuela, dental y veterinaria. Así llenan el `#movil` de 680x1440 (KX = 652/780). Las capturas antiguas de 756x1156 no sirven: o queda una franja vacía o el móvil sale pequeño (Jesús lo rechazó las dos veces).
- Los sellos (RESERVADA…) van fuera de los datos de la captura (debajo del móvil), no encima de la cita.
- Revisa los ojos de los personajes en TODAS las expresiones (cerrar los ojos con `scale(1 .5)` mueve el centro: compénsalo con el translate).
- El móvil del negocio en la escena va apoyado donde se vea, nunca debajo de un brazo.
