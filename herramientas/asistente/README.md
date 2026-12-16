# Asistente de IA para negocios (WhatsApp primero)

Función de Supabase `asistente` (proyecto `gimoqpusrdltlkrwsykr`, `verify_jwt` desactivado). Código: `index.ts`.

- Contesta con los datos reales del negocio (`public.negocios`, `servicios`, `dias_bloqueados`).
- Huecos y reservas con las mismas funciones que la web de citas: `huecos_libres` y `reservar_hueco`.
- Lo que no sabe no se lo inventa: marca la conversación con `pasar_a_humano` en `centro.asistente_chats`.
- Cerebro: Gemini gratis (secreto `GEMINI_API_KEY`). Busca sola los modelos «flash» disponibles y salta al siguiente si uno está saturado.

## Entradas
- Prueba web: `POST {negocio, contacto, mensaje}` (solo negocios con `config.demo` o `config.asistente.activo`). Página: `iando.xyz/demos/asistente/`.
- WhatsApp (Meta Cloud API): webhook en la misma URL. Secretos `WHATSAPP_TOKEN` y `WHATSAPP_VERIFY_TOKEN` (los mete Jesús). El negocio se identifica con `config.asistente.whatsapp_phone_id`.

## Configurar un negocio (en `negocios.config`)
```json
"asistente": { "activo": true, "nombre": "Peluquería Marta", "whatsapp_phone_id": "…", "info": "Aparcamiento en la plaza. Pago con tarjeta y Bizum." }
```
`info` es texto libre con lo que el asistente puede contar además de servicios, horario y cierres.
