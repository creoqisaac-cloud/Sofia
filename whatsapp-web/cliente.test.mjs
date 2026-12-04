import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { vincular, tiempoEscribiendo, rutaNavegador } from "./cliente.mjs";
import { eventoVinculado } from "../prueba/servidor/core.mjs";

test("prueba personal solo responde a comandos propios y evita el eco", async () => {
  const client = new EventEmitter();
  const peer = "528100000001";
  const self = peer + "@c.us";
  const otro = "528100000002@c.us";
  client.info = { wid: { user: peer, _serialized: self } };
  client.getNumberId = async n => ({ _serialized: n + "@c.us" });
  const data = new Map(), env = {}, enviados = [];
  const store = { get: async k => data.get(k), put: async (k,v) => data.set(k,v) };
  const emitir = (id, from, to, body) => client.emit("message_create", { fromMe: from === self, from, to, body, type: "chat", timestamp: Date.now()/1000, id: { _serialized: id } });
  client.sendMessage = async (to, text) => {
    enviados.push(to);
    emitir("out", self, to, text);
    return { id: { _serialized: "out" } };
  };
  env.WA_WEB = vincular(client, e => eventoVinculado(e, env, store), "", true);
  client.emit("ready");
  emitir("1", otro, self, "/sofia hola");
  emitir("2", self, otro, "/sofia hola");
  emitir("3", self, self, "nota normal");
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(enviados, []);
  emitir("4", self, self, "/sofia Hola");
  await new Promise(resolve => setImmediate(resolve));
  assert.ok(enviados.length);
  assert.ok(enviados.every(n => n === self));
  const conversaciones = [...data].filter(([k]) => k.startsWith("inbox:c:wa:"));
  const [claveConversacion, mensajes] = conversaciones[0];
  const indice = data.get("inbox:index");
  const idConversacion = claveConversacion.slice("inbox:c:".length);
  indice[idConversacion].venta = { paso: "asesor", desde: new Date().toISOString(), fallos: 2 };
  data.set("inbox:index", indice);
  emitir("5", self, self, "/sofia menú");
  await new Promise(resolve => setTimeout(resolve, 30));
  assert.ok(enviados.length >= 2, "un comando propio explícito debe reanudar una conversación pausada");
  assert.ok(data.get(claveConversacion).some(m => /¿Qué modelo traes en mente\?|¿Andas buscando sedán o camioneta\?|¿Cuál te late más\?/.test(m.text ?? "")));
  await assert.rejects(env.WA_WEB.enviar({ to: "528100000002", text: "prueba" }));
});

test("QR, mensaje privado, respuesta de Sofía, duplicado e intervención del asesor", async () => {
  const datos = new Map();
  const store = { get: async k => datos.get(k), put: async (k, v) => datos.set(k, v) };
  const client = new EventEmitter();
  const enviados = [];
  const env = {};
  const peer = "528100000001";
  const chat = peer + "@c.us";
  client.info = { wid: { user: "528100000002" } };
  client.getNumberId = async n => ({ _serialized: n + "@c.us" });
  client.getContactLidAndPhone = async () => [{ pn: chat }];
  client.sendMessage = async (a, texto) => {
    enviados.push({ a, texto });
    return { id: { _serialized: "respuesta-" + enviados.length } };
  };
  const receptor = vincular(client, e => eventoVinculado(e, env, store), peer);
  env.WA_WEB = receptor;
  client.emit("qr", "codigo-sintetico");
  assert.match(await receptor.pagina(), /data:image\/png/);
  client.emit("ready");
  assert.equal(receptor.estado().ok, true);
  assert.doesNotMatch(await receptor.pagina(), /data:image/);
  const m = { type: "chat", body: "Busco una CR-V", id: { _serialized: "cliente-1" }, timestamp: Math.floor(Date.now()/1000), from: "10@lid" };
  const emitir = async cambios => {
    client.emit("message_create", { ...m, ...cambios });
    await new Promise(resolve => setImmediate(resolve));
  };
  await emitir({ from: "123@g.us" });
  await emitir({ from: "528100009999@c.us" });
  assert.equal(enviados.length, 0);
  await emitir({});
  assert.ok(enviados.length > 0);
  assert.equal(enviados[0].a, chat);
  assert.ok(enviados[0].texto.length);
  const cantidad = enviados.length;
  await emitir({});
  await emitir({ fromMe: true, to: chat, body: "Yo lo atiendo", id: { _serialized: "asesor" } });
  await emitir({ id: { _serialized: "cliente-2" } });
  assert.equal(enviados.length, cantidad);
  client.emit("disconnected");
  assert.equal(receptor.estado().ok, false);
});

test("solo mi WhatsApp: responde a /sofia en chat propio, ignora notas y chats externos", async () => {
  const client = new EventEmitter();
  const eventos = [];
  const self = "528100000002";
  client.info = { wid: { user: self, _serialized: self + "@c.us" } };
  client.getNumberId = async n => ({ _serialized: n + "@c.us" });
  client.sendMessage = async () => ({ id: { _serialized: "respuesta-sintetica" } });
  const receptor = vincular(client, async e => { eventos.push(e); }, self, true);
  client.emit("ready");
  assert.equal(receptor.estado().modo, "solo-mi-whatsapp");
  const emitir = async (body, fromMe, to, from) => {
    client.emit("message_create", {
      type: "chat", body, fromMe, to, from,
      id: { _serialized: "m" + Math.random() }, timestamp: Math.floor(Date.now()/1000)
    });
    await new Promise(resolve => setImmediate(resolve));
  };
  await emitir("mi nota personal", true, self + "@c.us", self + "@c.us");
  await emitir("/sofia hola", false, self + "@c.us", "528100000003@c.us");
  await emitir("/sofia hola", true, "528100000003@c.us", self + "@c.us");
  assert.equal(eventos.length, 0);
  await emitir("/sofia hola", true, self + "@c.us", self + "@c.us");
  assert.equal(eventos.length, 1);
  const cambio = eventos[0].entry[0].changes[0];
  assert.equal(cambio.field, "messages");
  assert.equal(cambio.value.messages[0].pruebaLocal, true);
  assert.equal(cambio.value.messages[0].from, self);
  await assert.rejects(receptor.enviar({ to: "528100000003", text: "No debería salir" }), /Destinatario no habilitado/);
  await assert.doesNotReject(receptor.enviar({ to: self, text: "Sofía contesta" }));
});

test("Mario: pendientes prioriza fijados y responder N usa exactamente la lista mostrada", async () => {
  const client = new EventEmitter();
  const self = "5218111112222@c.us";
  const enviados = [];
  const ordenes = [];
  let sincronizaciones = 0;
  client.info = { wid: { user: "5218111112222", _serialized: self } };
  client.getContactLidAndPhone = async (lids) => lids.map((lid) => ({ lid, pn: self }));
  client.sendMessage = async (to, text) => { enviados.push({ to, text }); return { id: { _serialized: `salida-${enviados.length}` } }; };
  const operaciones = {
    async pendientes() {
      sincronizaciones++;
      return { chats: 2, mensajes: 9, pendientes: [
        { clave: "wa:528100000001", id: "528100000001", nombre: "Ana", ultimoMensaje: "Precio del Civic", fijado: true },
        { clave: "wa:528100000002", id: "528100000002", nombre: "Luis", ultimoMensaje: "¿Lo tienes disponible?" },
      ] };
    },
    async responderPendiente(clave) { ordenes.push(clave); },
  };
  const receptor = vincular(client, async () => {}, "", false, { operaciones });
  client.emit("ready");
  const comando = async (id, body) => {
    client.emit("message_create", { type: "chat", body, fromMe: true, from: self, to: self, id: { _serialized: id }, timestamp: Math.floor(Date.now() / 1000) });
    await new Promise(resolve => setTimeout(resolve, 15));
  };
  await comando("orden-1", "/sofia pendientes");
  assert.equal(sincronizaciones, 1);
  assert.equal(ordenes.length, 0, "listar pendientes nunca envía respuestas a clientes");
  assert.match(enviados.at(-1).text, /1\. .*Ana/);
  assert.match(enviados.at(-1).text, /📌 Ana/);
  assert.match(enviados.at(-1).text, /\/sofia responder 1/);
  await comando("orden-2", "/sofia responder 2");
  assert.equal(sincronizaciones, 1, "responder usa la lista exacta que Sofía mostró");
  assert.deepEqual(ordenes, ["wa:528100000002"]);
  assert.equal(enviados.filter(x => x.text.startsWith("Voy a responder un solo chat:")).length, 1);
  await comando("orden-3", "/sofia responder 1");
  assert.deepEqual(ordenes, ["wa:528100000002", "wa:528100000001"], "el chat fijado que apareció como 1 es el que se responde");
  await comando("orden-4", "/sofia responder todos");
  assert.deepEqual(ordenes.length, 2, "con la lista vacía, «todos» no responde a nadie");
  assert.match(enviados.at(-1).text, /Primero escribe \/sofia pendientes/);
  await comando("orden-5", "/sofia pendientes");
  await comando("orden-6", "/sofia responder 1,2");
  assert.deepEqual(ordenes.slice(2), ["wa:528100000001", "wa:528100000002"], "varios: solo los números elegidos de la lista mostrada");
  assert.match(enviados.at(-1).text, /respondió 2 de 2/);
  await comando("orden-7", "/sofia pendientes");
  await comando("orden-8", "/sofia responder todos");
  assert.equal(ordenes.length, 6, "todos = exactamente los de la lista mostrada");
  client.emit("message_create", { type: "chat", body: "sofia ayuda", fromMe: true, from: self, to: "5218111112222@lid", id: { _serialized: "orden-lid" }, timestamp: Math.floor(Date.now() / 1000) });
  await new Promise(resolve => setTimeout(resolve, 15));
  assert.match(enviados.at(-1).text, /Órdenes de Sofía/);
});

test("como persona: «escribiendo…» antes de contestar, y la cita le llega al asesor en su chat «Tú»", async () => {
  const datos = new Map();
  const store = { get: async k => datos.get(k), put: async (k, v) => datos.set(k, v) };
  const client = new EventEmitter();
  const self = "5218111112222"; // el WhatsApp de Mario (vinculado)
  const peer = "528100000001"; // el único número de prueba autorizado
  const pasos = [];
  client.info = { wid: { user: self, _serialized: self + "@c.us" } };
  client.getNumberId = async n => ({ _serialized: n + "@c.us" });
  client.getChatById = async id => ({
    sendStateTyping: async () => { pasos.push("escribiendo " + id); },
    clearState: async () => { pasos.push("listo " + id); },
  });
  client.sendMessage = async (a, texto) => { pasos.push({ a, texto, at: Date.now() }); return { id: { _serialized: "sofia-" + pasos.length } }; };
  const env = {};
  const receptor = vincular(client, e => eventoVinculado(e, env, store), peer, false, { pausa: () => 40 });
  env.WA_WEB = receptor;
  client.emit("ready");
  const inicio = Date.now();
  await receptor.enviar({ to: peer, text: "Claro, te hago una corrida" });
  assert.deepEqual(pasos.map(x => typeof x === "string" ? x : "mensaje " + x.a), ["escribiendo " + peer + "@c.us", "mensaje " + peer + "@c.us", "listo " + peer + "@c.us"]);
  assert.ok(pasos[1].at - inicio >= 35, "espera antes de mandar");
  await assert.rejects(receptor.enviar({ to: "528100009999", text: "x" }), /Destinatario no habilitado/); // un cliente real, en prueba
  pasos.length = 0;
  await receptor.enviar({ to: self, text: "aviso" }); // el chat «Tú» del asesor siempre se permite, sin pausa
  assert.deepEqual(pasos.map(x => x.a), [self + "@c.us"]);

  // Plática completa desde el número de prueba: al tener cita y nombre, Mario recibe el aviso en su chat «Tú».
  pasos.length = 0;
  let n = 0;
  const cliente = async body => {
    const antes = pasos.length;
    client.emit("message_create", { type: "chat", body, from: peer + "@c.us", id: { _serialized: "c" + (++n) }, timestamp: Math.floor(Date.now() / 1000) });
    // Espera la respuesta (no un tiempo fijo: en una computadora ocupada tarda más) y un poco más por el aviso a Mario.
    for (let i = 0; i < 100 && pasos.length === antes; i++) await new Promise(r => setTimeout(r, 30));
    await new Promise(r => setTimeout(r, 150));
  };
  await cliente("Hola, precio del Civic");
  await cliente("como 80 mil");
  await cliente("1");
  await cliente("Luis Treviño");
  const aSofia = pasos.filter(x => typeof x !== "string" && x.a === peer + "@c.us").map(x => x.texto);
  assert.match(aSofia.at(-1), /Al llegar a la agencia pregunta por tu asesor/);
  const aviso = pasos.filter(x => typeof x !== "string" && x.a === self + "@c.us");
  assert.equal(aviso.length, 1);
  assert.match(aviso[0].texto, /^📅 CITA · Luis Treviño · /);
  assert.match(aviso[0].texto, /Vehículo: Honda Civic\nCrédito · enganche \$80,000/);
});

test("tiempo escribiendo: de 1.2 a 8.4 segundos según el largo", () => {
  for (let i = 0; i < 50; i++) {
    const corto = tiempoEscribiendo("Va");
    const largo = tiempoEscribiendo("x".repeat(2000));
    assert.ok(corto >= 1200 && corto <= 2000, String(corto));
    assert.ok(largo >= 5600 && largo <= 8400, String(largo));
  }
});

test("navegador: si falta el de puppeteer, usa el Chrome o el Edge que ya tiene Windows", () => {
  const env = { PROGRAMFILES: "C:\\Program Files", "PROGRAMFILES(X86)": "C:\\Program Files (x86)", LOCALAPPDATA: "C:\\Users\\isaac\\AppData\\Local" };
  const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  assert.equal(rutaNavegador(env, p => p === edge, "win32"), edge);
  assert.equal(rutaNavegador(env, p => p === edge || p === chrome, "win32"), chrome);
  assert.equal(rutaNavegador({ ...env, CHROMIUM_PATH: "D:\\otro.exe" }, () => false, "win32"), "D:\\otro.exe");
  assert.equal(rutaNavegador(env, () => false, "win32"), undefined);
});


test("cliente nuevo con LID: si falla la primera consulta, usa el contacto y sí lo registra", async () => {
  const client = new EventEmitter();
  const self = "528100000003";
  client.info = { wid: { user: self, _serialized: self + "@c.us" } };
  client.getContactLidAndPhone = async (lids) => lids.map((lid) => ({ lid, pn: undefined }));
  client.getContactById = async () => ({ id: { server: "lid", _serialized: "77@lid" }, phoneNumber: "528100000777" });
  const eventos = [];
  vincular(client, async (e) => { eventos.push(e); }, "", false, { pausa: () => 0 });
  client.emit("ready");
  client.emit("message_create", { type: "chat", body: "Hola, ¿precio del City?", from: "77@lid", id: { _serialized: "lid-1" }, timestamp: Math.floor(Date.now() / 1000) });
  await new Promise((listo) => setTimeout(listo, 2000));
  assert.equal(eventos.length, 1);
  assert.equal(eventos[0].entry[0].changes[0].value.messages[0].from, "528100000777");
});

test("LID sin número: no se registra ni truena, solo deja aviso", async () => {
  const client = new EventEmitter();
  client.info = { wid: { user: "528100000004", _serialized: "528100000004@c.us" } };
  client.getContactLidAndPhone = async () => [];
  const eventos = [];
  vincular(client, async (e) => { eventos.push(e); }, "", false, { pausa: () => 0 });
  client.emit("ready");
  client.emit("message_create", { type: "chat", body: "Hola", from: "88@lid", id: { _serialized: "lid-2" }, timestamp: Math.floor(Date.now() / 1000) });
  await new Promise((listo) => setTimeout(listo, 2000));
  assert.equal(eventos.length, 0);
});

test("Mario: «sofia háblale a…» primero enseña a quién y qué; solo manda con «sofia sí»", async () => {
  const client = new EventEmitter();
  const self = "5218111112222@c.us";
  const enviados = [];
  let mandadas = 0;
  client.info = { wid: { user: "5218111112222", _serialized: self } };
  client.getContactLidAndPhone = async (lids) => lids.map((lid) => ({ lid, pn: self }));
  client.sendMessage = async (to, text) => { enviados.push({ to, text }); return { id: { _serialized: `salida-${enviados.length}` } }; };
  let pendiente = false;
  const operaciones = {
    async orden(texto) {
      pendiente = true;
      return { tipo: "mensaje", filtros: [`interesados en CR-V (${texto.length})`], destinatarios: [{ clave: "wa:5281", id: "5281", nombre: "Ana", motivo: "Honda CR-V 2027" }], recortados: 0, ejemplo: "¡Hola Ana! ¿Sigues interesada en la CR-V?", conFoto: false, avisoFoto: "" };
    },
    async mandarOrden() { if (!pendiente) throw new Error("No hay una orden por confirmar"); pendiente = false; mandadas++; return { ok: 1, total: 1, fallidos: [] }; },
    cancelarOrden() { const h = pendiente; pendiente = false; return h; },
  };
  vincular(client, async () => {}, "", false, { operaciones });
  client.emit("ready");
  const comando = async (id, body) => {
    client.emit("message_create", { type: "chat", body, fromMe: true, from: self, to: self, id: { _serialized: id }, timestamp: Math.floor(Date.now() / 1000) });
    await new Promise(resolve => setTimeout(resolve, 15));
  };
  await comando("libre-1", "Sofía, háblale a los interesados en CR-V");
  assert.equal(mandadas, 0, "la orden sola nunca manda");
  assert.match(enviados.at(-1).text, /📋 Entendí: escribirle a interesados en CR-V/);
  assert.match(enviados.at(-1).text, /• Ana \(CR-V 2027\)/);
  assert.match(enviados.at(-1).text, /sofia sí\* para mandar/);
  await comando("libre-2", "sofia no");
  assert.match(enviados.at(-1).text, /Cancelado: no mandé nada/);
  await comando("libre-3", "sofia sí");
  assert.equal(mandadas, 0);
  assert.match(enviados.at(-1).text, /No pude completar la orden: No hay una orden por confirmar/);
  await comando("libre-4", "sofia háblale a los de CR-V");
  await comando("libre-5", "sofia sí");
  assert.equal(mandadas, 1);
  assert.match(enviados.at(-1).text, /Listo: mandé 1 de 1\./);
});

test("nota de voz: con IA se vuelve texto y Sofía contesta; sin IA se queda para Mario", async () => {
  for (const conIA of [true, false]) {
    const datos = new Map();
    const store = { get: async k => datos.get(k), put: async (k, v) => datos.set(k, v) };
    const client = new EventEmitter();
    const enviados = [];
    const env = {};
    const chat = "528100000001@c.us";
    client.info = { wid: { user: "528100000002" } };
    client.getNumberId = async n => ({ _serialized: n + "@c.us" });
    client.getContactLidAndPhone = async () => [{ pn: chat }];
    client.sendMessage = async (a, texto) => { enviados.push({ a, texto }); return { id: { _serialized: "r" + enviados.length } }; };
    const operaciones = conIA ? { transcribir: async () => "Hola, ¿qué precio tiene el City?" } : {};
    env.WA_WEB = vincular(client, e => eventoVinculado(e, env, store), "528100000001", false, { operaciones });
    client.emit("ready");
    client.emit("message_create", { type: "ptt", body: "", from: chat, id: { _serialized: "voz-1" }, timestamp: Math.floor(Date.now() / 1000), downloadMedia: async () => ({ data: "AAAA", mimetype: "audio/ogg" }) });
    await new Promise(resolve => setTimeout(resolve, 50));
    if (conIA) {
      assert.ok(enviados.length > 0, "con IA debe contestar el audio");
      const conv = [...datos].find(([k]) => k.startsWith("inbox:c:wa:"))?.[1] ?? [];
      assert.ok(conv.some(m => /^🎤 Hola/.test(m.text ?? "")));
    } else {
      assert.equal(enviados.length, 0, "sin IA el audio no se contesta");
    }
  }
});

test("etiquetas: mes, modelo y «No leído» sin quitar las que ya tenía; avisa cuáles faltan", async () => {
  const client = new EventEmitter();
  client.info = { wid: { user: "528100000002" } };
  client.getNumberId = async n => ({ _serialized: n + "@c.us" });
  client.getContactLidAndPhone = async () => [];
  const etiquetasDe = { "528111111111@c.us": ["9"], "528122222222@c.us": [] };
  const chat = (id, unreadCount) => ({ id: { _serialized: id }, isGroup: false, unreadCount,
    getLabels: async () => etiquetasDe[id].map((x) => ({ id: x })), changeLabels: async (ids) => { etiquetasDe[id] = ids.map(String); } });
  client.getChats = async () => [chat("528111111111@c.us", 0), chat("528122222222@c.us", 3)];
  client.getLabels = async () => [{ id: "1", name: "Nov" }, { id: "2", name: "CRV" }, { id: "3", name: "Sin leer" }, { id: "9", name: "Pagado" }];
  client.pupPage = { evaluate: async () => false };
  const wa = vincular(client, () => {}, "");
  client.emit("ready");
  const r = await wa.etiquetarTodo({ plan: [{ to: "528111111111", etiquetas: ["Noviembre", "CR-V", "Caliente"] }, { to: "528122222222", etiquetas: ["Noviembre"] }],
    alias: { noviembre: ["nov"], "cr v": ["crv"], "no leido": ["sin leer"] } });
  assert.deepEqual(etiquetasDe["528111111111@c.us"].sort(), ["1", "2", "9"]); // «Pagado» se conserva
  assert.deepEqual(etiquetasDe["528122222222@c.us"].sort(), ["1", "3"]);
  assert.deepEqual(r.faltan, ["Caliente"]);
  assert.equal(r.etiquetados, 2);
});

// ── Leer todo el historial (datos inventados) ──
function whatsappConHistorial() {
  const client = new EventEmitter();
  const ahora = Math.floor(Date.now() / 1000);
  const self = "5218111112222";
  client.info = { wid: { user: self, _serialized: self + "@c.us" } };
  client.getContactLidAndPhone = async ([lid]) => (lid === "777@lid" ? [{ lid, pn: "528177777777@c.us" }] : []);
  const enviados = [];
  client.sendMessage = async (to, text) => { enviados.push({ to, text }); return { id: { _serialized: "x" } }; };
  const pedidos = [];
  const msg = (id, fromMe, type, body, t, extra = {}) => ({ id: { _serialized: id }, fromMe, type, body, timestamp: t, ...extra });
  const chat = (id, timestamp, mensajes, contacto = {}, extra = {}) => ({ id: { _serialized: id }, isGroup: false, timestamp, name: extra.name ?? "", ...extra,
    fetchMessages: async ({ limit }) => { pedidos.push({ id, limit }); return mensajes.slice(-limit); }, getContact: async () => contacto });
  const viejo = ahora - 400 * 24 * 3600; // hace más de un año
  const chats = {
    ana: chat("528111111111@c.us", viejo, [
      msg("a1", false, "chat", "Precio de la CR-V", viejo - 60),
      msg("a2", true, "chat", "¡Promo de fin de año en toda la línea!", viejo - 50, { broadcast: true }),
      msg("a3", false, "e2e_notification", "", viejo - 40),
      msg("a4", false, "location", "/9j/4AAQSkZJRgABAQ…", viejo - 30),
      msg("a5", false, "image", "¿La tienen en gris?", viejo),
    ], { name: "", pushname: "" }, { name: "Ana" }),
    beto: chat("528122222222@c.us", ahora - 100, [msg("b1", false, "chat", "Info del HR-V", ahora - 100)], { name: "Beto CRV", pushname: "Beto B" }),
    propio: chat(self + "@c.us", ahora - 200, [msg("p1", true, "chat", "nota para mí", ahora - 200)]),
    sinNumero: chat("999@lid", ahora - 300, [msg("s1", false, "chat", "hola", ahora - 300)]),
    carla: chat("777@lid", ahora - 400, [msg("c1", false, "chat", "¿Manejan crédito?", ahora - 400)], { pushname: "Carla" }),
    grupo: chat("123-456@g.us", ahora - 50, [], {}, { isGroup: true }),
  };
  client.getChats = async () => Object.values(chats);
  return { client, chats, msg, pedidos, enviados, ahora };
}

test("leer historial: por tandas, los más nuevos primero; sin el chat «Tú» ni LID sin número; después solo lo que cambió", async () => {
  const { client, chats, msg, pedidos, enviados, ahora } = whatsappConHistorial();
  const wa = vincular(client, () => {}, "");
  client.emit("ready");
  const r1 = await wa.leerHistorial({ lote: 2 });
  assert.deepEqual(r1.chats.map((c) => c.id), ["528122222222"]); // Beto (el más nuevo); el chat «Tú» se salta
  assert.equal(r1.chats[0].nombre, "Beto CRV");
  assert.deepEqual({ total: r1.total, hechos: r1.hechos, faltan: r1.faltan }, { total: 5, hechos: 2, faltan: 3 });
  const r2 = await wa.leerHistorial({ cursor: r1.cursor, lote: 2 });
  assert.deepEqual(r2.chats.map((c) => c.id), ["528177777777"]); // el LID de Carla con su número; el que no tiene número se salta
  const r3 = await wa.leerHistorial({ cursor: r2.cursor, lote: 2 });
  assert.equal(r3.faltan, 0);
  assert.equal(r3.cursor.cola, null);
  const ana = r3.chats[0];
  assert.equal(ana.nombre, "Ana");
  assert.deepEqual(ana.mensajes.map((m) => [m.id, m.dir, m.type, m.text]), [
    ["a1", "in", "text", "Precio de la CR-V"],
    ["a2", "out", "text", "¡Promo de fin de año en toda la línea!"],
    ["a4", "in", "location", ""], // sin la miniatura
    ["a5", "in", "image", "¿La tienen en gris?"],
  ]);
  assert.equal(ana.mensajes[1].broadcast, true); // lista de difusión: Sofía no la toma como plática
  assert.deepEqual(pedidos.map((p) => p.limit), [300, 300, 60]); // de lo de hace más de un año basta un poco
  // Llega un mensaje nuevo de Ana: la siguiente pasada solo la lee a ella.
  chats.ana.timestamp = ahora - 10;
  const nuevos = [msg("a6", false, "chat", "¿Siguen con el bono?", ahora - 10)];
  chats.ana.fetchMessages = async () => nuevos;
  const r4 = await wa.leerHistorial({ cursor: r3.cursor, lote: 25 });
  assert.equal(r4.total, 1);
  assert.deepEqual(r4.chats.map((c) => c.mensajes.map((m) => m.id)), [["a6"]]);
  assert.deepEqual(enviados, []); // leer nunca le escribe a nadie
});

test("leer historial: si WhatsApp Web ya usa mucha memoria, para la tanda y sigue la próxima vez", async () => {
  const { client } = whatsappConHistorial();
  client.pupPage = { metrics: async () => ({ JSHeapUsedSize: 2e9 }) };
  const wa = vincular(client, () => {}, "");
  client.emit("ready");
  const r = await wa.leerHistorial({ lote: 25 });
  assert.equal(r.revisados, 1); // siempre avanza al menos uno
  assert.equal(r.pesado, true);
  assert.equal(r.faltan, 4);
});

test("etiquetas por chat y contactos guardados: un cliente con WhatsApp Business sigue siendo cliente", async () => {
  const { client, chats } = whatsappConHistorial();
  client.getLabels = async () => [{ id: "1", name: "Caliente" }, { id: "2", name: "CR-V" }];
  client.getChatsByLabelId = async (id) => (id === "1" ? [chats.beto, chats.carla] : [chats.beto, chats.grupo]);
  client.getContacts = async () => [
    { id: { _serialized: "528122222222@c.us" }, isMyContact: true, name: "Beto CRV oct", pushname: "Beto" },
    { id: { _serialized: "528133333333@c.us" }, isMyContact: false, pushname: "Banco Ejemplo", isEnterprise: true },
    { id: { _serialized: "528144444444@c.us" }, isMyContact: false, pushname: "Taquería", isBusiness: true },
    { id: { _serialized: "555@lid" }, isMyContact: true, name: "Sin número" },
  ];
  const wa = vincular(client, () => {}, "");
  client.emit("ready");
  assert.deepEqual(await wa.etiquetasPorChat(), { "528122222222": ["Caliente", "CR-V"], "528177777777": ["Caliente"] });
  assert.deepEqual(await wa.contactosGuardados(), {
    "528122222222": { guardado: "Beto CRV oct", push: "Beto", negocio: false },
    "528133333333": { guardado: "", push: "Banco Ejemplo", negocio: true },
  });
});

test("Sofía lee todo el WhatsApp: guarda chats, etiquetas y contactos sin crear prospectos ni contestar", async () => {
  const { leerWhatsApp, estadoLectura } = await import("../prueba/servidor/lectura.mjs");
  const { client, chats, enviados } = whatsappConHistorial();
  client.getLabels = async () => [{ id: "1", name: "Caliente" }];
  client.getChatsByLabelId = async () => [chats.beto];
  client.getContacts = async () => [{ id: { _serialized: "528122222222@c.us" }, isMyContact: true, name: "Beto CRV oct", pushname: "Beto" }];
  const datos = new Map();
  const store = { get: async (k) => datos.get(k) ?? null, put: async (k, v) => { datos.set(k, JSON.parse(JSON.stringify(v))); } };
  const env = { SIN_ESPERA: "1", WA_WEB: vincular(client, () => {}, "") };
  client.emit("ready");
  const e = await leerWhatsApp(env, store, {}, { lote: 2 });
  assert.deepEqual(Object.keys(datos.get("inbox:index")).sort(), ["wa:528111111111", "wa:528122222222", "wa:528177777777"]);
  assert.equal(datos.get("leads:index"), undefined); // leer no crea prospectos
  assert.deepEqual(datos.get("wa:etiquetas"), { "528122222222": ["Caliente"] });
  assert.equal(datos.get("wa:contactos")["528122222222"].guardado, "Beto CRV oct");
  assert.equal(datos.get("lectura:cursor").cola, null);
  assert.deepEqual({ hechos: e.hechos, total: e.total, chats: e.chats }, { hechos: 5, total: 5, chats: 3 });
  assert.equal((await estadoLectura(store)).clientes, 3);
  assert.deepEqual(enviados, []);
});
