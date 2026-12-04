// Lectura de TODO el WhatsApp de Mario sin IA, y lo que Sofía sabe responder con eso:
//   «Interesados en CRV», «clientes de octubre», «¿a quién le hablo hoy?», «mándales a los interesados en HR-V: …».
// Cada chat se lee con js/lector.js y su ficha se guarda (lectura:fichas); solo se relee si el chat cambió.
// Sin node:fs: también se empaqueta para Cloudflare (core.mjs lo importa). No importa core.mjs.
//
// lectura:fichas   → { clave: { f: firma, x: ficha } }
// lectura:estado   → { leyendo, chats, clientes, hechos, total, mensajes, at, error? }
// lectura:cursor   → lo que entrega leerHistorial para seguir donde se quedó (se retoma tras reinicios)
// jarvis:contexto  → { filtros, descripcion, at } la última consulta (vive 30 min): «y de esos solo los calientes»
import { leerChat, evaluar, VERSION_LECTOR, ICONO_CALOR, haceTexto, mesLocal } from "../js/lector.js";
import { entenderConsulta, cumple, describir, filtrosSeguros } from "../js/consulta.js";

const DIA = 864e5;
const TZ = "America/Monterrey";
const MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const isoMax = (...xs) => xs.filter(Boolean).sort().at(-1) ?? null;
const isoMin = (...xs) => xs.filter(Boolean).sort()[0] ?? null;
const ceder = () => new Promise((r) => setTimeout(r, 0));
const RANGO_CALOR = { caliente: 0, tibio: 1, frio: 2, perdido: 3, cerrado: 4 };
const NOMBRE_CALOR = { caliente: "caliente", tibio: "tibio", frio: "frío", perdido: "perdido", cerrado: "vendido" };

/** En México el mismo número llega como 52… o 521…: las dos formas. */
export function variantes(numero) {
  const n = String(numero ?? "").replace(/\D/g, "");
  if (n.length === 13 && n.startsWith("521")) return [n, `52${n.slice(3)}`];
  if (n.length === 12 && n.startsWith("52")) return [n, `521${n.slice(2)}`];
  return [n];
}
const deNumero = (mapa, id) => { for (const v of variantes(id)) if (mapa?.[v]) return mapa[v]; return null; };
const modelosDe = (inventario) => [...new Set((inventario ?? []).map((a) => a?.modelo).filter(Boolean))];

// ───────── Fichas (con caché por almacén: solo se relee lo que cambió) ─────────
const memorias = new WeakMap(); // store → { cache: Map(clave → { firma, ficha }), guardadas, cola }
function memoriaDe(store) {
  let m = memorias.get(store);
  if (!m) memorias.set(store, (m = { cache: new Map(), guardadas: null, cola: Promise.resolve() }));
  return m;
}

function firmaDe(c, l, etq, contacto, difAt, extra) {
  const x = l ?? {};
  return [VERSION_LECTOR, c.lastAt, c.count, c.primerAt, x.calor, x.calorManual, x.tipo, x.tipoManual, x.personal, x.postventa, x.noPromociones, x.pideBorrar,
    x.interes, x.nombreCliente, x.nombre, x.formaPago, x.cita, x.actualizado, x.at, (etq ?? []).join(","), contacto ? `${contacto.guardado ?? ""}~${contacto.negocio ? 1 : 0}` : "", difAt ?? "", extra].join("|");
}

/** Lo que hace falta para leer: índice, prospectos, etiquetas y contactos de WhatsApp, difusiones, inventario y citas. */
async function insumos(store) {
  const [index, leads, etiquetas, contactos, recientes, inventario, citas] = await Promise.all(
    ["inbox:index", "leads:index", "wa:etiquetas", "wa:contactos", "difusion:recientes", "ventas:inventario", "agenda:citas"].map((k) => store.get(k)));
  return { index: index ?? {}, leads: leads ?? {}, etiquetas: etiquetas ?? {}, contactos: contactos ?? {}, recientes: recientes ?? {}, inventario: inventario ?? [], citas: citas ?? [] };
}

/** Map clave → ficha de TODOS los chats de WhatsApp. Una lectura a la vez por almacén; relee solo lo que cambió. */
export function fichas(store, cfg = {}, ins = null) {
  const m = memoriaDe(store);
  const r = m.cola.then(() => calcularFichas(store, cfg, ins, m));
  m.cola = r.catch(() => {});
  return r;
}

async function calcularFichas(store, cfg, ins, m) {
  const x = ins ?? (await insumos(store));
  const tz = cfg.zonaHoraria || TZ;
  if (!m.guardadas) m.guardadas = (await store.get("lectura:fichas")) ?? {};
  const modelosExtra = modelosDe(x.inventario);
  const extra = modelosExtra.join(",");
  const out = new Map();
  let leidas = 0;
  for (const [clave, c] of Object.entries(x.index)) {
    if (!clave.startsWith("wa:") || clave.endsWith(":0") || !c) continue;
    const id = clave.slice(3);
    const l = x.leads[clave];
    const etq = deNumero(x.etiquetas, id);
    const contacto = deNumero(x.contactos, id);
    const firma = firmaDe(c, l, etq, contacto, x.recientes[clave], extra);
    let hit = m.cache.get(clave);
    if (!hit || hit.firma !== firma) {
      const g = m.guardadas[clave];
      if (g && g.f === firma) hit = { firma, ficha: g.x };
      else {
        const msgs = (await store.get(`inbox:c:${clave}`)) ?? [];
        hit = { firma, ficha: leerChat({ msgs, conv: c, lead: l, etiquetas: etq ?? [], contacto, difusionAt: x.recientes[clave], modelosExtra, tz }) };
        m.guardadas[clave] = { f: firma, x: hit.ficha };
        leidas++;
        if (leidas % 50 === 0) await ceder(); // 8 GB de RAM: que el servidor siga atendiendo mientras lee
      }
      m.cache.set(clave, hit);
    }
    out.set(clave, hit.ficha);
  }
  if (leidas) {
    for (const k of Object.keys(m.guardadas)) if (!out.has(k)) { delete m.guardadas[k]; m.cache.delete(k); }
    await store.put("lectura:fichas", m.guardadas);
    const clientes = [...out.values()].filter((f) => f.tipo === "cliente").length;
    const est = (await store.get("lectura:estado")) ?? {};
    await store.put("lectura:estado", { ...est, chats: out.size, clientes, fichasAt: new Date().toISOString() });
  }
  return out;
}

/** La ficha de un solo chat, sin leer los demás («qué onda con Ana»). */
export async function fichaDe(store, cfg, clave) {
  const x = await insumos(store);
  const c = x.index[clave];
  if (!c || !clave.startsWith("wa:")) return null;
  const id = clave.slice(3);
  const msgs = (await store.get(`inbox:c:${clave}`)) ?? [];
  return leerChat({ msgs, conv: c, lead: x.leads[clave], etiquetas: deNumero(x.etiquetas, id) ?? [], contacto: deNumero(x.contactos, id), difusionAt: x.recientes[clave], modelosExtra: modelosDe(x.inventario), tz: cfg.zonaHoraria || TZ });
}

/** Una línea con lo que Sofía sabe del chat: «📚 CR-V · 🔥 caliente · pidió prueba de manejo hace 3 d · llegó oct 2026». */
export function lineaFicha(f, ahora = Date.now(), { conCita = false, tz = TZ } = {}) {
  if (!f) return "";
  const ev = evaluar(f, ahora, { conCita });
  return `📚 ${[f.modelos?.length ? f.modelos.slice(0, 3).join(", ") : null, `${ICONO_CALOR[ev.calor] ?? ""} ${NOMBRE_CALOR[ev.calor] ?? ev.calor}`, ev.motivo, f.primerAt && `llegó ${mesTexto(f.primerAt, tz)}`].filter(Boolean).join(" · ")}`;
}

/** Chats con cita apartada (de hace 7 días en adelante): con cita, el cliente está caliente. */
const conCitaDe = (citas, ahora) => new Set(citas.filter((c) => c.estado === "apartada" && Date.parse(c.id) > ahora - 7 * DIA).map((c) => `${c.canal || "wa"}:${c.cliente}`));

function mesTexto(isoFecha, tz) {
  if (!isoFecha) return "";
  const [y, m] = mesLocal(isoFecha, tz).split("-");
  return `${MESES_CORTOS[Number(m) - 1]} ${y}`;
}

function filaDe(clave, f, ev, q, tz) {
  const modelo = q.modelos?.length ? (q.modelos.includes(f.modelo) ? f.modelo : q.modelos.find((m) => f.modelos?.includes(m)) ?? f.modelo) : f.modelo;
  return {
    clave, id: clave.slice(3), final: clave.slice(-4), nombre: f.nombre || "", modelo: modelo || null, modelos: f.modelos ?? [],
    calor: ev.calor, situacion: ev.situacion, motivo: ev.motivo, dias: ev.dias,
    ultimo: String(f.ultimoTexto ?? "").slice(0, 90), ultimoAt: f.ultimoAt, ultimoDir: f.ultimoDir, mes: mesTexto(f.primerAt, tz), primerAt: f.primerAt,
  };
}
const ordenFilas = (a, b) => (RANGO_CALOR[a.calor] ?? 9) - (RANGO_CALOR[b.calor] ?? 9) || Number(b.situacion === "te-espera") - Number(a.situacion === "te-espera") || String(b.ultimoAt ?? "").localeCompare(String(a.ultimoAt ?? ""));

/** Quiénes cumplen los filtros: { total, cuentas { caliente, tibio, frio, teEspera, noContesta }, filas (≤max), sinDatos, descripcion, conocidos }. */
export async function consultar(store, cfg, filtros = {}, ahora = new Date(), { max = 50 } = {}) {
  const q = filtrosSeguros(filtros);
  const t = ahora.getTime();
  const tz = cfg.zonaHoraria || TZ;
  const x = await insumos(store);
  const todas = await fichas(store, cfg, x);
  const conCita = conCitaDe(x.citas, t);
  const soloEstos = q.claves ? new Set(q.claves) : null;
  let filas = [];
  let sinDatos = 0;
  for (const [clave, f] of todas) {
    if (soloEstos && !soloEstos.has(clave)) continue;
    const ev = evaluar(f, t, { conCita: conCita.has(clave) });
    if (!cumple(f, ev, q)) {
      if (!q.desconocidos && f.tipo === "desconocido" && !f.negocio && cumple(f, ev, { ...q, desconocidos: true })) sinDatos++;
      continue;
    }
    filas.push(filaDe(clave, f, ev, q, tz));
  }
  filas.sort(ordenFilas);
  if (q.limite) filas = filas.slice(0, q.limite);
  const cuentas = { caliente: 0, tibio: 0, frio: 0, teEspera: 0, noContesta: 0 };
  for (const r of filas) {
    if (cuentas[r.calor] !== undefined) cuentas[r.calor]++;
    if (r.situacion === "te-espera") cuentas.teEspera++;
    if (r.situacion === "no-contesta") cuentas.noContesta++;
  }
  return { total: filas.length, cuentas, filas: filas.slice(0, max), sinDatos, descripcion: describir(q), conocidos: todas.size };
}

/**
 * «¿A quién le hablo hoy?»: los 10 con más chance, con el motivo. Suma: te espera (≤7 días), pidió algo caliente (≤14),
 * Caliente por Mario o etiqueta, le mandaste precio/corrida y lleva 2–10 días callado. Fuera: cita hoy o mañana,
 * quien dijo que ya compró o que no le escribas, difusión en ≤3 días y a quien le escribiste hace menos de 24 h.
 */
export async function oportunidades(store, cfg, ahora = new Date(), { max = 10 } = {}) {
  const t = ahora.getTime();
  const tz = cfg.zonaHoraria || TZ;
  const x = await insumos(store);
  const todas = await fichas(store, cfg, x);
  const conCita = conCitaDe(x.citas, t);
  const hoy = diaLocal(t, tz), manana = diaLocal(t + DIA, tz);
  const citaPronto = new Set(x.citas.filter((c) => c.estado === "apartada" && [hoy, manana].includes(diaLocal(Date.parse(c.id), tz))).map((c) => `${c.canal || "wa"}:${c.cliente}`));
  const dias = (iso) => (iso ? (t - Date.parse(iso)) / DIA : Infinity);
  const lista = [];
  for (const [clave, f] of todas) {
    if (f.tipo !== "cliente" || f.negocio || f.noEscribir || f.perdidoAt || citaPronto.has(clave)) continue;
    if (dias(x.recientes[clave]) < 3) continue;
    if (f.ultimoDir === "out" && dias(f.ultimoManualAt) < 1) continue; // le escribiste hace poco: espera su respuesta
    const ev = evaluar(f, t, { conCita: conCita.has(clave) });
    if (["perdido", "cerrado"].includes(ev.calor)) continue;
    let puntos = 0;
    if (ev.situacion === "te-espera" && dias(f.ultimoAt) <= 7) puntos += 50 - dias(f.ultimoAt) * 4;
    if (ev.senalCaliente) puntos += 40;
    if (ev.calor === "caliente" && ["mario", "etiqueta", "sofia"].includes(ev.por)) puntos += 30;
    if (f.corridaAt && ev.situacion === "no-contesta" && dias(f.corridaAt) >= 2 && dias(f.corridaAt) <= 10) puntos += 25;
    if (ev.senalTibia) puntos += 10;
    if (puntos <= 0) continue;
    lista.push({ ...filaDe(clave, f, ev, {}, tz), puntos: Math.round(puntos) });
  }
  return lista.sort((a, b) => b.puntos - a.puntos || String(b.ultimoAt).localeCompare(String(a.ultimoAt))).slice(0, max);
}
function diaLocal(ms, tz) {
  try { return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms)); } catch { return new Date(ms).toISOString().slice(0, 10); }
}

/**
 * A quiénes les llegaría una difusión con esos filtros. Exclusiones duras (no se pueden pedir): personal, quien pidió
 * no recibir o que borren sus datos, el número propio y a quien ya le llegó una difusión hace menos de 3 días.
 * Postventa, perdidos y vendidos solo si se piden; chats sin plática en más de 12 meses solo si se pide esa fecha.
 */
export async function audienciaConsulta(store, cfg, filtros = {}, ahora = new Date(), { propio = "" } = {}) {
  const q = filtrosSeguros(filtros);
  const t = ahora.getTime();
  const tz = cfg.zonaHoraria || TZ;
  const x = await insumos(store);
  const todas = await fichas(store, cfg, x);
  const conCita = conCitaDe(x.citas, t);
  const soloEstos = q.claves ? new Set(q.claves) : null;
  const viejoOk = (q.fechas ?? []).some((r) => Date.parse(r.desde) < t - 365 * DIA) || (q.diasSinHablar ?? 0) >= 300;
  const propio10 = String(propio ?? "").replace(/\D/g, "").slice(-10);
  const lista = [];
  const excluidos = { personal: 0, noEscribir: 0, recientes: 0, viejos: 0 };
  for (const [clave, f] of todas) {
    if ((propio10 && clave.endsWith(propio10)) || (soloEstos && !soloEstos.has(clave))) continue;
    const ev = evaluar(f, t, { conCita: conCita.has(clave) });
    if (!cumple(f, ev, q)) continue;
    const l = x.leads[clave] ?? {};
    if (l.personal || l.tipo === "personal") { excluidos.personal++; continue; }
    if (f.noEscribir || l.noPromociones || l.pideBorrar) { excluidos.noEscribir++; continue; }
    if (x.recientes[clave] && t - Date.parse(x.recientes[clave]) < 3 * DIA) { excluidos.recientes++; continue; }
    if (!viejoOk && f.ultimoAt && t - Date.parse(f.ultimoAt) > 365 * DIA) { excluidos.viejos++; continue; }
    const r = filaDe(clave, f, ev, q, tz);
    lista.push({ clave, id: r.id, final: r.final, nombre: r.nombre, modelo: r.modelo, calor: r.calor, situacion: r.situacion, mes: r.mes, dias: r.dias, ultimoAt: f.ultimoAt, primerAt: f.primerAt, motivo: r.motivo });
  }
  lista.sort(ordenFilas);
  return { lista: q.limite ? lista.slice(0, q.limite) : lista, excluidos, descripcion: describir(q) };
}

/** Tope del día para una difusión: si más del 30% lleva más de 60 días sin hablar, 50 al día (cuida el número); si no, 200. */
export const topeDifusion = (lista) => (lista.length && lista.filter((d) => (d.dias ?? 0) > 60).length / lista.length > 0.3 ? 50 : 200);

// ───────── Importar chats viejos sin desordenar nada y sin crear prospectos ─────────

/**
 * chats: [{ id: "5218111111111", nombre, mensajes: [{ id, dir: "in"|"out", type, text, at, broadcast? }] }]
 * Une con lo guardado (sin duplicar), ordena por fecha, deja los 500 más nuevos y escribe el índice UNA vez por lote,
 * releyéndolo justo antes para no pisar lo que llegó en vivo. Nunca crea prospectos ni contesta.
 */
export async function importarHistorial(store, chats = [], { max = 500 } = {}) {
  const cambios = new Map();
  let mensajes = 0;
  const index0 = (await store.get("inbox:index")) ?? {};
  for (const ch of chats) {
    const vs = variantes(ch?.id);
    if (!/^\d{6,20}$/.test(vs[0])) continue;
    const peer = vs.find((v) => index0[`wa:${v}`]) ?? vs.find((v) => cambios.has(`wa:${v}`)) ?? vs[0];
    const clave = `wa:${peer}`;
    const nombre = String(ch.nombre ?? "").trim().slice(0, 60);
    const nuevos = [];
    for (const m of ch.mensajes ?? []) {
      if (!m?.id || !m.at || Number.isNaN(Date.parse(m.at))) continue;
      const dir = m.dir === "out" ? "out" : "in";
      nuevos.push({ id: String(m.id), dir, type: m.type || "text", text: String(m.text ?? "").slice(0, 4000), at: new Date(m.at).toISOString(), ...(dir === "out" ? { desdeApp: true } : {}), ...(m.broadcast ? { broadcast: true } : {}) });
    }
    // Leer, unir y guardar la plática sin otras esperas en medio (lo que llega en vivo no se pierde).
    const lista = (await store.get(`inbox:c:${clave}`)) ?? [];
    const ids = new Set(lista.map((m) => m.id).filter(Boolean));
    let agregados = 0;
    for (const m of nuevos) if (!ids.has(m.id)) { ids.add(m.id); lista.push(m); agregados++; }
    const previo = cambios.get(clave);
    if (!agregados) {
      if (index0[clave] && !index0[clave].name && nombre && !previo) cambios.set(clave, { id: peer, name: nombre, count: 0 });
      continue;
    }
    const primero = isoMin(...lista.map((m) => m.at));
    lista.sort((a, b) => String(a.at).localeCompare(String(b.at)));
    if (lista.length > max) lista.splice(0, lista.length - max);
    await store.put(`inbox:c:${clave}`, lista);
    mensajes += agregados;
    const ult = lista.at(-1);
    const salientes = lista.filter((m) => m.dir === "out" && !m.auto);
    cambios.set(clave, {
      id: peer, name: nombre || previo?.name || "", count: (previo?.count ?? 0) + agregados,
      lastAt: ult.at, lastText: String(ult.text || (ult.type && ult.type !== "text" ? `[${ult.type}]` : "")).slice(0, 200), lastDir: ult.dir,
      lastInAt: isoMax(...lista.filter((m) => m.dir === "in").map((m) => m.at)),
      lastManualAt: isoMax(...salientes.map((m) => m.at)),
      lastAppAt: isoMax(...salientes.filter((m) => m.desdeApp).map((m) => m.at)),
      primerAt: isoMin(primero, previo?.primerAt),
    });
  }
  if (cambios.size) {
    const index = (await store.get("inbox:index")) ?? {};
    for (const [clave, c] of cambios) {
      const b = index[clave];
      if (!b) {
        if (!c.lastAt) continue; // sin mensajes no se crea un chat vacío
        index[clave] = { channel: "wa", id: c.id, name: c.name, lastAt: c.lastAt, lastText: c.lastText, lastDir: c.lastDir, lastInAt: c.lastInAt ?? null, count: c.count, primerAt: c.primerAt,
          ...(c.lastManualAt ? { lastManualAt: c.lastManualAt } : {}), ...(c.lastAppAt ? { lastAppAt: c.lastAppAt } : {}) };
        continue;
      }
      const masNuevo = c.lastAt && (!b.lastAt || c.lastAt > b.lastAt);
      const manual = isoMax(b.lastManualAt, c.lastManualAt), app = isoMax(b.lastAppAt, c.lastAppAt);
      index[clave] = {
        ...b, name: b.name || c.name || "",
        ...(masNuevo ? { lastAt: c.lastAt, lastText: c.lastText, lastDir: c.lastDir } : {}),
        lastInAt: isoMax(b.lastInAt, c.lastInAt), count: (b.count ?? 0) + c.count, primerAt: isoMin(b.primerAt, c.primerAt),
        ...(manual ? { lastManualAt: manual } : {}), ...(app ? { lastAppAt: app } : {}),
      };
    }
    await store.put("inbox:index", index);
  }
  return { chats: [...cambios.values()].filter((c) => c.count).length, mensajes };
}

/** Lo que entrega sincronizarPendientes (formato del webhook de Meta) en el formato de importarHistorial. */
export function chatsDeEventos(body) {
  const porPeer = new Map();
  const fecha = (ts) => { const d = new Date(Number(ts) * 1000); return Number.isNaN(d.getTime()) ? null : d.toISOString(); };
  const texto = (m) => m.text?.body ?? m[m.type]?.caption ?? "";
  const chat = (peer) => { if (!porPeer.has(peer)) porPeer.set(peer, { id: peer, nombre: "", mensajes: [] }); return porPeer.get(peer); };
  for (const entry of body?.entry ?? []) for (const ch of entry.changes ?? []) {
    const v = ch.value ?? {};
    if (ch.field === "smb_message_echoes") {
      for (const m of v.message_echoes ?? []) if (m?.to && m.id) chat(String(m.to)).mensajes.push({ id: m.id, dir: "out", type: m.type, text: texto(m), at: fecha(m.timestamp) });
    } else if (ch.field === "messages") {
      const nombres = Object.fromEntries((v.contacts ?? []).map((c) => [c.wa_id, c.profile?.name ?? ""]));
      for (const m of v.messages ?? []) {
        if (!m?.from || !m.id) continue;
        const c = chat(String(m.from));
        if (!c.nombre && nombres[m.from]) c.nombre = nombres[m.from];
        c.mensajes.push({ id: m.id, dir: "in", type: m.type, text: texto(m), at: fecha(m.timestamp) });
      }
    }
  }
  return [...porPeer.values()];
}

// ───────── Leer TODO el WhatsApp (en segundo plano, sin contestar a nadie) ─────────
let leyendo = false;

export async function estadoLectura(store) {
  const e = (await store.get("lectura:estado")) ?? {};
  return { leyendo, chats: e.chats ?? 0, clientes: e.clientes ?? 0, hechos: e.hechos ?? 0, total: e.total ?? 0, mensajes: e.mensajes ?? 0, at: e.at ?? null, error: e.error ?? null, aviso: e.aviso ?? null, fichasAt: e.fichasAt ?? null, fase: e.fase ?? null };
}

/**
 * Lee el WhatsApp vinculado (todo lo que haya, con leerHistorial; con un conector viejo, los chats del último mes),
 * guarda los mensajes sin crear prospectos y deja lista la ficha de cada chat. Nunca le escribe a nadie.
 */
export async function leerWhatsApp(env, store, cfg = {}, { lote = 25, pausaMs = 1500 } = {}) {
  if (leyendo) return estadoLectura(store);
  if (!env.WA_WEB?.estado?.().ok) throw Object.assign(new Error("WhatsApp no está vinculado en la computadora."), { status: 409 });
  if (env.SIN_ESPERA) pausaMs = 0;
  leyendo = true;
  const guardar = async (cambios) => { const e = (await store.get("lectura:estado")) ?? {}; await store.put("lectura:estado", { ...e, ...cambios }); };
  try {
    await guardar({ inicio: new Date().toISOString(), error: null, aviso: null, hechos: 0, total: 0, mensajes: 0 });
    let hechos = 0, mensajes = 0;
    if (env.WA_WEB.leerHistorial) {
      // Todo el historial, por lotes y con cursor (se retoma aunque la computadora se reinicie).
      let cursor = (await store.get("lectura:cursor")) ?? {};
      for (let vuelta = 0; vuelta < 1000; vuelta++) {
        const r = await env.WA_WEB.leerHistorial({ cursor, lote });
        const imp = await importarHistorial(store, r.chats ?? []);
        cursor = r.cursor ?? cursor;
        await store.put("lectura:cursor", cursor);
        hechos = r.hechos ?? hechos + (r.revisados ?? (r.chats ?? []).length);
        mensajes += imp.mensajes;
        await guardar({ hechos, total: r.total ?? hechos, mensajes, fase: "historial" });
        if (!r.faltan) break;
        // WhatsApp Web ya ocupa mucha memoria: lo leído se queda y la próxima lectura sigue donde se quedó.
        if (r.pesado) { await guardar({ aviso: `Leí ${numero(hechos)} de ${numero(r.total ?? hechos)} chats; sigo en la próxima lectura para no llenar la memoria.` }); break; }
        if (pausaMs) await new Promise((ok) => setTimeout(ok, pausaMs));
      }
      if (env.WA_WEB.etiquetasPorChat) { const e = await env.WA_WEB.etiquetasPorChat().catch(() => null); if (e) await store.put("wa:etiquetas", e); }
      if (env.WA_WEB.contactosGuardados) { const c = await env.WA_WEB.contactosGuardados().catch(() => null); if (c) await store.put("wa:contactos", c); }
    } else {
      const s = await env.WA_WEB.sincronizarPendientes({ todos: true });
      const chats = chatsDeEventos(s.body);
      for (let i = 0; i < chats.length; i += lote) {
        const imp = await importarHistorial(store, chats.slice(i, i + lote));
        hechos = Math.min(chats.length, i + lote);
        mensajes += imp.mensajes;
        await guardar({ hechos, total: chats.length, mensajes, fase: "ultimo-mes" });
        await ceder();
      }
    }
    const todas = await fichas(store, cfg);
    await guardar({ at: new Date().toISOString(), chats: todas.size, clientes: [...todas.values()].filter((f) => f.tipo === "cliente").length, hechos, mensajes });
  } catch (e) {
    await guardar({ error: e.message ?? String(e), at: new Date().toISOString() }).catch(() => {});
    throw e;
  } finally { leyendo = false; }
  return estadoLectura(store);
}

// ───────── Lo que contesta Sofía (app y chat «Tú») ─────────

const MENSAJE_BASE = "¡Hola {nombre}! ¿Sigues buscando {modelo}? Esta semana te puedo armar una corrida a tu medida o apartarte una prueba de manejo. Si ya no te interesa, dime y no te escribo más 🙂";
/** El mensaje de una difusión: el que dictó Mario (con saludo si no lo trae) o uno neutral con salida. */
export function mensajeDifusion(dicho) {
  const m = String(dicho ?? "").trim();
  if (!m) return MENSAJE_BASE;
  const s = m.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  return /\{nombre\}/.test(m) || /^[¡!]?\s*(hola|buen|que tal|feliz|saludos)/.test(s) ? m : `¡Hola {nombre}! ${m}`;
}

const lineaFila = (r, i) => `${i + 1}. ${r.nombre || `…${r.final}`}${r.modelo ? ` — ${r.modelo}` : ""} ${ICONO_CALOR[r.calor] ?? ""} ${r.motivo || ""}`.replace(/\s+/g, " ").trim();
const cuentasTexto = (c) => [c.caliente && `🔥 ${c.caliente}`, c.tibio && `🌤️ ${c.tibio}`, c.frio && `❄️ ${c.frio}`, c.teEspera && `⏳ ${c.teEspera} te esperan`].filter(Boolean).join(" · ");
const numero = (n) => Number(n ?? 0).toLocaleString("es-MX");

export function textoLectura(e) {
  if (e.leyendo) return `📚 Leyendo tu WhatsApp${e.total ? `: ${numero(e.hechos)} de ${numero(e.total)} chats` : "…"} (sin contestarle a nadie).`;
  if (!e.chats) return "📚 Todavía no he leído tus chats. Dime «lee todos los chats» y lo hago sin contestarle a nadie.";
  return `📚 Conozco ${numero(e.chats)} chats · ${numero(e.clientes)} clientes${e.at ? ` (última lectura ${haceTexto(e.at)})` : ""}.${e.error ? `\n⚠️ La última lectura falló: ${e.error}` : ""}${e.aviso ? `\n⏸️ ${e.aviso}` : ""}`;
}

/**
 * Lo que entiende el lector de consultas (sin IA). Devuelve null si no es para él.
 *  consulta      → { tipo: "consulta", respuesta, consulta (filtros), descripcion, resultado }
 *  oportunidades → { tipo: "oportunidades", respuesta, resultado: { filas } }
 *  masivo        → { tipo: "masivo", consulta, mensaje, descripcion, total, respuesta } · { tipo: "masivo", flujo: "orden" } (foto, citas)
 *  lectura       → { tipo: "lectura", respuesta, lectura }
 */
export async function jarvisConsulta(env, store, cfg, texto, ahora = new Date(), { leerEnFondo = true, soloConFiltros = false } = {}) {
  const tz = cfg.zonaHoraria || TZ;
  const ctx = await store.get("jarvis:contexto");
  const c = entenderConsulta(texto, { ahora: ahora.getTime(), tz, previo: ctx, modelosExtra: modelosDe(await store.get("ventas:inventario")) });
  if (!c || c.intencion === "difusion") return null;
  // «pendientes» a secas es el resumen de siempre; «pendientes de octubre» o «de CR-V» ya es una búsqueda.
  if (soloConFiltros && (c.intencion !== "consulta" || !Object.keys(c.filtros ?? {}).some((k) => !["situacion", "fechaTexto", "fechaDe", "todos"].includes(k)))) return null;
  const recordar = (filtros, descripcion) => store.put("jarvis:contexto", { filtros, descripcion, at: ahora.getTime() });
  switch (c.intencion) {
    case "olvidar":
      await store.put("jarvis:contexto", null);
      return { tipo: "consulta", consulta: null, respuesta: "🧹 Listo, empiezo de cero. ¿Qué buscas? (ej. «interesados en CR-V», «clientes de octubre»)" };
    case "lectura-estado": {
      const e = await estadoLectura(store);
      return { tipo: "lectura", lectura: e, respuesta: textoLectura(e) };
    }
    case "leer": {
      if (!env.WA_WEB?.estado?.().ok) return { tipo: "lectura", lectura: await estadoLectura(store), respuesta: "📚 Para leer tus chats, WhatsApp tiene que estar vinculado en la computadora." };
      if (leerEnFondo) leerWhatsApp(env, store, cfg).catch((e) => console.warn(`Lectura: ${e.message ?? e}`));
      return { tipo: "lectura", lectura: { ...(await estadoLectura(store)), leyendo: true }, respuesta: "📚 Va: leo todo tu WhatsApp sin contestarle a nadie. Tarda unos minutos; mientras tanto puedes seguir preguntándome." };
    }
    case "oportunidades": {
      const filas = await oportunidades(store, cfg, ahora);
      if (!filas.length) return { tipo: "oportunidades", resultado: { filas }, respuesta: `🎯 Hoy no veo a nadie urgente. ${textoLectura(await estadoLectura(store))}` };
      await recordar({ claves: filas.map((r) => r.clave) }, `los ${filas.length} de «¿a quién le hablo hoy?»`);
      return { tipo: "oportunidades", resultado: { filas }, respuesta: `🎯 *A quién hablarle hoy* (los ${filas.length} con más chance):\n${filas.map(lineaFila).join("\n")}` };
    }
    case "masivo": {
      if (c.foto || c.cita) return { tipo: "masivo", flujo: "orden" };
      if (c.faltaQuien) return { tipo: "pregunta", respuesta: "📣 ¿A quiénes? Dime por ejemplo «mándales a los interesados en CR-V de octubre: …» o «a los calientes diles que…». A todos tus clientes solo si me dices «a todos»." };
      const propio = String(env.WA_WEB?.estado?.()?.phone ?? "").replace(/\D/g, "");
      const aud = await audienciaConsulta(store, cfg, c.filtros, ahora, { propio });
      await recordar(c.filtros, c.descripcion);
      if (!aud.lista.length) return { tipo: "consulta", consulta: c.filtros, descripcion: c.descripcion, resultado: { total: 0, filas: [] }, respuesta: `📣 No hay a quién mandarle con eso (${c.descripcion}).${aud.excluidos.recientes ? ` ${aud.excluidos.recientes} ya recibieron una difusión hace menos de 3 días.` : ""}` };
      return { tipo: "masivo", consulta: c.filtros, mensaje: mensajeDifusion(c.mensaje), descripcion: c.descripcion, total: aud.lista.length,
        respuesta: `📣 Para: ${c.descripcion} (${aud.lista.length}). Te enseño la lista y el mensaje para que lo revises antes de mandar.` };
    }
    case "consulta": {
      const r = await consultar(store, cfg, c.filtros, ahora);
      await recordar(c.filtros, c.descripcion);
      if (!r.total) {
        return { tipo: "consulta", consulta: c.filtros, descripcion: c.descripcion, resultado: r,
          respuesta: `🔎 No encontré clientes con eso (${c.descripcion}).${r.sinDatos ? ` Hay ${r.sinDatos} chat(s) más sin datos de venta: dime «incluye desconocidos».` : ""}\n${textoLectura(await estadoLectura(store))}` };
      }
      const mas = r.total - Math.min(r.total, 8);
      return { tipo: "consulta", consulta: c.filtros, descripcion: c.descripcion, resultado: r,
        respuesta: [`🔎 *${c.descripcion.charAt(0).toUpperCase() + c.descripcion.slice(1)}*: ${r.total}`, cuentasTexto(r.cuentas), r.filas.slice(0, 8).map(lineaFila).join("\n"),
          mas > 0 ? `…y ${mas} más.` : "", r.sinDatos ? `(+${r.sinDatos} chats sin datos de venta)` : "", "Para escribirles: «mándales: tu mensaje»."].filter(Boolean).join("\n") };
    }
  }
  return null;
}
