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

## 7. Formas de contar la historia (8-12-2026, Jesús: «que no sean todas iguales; elige tú para el máximo de retención y alcance»)
Datos a 8-12: el que menos se salta empieza con personaje y problema en el fotograma 0 (uñas, 32 %); el de más alcance abre con una pregunta directa al dueño (taller, 1.439 vistas); la media de visionado es de 7-14 s; 0 comentarios con la palabra del sector (se prueba YO).
Para todas: fotograma 0 = personaje + problema; pregunta o frase que choca en los 2 primeros segundos; la web aparece antes del segundo 10-12; 20-25 s; subtítulos palabra a palabra; final en franja que vuelve al primer plano; «Comenta YO»; sin precios; sin decir «inventado» pero nunca como caso real.

Rotación (nunca la misma forma dos días seguidos; anota la forma en `comentario` de la publicación: «Reel animado · <sector> · <forma>», para poder comparar):
1. **Rebobinar** (bucle abierto): se abre con el final malo (mesa vacía, sillón libre) + «¿Qué ha pasado aquí?»; efecto rebobinar y se ve qué pasó; la web lo arregla. Es la que más debería retener.
2. **Dos negocios en la misma calle**: pantalla partida desde el fotograma 0; el de la izquierda sin web (teléfono sonando), el de la derecha con web (avisos de reserva). Se entiende sin sonido.
3. **Desde el cliente** (rebajada el 11-12: el del gimnasio atrajo a clientes, no a dueños; solo como comodín): la historia la vive quien quiere reservar a las 23:00 (todo el mundo es cliente: más alcance y más compartidos). El dueño casi no sale; al final reserva en dos toques.
4. **Tres errores**: «3 cosas que te quitan clientes sin que lo sepas»: tres escenas de 3-4 s con contador 1/3, 2/3, 3/3 (la gente se queda a ver la tercera); solución al final.
5. **El viaje de un mensaje**: la cámara sigue a un WhatsApp que llega, espera, se enfría… y acaba en otro negocio.
6. **Desde el dueño** (11-12, fisio): el dueño está ocupado con un cliente cuando suena el teléfono; el cliente que llama se va a otro negocio; la web lo arregla y el aviso le llega al dueño sin soltar lo que hace. Arranque que filtra: «¿Tienes un/una <negocio>?».
Comodín (como mucho 1 de cada 7): **El día del dueño con reloj** (de 9 a 21 h).
Reglas de los datos (Toni y gimnasio, 10-12): el arranque que nombra al dueño trae más gente de 35-54; la palabra del sector se dice SOLO AL FINAL (12-12, fisio: decirla a mitad hizo que mucha gente se fuera en ese momento: lo toman como el final o como un anuncio; nada de «Comenta X» ni píldora a mitad de vídeo); métrica principal: contactos por cada 1.000 vistas.
Además alternar día/noche, dentro/fuera del local y edades de los personajes.
Revisar cada semana con los datos (tasa de salto, visionado medio, compartidos, comentarios) y quitar la forma que peor funcione tras 2 rondas.

Plan inicial: mié 9 bar (Toni) · rebobinar; jue 10 gimnasio · dos negocios; vie 11 fisioterapia · desde el cliente; sáb 12 barbería · tres errores; dom 13 academia · viaje del mensaje.

## 8. Voz propia para cada personaje (8-12-2026, idea de Jesús; estreno: Toni)
- La config lleva `reparto` {personaje: {voz, estilo}} y cada escena `quien` (+ `tono` opcional). El narrador (Achird) cuenta y explica; cada personaje dice como mucho 1-2 frases cortas en los momentos clave.
- `python3 herramientas/redes/preparar_escena_voces.py configs/<reel>.json --pedido` imprime el SQL (una pieza por frase, cada una con su voz; la función `voz` ya acepta `voz` y `estilo` por pieza). Cuando estén, `preparar_escena_voces.py configs/<reel>.json escenas/<carpeta>` escribe voz.wav, frases.js (con quién habla) y palabras.js.
- En la escena: la boca del personaje se mueve solo mientras habla (`habla(q,t)`), y su subtítulo va con su color y una etiqueta con su nombre.
- Reparto fijo (siempre la misma voz para el mismo personaje): narrador = Achird · Toni (bar) = Algenib · clienta joven = Leda · Raúl (gimnasio) = Puck · clienta de 40 años = Aoede (Lucía) · Marta (peluquera, 45 años) = Sulafat · Toni (bar, 50 años) = Algenib. Añade aquí cada personaje nuevo.
- Comprueba con silencedetect que la palabra «Comenta» del cierre empieza tras la pausa de la pregunta; si el alineado la adelanta, corrige palabras.js (pasó en Toni).

## 9. Las personas (8-12-2026, Jesús: «a Toni le falta una mano, el pelo no está bien, solo la chica tiene ojos y boca»)
- TODA persona que salga, aunque sea de fondo, lleva ojos, boca y pelo con forma (flequillo o melena), y manos al final de cada brazo.
- El pelo no puede ser una línea fina ni «antenas»: casco con flequillo, melena por detrás de la cara o pelo corto con patillas.
- Las cejas cambian con el gesto (preocupado, contento, triste) y no pueden quedar tapadas por el pelo: revisa cada expresión en un fotograma.
- Antes de renderizar, saca un fotograma de cerca de cada personaje y míralo.

## 10. El cierre (8-12-2026, Jesús: palabra del sector, y mejorar la llamada)
- Palabra del sector, corta y en mayúsculas (bar → MESA). Nunca «YO».
- Fórmula: pregunta fácil sobre el problema + palabra + algo que reciben AL MOMENTO y sin compromiso: «¿Cuántas mesas pierdes un sábado? Comenta MESA y te mando la demo para probarla en tu móvil.»
- La franja con la palabra aparece cuando la voz dice «Comenta»; antes, la pregunta va en subtítulos.
- En la publicación: `palabra` = la del sector, `guia` = la demo del sector en iando.xyz/demos/<sector>-ejemplo/ (con utm), y `respuesta` = mensaje privado con el enlace a la demo y, al final, la oferta de prepararle una igual con su nombre (la función `comentarios` lo manda sola y da de alta al contacto).
- Al publicar: comentario fijado con la palabra y contestar en la primera hora.

## 11. La web, corta y dentro de la escena (8-12-2026, datos de la veterinaria)
Curva de retención de la veterinaria: la historia aguanta (a los 10 s sigue la mitad) y la gran caída (del 50 % a menos del 20 %) llega del segundo 11 al 15, justo cuando la escena desaparece y sale el móvil grande con los pasos del formulario: la gente se va cuando pasa de historia a demostración.
- La web sale como un móvil PEQUEÑO dentro de la escena (al lado del personaje, sin desenfocar el fondo), 2-3 s como mucho y solo el momento clave: la hora que se marca y «¡Reservada!». Nada de recorrer los pasos del formulario.
- La historia sigue mientras tanto: el personaje reacciona (sonríe, atiende tranquilo) y la reserva le llega a él.

## 12. Cuerpos enteros y caja del comentario (11-12-2026, Jesús: «¿por qué en todos los reels los personajes aparecen sin piernas?» y «¿por qué aparece una M donde pone el comentario?»)
- TODA persona de pie se dibuja ENTERA hasta el suelo: piernas (pantalón o medias), pies y calzado. Bata o vestido como mucho hasta las rodillas, y debajo se ven las piernas. Nada de cuerpos que acaban en una falda que toca el suelo.
- Un mueble (mostrador, mesa) no puede tapar a un personaje de cintura para abajo: pon a la persona delante del mueble o muévela. Proporciones: cabeza ≈ 1/5 del alto total; si se añaden piernas, baja el grupo para que los pies pisen el suelo en vez de estirar el cuerpo.
- La caja de comentario del cierre imita la de Instagram: a la izquierda la **silueta gris de perfil** (círculo gris claro con la cabeza y los hombros en blanco), nunca una letra ni una inicial.
- Comprueba las dos cosas en un fotograma de cerca antes de renderizar (sección 9).
- (11-12, Jesús: «el móvil sonando está en la cara del cliente», «unas líneas rojas que salen del bolsillo») Cada objeto en un sitio lógico y sin tapar caras (el móvil del negocio, en un taburete o mostrador junto al dueño). Nada de marcas sueltas (líneas de dolor, ondas) que puedan leerse como otra cosa: si no se entienden en un fotograma parado, fuera.

## 13. Fisio (11-12-2026): lo que dijeron los datos
- 157 reproducciones, omisión 45 %, 8 s de media sobre 24 s, 35-54 años solo 7,9 % (13-34: 90 %). Cero comentarios con FISIO.
- El arranque «¿Tienes una clínica de…?» filtra (se va casi la mitad al principio), pero Instagram sigue enseñando los dibujos a gente joven.
- Guardados, compartidos y me gusta salieron «superior»: gusta, pero no al público que buscamos.
- Caída marcada justo cuando se dice «Comenta FISIO» a mitad → la palabra va solo al final (regla de arriba).
- El único reel con 35-54 alto (14 %) y con contacto fue el de Toni («rebobinar»: empieza por el problema del dueño). Próximos: arranque con el problema del dueño y reel más corto (~15 s).

## 14. Barbería rebobinar (12-12-2026): lo que dijeron los datos (a las ~16 h)
- 200 reproducciones, omisión 38,9 % (fisio 45 %), 8 s de media sobre 20 s, 35-54 años 11 % (fisio 7,9 %, gimnasio 8,8 %, Toni 14 %). 0 comentarios.
- Sin la palabra a mitad no hubo caída brusca: ~20 % llega al final (fisio ~5 %). Confirma la regla: palabra SOLO al final.
- Arranque con el problema del dueño (rebobinar) vuelve a traer más 35-54 que «¿Tienes un…?».
- Aun así, ~20 dueños por reel no da contactos: el alcance orgánico de una cuenta pequeña con dibujos llega sobre todo a 13-34.

## 15. Peluquería «cerrado por fiestas» (14-12-2026)
- Idea de temporada elegida por Jesús. Antes de prometer algo en un reel, comprobar que la demo lo hace: la demo de peluquería no tenía cierres por fiestas y se añadieron (aviso arriba + calendario que se salta esos días; variable `FIESTAS` en la demo, el aviso se quita solo al pasar el último día).
- Capturas con la fecha simulada (Date fijado al 26-12 con `add_init_script`) y con `LANG=es_ES.UTF-8` para que el campo de fecha salga en formato español.
- No se dice que llevamos la ficha de Google: el servicio es la web de citas.

## 16. Bar «cenas de Navidad» (15-12-2026)
- Forma DOS NEGOCIOS (la del gimnasio, la de más alcance), de noche. Escena nueva `bar-navidad` con personajes enteros (piernas y zapatos, comensales sentados en sillas) y silueta gris en el comentario.
- Capturas de la demo de bar con fecha simulada (cena, 8 personas —el máximo de la demo—, viernes 18, 21:30): `configs/cap-bar-navidad`.
- El móvil pequeño va por debajo de las caras (sobre la mesa y las piernas), nunca tapando caras. La clienta sale de cuadro al cruzar para que no quede su cara cortada abajo en los planos de La Esquina.

## 17. Forma «SI YO TUVIERA UNA…» (16-12-2026)
- Idea tomada de la competencia (InterWeb): el sector en el primer segundo («Si yo tuviera una peluquería…») para que se pare el dueño y pase de largo el público joven, que es el que nos daba el alcance orgánico sin clientes.
- Tres consejos útiles (de los que se guardan), cada uno con su tarjeta numerada arriba; el tercero es la web de citas con el móvil pequeño. Cierre «¿Cuál te falta? Comenta PALABRA…».
- Solo narrador (voz Achird). Primera prueba: peluquería, reutilizando el mundo de peluqueria-fiestas (escena peluqueria-tres-cosas). Palabra CITA.
