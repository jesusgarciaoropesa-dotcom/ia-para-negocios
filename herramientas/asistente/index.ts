// asistente · iando (16-12-2026)
// Asistente de IA para negocios: contesta con los datos reales del negocio (servicios, horario, cierres),
// mira huecos libres y reserva en el mismo calendario que la web de citas (huecos_libres / reservar_hueco).
// Si no sabe algo, no se lo inventa: lo pasa al dueño (pasar_a_humano en centro.asistente_chats).
// Cerebro: Gemini (secreto GEMINI_API_KEY, cuenta gratuita).
//
// Entradas:
//  · POST {negocio, contacto, mensaje}            → prueba web (página iando.xyz/demos/asistente). Solo negocios demo
//                                                    o con config.asistente.activo = true. Devuelve {ok, respuesta}.
//  · GET  ?hub.mode=subscribe&hub.verify_token=… → verificación del webhook de WhatsApp (secreto WHATSAPP_VERIFY_TOKEN).
//  · POST de Meta (object = whatsapp_business_account) → mensaje de WhatsApp. El negocio se busca por
//    config.asistente.whatsapp_phone_id; la respuesta se manda con el secreto WHATSAPP_TOKEN.
import postgres from "npm:postgres@3.4.5";

const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 1 });
const KEY = (Deno.env.get("GEMINI_API_KEY") ?? "").trim();
const WA_TOKEN = (Deno.env.get("WHATSAPP_TOKEN") ?? "").trim();
const WA_VERIFY = (Deno.env.get("WHATSAPP_VERIFY_TOKEN") ?? "").trim();
const MODELOS = ["gemini-flash-lite-latest", "gemini-flash-latest"];
const MAX_MENSAJES_PRUEBA = 40;   // por conversación de prueba web
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

// ---------- fechas en hora de Madrid ----------
function hoyMadrid() {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
    .formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)!.value;
  return { fecha: `${g("year")}-${g("month")}-${g("day")}`, hora: `${g("hour")}:${g("minute")}` };
}
const sumaDias = (iso: string, n: number) => { const d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const diaSemana = (iso: string) => DIAS[new Date(iso + "T12:00:00Z").getUTCDay()];
const bonita = (iso: string) => { const [y, m, d] = iso.split("-"); return `${diaSemana(iso)} ${Number(d)}/${Number(m)}/${y}`; };

// ---------- datos del negocio ----------
async function cargarNegocio(id: string) {
  const [n] = await sql`select id, nombre, tipo, config from public.negocios where id = ${id}`;
  if (!n) return null;
  const servicios = await sql`select id, nombre, duracion_minutos, precio_desde from public.servicios where negocio_id = ${id} order by nombre`;
  const hoy = hoyMadrid().fecha;
  const cierres = await sql`select fecha, hora_inicio, hora_fin, motivo from public.dias_bloqueados
                            where negocio_id = ${id} and fecha between ${hoy} and ${sumaDias(hoy, 60)} order by fecha`;
  return { ...n, servicios, cierres };
}

function horarioTexto(h: any) {
  if (!h) return "No hay horario configurado.";
  const orden = [1, 2, 3, 4, 5, 6, 7], nombres: Record<number, string> = { 1: "Lunes", 2: "Martes", 3: "Miércoles", 4: "Jueves", 5: "Viernes", 6: "Sábado", 7: "Domingo" };
  return orden.map((d) => {
    const t = h[String(d)];
    return `- ${nombres[d]}: ${Array.isArray(t) && t.length ? t.map((x: string[]) => `${x[0]}–${x[1]}`).join(" y ") : "cerrado"}`;
  }).join("\n");
}

function instrucciones(n: any, canal: string) {
  const cfg = n.config ?? {}, a = cfg.asistente ?? {};
  const nombre = a.nombre ?? cfg.tema?.nombre ?? n.nombre;
  const { fecha, hora } = hoyMadrid();
  const proximos = Array.from({ length: 21 }, (_, i) => { const f = sumaDias(fecha, i); return `${f} = ${diaSemana(f)}`; }).join(", ");
  const servicios = n.servicios.map((s: any) => `- ${s.nombre} (${s.duracion_minutos} min${s.precio_desde ? `, desde ${s.precio_desde} €` : ""})`).join("\n");
  const cierres = n.cierres.length ? n.cierres.map((c: any) => {
    const f = new Date(c.fecha).toISOString().slice(0, 10);
    return `- ${bonita(f)}${c.hora_inicio ? ` de ${String(c.hora_inicio).slice(0, 5)} a ${String(c.hora_fin).slice(0, 5)}` : " (todo el día)"}${c.motivo ? `: ${c.motivo}` : ""}`;
  }).join("\n") : "- Ninguno en los próximos 60 días.";
  return `Eres el asistente de «${nombre}» (${n.tipo}), un negocio en España. Atiendes a sus clientes por ${canal === "whatsapp" ? "WhatsApp" : "chat"}.

HOY es ${bonita(fecha)} y son las ${hora} (hora de Madrid). Próximos días: ${proximos}.

SERVICIOS:
${servicios}

HORARIO:
${horarioTexto(cfg.horario)}

DÍAS DE CIERRE:
${cierres}
${a.info ? `\nMÁS INFORMACIÓN DEL NEGOCIO:\n${a.info}\n` : ""}
CÓMO TRABAJAS:
- Español de España, tuteando, frases cortas y amables, como un mensaje de WhatsApp. Como mucho 1 emoji.
- Escribe texto normal: sin negritas, sin asteriscos ni almohadillas. Si das varias horas, ponlas en una línea separadas por comas.
- Solo usas la información de arriba y lo que te devuelvan las herramientas. Si te preguntan algo que no está (precios exactos, aparcamiento, productos, una duda médica…), NO te lo inventes: di que se lo consultas al equipo y llama a pasar_al_dueno.
- Los precios son «desde»: dilo así, el precio final lo confirma el negocio.
- Para dar huecos, llama SIEMPRE a ver_huecos con el servicio y la fecha (formato AAAA-MM-DD). Ofrece 3 o 4 horas como mucho, no la lista entera. Si no hay huecos ese día, mira el siguiente día abierto.
- Para reservar necesitas: servicio, día, hora${canal === "whatsapp" ? " y el nombre de la persona (el teléfono ya lo tienes)" : ", nombre y un teléfono móvil español"}. Antes de reservar, repite el resumen y pide que lo confirme. Solo cuando diga que sí, llama a reservar.
- Si la reserva sale bien, confirma día, hora y servicio. Si falla, explica el motivo y ofrece otra hora.
- Si la persona quiere hablar con alguien, se queja, o es algo delicado, llama a pasar_al_dueno y dile que le escribirán en cuanto puedan.
- Nunca digas que eres una persona. Si te preguntan, eres el asistente automático del negocio.`;
}

const HERRAMIENTAS = [{ functionDeclarations: [
  { name: "ver_huecos", description: "Horas libres para un servicio en un día concreto.",
    parameters: { type: "OBJECT", properties: { servicio: { type: "STRING", description: "Nombre del servicio, tal como aparece en la lista" }, fecha: { type: "STRING", description: "AAAA-MM-DD" } }, required: ["servicio", "fecha"] } },
  { name: "reservar", description: "Crea la cita cuando la persona ya ha confirmado el resumen.",
    parameters: { type: "OBJECT", properties: { servicio: { type: "STRING" }, fecha: { type: "STRING", description: "AAAA-MM-DD" }, hora: { type: "STRING", description: "HH:MM" },
      nombre: { type: "STRING" }, telefono: { type: "STRING", description: "Móvil español" } }, required: ["servicio", "fecha", "hora", "nombre"] } },
  { name: "pasar_al_dueno", description: "Avisa al dueño para que conteste él (duda que no sabes, queja, o la persona quiere hablar con alguien).",
    parameters: { type: "OBJECT", properties: { motivo: { type: "STRING" } }, required: ["motivo"] } },
] }];

function buscarServicio(n: any, nombre: string) {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  const q = norm(nombre ?? "");
  return n.servicios.find((s: any) => norm(s.nombre) === q) ?? n.servicios.find((s: any) => norm(s.nombre).includes(q) || q.includes(norm(s.nombre)));
}

async function ejecutar(nombre: string, args: any, ctx: { n: any; chat: any; canal: string; contacto: string }) {
  const { n } = ctx;
  if (nombre === "ver_huecos") {
    const s = buscarServicio(n, args.servicio);
    if (!s) return { error: "No existe ese servicio", servicios: n.servicios.map((x: any) => x.nombre) };
    const fecha = String(args.fecha ?? "").slice(0, 10);
    const filas = await sql`select to_char(h, 'HH24:MI') h from public.huecos_libres(${n.id}::uuid, ${s.id}::uuid, ${fecha}::date) h`;
    return { servicio: s.nombre, fecha, dia: diaSemana(fecha), huecos: filas.map((f: any) => f.h) };
  }
  if (nombre === "reservar") {
    const s = buscarServicio(n, args.servicio);
    if (!s) return { ok: false, error: "No existe ese servicio" };
    const tel = ctx.canal === "whatsapp" ? ctx.contacto : String(args.telefono ?? "");
    const [r] = await sql`select public.reservar_hueco(${n.id}::uuid, ${String(args.nombre ?? "").slice(0, 120)}, ${tel}, ${null},
                          ${s.id}::uuid, ${String(args.fecha).slice(0, 10)}::date, ${String(args.hora).slice(0, 5)}::time,
                          ${`Reservada por el asistente (${ctx.canal})`}) as r`;
    return r.r;
  }
  if (nombre === "pasar_al_dueno") {
    await sql`update centro.asistente_chats set pasar_a_humano = true, motivo_humano = ${String(args.motivo ?? "").slice(0, 300)}, actualizado = now() where id = ${ctx.chat.id}`;
    return { ok: true, nota: "El dueño ya está avisado" };
  }
  return { error: "Herramienta desconocida" };
}

// Google retira modelos cada pocos meses: se pregunta qué modelos «flash» de texto hay ahora y se usan esos primero.
let modelosVivos: string[] | null = null;
let preferido = "";   // el último modelo que respondió bien se prueba primero
async function modelos() {
  if (modelosVivos) return modelosVivos;
  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": KEY } });
    const j = await r.json();
    const lista = (j.models ?? [])
      .filter((m: any) => (m.supportedGenerationMethods ?? []).includes("generateContent"))
      .map((m: any) => String(m.name).replace("models/", ""))
      .filter((n: string) => /^gemini-[\d.]+-flash(-lite)?$|^gemini-flash(-lite)?-latest$/.test(n))
      .sort((a: string, b: string) => (a.includes("lite") ? 1 : 0) - (b.includes("lite") ? 1 : 0) || b.localeCompare(a, "en", { numeric: true }));
    // Los «lite» contestan en 1-2 s y en la cuenta gratuita se saturan menos; los grandes, de reserva.
    const lite = lista.filter((x: string) => x.includes("lite"));
    modelosVivos = [...new Set([...lite, "gemini-flash-latest", ...lista])].filter((x) => lista.includes(x));
    if (!modelosVivos.length) modelosVivos = MODELOS;
  } catch { modelosVivos = MODELOS; }
  console.log("modelos", modelosVivos.join(","));
  return modelosVivos;
}

async function gemini(cuerpo: any) {
  // Si un modelo está saturado (503) o tarda, se prueba el siguiente; en total, como mucho ~40 s.
  let ultimo = "";
  const inicio = Date.now();
  const lista = await modelos();
  const orden = [...lista.filter((m) => m === preferido), ...lista.filter((m) => m !== preferido)];
  // Dos vueltas: un 503 «mucha demanda» suele pasarse en un par de segundos.
  for (const [i, m] of [...orden, ...orden].entries()) {
    const resta = 40000 - (Date.now() - inicio);
    if (resta < 3000) break;
    if (i === orden.length) await new Promise((ok) => setTimeout(ok, 1500));
    const t0 = Date.now();
    let r: Response, j: any;
    // Pensar poco: para contestar a una clienta basta y responde mucho más rápido.
    const pensar = m.startsWith("gemini-2.5") ? { thinkingBudget: 0 } : { thinkingLevel: "low" };
    const llamar = (cfgExtra: any) => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
      body: JSON.stringify({ ...cuerpo, generationConfig: { ...cuerpo.generationConfig, ...cfgExtra } }), signal: AbortSignal.timeout(Math.min(m.includes("lite") ? 8000 : 12000, resta)) });
    try {
      r = await llamar({ thinkingConfig: pensar });
      if (r.status === 400) { await r.body?.cancel(); r = await llamar({}); }
      j = await r.json();
    } catch (e) { ultimo = `${m}: ${(e as Error).name} tras ${Date.now() - t0} ms`; console.error("gemini", ultimo); continue; }
    console.log("gemini", m, r.status, Date.now() - t0, "ms");
    if (r.ok && j?.candidates?.[0]?.content) { preferido = m; return j.candidates[0].content; }
    ultimo = `${m}: ${j?.error?.status ?? r.status} ${j?.error?.message ?? JSON.stringify(j?.candidates?.[0] ?? j).slice(0, 200)}`.slice(0, 300);
    console.error("gemini", ultimo);
  }
  throw new Error(ultimo);
}

async function responder(negocioId: string, canal: string, contacto: string, texto: string) {
  const n = await cargarNegocio(negocioId);
  if (!n) return { ok: false, error: "Negocio no encontrado" };
  const [chat] = await sql`insert into centro.asistente_chats (negocio_id, canal, contacto) values (${negocioId}, ${canal}, ${contacto})
                           on conflict (negocio_id, canal, contacto) do update set actualizado = now() returning *`;
  const historial: any[] = chat.mensajes ?? [];
  if (canal === "web" && historial.length >= MAX_MENSAJES_PRUEBA) return { ok: true, respuesta: "Esta prueba ha llegado al máximo de mensajes. Recarga la página para empezar otra." };
  const contents: any[] = historial.slice(-20).map((m: any) => ({ role: m.rol, parts: [{ text: m.texto }] }));
  contents.push({ role: "user", parts: [{ text: texto.slice(0, 1000) }] });
  const cuerpo = { systemInstruction: { parts: [{ text: instrucciones(n, canal) }] }, contents, tools: HERRAMIENTAS, generationConfig: { temperature: 0.3, maxOutputTokens: 4096 } };
  let respuesta = "";
  for (let vuelta = 0; vuelta < 6; vuelta++) {
    const c = await gemini(cuerpo);
    const llamadas = (c.parts ?? []).filter((p: any) => p.functionCall);
    if (!llamadas.length) { respuesta = (c.parts ?? []).map((p: any) => p.text ?? "").join("").trim(); break; }
    contents.push(c);
    const resultados = [];
    for (const l of llamadas) {
      let res: any;
      try { res = await ejecutar(l.functionCall.name, l.functionCall.args ?? {}, { n, chat, canal, contacto }); }
      catch (e) { res = { error: String((e as Error).message).slice(0, 200) }; }
      resultados.push({ functionResponse: { name: l.functionCall.name, response: { resultado: res } } });
    }
    contents.push({ role: "user", parts: resultados });
  }
  if (!respuesta) respuesta = "Perdona, ahora mismo no puedo contestarte bien. Se lo paso al equipo y te escriben en cuanto puedan.";
  const nuevos = [...historial, { rol: "user", texto: texto.slice(0, 1000), en: new Date().toISOString() }, { rol: "model", texto: respuesta, en: new Date().toISOString() }];
  await sql`update centro.asistente_chats set mensajes = ${sql.json(nuevos.slice(-60))}, actualizado = now() where id = ${chat.id}`;
  return { ok: true, respuesta };
}

// ---------- WhatsApp ----------
async function enviarWhatsApp(phoneId: string, para: string, texto: string) {
  const r = await fetch(`https://graph.facebook.com/v24.0/${phoneId}/messages`, {
    method: "POST", headers: { Authorization: `Bearer ${WA_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to: para, type: "text", text: { body: texto } }) });
  if (!r.ok) console.error("WhatsApp", r.status, (await r.text()).slice(0, 300)); else await r.body?.cancel();
}

async function mensajeWhatsApp(b: any) {
  for (const e of b.entry ?? []) for (const ch of e.changes ?? []) {
    const v = ch.value ?? {}; const phoneId = v.metadata?.phone_number_id;
    for (const m of v.messages ?? []) {
      if (!phoneId) continue;
      const [n] = await sql`select id from public.negocios where config->'asistente'->>'whatsapp_phone_id' = ${phoneId} limit 1`;
      if (!n) { console.error("Ningún negocio con ese número", phoneId); continue; }
      const texto = m.type === "text" ? m.text?.body : null;
      if (!texto) { await enviarWhatsApp(phoneId, m.from, "Por ahora solo puedo leer mensajes de texto. ¿Me lo escribes?"); continue; }
      const r = await responder(n.id, "whatsapp", m.from, texto);
      if (r.respuesta) await enviarWhatsApp(phoneId, m.from, r.respuesta);
    }
  }
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method === "GET") {
    if (url.searchParams.get("hub.mode") === "subscribe" && WA_VERIFY && url.searchParams.get("hub.verify_token") === WA_VERIFY)
      return new Response(url.searchParams.get("hub.challenge") ?? "", { status: 200 });
    return new Response("asistente iando", { status: 200 });
  }
  if (!KEY) return Response.json({ ok: false, error: "Falta GEMINI_API_KEY" }, { status: 500, headers: CORS });
  const b = await req.json().catch(() => ({}));
  if (b.object === "whatsapp_business_account") {
    // @ts-ignore EdgeRuntime existe en Supabase: se contesta a Meta al momento y se trabaja después
    EdgeRuntime.waitUntil(mensajeWhatsApp(b).catch((e) => console.error(e)));
    return new Response("ok", { status: 200 });
  }
  // Prueba web
  const negocio = String(b.negocio ?? ""), contacto = String(b.contacto ?? "").slice(0, 64), mensaje = String(b.mensaje ?? "").trim();
  if (!negocio || !contacto || !mensaje) return Response.json({ ok: false, error: "Faltan datos" }, { status: 400, headers: CORS });
  const [n] = await sql`select id from public.negocios where (id::text = ${negocio} or config->>'slug' = ${negocio})
                        and (coalesce((config->>'demo')::boolean, false) or coalesce((config->'asistente'->>'activo')::boolean, false)) limit 1`;
  if (!n) return Response.json({ ok: false, error: "Negocio no disponible" }, { status: 404, headers: CORS });
  try { return Response.json(await responder(n.id, "web", contacto, mensaje), { headers: CORS }); }
  catch (e) { console.error(e); return Response.json({ ok: false, error: "No he podido contestar ahora. Prueba otra vez en un momento." }, { status: 500, headers: CORS }); }
});
