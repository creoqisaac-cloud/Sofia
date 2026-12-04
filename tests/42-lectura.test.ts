/**
 * Leer TODO el WhatsApp sin IA y sin contestarle a nadie: importar historial sin desordenar ni duplicar lo que llegó en
 * vivo, unir 52/521, no crear prospectos, etiquetas que suman, y la caché de fichas. WhatsApp simulado; datos inventados.
 */
import { describe, expect, it } from "vitest";
// @ts-expect-error módulo JS sin tipos
import { handle, eventoVinculado } from "../prueba/servidor/core.mjs";
// @ts-expect-error módulo JS sin tipos
import { importarHistorial, chatsDeEventos, consultar, variantes } from "../prueba/servidor/lectura.mjs";
// @ts-expect-error módulo JS sin tipos
import { entenderConsulta } from "../prueba/js/consulta.js";

const MARIO = "5218110000000";
const AHORA = new Date("2026-11-30T17:00:00Z");
const memStore = () => {
  const m = new Map<string, string>();
  const lecturas: string[] = [];
  return {
    lecturas,
    async get(k: string) { lecturas.push(k); return m.has(k) ? JSON.parse(m.get(k)!) : null; },
    async put(k: string, v: unknown) { m.set(k, JSON.stringify(v)); },
  };
};
const post = (ruta: string, body: object) => new Request(`http://x${ruta}`, { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify({ token: "clave", ...body }) });
const api = async (env: object, store: object, ruta: string, body: object) => (await handle(post(ruta, body), env, store, { ahora: AHORA.toISOString() })).json();
const rango = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

describe("fase 0 · el historial no desordena lo vivo", () => {
  it("vivo m38–m40 y luego historial m1–m40: en orden, sin duplicados, con su primer mensaje", async () => {
    const store = memStore();
    await store.put("agente:config", { activo: false, marca: "Honda", asesor: "Mario Abarca", perfil: 5 });
    const CLIENTE = "5218123456789";
    const base = Date.parse("2026-11-01T17:00:00Z");
    const ts = (i: number) => String(Math.floor((base + i * 3600e3) / 1000));
    const cuerpo = (a: number, b: number) => ({ object: "whatsapp_business_account", entry: [{ changes: rango(a, b).map((i) => (i % 2
      ? { field: "messages", value: { contacts: [{ wa_id: CLIENTE, profile: { name: "Cliente Historial" } }], messages: [{ id: `m${i}`, from: CLIENTE, type: "text", timestamp: ts(i), text: { body: `mensaje ${i}` } }] } }
      : { field: "smb_message_echoes", value: { message_echoes: [{ id: `m${i}`, to: CLIENTE, type: "text", timestamp: ts(i), text: { body: `respuesta ${i}` } }] } })) }] });
    const enviados: unknown[] = [];
    const env = { SOFIA_TOKEN: "clave", WA_WEB: { estado: () => ({ ok: true, phone: MARIO }), enviar: async (b: unknown) => { enviados.push(b); return "x"; }, sincronizarPendientes: async () => ({ body: cuerpo(1, 40), chats: 1, mensajes: 40 }) } };
    await eventoVinculado(cuerpo(38, 40), env, store);
    const r = await api(env, store, "/api/buzon/sincronizar", { todos: true });
    expect(r.ok).toBe(true);
    const lista = await store.get(`inbox:c:wa:${CLIENTE}`);
    expect(lista.map((m: { id: string }) => m.id)).toEqual(rango(1, 40).map((i) => `m${i}`));
    const c = (await store.get("inbox:index"))[`wa:${CLIENTE}`];
    expect(c).toMatchObject({ lastAt: new Date(base + 40 * 3600e3).toISOString(), lastText: "respuesta 40", lastDir: "out", count: 40, primerAt: new Date(base + 3600e3).toISOString() });
    expect(c.lastInAt).toBe(new Date(base + 39 * 3600e3).toISOString());
    expect(enviados).toHaveLength(0);
  });
});

describe("lectura · importar historial", () => {
  it("une 52/521, no duplica, ordena, deja los 500 más nuevos y no crea prospectos", async () => {
    const store = memStore();
    await store.put("inbox:index", { "wa:5218112345678": { channel: "wa", id: "5218112345678", name: "", lastAt: "2026-11-20T17:00:00Z", lastText: "vivo", lastDir: "in", count: 1 } });
    await store.put("inbox:c:wa:5218112345678", [{ id: "vivo", dir: "in", type: "text", text: "vivo", at: "2026-11-20T17:00:00Z" }]);
    const viejos = rango(1, 520).map((i) => ({ id: `h${i}`, dir: i % 3 ? "in" : "out", text: `h ${i}`, at: new Date(Date.parse("2025-01-01T00:00:00Z") + i * 3600e3).toISOString() }));
    const r = await importarHistorial(store, [
      { id: "528112345678", nombre: "Rosa Historial", mensajes: [{ id: "vivo", dir: "in", text: "vivo", at: "2026-11-20T17:00:00Z" }, { id: "a1", dir: "in", text: "precio de la CR-V", at: "2026-10-02T17:00:00Z" }, { id: "a2", dir: "out", text: "En $650,000", at: "2026-10-02T17:05:00Z" }] },
      { id: "5218100000001", nombre: "Nuevo", mensajes: viejos },
      { id: "no-es-numero", mensajes: [{ id: "x", dir: "in", text: "x", at: "2026-10-02T17:00:00Z" }] },
    ]);
    expect(r).toEqual({ chats: 2, mensajes: 522 });
    const idx = await store.get("inbox:index");
    expect(Object.keys(idx).sort()).toEqual(["wa:5218100000001", "wa:5218112345678"]);
    expect(idx["wa:5218112345678"]).toMatchObject({ name: "Rosa Historial", lastText: "vivo", lastAt: "2026-11-20T17:00:00Z", count: 3, primerAt: "2026-10-02T17:00:00.000Z", lastManualAt: "2026-10-02T17:05:00.000Z" });
    expect((await store.get("inbox:c:wa:5218112345678")).map((m: { id: string }) => m.id)).toEqual(["a1", "a2", "vivo"]);
    const nuevo = await store.get("inbox:c:wa:5218100000001");
    expect(nuevo).toHaveLength(500);
    expect(nuevo[0].id).toBe("h21");
    expect(idx["wa:5218100000001"].primerAt).toBe(viejos[0]!.at); // la fecha de llegada real no se pierde al recortar
    expect(await store.get("leads:index")).toBeNull();
    // Otra vez lo mismo: nada nuevo.
    expect(await importarHistorial(store, [{ id: "5218112345678", mensajes: [{ id: "a1", dir: "in", text: "precio de la CR-V", at: "2026-10-02T17:00:00Z" }] }])).toEqual({ chats: 0, mensajes: 0 });
    expect(variantes("528112345678")).toEqual(["528112345678", "5218112345678"]);
  });

  it("convierte lo que entrega el conector viejo (formato de Meta)", () => {
    const chats = chatsDeEventos({ entry: [{ changes: [
      { field: "messages", value: { contacts: [{ wa_id: "5218111111111", profile: { name: "Ana" } }], messages: [{ id: "1", from: "5218111111111", type: "text", timestamp: "1764522000", text: { body: "hola" } }] } },
      { field: "smb_message_echoes", value: { message_echoes: [{ id: "2", to: "5218111111111", type: "image", timestamp: "1764522060", image: { caption: "la CR-V" } }] } },
    ] }] });
    expect(chats).toEqual([{ id: "5218111111111", nombre: "Ana", mensajes: [
      { id: "1", dir: "in", type: "text", text: "hola", at: "2025-11-30T17:00:00.000Z" },
      { id: "2", dir: "out", type: "image", text: "la CR-V", at: "2025-11-30T17:01:00.000Z" },
    ] }]);
  });
});

describe("lectura · leer todo el WhatsApp", () => {
  const conLector = () => {
    const enviados: unknown[] = [];
    const cursores: unknown[] = [];
    const lotes = [
      { chats: [
        { id: "5218111111111", nombre: "Ana", mensajes: [{ id: "a1", dir: "in", text: "Buenas tardes, ¿tienen la CR-V en gris?", at: "2026-11-03T17:00:00Z" }] },
        { id: "5218122222222", nombre: "Beto", mensajes: [{ id: "b1", dir: "in", text: "Buenas", at: "2026-11-04T17:00:00Z" }] },
      ], cursor: { vistos: 2 }, faltan: 1, total: 3 },
      { chats: [{ id: "5218133333333", nombre: "Carla", mensajes: [{ id: "c1", dir: "in", text: "Qué onda primo", at: "2026-10-04T17:00:00Z" }] }], cursor: { vistos: 3 }, faltan: 0, total: 3 },
    ];
    let i = 0;
    const env = { SOFIA_TOKEN: "clave", SIN_ESPERA: "1", WA_WEB: {
      estado: () => ({ ok: true, phone: MARIO }),
      enviar: async (b: unknown) => { enviados.push(b); return "x"; },
      leerHistorial: async ({ cursor }: { cursor: unknown }) => { cursores.push(cursor); return lotes[i++]; },
      etiquetasPorChat: async () => ({ "5218122222222": ["Octubre", "HRV"], "5218133333333": ["Personal"] }),
      contactosGuardados: async () => ({ "5218111111111": { guardado: "Ana CRV" } }),
    } };
    return { env, enviados, cursores };
  };

  it("lee por lotes con cursor, guarda etiquetas y contactos, nunca escribe y las etiquetas suman", async () => {
    const store = memStore();
    const { env, enviados, cursores } = conLector();
    const r = await api(env, store, "/api/lectura", { accion: "leer", esperar: true });
    expect(r.lectura).toMatchObject({ leyendo: false, chats: 3, hechos: 3, mensajes: 3, error: null });
    expect(cursores).toEqual([{}, { vistos: 2 }]);
    expect(await store.get("lectura:cursor")).toEqual({ vistos: 3 });
    expect(enviados).toHaveLength(0);
    expect(await store.get("leads:index")).toBeNull();
    // Beto llegó en noviembre pero Mario lo etiquetó «Octubre»: cuenta en «clientes de octubre» (suma, no reemplaza).
    const oct = await consultar(store, {}, entenderConsulta("clientes de octubre", { ahora: AHORA.getTime() }).filtros, AHORA);
    expect(oct.filas.map((f: { nombre: string }) => f.nombre)).toEqual(["Beto"]); // Carla es personal por etiqueta
    const nov = await api(env, store, "/api/lectura", { accion: "consultar", consulta: { modelos: ["CR-V"] } });
    expect(nov.resultado.filas.map((f: { nombre: string }) => f.nombre)).toEqual(["Ana CRV"]);
    expect((await api(env, store, "/api/lectura", { accion: "estado" })).lectura).toMatchObject({ chats: 3, clientes: 2 });
  });

  it("las fichas se leen una vez: la segunda consulta no vuelve a abrir los chats", async () => {
    const store = memStore();
    const { env } = conLector();
    await api(env, store, "/api/lectura", { accion: "leer", esperar: true });
    await api(env, store, "/api/lectura", { accion: "consultar", consulta: {} });
    store.lecturas.length = 0;
    await api(env, store, "/api/lectura", { accion: "consultar", consulta: { calor: ["frio"] } });
    expect(store.lecturas.filter((k) => k.startsWith("inbox:c:"))).toEqual([]);
  });

  it("con el conector viejo lee el último mes; sin WhatsApp vinculado no lee", async () => {
    const store = memStore();
    const env = { SOFIA_TOKEN: "clave", SIN_ESPERA: "1", WA_WEB: { estado: () => ({ ok: true, phone: MARIO }), enviar: async () => "x",
      sincronizarPendientes: async () => ({ body: { entry: [{ changes: [{ field: "messages", value: { contacts: [], messages: [{ id: "1", from: "5218111111111", type: "text", timestamp: "1764522000", text: { body: "precio de la City" } }] } }] }] } }) } };
    const r = await api(env, store, "/api/lectura", { accion: "leer", esperar: true });
    expect(r.lectura).toMatchObject({ chats: 1, clientes: 1, fase: "ultimo-mes" });
    const sinWa = await handle(post("/api/lectura", { accion: "leer" }), { SOFIA_TOKEN: "clave" }, memStore(), { ahora: AHORA.toISOString() });
    expect(sinWa.status).toBe(409);
  });

  it("si WhatsApp Web ya usa mucha memoria: guarda lo leído y el cursor, avisa y sigue la próxima vez", async () => {
    const store = memStore();
    const { env } = conLector();
    const lote1 = { chats: [{ id: "5218111111111", nombre: "Ana", mensajes: [{ id: "a1", dir: "in", text: "Precio de la CR-V", at: "2026-11-03T17:00:00Z" }] }], cursor: { cola: ["x", "y"] }, faltan: 2, total: 3, hechos: 1, pesado: true };
    env.WA_WEB.leerHistorial = async () => lote1;
    const r = await api(env, store, "/api/lectura", { accion: "leer", esperar: true });
    expect(r.lectura).toMatchObject({ chats: 1, hechos: 1, total: 3, error: null });
    expect(r.lectura.aviso).toMatch(/Leí 1 de 3 chats; sigo en la próxima lectura/);
    expect(await store.get("lectura:cursor")).toEqual({ cola: ["x", "y"] });
  });
});

describe("con todo el historial leído", () => {
  it("el buzón con ?dias trae solo lo reciente y las etiquetas automáticas son solo para clientes", async () => {
    // @ts-expect-error módulo JS sin tipos
    const { planDeEtiquetas } = await import("../prueba/servidor/core.mjs");
    const store = memStore();
    await importarHistorial(store, [
      { id: "5218111111111", nombre: "Ana", mensajes: [{ id: "a1", dir: "in", text: "Precio de la CR-V", at: "2026-11-20T17:00:00Z" }] },
      { id: "5218144444444", nombre: "Mamá", mensajes: [{ id: "m1", dir: "in", text: "¿Vienes a comer el domingo?", at: "2026-11-28T17:00:00Z" }] },
      { id: "5218166666666", nombre: "Pepe", mensajes: [{ id: "p1", dir: "in", text: "jaja sale", at: "2026-11-25T17:00:00Z" }] },
      { id: "5218177777777", nombre: "Nuevo", mensajes: [{ id: "n1", dir: "in", text: "Hola", at: "2026-11-29T17:00:00Z" }] },
      { id: "5218199999999", nombre: "Juan", mensajes: [{ id: "j1", dir: "in", text: "¿Precio del City?", at: "2024-01-10T17:00:00Z" }] },
    ]);
    await store.put("wa:etiquetas", { "5218144444444": ["Familia"] });
    // «Nuevo» escribió por primera vez al WhatsApp de ventas (prospecto en vivo, no importado): sí se etiqueta.
    await store.put("leads:index", { "wa:5218177777777": { canal: "wa", id: "5218177777777", nombre: "Nuevo", at: "2026-11-29T17:00:00Z" } });
    const plan = await planDeEtiquetas(store, {}, AHORA);
    expect(plan.map((p: { to: string }) => p.to).sort()).toEqual(["5218111111111", "5218177777777", "5218199999999"]); // sin mamá ni Pepe
    expect(plan.find((p: { to: string }) => p.to === "5218111111111")).toEqual({ to: "5218111111111", etiquetas: ["Noviembre", "CR-V"] });
    const buzon = async (q: string) => (await (await handle(new Request(`http://x/api/buzon?token=clave${q}`), { SOFIA_TOKEN: "clave" }, store, { ahora: AHORA.toISOString() })).json()).conversations;
    expect(Object.keys(await buzon("")).length).toBe(5);
    expect(Object.keys(await buzon("&dias=30")).sort()).toEqual(["wa:5218111111111", "wa:5218144444444", "wa:5218166666666", "wa:5218177777777"]);
  });
});
