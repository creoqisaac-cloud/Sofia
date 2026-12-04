// Entiende lo que Mario le pide a Sofía sobre sus clientes, en sus palabras y SIN IA:
//   «Interesados en CRV» · «clientes de octubre» · «calientes que pidieron crédito» · «y de esos solo los calientes»
//   «¿a quién le hablo hoy?» · «mándale un mensaje a todos los interesados en HR-V: ya llegó la promo»
// Devuelve la intención y los filtros (un objeto simple que viaja entre la app, el chat «Tú» y el servidor).
// cumple() decide si la ficha de un chat (js/lector.js) entra en esos filtros. Módulo PURO.
import { plano, modelosEn, aliasModelos, NOMBRE_SENAL } from "./lector.js";

const DIA = 864e5;
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MES_CORTO = { ene: 1, feb: 2, abr: 4, jun: 6, jul: 7, sep: 9, sept: 9, set: 9, oct: 10, nov: 11, dic: 12, setiembre: 9, setiempre: 9 };
// Solo se adivinan los meses largos: «marco» (le marco), «junto», «mayor» o «abrir» no son meses.
const MESES_ADIVINABLES = ["septiembre", "octubre", "noviembre", "diciembre", "febrero"];
const NUM = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, quince: 15, veinte: 20, treinta: 30 };

function distancia(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
function mesDe(w) {
  const i = MESES.indexOf(w);
  if (i >= 0) return i + 1;
  if (MES_CORTO[w]) return MES_CORTO[w];
  if (w.length >= 5) for (const m of MESES_ADIVINABLES) if (distancia(w, m) <= (m.length >= 8 ? 2 : 1)) return MESES.indexOf(m) + 1;
  return 0;
}

// ───────── Fechas en la zona de la agencia ─────────
function local(ms, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", weekday: "short" })
    .formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute, dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday) };
}
/** Medianoche local (zona tz) del día y, m (1-12), d (puede pasarse del mes: se acomoda solo). */
function medianoche(y, m, d, tz) {
  const guess = Date.UTC(y, m - 1, d, 0, 0);
  const l = local(guess, tz);
  return guess - (Date.UTC(l.y, l.m - 1, l.d, l.h, l.min) - guess);
}
const iso = (ms) => new Date(ms).toISOString();
const rangoMes = (anio, mes, tz) => ({ desde: iso(medianoche(anio, mes, 1, tz)), hasta: iso(medianoche(anio, mes + 1, 1, tz)), meses: [{ mes, anio }] });

// ───────── El mensaje va aparte: lo que diga no debe ensuciar los filtros ─────────
export function separarMensaje(texto) {
  let orden = String(texto ?? "").trim();
  let mensaje = "";
  const comillas = /[«"“]([^»"”]{3,})[»"”]/.exec(orden);
  if (comillas) { mensaje = comillas[1]; orden = (orden.slice(0, comillas.index) + " " + orden.slice(comillas.index + comillas[0].length)).trim(); }
  if (!mensaje) {
    // «…diles que ya llegó la promo», «mándales que…», «con el mensaje …», «que diga …»
    const verbo = /\b(diles|dile|decirles|d[ií]ganles|m[aá]ndales|m[aá]ndale|escr[ií]beles|escr[ií]bele|av[ií]sales|av[ií]sale|env[ií]ales|env[ií]ale|com[eé]ntales|recu[eé]rdales|inf[oó]rmales)\s+que\s+([\s\S]{3,})$/i.exec(orden);
    const dicho = /\b(?:con el mensaje|que diga|el mensaje|este mensaje|mensaje)\s*:?\s+(?:de\s+)?(?=\S)([\s\S]{3,})$/i.exec(orden);
    if (verbo) { mensaje = verbo[2]; orden = orden.slice(0, verbo.index + verbo[1].length).trim(); }
    else if (dicho && !/^(a|para|de)\s/i.test(dicho[1])) { mensaje = dicho[1]; orden = orden.slice(0, dicho.index).trim(); }
  }
  if (!mensaje) {
    // «…a los de CR-V: ya llegó la promo» (no las horas «10:30»)
    const i = [...orden].findIndex((c, k, a) => c === ":" && !(/\d/.test(a[k - 1] ?? "") && /\d/.test(a[k + 1] ?? "")));
    if (i >= 0 && orden.slice(i + 1).trim().length >= 3) { mensaje = orden.slice(i + 1).trim(); orden = orden.slice(0, i).trim(); }
  }
  mensaje = mensaje.trim().replace(/^["«“']+|["»”']+$/g, "").trim();
  if (mensaje) mensaje = mensaje.charAt(0).toUpperCase() + mensaje.slice(1);
  return { orden, mensaje };
}

// ───────── Intenciones ─────────
const RE = {
  difParar: / (para|pausa|pausar|parar|deten|detener|frena|frenar|pon en pausa) (la |esa |mi )?difusion | ya no mandes | deja de mandar | no mandes mas | para de mandar /,
  difSeguir: / (sigue|seguir|continua|continuar|reanuda|reanudar|arranca) (con )?(la |esa |mi )?difusion /,
  difCancelar: / (cancela|cancelar|termina|terminar|borra|borrar|quita|quitar|elimina) (la |esa |mi )?difusion /,
  difEstado: / (como va|estado de|que paso con|como vamos con|cuantos van en|como vas con) (la |esa |mi )?difusion /,
  leer: / (lee|leer|leete|lean|revisa|revisar|analiza|analizar|escanea|escanear|aprende|aprendete|estudia) (todos |todas )?(los |mis |las |todo el )?(chats|conversaciones|mensajes|whatsapp|historial) | (lee|leete) todo /,
  lecturaEstado: / (como va|como vas con) (la )?lectura | cuantos chats (conoces|tienes|has leido|leiste|llevas|sabes) | que tanto (sabes|conoces|has leido) | cuantos clientes conoces /,
  olvidar: /^ (olvida|olvidalo|olvidate|limpia|borra|quita|reinicia) (el |los |la |las |ese |esos )?(filtro|filtros|busqueda|lista|contexto|todo)? $|^ (empieza|empezar|empecemos) de nuevo |^ desde cero $/,
  oportunidades: / (a )?quien(es)? (le |les )?(hablo|escribo|marco|llamo|doy seguimiento|contesto primero|atiendo|busco) | que hago hoy | prioridades | oportunidades | con quien (empiezo|sigo) | quien(es)? me (conviene|urge|urgen|convienen) | a quien(es)? (debo|deberia|tengo que) (hablar|escribir|marcar|llamar|contestar) | quien(es)? (estan|esta) mas caliente/,
  masivo: / (mandale|mandales|mandarles|mandarle|enviale|enviales|enviarles|escribele|escribeles|escribirles|hablale|hablales|diles|dile|decirles|avisales|avisale|recuerdales|invitales|ofreceles|comentales|felicitales|contactales|revive|revivelos|reactiva|reactivalos|difusion a|difundir|haz una difusion|manda (un )?mensaje|mandar (un )?mensaje|envia (un )?mensaje|mensaje a (todos|todas|los|las|mis|esos)) /,
  pregunta: / (dame|dime|quien|quienes|cuantos|cuantas|lista|listado|busca|buscame|muestrame|ensename|ver|filtra|cuales|interesados|interesadas|clientes|prospectos|tengo|hay|traeme|saca|sacame) /,
  referencia: / (esos|esas|ellos|ellas|de ahi|esa lista|los mismos|las mismas|estos|estas|de esa busqueda) /,
  siguiente: /^ (y|ahora|tambien|y ahora|pero|ahora solo) /,
  solo: /^ (solo|nada mas|nomas|unicamente|solamente) /,
  todos: / (todos|todas|todo el mundo|a todo mundo) /,
  desconocidos: / (todos (mis|los) (contactos|chats)|todo el mundo|a todo mundo|aunque no sean clientes|incluye(ndo)? desconocidos|sin datos de venta|incluye(ndo)? a todos) /,
  foto: / (foto|fotos|imagen|imagenes) /,
  confirmarCita: / (confirma|confirmales|recuerdales|recordatorio)\w* .*\bcita/,
};

// ───────── Filtros ─────────
function filtrosDe(t, { ahora, tz, alias }) {
  const f = {};
  // Modelos: «CRV o HRV», «que no sean de City».
  for (const { modelo, pos } of modelosEn(t, alias)) {
    const antes = t.slice(Math.max(0, pos - 26), pos + 1);
    if (/ (que no sean?|no sean|sin|menos|excepto|salvo|ni|no)( (de|del|la|el|los|las|en))? $/.test(antes)) (f.sinModelos ??= []).push(modelo);
    else (f.modelos ??= []).push(modelo);
  }
  // Fechas
  const ahoraL = local(ahora, tz);
  const palabras = t.trim().split(" ");
  const meses = [];
  palabras.forEach((w, i) => { const m = mesDe(w); if (m) meses.push({ mes: m, i }); });
  const anioDe = (i) => {
    const sig = palabras[i + 1] === "de" || palabras[i + 1] === "del" ? palabras[i + 2] : palabras[i + 1];
    if (/^(19|20)\d{2}$/.test(sig ?? "")) return Number(sig);
    const resto = ` ${palabras.slice(i + 1, i + 5).join(" ")} `;
    if (/^ (del |de )?(ano|anio) pasado /.test(resto)) return ahoraL.y - 1;
    if (/^ (de |del )?(este|esta) (ano|anio) /.test(resto)) return ahoraL.y;
    return null;
  };
  const anioPorDefecto = (mes) => (mes <= ahoraL.m ? ahoraL.y : ahoraL.y - 1); // el último que ya pasó (o el de ahora)
  let fechaTexto = "";
  if (meses.length) {
    const a = meses[0], b = meses.at(-1);
    const entre = meses.length >= 2 && new RegExp(` (de|desde|entre) ${palabras[a.i]} (a|al|hasta|y) (el mes de )?${palabras[b.i]} `).test(t);
    if (entre) {
      const anioB = anioDe(b.i) ?? anioDe(a.i) ?? anioPorDefecto(b.mes);
      const anioA = b.mes >= a.mes ? anioB : anioB - 1;
      const lista = [];
      for (let y = anioA, m = a.mes; y < anioB || (y === anioB && m <= b.mes); m === 12 ? (m = 1, y++) : m++) lista.push({ mes: m, anio: y });
      f.fechas = [{ desde: iso(medianoche(anioA, a.mes, 1, tz)), hasta: iso(medianoche(anioB, b.mes + 1, 1, tz)), meses: lista, anioDicho: Boolean(anioDe(b.i) ?? anioDe(a.i)) }];
      fechaTexto = `de ${MESES[a.mes - 1]} a ${MESES[b.mes - 1]} ${anioB}`;
    } else if (/ desde /.test(t) && new RegExp(` desde ${palabras[a.i]} `).test(t)) {
      const anio = anioDe(a.i) ?? anioPorDefecto(a.mes);
      f.fechas = [{ desde: iso(medianoche(anio, a.mes, 1, tz)), hasta: iso(ahora + DIA) }];
      fechaTexto = `desde ${MESES[a.mes - 1]} ${anio}`;
    } else {
      f.fechas = meses.map(({ mes, i }) => { const dicho = anioDe(i); return { ...rangoMes(dicho ?? anioPorDefecto(mes), mes, tz), mes, anio: dicho ?? anioPorDefecto(mes), anioDicho: Boolean(dicho) }; });
      fechaTexto = `en ${f.fechas.map((r) => `${MESES[r.mes - 1]} ${r.anio}`).join(" o ")}`;
    }
  } else {
    const anio = / (de|del|en|desde) (19|20)(\d{2}) /.exec(t);
    const inicioHoy = medianoche(ahoraL.y, ahoraL.m, ahoraL.d, tz);
    const ultimos = / (ultimos|ultimas|los ultimos|las ultimas|en los ultimos|en las ultimas) (\d{1,3}|un|una|dos|tres|cuatro|cinco|seis|siete|ocho|diez|quince|veinte|treinta) (dias|semanas|meses) /.exec(t);
    if (anio) {
      const y = Number(`${anio[2]}${anio[3]}`);
      f.fechas = [{ desde: iso(medianoche(y, 1, 1, tz)), hasta: iso(medianoche(y + 1, 1, 1, tz)), meses: Array.from({ length: 12 }, (_, i) => ({ mes: i + 1, anio: y })), anioDicho: true }];
      fechaTexto = `en ${y}`;
    } else if (/ (del|el|de este) (ano|anio) pasado /.test(t) && !/ hace /.test(t)) {
      const y = ahoraL.y - 1;
      f.fechas = [{ desde: iso(medianoche(y, 1, 1, tz)), hasta: iso(medianoche(y + 1, 1, 1, tz)), meses: Array.from({ length: 12 }, (_, i) => ({ mes: i + 1, anio: y })), anioDicho: true }];
      fechaTexto = `en ${y}`;
    } else if (ultimos) {
      const n = NUM[ultimos[2]] ?? Number(ultimos[2]);
      const u = ultimos[3] === "dias" ? 1 : ultimos[3] === "semanas" ? 7 : 30;
      f.fechas = [{ desde: iso(ahora - n * u * DIA), hasta: iso(ahora + 60e3) }];
      fechaTexto = `en los últimos ${n} ${ultimos[3] === "dias" ? "días" : ultimos[3]}`;
    } else if (/ (ultima semana|ultimo mes) /.test(t)) {
      const n = / ultima semana /.test(t) ? 7 : 30;
      f.fechas = [{ desde: iso(ahora - n * DIA), hasta: iso(ahora + 60e3) }];
      fechaTexto = n === 7 ? "en la última semana" : "en el último mes";
    } else if (/ (de|del|desde|en|que llegaron|que escribieron|que me escribieron|escribieron) hoy | hoy $/.test(t) && !RE.oportunidades.test(t)) {
      f.fechas = [{ desde: iso(inicioHoy), hasta: iso(inicioHoy + DIA + 3600e3) }];
      fechaTexto = "hoy";
    } else if (/ ayer /.test(t)) {
      f.fechas = [{ desde: iso(medianoche(ahoraL.y, ahoraL.m, ahoraL.d - 1, tz)), hasta: iso(inicioHoy) }];
      fechaTexto = "ayer";
    } else if (/ esta semana /.test(t)) {
      f.fechas = [{ desde: iso(medianoche(ahoraL.y, ahoraL.m, ahoraL.d - ((ahoraL.dow + 6) % 7), tz)), hasta: iso(ahora + 60e3) }];
      fechaTexto = "esta semana";
    } else if (/ (semana pasada|la otra semana) /.test(t)) {
      const lunes = ahoraL.d - ((ahoraL.dow + 6) % 7);
      f.fechas = [{ desde: iso(medianoche(ahoraL.y, ahoraL.m, lunes - 7, tz)), hasta: iso(medianoche(ahoraL.y, ahoraL.m, lunes, tz)) }];
      fechaTexto = "la semana pasada";
    } else if (/ (este mes|del mes) /.test(t)) {
      f.fechas = [{ ...rangoMes(ahoraL.y, ahoraL.m, tz), mes: ahoraL.m, anio: ahoraL.y }];
      fechaTexto = "este mes";
    } else if (/ (mes pasado|el otro mes) /.test(t)) {
      const y = ahoraL.m === 1 ? ahoraL.y - 1 : ahoraL.y, m = ahoraL.m === 1 ? 12 : ahoraL.m - 1;
      f.fechas = [{ ...rangoMes(y, m, tz), mes: m, anio: y }];
      fechaTexto = `el mes pasado (${MESES[m - 1]})`;
    }
  }
  if (f.fechas) {
    f.fechaTexto = fechaTexto;
    f.fechaDe = / (escribieron|escribio|me escribieron|hablaron|hablamos|platicaron|platicamos|platique|contestaron|activos|activas|movimiento|mensajes|escribe|hablo|platico) /.test(t) ? "actividad" : "llegada";
  }
  // Calor
  const calor = [];
  if (/ (caliente|calientes|hot) /.test(t)) calor.push("caliente");
  if (/ (tibio|tibios|tibia|tibias) /.test(t)) calor.push("tibio");
  if (/ (frio|frios|fria|frias) /.test(t)) calor.push("frio");
  if (/ (perdido|perdidos|perdida|perdidas|descartados) /.test(t)) calor.push("perdido");
  if (/ (vendido|vendidos|vendidas|cerrados|cerradas|ya compraron|compraron conmigo|ventas cerradas) /.test(t)) calor.push("cerrado");
  if (calor.length) f.calor = calor;
  // Situación de la plática
  if (/ (no (me )?(contestan|contestaron|responden|respondieron|contesta|responde|han contestado|han respondido)|dejaron de contestar|ya no contestan|me dejaron en visto|en visto|se enfriaron|sin contestarme|no me pelan|ghostearon) /.test(t)) f.situacion = "no-contesta";
  else if (/ (me esperan|esperan respuesta|estan esperando|esperando respuesta|no les he contestado|no he contestado|pendientes|les debo respuesta|debo respuesta|sin respuesta|me escribieron y no) /.test(t)) f.situacion = "te-espera";
  const hace = / (desde hace|hace mas de|mas de|hace|en) (\d{1,3}|un|una|dos|tres|cuatro|cinco|seis|siete|ocho|diez|quince|veinte|treinta) (dia|dias|semana|semanas|mes|meses) /.exec(t);
  if (hace && (f.situacion || / (sin hablar|no he hablado|no hablamos|no platicamos|no les he escrito|no le he escrito|sin escribir|olvidados) /.test(t) || / desde hace | hace mas de /.test(t))) {
    const n = NUM[hace[2]] ?? Number(hace[2]);
    f.diasSinHablar = n * (/^d/.test(hace[3]) ? 1 : /^s/.test(hace[3]) ? 7 : 30);
    // «desde hace una semana» no es una fecha de llegada
    if (f.fechas && !meses.length && f.fechaTexto?.startsWith("en los últimos")) { delete f.fechas; delete f.fechaTexto; delete f.fechaDe; }
  }
  // Lo que pidió el cliente (cualquiera de las señales) y lo que les mandó Mario
  const senales = [];
  if (/ (credito|financiamiento|financiado|financiar|a meses|mensualidades|mensualidad) /.test(t)) senales.push("credito");
  if (/ (precio|precios|cotizacion|cotizaciones|cotizaron|cotizar|cuanto cuesta) /.test(t) && !/ (les |le )?(mande|mandaste|envie|enviaste|pase|pasaste) (la |el |su )?(precio|cotizacion) /.test(t)) senales.push("precio");
  if (/ (de contado|al contado|en efectivo|contado) /.test(t)) senales.push("contado");
  if (/ (a cuenta|su auto a cuenta|su carro a cuenta|dan su (auto|carro)|toma de auto|valuacion|avaluo) /.test(t)) senales.push("aCuenta");
  if (/ (prueba de manejo|manejarlo|manejarla) /.test(t)) senales.push("prueba");
  if (/ (enganche|anticipo) /.test(t)) senales.push("enganche");
  if (/ (pidieron|pidio|quieren|quiere|agendaron|tienen|tiene|con) (una |la )?(cita|visita) /.test(t)) senales.push("cita");
  if (/ (apartar|apartarlo|apartarla|apartado|lo apartan) /.test(t)) senales.push("aparta");
  if (/ (disponibilidad|colores|existencia) /.test(t)) senales.push("disponibilidad");
  if (senales.length) f.senales = [...new Set(senales)];
  if (/ (les |le )?(mande|mandaste|envie|enviaste|pase|pasaste|di|diste) (la |el |su |una )?(corrida|precio|cotizacion|cotizaciones|corridas) / .test(t)) f.corrida = true;
  if (/ (del|por el|por|de los|por los) (anuncio|anuncios|publicidad|face|facebook|instagram|insta|meta) | de (facebook|face|instagram|insta|meta) /.test(t)) f.anuncio = true;
  // Etiqueta de WhatsApp Business
  const etq = / (con (la )?etiqueta|etiquetados como|etiquetadas como|etiquetados|etiquetadas|etiqueta) ([a-z0-9]+( [a-z0-9]+)?) /.exec(t);
  if (etq) {
    const palabrasEtq = etq[3].split(" ").filter((w) => !["de", "del", "que", "y", "o", "en", "los", "las", "a", "con"].includes(w));
    if (palabrasEtq.length) f.etiqueta = palabrasEtq.join(" ");
  }
  // A quiénes además de clientes
  if (/ (postventa|post venta|ya compraron conmigo|de servicio) /.test(t)) f.tipos = / (incluye|incluyendo|tambien|y los de) (los de )?(postventa|post venta) /.test(t) ? ["cliente", "postventa"] : ["postventa"];
  if (RE.desconocidos.test(t)) f.desconocidos = true;
  // «los 10 más calientes», «los primeros 20», «top 5»
  const lim = / (los|las|top|primeros|primeras) (\d{1,3}) (?!dias|semanas|meses|anos)/.exec(t) ?? / (\d{1,3}) (mas|clientes|prospectos|interesados) /.exec(t);
  if (lim && !/^(19|20)\d{2}$/.test(lim[2] ?? lim[1])) {
    const n = Number(/^\d+$/.test(lim[2] ?? "") ? lim[2] : lim[1]);
    if (n > 0 && n <= 500) f.limite = n;
  }
  return f;
}

const NOMBRE_CALOR = { caliente: "calientes", tibio: "tibios", frio: "fríos", perdido: "perdidos", cerrado: "vendidos" };

/** Los filtros en palabras: «interesados en CR-V · llegaron en octubre 2026 · calientes». */
export function describir(f = {}) {
  const p = [];
  if (f.claves?.length) p.push(`los ${f.claves.length} de tu lista`);
  if (f.modelos?.length) p.push(`interesados en ${f.modelos.join(" o ")}`);
  if (f.sinModelos?.length) p.push(`que no sean de ${f.sinModelos.join(" ni ")}`);
  if (f.fechas?.length) p.push(`${f.fechaDe === "actividad" ? "escribieron" : "llegaron"} ${f.fechaTexto || ""}`.trim());
  if (f.calor?.length) p.push(f.calor.map((c) => NOMBRE_CALOR[c] ?? c).join(" o "));
  if (f.situacion) p.push(f.situacion === "te-espera" ? "te esperan respuesta" : "ya no contestan");
  if (f.diasSinHablar) p.push(`sin hablar hace ${f.diasSinHablar}+ días`);
  if (f.senales?.length) p.push(`pidieron ${f.senales.map((s) => NOMBRE_SENAL[s] ?? s).join(" o ")}`);
  if (f.corrida) p.push("les mandaste precio o corrida");
  if (f.anuncio) p.push("llegaron por el anuncio");
  if (f.etiqueta) p.push(`con etiqueta «${f.etiqueta}»`);
  if (f.tipos?.includes("postventa")) p.push(f.tipos.includes("cliente") ? "incluye postventa" : "postventa");
  if (f.desconocidos) p.push("incluye chats sin datos de venta");
  if (f.limite) p.push(`los ${f.limite} primeros`);
  return p.join(" · ") || (f.todos ? "todos tus clientes" : "tus clientes");
}

const CATEGORIAS = ["claves", "modelos","sinModelos", "fechas", "fechaTexto", "fechaDe", "calor", "situacion", "diasSinHablar", "senales", "corrida", "anuncio", "etiqueta", "tipos", "desconocidos", "limite"];
const hayFiltros = (f) => CATEGORIAS.some((k) => f[k] !== undefined && !["fechaTexto", "fechaDe"].includes(k));

/**
 * Qué quiere Mario. Devuelve { intencion, filtros, mensaje, descripcion, seguimiento, faltaQuien, control, foto, cita } o null.
 * intencion: consulta · masivo · oportunidades · leer · lectura-estado · difusion (control: parar|seguir|cancelar|estado) · olvidar
 * previo: { filtros, at } de la última consulta (vive 30 min): «y de HR-V?», «de esos solo los calientes», «a esos mándales…».
 */
export function entenderConsulta(texto, { ahora = Date.now(), tz = "America/Monterrey", previo = null, modelosExtra = [] } = {}) {
  const ms = typeof ahora === "number" ? ahora : new Date(ahora).getTime();
  const limpio = String(texto ?? "").trim().replace(/^\s*\/?\s*sof[ií]a[\s,;:]*/i, "");
  if (!limpio) return null;
  const { orden, mensaje } = separarMensaje(limpio);
  const t = plano(orden.replace(/[¿?¡!]/g, " "));
  const alias = modelosExtra.length ? aliasModelos(modelosExtra) : undefined;
  const base = { mensaje };
  if (RE.difCancelar.test(t)) return { ...base, intencion: "difusion", control: "cancelar" };
  if (RE.difParar.test(t)) return { ...base, intencion: "difusion", control: "parar" };
  if (RE.difSeguir.test(t)) return { ...base, intencion: "difusion", control: "seguir" };
  if (RE.difEstado.test(t)) return { ...base, intencion: "difusion", control: "estado" };
  if (RE.olvidar.test(t)) return { ...base, intencion: "olvidar" };
  if (RE.lecturaEstado.test(t)) return { ...base, intencion: "lectura-estado" };
  if (RE.leer.test(t)) return { ...base, intencion: "leer" };
  const propios = filtrosDe(t, { ahora: ms, tz, alias });
  if (RE.todos.test(t)) propios.todos = true;
  const vigente = previo?.filtros && ms - Number(previo.at ?? 0) < 30 * 60e3 ? previo : null;
  let filtros = propios, seguimiento = null;
  if (vigente && (RE.referencia.test(t) || RE.solo.test(t) || (RE.siguiente.test(t) && hayFiltros(propios)))) {
    filtros = { ...vigente.filtros, ...propios };
    seguimiento = RE.referencia.test(t) || RE.solo.test(t) ? "agrega" : "cambia";
    if (propios.fechas && !propios.fechaDe) filtros.fechaDe = vigente.filtros.fechaDe;
  }
  const filtrosLimpios = Object.fromEntries(Object.entries(filtros).filter(([, v]) => v !== undefined));
  const out = { ...base, filtros: filtrosLimpios, descripcion: describir(filtrosLimpios), seguimiento };
  if (RE.oportunidades.test(t) && !hayFiltros(propios)) return { ...out, intencion: "oportunidades" };
  if (RE.masivo.test(t) || (mensaje && /^ (a|para) (los|las|todos|todas|esos|esas) /.test(t))) {
    const foto = RE.foto.test(t), cita = RE.confirmarCita.test(t) || / (confirmales|confirma) /.test(t) && / citas? /.test(t);
    // Nunca se asume «todos»: sin filtros ni «todos» ni una lista anterior, se pregunta a quiénes.
    return { ...out, intencion: "masivo", foto, cita, faltaQuien: !hayFiltros(filtrosLimpios) && !filtrosLimpios.todos };
  }
  if (hayFiltros(propios) || seguimiento || RE.pregunta.test(t)) {
    // «Interesados en…», «clientes de…»: con filtros o con una palabra de pregunta. Si no hay nada que buscar, no es para mí.
    if (!hayFiltros(filtrosLimpios) && !/ (clientes|prospectos|interesados|interesadas|todos|todas|cartera) /.test(t)) return null;
    return { ...out, intencion: "consulta" };
  }
  return null;
}

/**
 * ¿La ficha (lector.leerChat) con su evaluación del día (lector.evaluar) entra en los filtros?
 * Por defecto solo clientes (con alguna señal de venta), sin perdidos ni vendidos (salvo que se pidan).
 */
export function cumple(f, ev, q = {}) {
  const tipos = q.tipos?.length ? q.tipos : ["cliente", ...(q.desconocidos ? ["desconocido"] : [])];
  if (!tipos.includes(f.tipo) || (f.negocio && !q.desconocidos)) return false;
  if (q.modelos?.length && !q.modelos.some((m) => f.modelos?.includes(m))) return false;
  if (q.sinModelos?.length && q.sinModelos.includes(f.modelo)) return false;
  if (q.fechas?.length && !q.fechas.some((r) => enRango(f, r, q.fechaDe))) return false;
  if (q.calor?.length ? !q.calor.includes(ev.calor) : ["perdido", "cerrado"].includes(ev.calor)) return false;
  if (q.situacion && ev.situacion !== q.situacion) return false;
  if (q.diasSinHablar && !(ev.dias >= q.diasSinHablar)) return false;
  if (q.senales?.length && !q.senales.some((k) => f.senales?.[k])) return false;
  if (q.corrida && !f.corridaAt) return false;
  if (q.anuncio && !f.anuncio) return false;
  if (q.etiqueta) {
    const buscada = plano(q.etiqueta).trim();
    if (!(f.etiquetas?.nombres ?? []).some((e) => plano(e).includes(` ${buscada} `) || plano(e).trim() === buscada)) return false;
  }
  return true;
}

/** ¿El chat cae en ese rango? «llegaron» = su primer mensaje (o la etiqueta del mes); «escribieron» = actividad. */
export function enRango(f, r, fechaDe = "llegada") {
  const dentro = (x) => Boolean(x) && x >= r.desde && x < r.hasta;
  const porEtiqueta = (r.meses ?? (r.mes ? [{ mes: r.mes, anio: r.anio }] : [])).some((m) => (f.mesesEtiqueta ?? []).some((e) => e.mes === m.mes && (e.anio ? e.anio === m.anio : !r.anioDicho)));
  if (fechaDe === "actividad") {
    const meses = r.meses ?? (r.mes ? [{ mes: r.mes, anio: r.anio }] : null);
    if (meses) return meses.some((m) => (f.meses ?? []).includes(`${m.anio}-${String(m.mes).padStart(2, "0")}`)) || porEtiqueta;
    return dentro(f.ultimoInAt) || dentro(f.ultimoAt);
  }
  return dentro(f.primerAt) || porEtiqueta;
}

/** Limpia los filtros que llegan de la app (nunca se confía en lo que viene de fuera). */
export function filtrosSeguros(x) {
  if (!x || typeof x !== "object" || Array.isArray(x)) return {};
  const txt = (v, n = 40) => String(v ?? "").slice(0, n);
  const lista = (v, ok) => (Array.isArray(v) ? [...new Set(v.map((s) => txt(s)).filter(ok))].slice(0, 12) : undefined);
  const fecha = (v) => (typeof v === "string" && !Number.isNaN(Date.parse(v)) ? new Date(v).toISOString() : null);
  const out = {
    // Una lista fija de chats («a esos», después de «¿a quién le hablo hoy?»).
    claves: Array.isArray(x.claves) ? [...new Set(x.claves.map(String).filter((s) => /^wa:\d{6,20}$/.test(s)))].slice(0, 500) : undefined,
    modelos: lista(x.modelos, (s) => s.length >= 2),
    sinModelos: lista(x.sinModelos, (s) => s.length >= 2),
    fechas: Array.isArray(x.fechas) ? x.fechas.slice(0, 12).map((r) => ({
      desde: fecha(r?.desde), hasta: fecha(r?.hasta),
      ...(Number.isInteger(r?.mes) && r.mes >= 1 && r.mes <= 12 ? { mes: r.mes } : {}),
      ...(Number.isInteger(r?.anio) ? { anio: r.anio } : {}),
      ...(Array.isArray(r?.meses) ? { meses: r.meses.slice(0, 24).filter((m) => Number.isInteger(m?.mes) && Number.isInteger(m?.anio)).map((m) => ({ mes: m.mes, anio: m.anio })) } : {}),
      anioDicho: Boolean(r?.anioDicho),
    })).filter((r) => r.desde && r.hasta) : undefined,
    fechaTexto: x.fechaTexto ? txt(x.fechaTexto, 60) : undefined,
    fechaDe: x.fechaDe === "actividad" ? "actividad" : x.fechas ? "llegada" : undefined,
    calor: lista(x.calor, (s) => ["caliente", "tibio", "frio", "perdido", "cerrado"].includes(s)),
    situacion: ["te-espera", "no-contesta"].includes(x.situacion) ? x.situacion : undefined,
    diasSinHablar: Number.isFinite(Number(x.diasSinHablar)) && Number(x.diasSinHablar) > 0 ? Math.min(3650, Math.round(Number(x.diasSinHablar))) : undefined,
    senales: lista(x.senales, (s) => Object.hasOwn(NOMBRE_SENAL, s)),
    corrida: x.corrida === true || undefined,
    anuncio: x.anuncio === true || undefined,
    etiqueta: x.etiqueta ? txt(x.etiqueta, 40) : undefined,
    tipos: lista(x.tipos, (s) => ["cliente", "postventa", "desconocido"].includes(s)),
    desconocidos: x.desconocidos === true || undefined,
    limite: Number.isInteger(x.limite) && x.limite > 0 ? Math.min(500, x.limite) : undefined,
    todos: x.todos === true || undefined,
  };
  for (const k of Object.keys(out)) if (out[k] === undefined || (Array.isArray(out[k]) && !out[k].length)) delete out[k];
  return out;
}

export { hayFiltros };
