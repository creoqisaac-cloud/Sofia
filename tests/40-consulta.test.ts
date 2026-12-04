/**
 * Lo que Mario le pide a Sofía sobre sus clientes, en sus palabras y sin IA: «Interesados en CRV», «clientes de octubre»,
 * «¿a quién le hablo hoy?», «mándale un mensaje a todos los interesados en HRV», «y de esos solo los calientes».
 */
import { describe, expect, it } from "vitest";
// @ts-expect-error módulo JS sin tipos
import { entenderConsulta, separarMensaje, cumple, enRango, filtrosSeguros, describir } from "../prueba/js/consulta.js";

const AHORA = Date.parse("2026-11-30T17:00:00Z"); // lunes 30 nov 2026, 11 am en Monterrey
const e = (t: string, previo: object | null = null) => entenderConsulta(t, { ahora: AHORA, previo });

describe("consulta · lo que pide Mario", () => {
  it("modelos, meses y calor", () => {
    expect(e("Interesados en CRV")).toMatchObject({ intencion: "consulta", filtros: { modelos: ["CR-V"] }, descripcion: "interesados en CR-V" });
    expect(e("interesados en la cr b").filtros.modelos).toEqual(["CR-V"]);
    const oct = e("clientes de octubre");
    expect(oct.intencion).toBe("consulta");
    expect(oct.filtros.fechas[0]).toMatchObject({ mes: 10, anio: 2026, desde: "2026-10-01T06:00:00.000Z", hasta: "2026-11-01T06:00:00.000Z" });
    expect(e("clientes de otubre").filtros.fechas[0].mes).toBe(10); // con falta de ortografía
    expect(e("clientes de diciembre").filtros.fechas[0].anio).toBe(2025); // el último diciembre que ya pasó
    expect(e("clientes de octubre 2025").filtros.fechas[0]).toMatchObject({ anio: 2025, anioDicho: true });
    expect(e("clientes de septiembre a noviembre").filtros.fechas[0].meses.map((x: { mes: number }) => x.mes)).toEqual([9, 10, 11]);
    expect(e("calientes que pidieron crédito").filtros).toMatchObject({ calor: ["caliente"], senales: ["credito"] });
    expect(e("interesados en HR-V que no sean de City").filtros).toMatchObject({ modelos: ["HR-V"], sinModelos: ["City"] });
    expect(e("los que llegaron por el anuncio en noviembre").filtros).toMatchObject({ anuncio: true });
    expect(e("los que me escribieron esta semana").filtros.fechaDe).toBe("actividad");
  });

  it("situación de la plática y días sin hablar", () => {
    expect(e("los que no me contestan desde hace una semana").filtros).toMatchObject({ situacion: "no-contesta", diasSinHablar: 7 });
    expect(e("quién me está esperando respuesta").filtros.situacion).toBe("te-espera");
    expect(e("quién pidió crédito")).toMatchObject({ intencion: "consulta", filtros: { senales: ["credito"] } });
  });

  it("¿a quién le hablo hoy? y lo que no es para el lector", () => {
    expect(e("¿a quién le hablo hoy?").intencion).toBe("oportunidades");
    expect(e("qué hago hoy").intencion).toBe("oportunidades");
    expect(e("qué onda con Ana")).toBeNull(); // eso es «cliente», lo atiende Jarvis
    expect(e("recuérdame marcarle a Juan mañana")).toBeNull();
    expect(e("hola cómo estás")).toBeNull();
  });

  it("control de la difusión y de la lectura", () => {
    expect(e("pausa la difusión")).toMatchObject({ intencion: "difusion", control: "parar" });
    expect(e("sigue con la difusión")).toMatchObject({ intencion: "difusion", control: "seguir" });
    expect(e("cancela la difusión")).toMatchObject({ intencion: "difusion", control: "cancelar" });
    expect(e("¿cómo va la difusión?")).toMatchObject({ intencion: "difusion", control: "estado" });
    expect(e("lee todos los chats").intencion).toBe("leer");
    expect(e("¿cuántos chats conoces?").intencion).toBe("lectura-estado");
  });
});

describe("consulta · mandar mensajes (nunca a todos sin decirlo)", () => {
  it("separa el mensaje de a quién", () => {
    expect(separarMensaje("a los calientes de octubre diles que ya llegó la promo")).toEqual({ orden: "a los calientes de octubre diles", mensaje: "Ya llegó la promo" });
    expect(separarMensaje("mándales a los de CR-V: ya llegó la promo")).toEqual({ orden: "mándales a los de CR-V", mensaje: "Ya llegó la promo" });
    expect(separarMensaje("mándales a los de Pilot «Ya llegó la Pilot 2027»")).toEqual({ orden: "mándales a los de Pilot", mensaje: "Ya llegó la Pilot 2027" });
    expect(separarMensaje("cita a las 10:30 con Ana").mensaje).toBe(""); // la hora no es un mensaje
  });

  it("masivo con filtros, con «a todos» o pregunta a quiénes", () => {
    expect(e("mándale un mensaje a todos los interesados en HRV")).toMatchObject({ intencion: "masivo", filtros: { modelos: ["HR-V"] }, faltaQuien: false });
    expect(e("a los calientes de octubre diles que ya llegó la promo")).toMatchObject({ intencion: "masivo", mensaje: "Ya llegó la promo", filtros: { calor: ["caliente"] } });
    expect(e("mándales a todos: feliz navidad")).toMatchObject({ intencion: "masivo", faltaQuien: false, descripcion: "todos tus clientes" });
    expect(e("mándales un mensaje")).toMatchObject({ intencion: "masivo", faltaQuien: true });
    expect(e("mándales la foto de la CR-V a los de octubre")).toMatchObject({ intencion: "masivo", foto: true });
  });
});

describe("consulta · «y de esos…» (30 minutos)", () => {
  it("agrega o cambia filtros sobre la última búsqueda", () => {
    const previo = { filtros: e("clientes de octubre").filtros, at: AHORA };
    const calientes = e("y de esos solo los calientes", previo);
    expect(calientes).toMatchObject({ intencion: "consulta", seguimiento: "agrega" });
    expect(calientes.descripcion).toBe("llegaron en octubre 2026 · calientes");
    const hrv = e("y de HR-V?", { filtros: calientes.filtros, at: AHORA });
    expect(hrv.descripcion).toBe("interesados en HR-V · llegaron en octubre 2026 · calientes");
    const manda = e("a esos mándales: hola, ya llegó la promo", { filtros: hrv.filtros, at: AHORA });
    expect(manda).toMatchObject({ intencion: "masivo", mensaje: "Hola, ya llegó la promo", faltaQuien: false });
    // Después de 30 minutos ya no se acuerda.
    expect(e("y de esos solo los calientes", { ...previo, at: AHORA - 31 * 60e3 }).descripcion).toBe("calientes");
  });

  it("«a esos» después de «¿a quién le hablo hoy?» es esa lista", () => {
    const r = e("a esos mándales: hola", { filtros: { claves: ["wa:5218111111111", "wa:5218122222222"] }, at: AHORA });
    expect(r).toMatchObject({ intencion: "masivo", faltaQuien: false, descripcion: "los 2 de tu lista" });
  });
});

describe("consulta · quién cumple", () => {
  const ficha = (x: object) => ({ tipo: "cliente", modelos: ["CR-V"], modelo: "CR-V", senales: {}, primerAt: "2026-10-05T17:00:00Z", ultimoAt: "2026-11-20T17:00:00Z", meses: ["2026-10", "2026-11"], mesesEtiqueta: [], etiquetas: { nombres: [] }, ...x });
  const ev = (x: object = {}) => ({ calor: "frio", situacion: "activo", dias: 10, ...x });

  it("por defecto solo clientes, sin perdidos ni vendidos (salvo que se pidan)", () => {
    expect(cumple(ficha({}), ev(), {})).toBe(true);
    expect(cumple(ficha({ tipo: "personal" }), ev(), {})).toBe(false);
    expect(cumple(ficha({ tipo: "desconocido" }), ev(), {})).toBe(false);
    expect(cumple(ficha({ tipo: "desconocido" }), ev(), { desconocidos: true })).toBe(true);
    expect(cumple(ficha({}), ev({ calor: "perdido" }), {})).toBe(false);
    expect(cumple(ficha({}), ev({ calor: "perdido" }), { calor: ["perdido"] })).toBe(true);
    expect(cumple(ficha({ negocio: true }), ev(), {})).toBe(false);
  });

  it("«de octubre»: llegó en octubre O tiene la etiqueta Octubre (sin año: solo si no se dijo el año)", () => {
    const oct = e("clientes de octubre").filtros;
    expect(enRango(ficha({}), oct.fechas[0], "llegada")).toBe(true);
    const porEtiqueta = ficha({ primerAt: "2026-11-03T17:00:00Z", mesesEtiqueta: [{ mes: 10, anio: null }] });
    expect(enRango(porEtiqueta, oct.fechas[0], "llegada")).toBe(true);
    expect(enRango(porEtiqueta, e("clientes de octubre 2025").filtros.fechas[0], "llegada")).toBe(false);
    expect(enRango(ficha({ primerAt: "2026-11-03T17:00:00Z" }), oct.fechas[0], "llegada")).toBe(false);
  });

  it("etiqueta pedida por nombre", () => {
    const q = e("clientes con etiqueta seguimiento").filtros;
    expect(q.etiqueta).toBe("seguimiento");
    expect(cumple(ficha({ etiquetas: { nombres: ["Seguimiento"] } }), ev(), q)).toBe(true);
    expect(cumple(ficha({}), ev(), q)).toBe(false);
  });

  it("lo que llega de la app se limpia", () => {
    expect(filtrosSeguros({ modelos: ["CR-V", 5, "x".repeat(99)], calor: ["caliente", "inventado"], claves: ["wa:5218111111111", "__proto__", "fb:1"], limite: 9999, otra: 1 }))
      .toEqual({ modelos: ["CR-V", "x".repeat(40)], calor: ["caliente"], claves: ["wa:5218111111111"], limite: 500 });
    expect(filtrosSeguros(null)).toEqual({});
    expect(describir({})).toBe("tus clientes");
  });
});
