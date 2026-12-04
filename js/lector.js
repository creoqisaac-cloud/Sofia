// Lector de chats SIN IA: de cada conversación de WhatsApp saca la ficha del contacto. Qué modelos le interesan,
// qué pidió y cuándo (precio, crédito, prueba de manejo…), si ya compró o pidió que no le escriban, desde cuándo
// platican y en qué quedó. Las etiquetas que Mario pone a mano en WhatsApp Business SUMAN, nunca reemplazan lo leído.
// Módulo PURO (sin red ni almacenamiento): lo usan el servidor (servidor/lectura.mjs) y las pruebas.
//
// leerChat() saca solo HECHOS con fecha (lo caro: recorrer los mensajes) y se puede guardar.
// evaluar() decide lo que depende del día de hoy (calor, «te espera», motivo) y es instantáneo.

export const VERSION_LECTOR = 1; // sube cuando cambian las reglas: las fichas guardadas se vuelven a leer

const DIA = 864e5;
const sa = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
/** Texto listo para buscar palabras: sin acentos, en minúsculas, letras y números separados por un espacio. */
export const plano = (s) => ` ${sa(s).replace(/([a-z])(\d)/g, "$1 $2").replace(/(\d)([a-z])/g, "$1 $2").replace(/[^a-z0-9]+/g, " ").trim()} `;
const isoMax = (...xs) => xs.filter(Boolean).sort().at(-1) ?? null;
const isoMin = (...xs) => xs.filter(Boolean).sort()[0] ?? null;

// ───────── Modelos (con los errores con que los escriben de verdad) ─────────
export const MODELOS = [
  ["City", ["city", "siti", "cyti"]],
  ["Civic", ["civic", "sivic", "civik", "sivik", "civick", "type r"]],
  ["Accord", ["accord", "acord", "accor"]],
  ["HR-V", ["hrv", "hr v", "jrv", "jr v", "hrb", "hr b", "h r v"]],
  ["BR-V", ["brv", "br v", "brb", "br b", "b r v"]],
  ["CR-V", ["crv", "cr v", "crb", "cr b", "c r v"]],
  ["Pilot", ["pilot", "pailot", "paylot"]],
  ["Odyssey", ["odyssey", "odisey", "odisei", "odysey", "odyssei", "odissey", "odysei"]],
];

/** Los modelos de fábrica más los que Mario tenga en Autos (p. ej. «ZR-V»). */
export function aliasModelos(extra = []) {
  const lista = MODELOS.map(([m, a]) => [m, a]);
  for (const nombre of extra) {
    const n = String(nombre ?? "").trim();
    const p = plano(n).trim();
    if (!p || p.length < 3 || lista.some(([m, a]) => m.toLowerCase() === n.toLowerCase() || a.includes(p))) continue;
    lista.push([n, [...new Set([p, p.replace(/ /g, "")])]]);
  }
  return lista;
}
const ALIAS_BASE = aliasModelos();

/** Modelos que menciona un texto ya «plano», en el orden en que aparecen: [{ modelo, pos }]. */
export function modelosEn(t, alias = ALIAS_BASE) {
  const out = [];
  for (const [modelo, nombres] of alias) {
    let pos = -1;
    for (const a of nombres) {
      const i = t.lastIndexOf(` ${a} `);
      if (i > pos) pos = i;
    }
    if (pos >= 0) out.push({ modelo, pos });
  }
  return out.sort((a, b) => a.pos - b.pos);
}

// ───────── Lo que dice el cliente ─────────
const SENALES = [
  ["precio", /\b(precio|precios|cuanto (cuesta|cuestan|sale|salen|esta|vale|valen|es|seria|me sale)|costo|cotiza\w*|corrida|lista de precios)\b/],
  ["credito", /\b(credito|financ\w*|mensualidad\w*|a meses|meses sin intereses|plan de pagos|pagos mensuales|buro)\b/],
  ["contado", /\b(de contado|al contado|pago de contado|en efectivo|cash)\b/],
  ["enganche", /\b(enganche|anticipo|cuanto (de|para el) enganche)\b/],
  ["aCuenta", /\b(a cuenta|toma de (mi )?(auto|carro|coche|camioneta)|toman (mi |el )?(auto|carro|coche|camioneta)|reciben (mi |el )?(auto|carro|coche)|valua\w*|avaluo|mi (auto|carro|coche|camioneta) (como|a) (parte|cuenta))\b/],
  ["prueba", /\b(prueba de manejo|manejarl[oa]|probarl[oa]|test drive|darle una vuelta|hacer la prueba)\b/],
  ["cita", /\b(cita|agendar|agendo|visitarl[oa]s|ir a (la )?agencia|paso a (la )?agencia|voy a (ir|pasar)|puedo (ir|pasar)|nos vemos (el|manana|hoy|en la)|ir a verl[oa]|pasar a verl[oa])\b/],
  ["aparta", /\b(apartar\w*|aparto|apartarl[oa]|lo aparto|la aparto|me l[oa] llevo|quiero cerrar|cerramos|cerrar el trato|firmar)\b/],
  ["disponibilidad", /\b(disponib\w*|existencia|en stock|colores|que color|en blanco|en negro|en gris|en rojo|entrega inmediata|cuando (llega|llegan|me la entregan))\b/],
  ["ubicacion", /\b(donde (estan|se ubican|queda|los encuentro)|ubicacion|direccion|como llego)\b/],
];
const CALIENTES = ["cita", "prueba", "enganche", "aparta"];
const TIBIAS = ["precio", "credito", "contado", "aCuenta"];
export const NOMBRE_SENAL = { precio: "precio", credito: "crédito", contado: "pago de contado", enganche: "enganche", aCuenta: "dar su auto a cuenta", prueba: "prueba de manejo", cita: "cita o visita", aparta: "apartarlo", disponibilidad: "disponibilidad o colores", ubicacion: "la ubicación" };

// El primer mensaje del anuncio de Facebook/Instagram («¡Hola! Quiero más información»).
const ANUNCIO = /\b(quiero mas informacion|quisiera mas informacion|me interesa (el|la|este|esta|su)|vi (su|tu) (anuncio|publicacion)|informacion (del|de la|sobre)|mas info|me pueden dar informacion|me das informacion)\b/;
// Ya no compra: pierde contra una señal de compra posterior («ya compré…» en 2025 y en 2026 pide la CR-V).
const PERDIDO = /\b(ya (lo |la |me )?compre|ya (adquiri|saque|me decidi por)|compre en otra|en otra agencia|con otra agencia|me fui (por|con) otr[oa]|ya tengo (auto|carro|camioneta|coche)|ya no me interesa|ya no estoy interesad[oa]|ya no (lo|la) (busco|quiero|necesito)|ya no busco|siempre no|ya no (voy a|vamos a) comprar)\b/;
// Pidió que no le escriban: exclusión dura (nunca recibe difusiones).
const NO_ESCRIBIR = /\b(no me (escribas|escriban|mandes|manden|envies|envien|molestes|molesten|contactes|contacten)|ya no me (escribas|escriban|mandes|manden)|dame de baja|darme de baja|denme de baja|me (des|den) de baja|dejen de (escribirme|mandarme)|deja de (escribirme|mandarme)|numero equivocado|se equivoco de numero|se equivocaron de numero|borra(r|n)? mi (numero|contacto|telefono)|eliminen mi (numero|contacto)|no soy (el|la) (persona|senor|senora)|no conozco (a )?ningun|unsubscribe)\b/;
const NO_ESCRIBIR_SOLO = /^ (stop|baja|alto|no gracias no me escriban) $/;
// Ya compró aquí: placas, factura, servicio… (postventa: no se le vende ni le llegan difusiones).
// («¿El precio incluye placas?» es de venta: una señal de compra en el mismo mensaje o después gana.)
const POSTVENTA = /\b(placas|factura|refactur\w*|tarjeta de circulacion|servicio de (los )?\d+|cita de servicio|mantenimiento|afinacion|tramite|gestor|entrega de mi|me (lo|la) entregaron|ya me (lo|la) entregaron|devoluci\w*|reembolso|carta factura|pedimento|valer la garantia|por garantia)\b/;
// Solo «gracias», «ok», «👍»: el cliente no espera respuesta.
const ACUSE = /^ (ok|okay|okey|oki|va|vale|sale|si|sip|gracias|muchas gracias|mil gracias|perfecto|excelente|muy bien|listo|de nada|igualmente|bendiciones|saludos|buen dia|buenas noches|ok gracias|si gracias|gracias igualmente|enterado|entendido)( (gracias|igualmente|saludos|bendiciones))* $/;

// ───────── Lo que manda Mario ─────────
const CORRIDA = /\b(corrida|mensualidad\w*|enganche|cotizacion|precio de lista|plazo de \d+|a \d+ meses|tasa|bono de|descuento de)\b/;
const CIFRA = /\$\s?\d|\b\d{2,3}[,.]\d{3}\b|\b\d{3} ?mil\b/;

// ───────── Etiquetas de WhatsApp Business y nombre con que Mario guardó el contacto ─────────
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
// Abreviaturas sin confusión («mar», «may» y «ago» son palabras comunes: no cuentan).
const MES_CORTO = { ene: 1, feb: 2, abr: 4, jun: 6, jul: 7, sep: 9, sept: 9, set: 9, oct: 10, nov: 11, dic: 12, setiembre: 9 };
const ETQ = {
  caliente: /\b(caliente|calientes|prioridad|urgente|hot)\b/,
  prospecto: /\b(prospectos?|clientes?|cliente potencial|seguimiento|interesad[oa]s?|leads?|cotizacion|nuevo)\b/,
  postventa: /\b(post ?venta|servicio|tramite|entregad[oa]s?|placas)\b/,
  personal: /\b(personal|amig[oa]s?|familia|familiares?|compas?)\b/,
  cerrado: /\b(vendid[oa]s?|cerrad[oa]s?|venta cerrada|ya compro|facturad[oa]s?)\b/,
  perdido: /\b(perdid[oa]s?|no interesad[oa]s?|descartad[oa]s?|no contesta)\b/,
  cita: /\b(cita|citas|visita|agendad[oa])\b/,
};

/** Meses que nombra un texto plano: [{ mes (1-12), anio|null }]. */
export function mesesEnTexto(t, { cortos = true } = {}) {
  const out = [];
  const palabras = t.trim().split(" ");
  for (let i = 0; i < palabras.length; i++) {
    const w = palabras[i];
    let mes = MESES.indexOf(w) + 1;
    if (!mes && cortos) mes = MES_CORTO[w] ?? 0;
    if (!mes) continue;
    const sig = palabras[i + 1] === "de" || palabras[i + 1] === "del" ? palabras[i + 2] : palabras[i + 1];
    const anio = /^(19|20)\d{2}$/.test(sig ?? "") ? Number(sig) : /^\d{2}$/.test(sig ?? "") && palabras[i + 1] !== "de" ? 2000 + Number(sig) : null;
    out.push({ mes, anio });
  }
  return out;
}

/** «2026-10» en la zona de la agencia. */
export function mesLocal(iso, tz = "America/Monterrey") {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit" }).formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
    return `${p.year}-${p.month}`;
  } catch { return String(iso ?? "").slice(0, 7); }
}

/**
 * Lee un chat y devuelve su ficha de hechos.
 * c: { msgs [{ id, dir, text, at, auto?, broadcast?, type? }], conv (inbox:index), lead (leads:index), etiquetas [nombres],
 *      contacto { guardado, push, negocio }, difusionAt (última difusión que le llegó), modelosExtra [modelos de Autos], tz }
 */
export function leerChat({ msgs = [], conv = {}, lead = {}, etiquetas = [], contacto = null, difusionAt = null, modelosExtra = [], tz = "America/Monterrey" } = {}) {
  conv = conv ?? {};
  lead = lead ?? {};
  const alias = modelosExtra.length ? aliasModelos(modelosExtra) : ALIAS_BASE;
  const difusionMs = difusionAt ? Date.parse(difusionAt) : NaN;
  // Lo que no dice nada del cliente: respuestas automáticas de Sofía, difusiones y listas de difusión.
  const ignorado = (m) => m.auto || m.broadcast || (m.dir === "out" && Number.isFinite(difusionMs) && Math.abs(Date.parse(m.at) - difusionMs) <= 3 * 60e3);
  const puntos = {};
  const suma = (modelo, p) => { puntos[modelo] = (puntos[modelo] ?? 0) + p; };
  const senales = {};
  // positivoAt: dijo un modelo o pidió algo de compra (le gana a «ya compré» anterior).
  // compraAt: solo lo que pidió de compra (precio, crédito, cita…): «las placas de mi CR-V» sigue siendo postventa.
  let ultimoModeloCliente = null, positivoAt = null, compraAt = null, perdidoAt = null, postventaAt = null, corridaAt = null, noEscribir = false;
  let primerIn = null, ultimo = null, ultimoInAt = null, ultimoManualAt = null, ultimoOutAt = null, deMario = 0, delCliente = 0;
  const meses = new Set();
  for (const m of msgs) {
    if (!m || !m.at) continue;
    meses.add(mesLocal(m.at, tz));
    if (!ultimo || String(m.at) >= String(ultimo.at)) ultimo = m;
    if (m.dir === "in") ultimoInAt = isoMax(ultimoInAt, m.at);
    else ultimoOutAt = isoMax(ultimoOutAt, m.at);
    if (ignorado(m)) continue;
    const t = plano(m.text);
    if (m.dir === "in") {
      delCliente++;
      if (!primerIn && t.trim()) primerIn = m;
      if (!t.trim()) continue;
      const vistos = modelosEn(t, alias);
      for (const x of vistos) suma(x.modelo, 2);
      if (vistos.length) { ultimoModeloCliente = vistos.at(-1).modelo; positivoAt = isoMax(positivoAt, m.at); }
      for (const [nombre, re] of SENALES) if (re.test(t)) { senales[nombre] = isoMax(senales[nombre], m.at); if (nombre !== "ubicacion") { positivoAt = isoMax(positivoAt, m.at); compraAt = isoMax(compraAt, m.at); } }
      if (PERDIDO.test(t)) perdidoAt = isoMax(perdidoAt, m.at);
      if (NO_ESCRIBIR.test(t) || NO_ESCRIBIR_SOLO.test(t)) noEscribir = true;
      if (POSTVENTA.test(t)) postventaAt = isoMax(postventaAt, m.at);
    } else {
      deMario++;
      ultimoManualAt = isoMax(ultimoManualAt, m.at);
      if (!t.trim()) continue;
      const distintos = [...new Set(modelosEn(t, alias).map((x) => x.modelo))];
      if (distintos.length >= 3) continue; // catálogo o lista de precios: no dice qué quiere ESTE cliente
      for (const modelo of distintos) suma(modelo, 1);
      if (CORRIDA.test(t) || CIFRA.test(String(m.text ?? ""))) corridaAt = isoMax(corridaAt, m.at);
      if (POSTVENTA.test(t) && /\b(placas|factura|entrega|tramite|servicio|garantia)\b/.test(t)) postventaAt = isoMax(postventaAt, m.at);
    }
  }
  // Etiquetas de WhatsApp Business (las pone Mario a mano; Sofía también pone Caliente, Cita y Prospecto).
  const mesesEtiqueta = [];
  const etq = { caliente: false, prospecto: false, postventa: false, personal: false, cerrado: false, perdido: false, cita: false };
  let modeloEtiqueta = null;
  for (const nombre of etiquetas ?? []) {
    const t = plano(nombre);
    for (const x of mesesEnTexto(t)) mesesEtiqueta.push(x);
    for (const x of modelosEn(t, alias)) { suma(x.modelo, 3); modeloEtiqueta = modeloEtiqueta ?? x.modelo; }
    for (const [k, re] of Object.entries(ETQ)) if (re.test(t)) etq[k] = true;
  }
  // Cómo lo guardó Mario en su agenda («Juan CRV oct»): también es una pista.
  let pistaDeNombre = false;
  if (contacto?.guardado) {
    const t = plano(contacto.guardado);
    for (const x of modelosEn(t, alias)) { suma(x.modelo, 2); pistaDeNombre = true; }
    for (const x of mesesEnTexto(t)) { mesesEtiqueta.push({ ...x, deNombre: true }); pistaDeNombre = true; }
    if (/\b(cliente|prospecto|honda)\b/.test(t)) pistaDeNombre = true;
  }
  // Lo que ya anotó Sofía (vendedora o IA de fondo) en el prospecto.
  let modeloLead = null;
  if (lead.interes) for (const x of modelosEn(plano(lead.interes), alias)) { suma(x.modelo, 2); modeloLead = modeloLead ?? x.modelo; }
  if (lead.formaPago === "credito") senales.credito = isoMax(senales.credito, lead.actualizado);
  if (lead.formaPago === "contado") senales.contado = isoMax(senales.contado, lead.actualizado);
  if (lead.cita) senales.cita = isoMax(senales.cita, lead.actualizado);
  const anuncio = Boolean(lead.anuncio) || ANUNCIO.test(plano(primerIn?.text)) || ANUNCIO.test(plano(lead.primerMensaje));
  if (lead.postventa || lead.tipo === "postventa") postventaAt = isoMax(postventaAt, lead.actualizado || lead.at || "1970-01-01T00:00:00.000Z");

  const modelos = Object.entries(puntos).sort((a, b) => b[1] - a[1]).map(([m]) => m);
  const modelo = ultimoModeloCliente ?? modeloEtiqueta ?? modeloLead ?? modelos[0] ?? null;
  const perdido = perdidoAt && !(positivoAt && positivoAt > perdidoAt) ? perdidoAt : null;
  const hayVenta = Boolean(modelos.length || Object.keys(senales).some((k) => k !== "ubicacion") || corridaAt || anuncio
    || etq.prospecto || etq.caliente || etq.cita || etq.cerrado || modeloEtiqueta || mesesEtiqueta.some((x) => !x.deNombre) || pistaDeNombre
    || lead.interes || ["caliente", "tibio"].includes(lead.calor) || lead.cita || lead.quiereAsesor || lead.formaPago);
  let tipo;
  if (lead.tipoManual) tipo = lead.personal ? "personal" : lead.tipo === "postventa" ? "postventa" : "cliente";
  else if (etq.personal) tipo = "personal";
  else if (etq.postventa || (postventaAt && !(compraAt && compraAt >= postventaAt))) tipo = "postventa";
  else if (hayVenta) tipo = "cliente";
  else if (lead.personal || lead.tipo === "personal") tipo = "personal";
  else tipo = "desconocido";

  const nombre = String(lead.nombreCliente || contacto?.guardado || conv.name || lead.nombre || contacto?.push || "").trim().slice(0, 60);
  const ultTexto = String(ultimo?.text || (ultimo?.type && ultimo.type !== "text" ? `(${ultimo.type})` : "")).replace(/\s+/g, " ").trim();
  return {
    v: VERSION_LECTOR,
    tipo, modelos, modelo, senales, anuncio,
    perdidoAt: perdido, noEscribir: noEscribir || Boolean(lead.noPromociones || lead.pideBorrar), postventaAt,
    corridaAt,
    primerAt: isoMin(conv.primerAt, ...msgs.map((m) => m?.at), lead.at),
    ultimoAt: isoMax(conv.lastAt, ultimo?.at),
    ultimoDir: ultimo?.dir ?? conv.lastDir ?? null,
    ultimoTexto: ultTexto.slice(0, 120) || String(conv.lastText ?? "").slice(0, 120),
    ultimoAcuse: ultimo?.dir === "in" && (ACUSE.test(plano(ultimo.text)) || (Boolean(ultTexto) && !/[\p{L}\p{N}]/u.test(ultTexto))),
    ultimoInAt: isoMax(ultimoInAt, conv.lastInAt), ultimoManualAt: isoMax(ultimoManualAt, conv.lastManualAt), ultimoOutAt,
    mensajes: { cliente: delCliente, mario: deMario },
    meses: [...meses].sort(),
    mesesEtiqueta,
    etiquetas: { ...etq, modelo: modeloEtiqueta, nombres: (etiquetas ?? []).map(String).slice(0, 20) },
    nombre,
    negocio: Boolean(contacto?.negocio),
    lead: { calor: lead.calor ?? null, calorManual: Boolean(lead.calorManual), actualizado: lead.actualizado ?? null, quiereAsesor: Boolean(lead.quiereAsesor) },
  };
}

/** «hoy», «ayer», «hace 3 d», «hace 2 sem», «hace 4 meses». */
export function haceTexto(iso, ahora = Date.now()) {
  const d = Math.floor((Number(ahora) - Date.parse(iso)) / DIA);
  if (!Number.isFinite(d)) return "";
  if (d <= 0) return "hoy";
  if (d === 1) return "ayer";
  if (d < 14) return `hace ${d} d`;
  if (d < 60) return `hace ${Math.round(d / 7)} sem`;
  if (d < 365) return `hace ${Math.round(d / 30)} meses`;
  const a = Math.round(d / 365);
  return `hace ${a} año${a === 1 ? "" : "s"}`;
}

/**
 * Lo que cambia con el día: calor (🔥 cita/prueba/enganche/«lo aparto» en ≤14 días · 🌤️ precio/crédito/contado/a cuenta
 * en ≤30 · ❄️ lo demás), situación («te espera», «no contesta», «activo»), días sin hablar y el motivo en palabras.
 * Lo que puso Mario manda: su calor > vendido/perdido > lo que dijo el chat > etiqueta Caliente > reglas.
 */
export function evaluar(f, ahora = Date.now(), { conCita = false } = {}) {
  const t = typeof ahora === "number" ? ahora : new Date(ahora).getTime();
  const hace = (iso) => (iso ? (t - Date.parse(iso)) / DIA : Infinity);
  const s = f.senales ?? {};
  const dias = Number.isFinite(hace(f.ultimoAt)) ? Math.max(0, Math.floor(hace(f.ultimoAt))) : null;
  let situacion = "activo";
  if (f.ultimoDir === "in" && !f.ultimoAcuse) situacion = "te-espera";
  else if (f.ultimoDir === "out" && hace(f.ultimoAt) >= 2) situacion = "no-contesta";
  const calorLead = f.lead?.calor;
  let calor, por;
  const caliente = CALIENTES.filter((k) => hace(s[k]) <= 14).sort((a, b) => String(s[b]).localeCompare(String(s[a])))[0] ?? null;
  const tibia = TIBIAS.filter((k) => hace(s[k]) <= 30).sort((a, b) => String(s[b]).localeCompare(String(s[a])))[0] ?? null;
  if (f.lead?.calorManual && calorLead) { calor = calorLead; por = "mario"; }
  else if (["cerrado", "perdido"].includes(calorLead)) { calor = calorLead; por = "sofia"; }
  else if (f.etiquetas?.cerrado) { calor = "cerrado"; por = "etiqueta"; }
  else if (f.perdidoAt || f.noEscribir || f.etiquetas?.perdido) { calor = "perdido"; por = "chat"; }
  else if (f.etiquetas?.caliente) { calor = "caliente"; por = "etiqueta"; }
  else if (conCita || caliente) { calor = "caliente"; por = "reglas"; }
  else {
    calor = tibia ? "tibio" : "frio"; por = "reglas";
    // Lo que acaba de anotar Sofía (vendedora o IA de fondo) también cuenta, si es reciente.
    if (["caliente", "tibio"].includes(calorLead) && hace(f.lead?.actualizado) <= 14 && (calorLead === "caliente" || calor === "frio")) { calor = calorLead; por = "sofia"; }
  }
  // El motivo: lo más útil para Mario en una línea.
  const cuando = (iso) => haceTexto(iso, t);
  let motivo;
  if (situacion === "te-espera") motivo = `te escribió ${cuando(f.ultimoAt)}${f.ultimoTexto ? `: «${f.ultimoTexto.slice(0, 70)}»` : ""}`;
  else if (conCita) motivo = "tiene cita";
  else if (caliente) motivo = `pidió ${NOMBRE_SENAL[caliente]} ${cuando(s[caliente])}`;
  else if (f.corridaAt && hace(f.corridaAt) <= 30 && situacion === "no-contesta") motivo = `le mandaste precio o corrida ${cuando(f.corridaAt)} y no contestó`;
  else if (tibia) motivo = `preguntó ${NOMBRE_SENAL[tibia]} ${cuando(s[tibia])}`;
  else if (calor === "perdido") motivo = f.noEscribir ? "pidió que no le escribas" : "dijo que ya compró o ya no le interesa";
  else if (situacion === "no-contesta") motivo = `no contesta desde ${cuando(f.ultimoAt)}`;
  else motivo = f.ultimoAt ? `última plática ${cuando(f.ultimoAt)}` : "";
  return { calor, por, situacion, dias, motivo, senalCaliente: caliente, senalTibia: tibia };
}

export const ICONO_CALOR = { caliente: "🔥", tibio: "🌤️", frio: "❄️", cerrado: "✅", perdido: "✖️" };
