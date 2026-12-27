// Este juego es ficción: se quitan los rótulos y los negocios de verdad del plano antes de levantar el pueblo.
NEGOCIOS.length = 0;
for (const q of FACHADAS) q.v = q.v.filter(v => v.t != 'r');
