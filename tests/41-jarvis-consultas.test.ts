/**
 * Sofía sin IA en el servidor: «Interesados en CRV», «clientes de octubre», «¿a quién le hablo hoy?» y la difusión
 * armada desde lo que leyó de los chats (nada sale sin que Mario vea la lista y confirme). WhatsApp simulado; datos inventados.
 */
import { describe, expect, it } from "vitest";
// @ts-expect-error módulo JS sin tipos
import { handle, ordenJarvis, difundirUnos } from "../prueba/servidor/core.mjs";

const MARIO = "5218110000000";
const AHORA = new Date("2026-11-30T17:00:00Z"); // lunes 30 nov 2026, 11 am en Monterrey
const memStore = () => {
  const m = new Map<string, string>();
  return {
    async get(k: string) { return m.has(k) ? JSON.parse(m.get(k)!) : null; },
    async put(k: string, v: unknown) { m.set(k, JSON.stringify(v)); },
  };
};
const conWhatsApp = () => {
  const enviados: { to: string; text: string }[] = [];
  const env = { SOFIA_TOKEN: "clave", SIN_ESPERA: "1", WA_WEB: { estado: () => ({ ok: true, phone: MARIO }), enviar: async (b: { to: string; text: string }) => { enviados.push({ to: String(b.to), text: b.text }); return `id-${enviados.length}`; } } };
  return { env, enviados };
};
const post = (ruta: string, body: object) => new Request(`http://x${ruta}`, { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify({ token: "clave", ...body }) });
const api = async (env: object, store: object, ruta: string, body: object, ahora = AHORA) => (await handle(post(ruta, body), env, store, { ahora: ahora.toISOString() })).json();

type M = ["in" | "out", string, string];
const CHATS: Record<string, { name: string; msgs: M[] }> = {
  "5218111111111": { name: "Ana López", msgs: [["in", "Hola, me interesa la CR-V, ¿cuánto cuesta?", "2026-10-05T17:00:00Z"], ["out", "Claro Ana, la CR-V Touring está en $650,000. Te mando la corrida", "2026-10-05T17:10:00Z"], ["in", "¿Cuánto sería de enganche?", "2026-11-27T17:00:00Z"]] },
  "5218122222222": { name: "Beto", msgs: [["in", "Info del HR-V por favor", "2026-10-20T17:00:00Z"], ["out", "Hola Beto, el HR-V está en $480,000", "2026-10-20T17:10:00Z"], ["in", "gracias", "2026-10-21T17:00:00Z"]] },
  "5218133333333": { name: "Carla", msgs: [["in", "Me interesa la CR-V híbrida, ¿manejan crédito?", "2026-11-02T17:00:00Z"], ["out", "Sí Carla, con 20% de enganche a 48 meses queda en $12,500 mensuales", "2026-11-02T17:10:00Z"]] },
  "5218144444444": { name: "Primo Dani", msgs: [["in", "Qué onda primo, ¿qué tal la CR-V que compraste?", "2026-11-28T17:00:00Z"]] },
  "5218155555555": { name: "Fer", msgs: [["in", "Precio de la CR-V", "2026-10-15T17:00:00Z"], ["in", "Ya no me escribas por favor", "2026-10-16T17:00:00Z"]] },
  "5218166666666": { name: "Gaby", msgs: [["in", "Quiero la CR-V, ¿puedo ir a verla el sábado?", "2026-11-29T17:00:00Z"], ["out", "Claro Gaby, te espero el sábado", "2026-11-30T16:30:00Z"]] },
  "5218177777777": { name: "Hugo", msgs: [["in", "¡Hola! Quiero más información.", "2026-11-25T17:00:00Z"], ["in", "de la Pilot", "2026-11-25T17:01:00Z"]] },
  "5218188888888": { name: "Iván", msgs: [["in", "Buenas tardes", "2026-11-26T17:00:00Z"]] },
  "5218199999999": { name: "Juan", msgs: [["in", "¿Precio de la CR-V?", "2024-01-10T17:00:00Z"]] },
};

async function sembrar(store: ReturnType<typeof memStore>) {
  const index: Record<string, object> = {};
  for (const [id, c] of Object.entries(CHATS)) {
    const msgs = c.msgs.map(([dir, text, at], i) => ({ id: `${id}-${i}`, dir, type: "text", text, at }));
    await store.put(`inbox:c:wa:${id}`, msgs);
    const ult = msgs.at(-1)!;
    index[`wa:${id}`] = { channel: "wa", id, name: c.name, lastAt: ult.at, lastText: ult.text, lastDir: ult.dir, lastInAt: msgs.filter((m) => m.dir === "in").at(-1)?.at ?? null, count: msgs.length, primerAt: msgs[0]!.at };
  }
  await store.put("inbox:index", index);
  await store.put("leads:index", { "wa:5218144444444": { canal: "wa", id: "5218144444444", nombre: "Primo Dani", personal: true, tipo: "personal", tipoManual: true } });
  await store.put("difusion:recientes", { "wa:5218177777777": "2026-11-29T17:00:00Z" }); // a Hugo le llegó una ayer
}
const nombres = (filas: { nombre: string }[]) => filas.map((f) => f.nombre);

describe("jarvis · consultas sin IA", () => {
  it("«Interesados en CRV», «y de esos solo los calientes», «clientes de octubre»", async () => {
    const store = memStore();
    const { env, enviados } = conWhatsApp();
    await sembrar(store);
    const crv = await ordenJarvis(env, store, "Interesados en CRV", AHORA);
    expect(crv.tipo).toBe("consulta");
    expect(nombres(crv.resultado.filas)).toEqual(["Ana López", "Gaby", "Carla", "Juan"]); // sin el primo ni quien pidió que no le escriban
    expect(crv.resultado.cuentas).toMatchObject({ caliente: 2, tibio: 1, frio: 1 });
    expect(crv.respuesta).toContain("Interesados en CR-V*: 4");
    const calientes = await ordenJarvis(env, store, "y de esos solo los calientes", AHORA);
    expect(nombres(calientes.resultado.filas)).toEqual(["Ana López", "Gaby"]);
    const oct = await ordenJarvis(env, store, "clientes de octubre", AHORA);
    expect(nombres(oct.resultado.filas).sort()).toEqual(["Ana López", "Beto"]);
    const pilot = await ordenJarvis(env, store, "dime de los interesados en Pilot", AHORA); // no es un cliente: es una búsqueda
    expect(nombres(pilot.resultado.filas)).toEqual(["Hugo"]);
    const nov = await ordenJarvis(env, store, "clientes de noviembre", AHORA);
    expect(nombres(nov.resultado.filas).sort()).toEqual(["Carla", "Gaby", "Hugo"]);
    expect(nov.respuesta).toContain("+1 chats sin datos de venta"); // Iván: «Buenas tardes» y nada más
    expect(enviados).toHaveLength(0); // preguntar nunca le escribe a nadie
  });

  it("«¿a quién le hablo hoy?»: con motivo, sin quien ya recibió difusión ni a quien le escribiste hace rato", async () => {
    const store = memStore();
    const { env } = conWhatsApp();
    await sembrar(store);
    const r = await ordenJarvis(env, store, "¿a quién le hablo hoy?", AHORA);
    expect(r.tipo).toBe("oportunidades");
    expect(nombres(r.resultado.filas)).toEqual(["Ana López", "Carla"]);
    expect(r.resultado.filas[0].motivo).toContain("te escribió hace 3 d");
    expect(r.respuesta).toContain("A quién hablarle hoy");
  });

  it("«pendientes» a secas sigue siendo el resumen; con filtros es búsqueda; «qué onda con» encuentra chats leídos", async () => {
    const store = memStore();
    const { env } = conWhatsApp();
    await sembrar(store);
    expect((await ordenJarvis(env, store, "pendientes", AHORA)).tipo).toBe("resumen");
    const crv = await ordenJarvis(env, store, "pendientes de CR-V", AHORA);
    expect(crv.tipo).toBe("consulta");
    expect(nombres(crv.resultado.filas)).toEqual(["Ana López", "Juan"]); // Juan preguntó en 2024 y nadie le contestó
    const ivan = await ordenJarvis(env, store, "qué onda con Iván", AHORA);
    expect(ivan.tipo).toBe("cliente");
    expect(ivan.respuesta).toContain("Iván");
    expect(ivan.respuesta).toContain("📚");
    expect((await ordenJarvis(env, store, "mándales un mensaje", AHORA)).tipo).toBe("pregunta"); // nunca asume «todos»
    expect((await ordenJarvis(env, store, "ayuda", AHORA)).respuesta).toContain("a quién le hablo hoy");
  });

  it("Mario anota en un chat leído sin ficha: se le hace su ficha (ya importada)", async () => {
    const store = memStore();
    const { env } = conWhatsApp();
    await sembrar(store);
    const r = await api(env, store, "/api/prospectos/actualizar", { clave: "wa:5218122222222", calor: "caliente" });
    expect(r.ok).toBe(true);
    expect(r.prospecto).toMatchObject({ calor: "caliente", calorManual: true, importado: true, deLectura: true });
    const hrv = await ordenJarvis(env, store, "interesados en HR-V", AHORA);
    expect(hrv.resultado.filas[0]).toMatchObject({ nombre: "Beto", calor: "caliente" });
    await ordenJarvis(env, store, "anota que Iván quiere la City", AHORA);
    expect((await store.get("leads:index"))["wa:5218188888888"].notas[0].texto).toBe("Iván quiere la City");
  });

  it("«qué onda con Ana Salinas»: el nombre completo de un chat leído le gana a otra Ana que sí es prospecto", async () => {
    const store = memStore();
    const { env } = conWhatsApp();
    await sembrar(store);
    const index = await store.get("inbox:index");
    index["wa:5218100000001"] = { channel: "wa", id: "5218100000001", name: "Ana Salinas", lastAt: "2026-11-20T17:00:00Z", lastText: "¿Tienen la City en gris?", lastDir: "in", count: 1, primerAt: "2026-11-20T17:00:00Z" };
    await store.put("inbox:index", index);
    await store.put("inbox:c:wa:5218100000001", [{ id: "s-1", dir: "in", type: "text", text: "¿Tienen la City en gris?", at: "2026-11-20T17:00:00Z" }]);
    await store.put("leads:index", { ...(await store.get("leads:index")), "wa:5218111111111": { canal: "wa", id: "5218111111111", nombre: "Ana López", at: "2026-11-29T17:00:00Z" } });
    const salinas = await ordenJarvis(env, store, "¿qué onda con Ana Salinas?", AHORA);
    expect(salinas).toMatchObject({ tipo: "cliente", clave: "wa:5218100000001" });
    expect(salinas.respuesta).not.toContain("con ese nombre");
    const ana = await ordenJarvis(env, store, "qué onda con Ana", AHORA); // solo «Ana»: la más reciente, y avisa que hay 2
    expect(ana.clave).toBe("wa:5218111111111");
    expect(ana.respuesta).toContain("Hay 2 con ese nombre");
  });
});

describe("difusión desde lo que Sofía leyó", () => {
  it("«mándales…» arma la lista; la cola manda solo a los palomeados y se salta a quien te acaba de escribir", async () => {
    const store = memStore();
    const { env, enviados } = conWhatsApp();
    await sembrar(store);
    const j = await ordenJarvis(env, store, "mándales a los interesados en CR-V: ya llegó la promo de diciembre", AHORA);
    expect(j).toMatchObject({ tipo: "masivo", consulta: { modelos: ["CR-V"] }, mensaje: "¡Hola {nombre}! Ya llegó la promo de diciembre", total: 3 });
    expect(enviados).toHaveLength(0);

    const ver = await api(env, store, "/api/difusion", { accion: "ver", consulta: j.consulta, mensaje: j.mensaje });
    expect(nombres(ver.lista)).toEqual(["Ana López", "Gaby", "Carla"]); // Juan lleva más de un año sin hablar
    expect(ver.excluidos).toMatchObject({ viejos: 1 });
    expect(ver.ejemplo).toBe("¡Hola Ana! Ya llegó la promo de diciembre");
    expect(ver.tope).toBe(200);

    const ini = await api(env, store, "/api/difusion", { accion: "iniciar", consulta: j.consulta, mensaje: j.mensaje, claves: ["wa:5218111111111", "wa:5218133333333", "wa:5218166666666"] });
    expect(ini.actual).toMatchObject({ total: 3, estado: "enviando", descripcion: "interesados en CR-V" });
    expect((await store.get("leads:index"))["wa:5218111111111"]).toMatchObject({ importado: true, deLectura: true }); // su ficha, sin ser «prospecto nuevo»

    // Carla escribe justo después: ese chat lo atiende Mario, no una difusión.
    const carla = await store.get("inbox:c:wa:5218133333333");
    await store.put("inbox:c:wa:5218133333333", [...carla, { id: "c-nuevo", dir: "in", type: "text", text: "Hola Mario, ¿sigue la promo?", at: "2026-11-30T17:05:00Z" }]);
    const idx = await store.get("inbox:index");
    Object.assign(idx["wa:5218133333333"], { lastAt: "2026-11-30T17:05:00Z", lastDir: "in", lastText: "Hola Mario, ¿sigue la promo?", count: 3 });
    await store.put("inbox:index", idx);

    expect(await difundirUnos(env, store, new Date("2026-11-30T17:10:00Z"))).toBe(2);
    expect(enviados.map((m) => m.text)).toEqual(["¡Hola Ana! Ya llegó la promo de diciembre", "¡Hola Gaby! Ya llegó la promo de diciembre"]);
    await difundirUnos(env, store, new Date("2026-11-30T17:11:00Z"));
    expect(enviados.at(-1)).toMatchObject({ to: MARIO });
    expect(enviados.at(-1)!.text).toContain("me salté 1");
    const estado = await api(env, store, "/api/difusion", { accion: "estado" });
    expect(estado.actual).toMatchObject({ estado: "terminada", enviados: 2, saltados: 1 });
    // A Ana y a Gaby ya no les llega otra en 3 días.
    const otra = await api(env, store, "/api/difusion", { accion: "ver", consulta: { modelos: ["CR-V"] } }, new Date("2026-12-01T17:00:00Z"));
    expect(nombres(otra.lista)).toEqual(["Carla"]);
  });

  it("«pausa la difusión» no apaga a Sofía; «apágate» sí pausa la difusión; «cancela la difusión» la termina", async () => {
    const store = memStore();
    const { env, enviados } = conWhatsApp();
    await sembrar(store);
    await api(env, store, "/api/difusion", { accion: "iniciar", consulta: { modelos: ["HR-V"] }, mensaje: "Hola {nombre}, promo de HR-V" });
    const pausa = await ordenJarvis(env, store, "pausa la difusión", AHORA);
    expect(pausa.respuesta).toContain("Pausé la difusión");
    expect((await store.get("difusion:actual")).estado).toBe("parada");
    expect((await store.get("agente:config"))?.activo).not.toBe(false);
    expect((await ordenJarvis(env, store, "sigue con la difusión", AHORA)).respuesta).toContain("Sigo");
    const apagar = await ordenJarvis(env, store, "apágate", AHORA);
    expect(apagar.respuesta).toContain("pausé la difusión");
    expect((await store.get("difusion:actual")).estado).toBe("parada");
    expect((await ordenJarvis(env, store, "¿cómo va la difusión?", AHORA)).respuesta).toContain("en pausa");
    expect((await ordenJarvis(env, store, "cancela la difusión", AHORA)).respuesta).toContain("Cancelé");
    expect(await difundirUnos(env, store, AHORA)).toBe(0);
    expect(enviados).toHaveLength(0);
    const estado = await api(env, store, "/api/difusion", { accion: "estado" });
    expect(estado.actual.estado).toBe("cancelada");
    expect(estado.historial[0]).toMatchObject({ cancelada: true, faltaban: 1 });
    expect((await api(env, store, "/api/difusion", { accion: "cancelar" })).ok).toBe(false); // ya no hay nada que cancelar
  });

  it("la lista con «claves» de la app y filtros que llegan sucios", async () => {
    const store = memStore();
    const { env } = conWhatsApp();
    await sembrar(store);
    const ver = await api(env, store, "/api/difusion", { accion: "ver", consulta: { claves: ["wa:5218111111111", "wa:5218144444444"], calor: ["inventado"], modelos: "CR-V" } });
    expect(nombres(ver.lista)).toEqual(["Ana López"]); // el primo nunca, aunque venga en la lista
    expect(ver.excluidos.personal).toBe(0); // el personal ni siquiera es cliente
  });
});
