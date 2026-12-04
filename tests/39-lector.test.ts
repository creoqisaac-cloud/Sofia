/**
 * Lector de chats sin IA: de cada plática saca modelo, lo que pidió el cliente y cuándo, si ya compró o pidió que no le
 * escriban, y en qué quedó. Las etiquetas de WhatsApp Business y el nombre con que Mario guardó el contacto SUMAN.
 * Datos inventados.
 */
import { describe, expect, it } from "vitest";
// @ts-expect-error módulo JS sin tipos
import { leerChat, evaluar, modelosEn, plano, mesesEnTexto, haceTexto } from "../prueba/js/lector.js";

type Msg = { id?: string; dir: "in" | "out"; text: string; at: string; auto?: boolean; broadcast?: boolean };
let n = 0;
const m = (dir: "in" | "out", text: string, at: string, extra: Partial<Msg> = {}): Msg => ({ id: `m${++n}`, dir, text, at, ...extra });
const AHORA = Date.parse("2026-11-30T17:00:00Z"); // lunes 30 nov 2026, 11 am en Monterrey

describe("lector · modelos", () => {
  it("reconoce cómo los escriben de verdad", () => {
    const ms = (t: string) => modelosEn(plano(t)).map((x: { modelo: string }) => x.modelo);
    expect(ms("me interesa la crv")).toEqual(["CR-V"]);
    expect(ms("info de la cr b porfa")).toEqual(["CR-V"]);
    expect(ms("La C-R-V 2027")).toEqual(["CR-V"]);
    expect(ms("y la hrv?")).toEqual(["HR-V"]);
    expect(ms("busco odisey")).toEqual(["Odyssey"]);
    expect(ms("el sivic tipo r")).toEqual(["Civic"]);
    expect(ms("hola buen día")).toEqual([]);
  });

  it("el modelo es el último que dijo el cliente (no el primero de una lista)", () => {
    const f = leerChat({ msgs: [
      m("in", "Hola, me interesa el Civic", "2026-11-01T17:00:00Z"),
      m("out", "Claro, el Civic está en promoción", "2026-11-01T17:05:00Z"),
      m("in", "Mejor la CR-V, ¿cuánto cuesta?", "2026-11-02T17:00:00Z"),
    ] });
    expect(f.modelo).toBe("CR-V");
    expect(f.modelos).toContain("Civic");
    expect(f.tipo).toBe("cliente");
    expect(f.senales.precio).toBe("2026-11-02T17:00:00Z");
  });

  it("un catálogo de Mario (3 o más modelos) no dice qué quiere ESE cliente", () => {
    const f = leerChat({ msgs: [m("out", "Tenemos City, Civic, HR-V, CR-V y Pilot con bono", "2026-11-01T17:00:00Z"), m("in", "ok gracias", "2026-11-01T18:00:00Z")] });
    expect(f.modelos).toEqual([]);
    expect(f.tipo).toBe("desconocido");
  });

  it("ignora respuestas automáticas, difusiones y lo que se mandó junto con una difusión", () => {
    const f = leerChat({ msgs: [
      m("out", "¿Sigues buscando la Pilot? Tengo bono", "2026-11-20T17:00:00Z", { broadcast: true }),
      m("out", "Hola, soy Sofía. ¿Qué modelo buscas? City, Civic o HR-V", "2026-11-21T17:00:00Z", { auto: true }),
      m("out", "Promo de Odyssey este fin", "2026-11-22T17:00:00Z"),
    ], difusionAt: "2026-11-22T17:01:00Z" });
    expect(f.modelos).toEqual([]);
  });
});

describe("lector · señales, compra, baja y postventa", () => {
  it("enganche hace 3 días: caliente y te espera; precio de hace 20 días: tibio", () => {
    const caliente = leerChat({ msgs: [m("in", "¿Cuánto sería de enganche para la CR-V?", "2026-11-27T17:00:00Z")] });
    expect(evaluar(caliente, AHORA)).toMatchObject({ calor: "caliente", situacion: "te-espera", senalCaliente: "enganche" });
    expect(evaluar(caliente, AHORA).motivo).toContain("te escribió hace 3 d");
    const tibio = leerChat({ msgs: [m("in", "precio de la HR-V?", "2026-11-10T17:00:00Z"), m("out", "Está en $480,000", "2026-11-10T17:10:00Z")] });
    expect(tibio.corridaAt).toBe("2026-11-10T17:10:00Z");
    expect(evaluar(tibio, AHORA)).toMatchObject({ calor: "tibio", situacion: "no-contesta" });
    expect(evaluar(tibio, AHORA).motivo).toContain("le mandaste precio o corrida");
  });

  it("«ya compré» pierde contra una señal de compra posterior", () => {
    const perdido = leerChat({ msgs: [m("in", "Gracias, ya compré en otra agencia", "2025-06-01T17:00:00Z")] });
    expect(perdido.perdidoAt).toBeTruthy();
    expect(evaluar(perdido, AHORA).calor).toBe("perdido");
    const volvio = leerChat({ msgs: [m("in", "Ya compré en otra agencia", "2025-06-01T17:00:00Z"), m("in", "Hola de nuevo, ahora busco la CR-V para mi esposa, ¿precio?", "2026-11-25T17:00:00Z")] });
    expect(volvio.perdidoAt).toBeNull();
    expect(evaluar(volvio, AHORA).calor).toBe("tibio");
  });

  it("«no me escribas» es para siempre (exclusión dura)", () => {
    const f = leerChat({ msgs: [m("in", "me interesa la City", "2026-10-01T17:00:00Z"), m("in", "Ya no me escribas por favor", "2026-10-03T17:00:00Z"), m("in", "precio de la City?", "2026-11-01T17:00:00Z")] });
    expect(f.noEscribir).toBe(true);
    expect(evaluar(f, AHORA).calor).toBe("perdido");
    expect(leerChat({ msgs: [m("in", "Stop", "2026-10-03T17:00:00Z")] }).noEscribir).toBe(true);
    expect(leerChat({ lead: { noPromociones: true }, msgs: [] }).noEscribir).toBe(true);
  });

  it("placas o factura es postventa; «¿el precio incluye placas?» sigue siendo venta", () => {
    expect(leerChat({ msgs: [m("in", "Buen día, ¿cuándo me entregan las placas de mi CR-V?", "2026-11-01T17:00:00Z")] }).tipo).toBe("postventa");
    expect(leerChat({ msgs: [m("in", "¿El precio de la CR-V incluye placas?", "2026-11-01T17:00:00Z")] }).tipo).toBe("cliente");
  });

  it("«gracias» del cliente no es «te espera»", () => {
    const f = leerChat({ msgs: [m("in", "info de la HR-V", "2026-11-28T17:00:00Z"), m("out", "Te la mando", "2026-11-28T17:10:00Z"), m("in", "Ok gracias 👍", "2026-11-28T17:20:00Z")] });
    expect(f.ultimoAcuse).toBe(true);
    expect(evaluar(f, AHORA).situacion).toBe("activo");
  });

  it("el primer mensaje del anuncio de Facebook marca «llegó por el anuncio»", () => {
    expect(leerChat({ msgs: [m("in", "¡Hola! Quiero más información.", "2026-11-01T17:00:00Z")] }).anuncio).toBe(true);
  });
});

describe("lector · etiquetas y contactos de Mario (suman, no reemplazan)", () => {
  it("etiqueta Octubre + CRV: mes y modelo aunque el chat no los diga", () => {
    const f = leerChat({ msgs: [m("in", "Buenas tardes", "2026-11-03T17:00:00Z")], etiquetas: ["Octubre", "CRV"] });
    expect(f.tipo).toBe("cliente");
    expect(f.modelo).toBe("CR-V");
    expect(f.mesesEtiqueta).toEqual([{ mes: 10, anio: null }]);
    expect(f.etiquetas.nombres).toEqual(["Octubre", "CRV"]);
    expect(f.primerAt).toBe("2026-11-03T17:00:00Z"); // la fecha real no se pierde
  });

  it("etiqueta Personal o «es mi amigo» de Mario mandan", () => {
    expect(leerChat({ msgs: [m("in", "precio de la CR-V", "2026-11-01T17:00:00Z")], etiquetas: ["Personal"] }).tipo).toBe("personal");
    expect(leerChat({ msgs: [m("in", "Qué onda", "2026-11-01T17:00:00Z")], lead: { tipoManual: true, personal: false, tipo: "cliente" } }).tipo).toBe("cliente");
  });

  it("cómo guardó Mario el contacto («Juan CRV oct») también cuenta", () => {
    const f = leerChat({ msgs: [m("in", "Buenas", "2026-11-01T17:00:00Z")], contacto: { guardado: "Juan CRV oct" } });
    expect(f).toMatchObject({ tipo: "cliente", modelo: "CR-V", nombre: "Juan CRV oct" });
    expect(f.mesesEtiqueta).toEqual([{ mes: 10, anio: null, deNombre: true }]);
    expect(mesesEnTexto(plano("clientes octubre 2025"))).toEqual([{ mes: 10, anio: 2025 }]);
  });

  it("el calor que puso Mario gana a todo", () => {
    const f = leerChat({ msgs: [m("in", "precio de la HR-V?", "2026-11-28T17:00:00Z")], lead: { calor: "caliente", calorManual: true } });
    expect(evaluar(f, AHORA)).toMatchObject({ calor: "caliente", por: "mario" });
  });

  it("haceTexto", () => {
    expect(haceTexto("2026-11-30T10:00:00Z", AHORA)).toBe("hoy");
    expect(haceTexto("2026-11-27T17:00:00Z", AHORA)).toBe("hace 3 d");
    expect(haceTexto("2026-08-01T17:00:00Z", AHORA)).toBe("hace 4 meses");
  });
});
