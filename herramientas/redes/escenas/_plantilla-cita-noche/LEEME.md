# Reels de iando por plantilla / kit (21-12-2026)

- `kit.js`: piezas comunes (personas, perro, sala con árbol, salón/taller/clínica, web de cita online, CTA). `base.js` + `escenas.js` = plantilla «cita de noche» (dentista/taller).
- Reels con escenas propias sobre el kit: `estetica-movil.js` (estetica-movil-no-para) y `veterinaria-toby.js` (veterinaria-lo-cuenta-toby). Su `logica.js` = kit.js + ese archivo.
- `generar.py <slug>`: HTML base a partir del dental + `reels.json` (no regenerar estética v2 ni Toby: tienen parches de HTML propios).
- Voces: cola en `centro._voces_pend` (Supabase), el cron `voces_reels` llama a `centro._voces_tick()` y las pide de 2 en 2 (cuota gratis de Gemini: se renueva hacia las 9:00).
- Casa rural (ESCAPADA, demo casa-rural-ejemplo): `terminar.sh casa-rural-telefono-domingo 0.8 '¿Otra vez **el teléfono?**' '#b45a32'`.
- Cuando estén: `terminar.sh estetica-movil-no-para 1.2 'Las manos **ocupadas…**' '#b03a6f'` y `terminar.sh veterinaria-lo-cuenta-toby 1.5 'Hoy lo cuento **yo**' '#2f7d4a'`; revisar hoja; alta con `insert_reel.py` (estética 23-12 BRILLO unas-estetica-ejemplo; veterinaria 26-12 MASCOTA veterinaria-ejemplo; textos en `textos/`).
