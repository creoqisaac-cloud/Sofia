// Archivo único para pegar en el editor de Cloudflare (Workers → Edit code). GENERADO desde worker.mjs + core.mjs.
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn2, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// prueba/vendor/anthropic-sdk.mjs
var anthropic_sdk_exports = {};
__export(anthropic_sdk_exports, {
  default: () => $a,
  jsonSchemaOutputFormat: () => Fu
});
function he(r) {
  return typeof r == "object" && r !== null && ("name" in r && r.name === "AbortError" || "message" in r && String(r.message).includes("FetchRequestCanceledException"));
}
function De(r) {
  return new Proxy({}, { get(s, e) {
    if (typeof e != "symbol") throw new y(`\`${r}.${e}\` is not available in this environment; it needs a Node.js-compatible runtime`);
  } });
}
function ua(r, s) {
  if (!(r >= Wn)) throw new y(`${s} must be at least ${Wn}ms (got ${r}); to run without memory sync, pass \`memorySyncIntervalMs: null\` to the worker instead`);
}
function H(r) {
  throw new y(`${r} requires Node.js or a Node-compatible runtime`);
}
function gl(r) {
  return H("setupSkills");
}
function wl(r, s) {
  return H("extractSkillArchive");
}
function bl(r) {
  return H("betaAgentToolset20260401");
}
function yl(r, s) {
  return H("resolvePath");
}
function kl(r) {
  return H("betaBashTool");
}
function Sl(r) {
  return H("betaReadTool");
}
function xl(r) {
  return H("betaWriteTool");
}
function vl(r) {
  return H("betaEditTool");
}
function Al(r) {
  return H("betaGlobTool");
}
function Rl(r) {
  return H("betaGrepTool");
}
function _(r, s, e, t, n) {
  if (t === "m") throw new TypeError("Private method is not writable");
  if (t === "a" && !n) throw new TypeError("Private accessor was defined without a setter");
  if (typeof s == "function" ? r !== s || !n : !s.has(r)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return t === "a" ? n.call(r, e) : n ? n.value = e : s.set(r, e), e;
}
function a(r, s, e, t) {
  if (e === "a" && !t) throw new TypeError("Private accessor was defined without a getter");
  if (typeof s == "function" ? r !== s || !t : !s.has(r)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return e === "m" ? t : e === "a" ? t.call(r) : t ? t.value : s.get(r);
}
function cr(r) {
  return typeof r != "object" ? {} : r ?? {};
}
function Rs(r) {
  if (!r) return true;
  for (let s in r) return false;
  return true;
}
function Wi(r, s) {
  return Object.prototype.hasOwnProperty.call(r, s);
}
function Es(r) {
  return r != null && typeof r == "object" && !Array.isArray(r);
}
function Ka() {
  return typeof Deno < "u" && Deno.build != null ? "deno" : typeof EdgeRuntime < "u" ? "edge" : Object.prototype.toString.call(typeof globalThis.process < "u" ? globalThis.process : 0) === "[object process]" ? "node" : "unknown";
}
function Ja() {
  if (typeof navigator > "u" || !navigator) return null;
  let r = [{ key: "edge", pattern: /Edge(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ }, { key: "ie", pattern: /MSIE(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ }, { key: "ie", pattern: /Trident(?:.*rv\:(\d+)\.(\d+)(?:\.(\d+))?)?/ }, { key: "chrome", pattern: /Chrome(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ }, { key: "firefox", pattern: /Firefox(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ }, { key: "safari", pattern: /(?:Version\W+(\d+)\.(\d+)(?:\.(\d+))?)?(?:\W+Mobile\S*)?\W+Safari/ }];
  for (let { key: s, pattern: e } of r) {
    let t = e.exec(navigator.userAgent);
    if (t) {
      let n = t[1] || 0, i = t[2] || 0, o = t[3] || 0;
      return { browser: s, version: `${n}.${i}.${o}` };
    }
  }
  return null;
}
function Ya(r, s) {
  return () => r.removeEventListener("abort", s);
}
function Vi(r, s, e) {
  Zr.set(r, Ya(s, e));
}
function Ji(r, s) {
  Zr.has(s) && Ki?.register(r, s, s);
}
function _e(r) {
  let s = Zr.get(r);
  s && (Zr.delete(r), Ki?.unregister(r), s());
}
function Yi() {
  if (typeof fetch < "u") return fetch;
  throw new Error("`fetch` is not defined as a global; Either pass `fetch` to the client, `new Anthropic({ fetch })` or polyfill the global, `globalThis.fetch = fetch`");
}
function Ps(...r) {
  let s = globalThis.ReadableStream;
  if (typeof s > "u") throw new Error("`ReadableStream` is not defined as a global; You will need to polyfill it, `globalThis.ReadableStream = ReadableStream`");
  return new s(...r);
}
function en(r) {
  let s = Symbol.asyncIterator in r ? r[Symbol.asyncIterator]() : r[Symbol.iterator]();
  return Ps({ start() {
  }, async pull(e) {
    let { done: t, value: n } = await s.next();
    t ? e.close() : e.enqueue(n);
  }, async cancel() {
    await s.return?.();
  } });
}
function ur(r) {
  if (r[Symbol.asyncIterator]) return r;
  let s = r.getReader();
  return { async next() {
    try {
      let e = await s.read();
      return e?.done && s.releaseLock(), e;
    } catch (e) {
      throw s.releaseLock(), e;
    }
  }, async return() {
    let e = s.cancel();
    return s.releaseLock(), await e, { done: true, value: void 0 };
  }, [Symbol.asyncIterator]() {
    return this;
  } };
}
async function Gi(r) {
  if (r === null || typeof r != "object") return;
  if (r[Symbol.asyncIterator]) {
    await r[Symbol.asyncIterator]().return?.();
    return;
  }
  let s = r.getReader(), e = s.cancel();
  s.releaseLock(), await e;
}
function eo(r) {
  return !r || typeof r != "object" ? false : !!(r.constructor && r.constructor.isBuffer && r.constructor.isBuffer(r));
}
function Cs(r, s) {
  if (Y(r)) {
    let e = [];
    for (let t = 0; t < r.length; t += 1) e.push(s(r[t]));
    return e;
  }
  return s(r);
}
function Qa(r) {
  return typeof r == "string" || typeof r == "number" || typeof r == "boolean" || typeof r == "symbol" || typeof r == "bigint";
}
function so(r, s, e, t, n, i, o, c, d, u, p, f, m, b, g, x, A, E) {
  let k = r, I = E, v = 0, R = false;
  for (; (I = I.get($s)) !== void 0 && !R; ) {
    let W = I.get(r);
    if (v += 1, typeof W < "u") {
      if (W === v) throw new RangeError("Cyclic object value");
      R = true;
    }
    typeof I.get($s) > "u" && (v = 0);
  }
  if (typeof u == "function" ? k = u(s, k) : k instanceof Date ? k = m?.(k) : e === "comma" && Y(k) && (k = Cs(k, function(W) {
    return W instanceof Date ? m?.(W) : W;
  })), k === null) {
    if (i) return d && !x ? d(s, K.encoder, A, "key", b) : s;
    k = "";
  }
  if (Qa(k) || eo(k)) {
    if (d) {
      let W = x ? s : d(s, K.encoder, A, "key", b);
      return [g?.(W) + "=" + g?.(d(k, K.encoder, A, "value", b))];
    }
    return [g?.(s) + "=" + g?.(String(k))];
  }
  let $ = [];
  if (typeof k > "u") return $;
  let M;
  if (e === "comma" && Y(k)) x && d && (k = Cs(k, d)), M = [{ value: k.length > 0 ? k.join(",") || null : void 0 }];
  else if (Y(u)) M = u;
  else {
    let W = Object.keys(k);
    M = p ? W.sort(p) : W;
  }
  let N = c ? String(s).replace(/\./g, "%2E") : String(s), F = t && Y(k) && k.length === 1 ? N + "[]" : N;
  if (n && Y(k) && k.length === 0) return F + "[]";
  for (let W = 0; W < M.length; ++W) {
    let oe = M[W], Le = typeof oe == "object" && typeof oe.value < "u" ? oe.value : k[oe];
    if (o && Le === null) continue;
    let xs = f && c ? oe.replace(/\./g, "%2E") : oe, La = Y(k) ? typeof e == "function" ? e(F, xs) : F : F + (f ? "." + xs : "[" + xs + "]");
    E.set(r, v);
    let Hi = /* @__PURE__ */ new WeakMap();
    Hi.set($s, E), no($, so(Le, La, e, t, n, i, o, c, e === "comma" && x && Y(k) ? null : d, u, p, f, m, b, g, x, A, Hi));
  }
  return $;
}
function Za(r = K) {
  if (typeof r.allowEmptyArrays < "u" && typeof r.allowEmptyArrays != "boolean") throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
  if (typeof r.encodeDotInKeys < "u" && typeof r.encodeDotInKeys != "boolean") throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
  if (r.encoder !== null && typeof r.encoder < "u" && typeof r.encoder != "function") throw new TypeError("Encoder has to be a function.");
  let s = r.charset || K.charset;
  if (typeof r.charset < "u" && r.charset !== "utf-8" && r.charset !== "iso-8859-1") throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
  let e = Is;
  if (typeof r.format < "u") {
    if (!tn(Ms, r.format)) throw new TypeError("Unknown format option provided.");
    e = r.format;
  }
  let t = Ms[e], n = K.filter;
  (typeof r.filter == "function" || Y(r.filter)) && (n = r.filter);
  let i;
  if (r.arrayFormat && r.arrayFormat in ro ? i = r.arrayFormat : "indices" in r ? i = r.indices ? "indices" : "repeat" : i = K.arrayFormat, "commaRoundTrip" in r && typeof r.commaRoundTrip != "boolean") throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
  let o = typeof r.allowDots > "u" ? r.encodeDotInKeys ? true : K.allowDots : !!r.allowDots;
  return { addQueryPrefix: typeof r.addQueryPrefix == "boolean" ? r.addQueryPrefix : K.addQueryPrefix, allowDots: o, allowEmptyArrays: typeof r.allowEmptyArrays == "boolean" ? !!r.allowEmptyArrays : K.allowEmptyArrays, arrayFormat: i, charset: s, charsetSentinel: typeof r.charsetSentinel == "boolean" ? r.charsetSentinel : K.charsetSentinel, commaRoundTrip: !!r.commaRoundTrip, delimiter: typeof r.delimiter > "u" ? K.delimiter : r.delimiter, encode: typeof r.encode == "boolean" ? r.encode : K.encode, encodeDotInKeys: typeof r.encodeDotInKeys == "boolean" ? r.encodeDotInKeys : K.encodeDotInKeys, encoder: typeof r.encoder == "function" ? r.encoder : K.encoder, encodeValuesOnly: typeof r.encodeValuesOnly == "boolean" ? r.encodeValuesOnly : K.encodeValuesOnly, filter: n, format: e, formatter: t, serializeDate: typeof r.serializeDate == "function" ? r.serializeDate : K.serializeDate, skipNulls: typeof r.skipNulls == "boolean" ? r.skipNulls : K.skipNulls, sort: typeof r.sort == "function" ? r.sort : null, strictNullHandling: typeof r.strictNullHandling == "boolean" ? r.strictNullHandling : K.strictNullHandling };
}
function io(r, s = {}) {
  let e = r, t = Za(s), n, i;
  typeof t.filter == "function" ? (i = t.filter, e = i("", e)) : Y(t.filter) && (i = t.filter, n = i);
  let o = [];
  if (typeof e != "object" || e === null) return "";
  let c = ro[t.arrayFormat], d = c === "comma" && t.commaRoundTrip;
  n || (n = Object.keys(e)), t.sort && n.sort(t.sort);
  let u = /* @__PURE__ */ new WeakMap();
  for (let m = 0; m < n.length; ++m) {
    let b = n[m];
    t.skipNulls && e[b] === null || no(o, so(e[b], b, c, d, t.allowEmptyArrays, t.strictNullHandling, t.skipNulls, t.encodeDotInKeys, t.encode ? t.encoder : null, t.filter, t.sort, t.allowDots, t.serializeDate, t.format, t.formatter, t.encodeValuesOnly, t.charset, u));
  }
  let p = o.join(t.delimiter), f = t.addQueryPrefix === true ? "?" : "";
  return t.charsetSentinel && (t.charset === "iso-8859-1" ? f += "utf8=%26%2310003%3B&" : f += "utf8=%E2%9C%93&"), p.length > 0 ? f + p : "";
}
function oo(r) {
  return io(r, { arrayFormat: "brackets" });
}
function nn(r) {
  if (!r) return;
  let s;
  try {
    s = new URL(r);
  } catch (t) {
    throw new O(`Invalid token endpoint base URL "${r}": ${t}`);
  }
  if (s.protocol === "https:") return;
  let e = s.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!(s.protocol === "http:" && (e === "localhost" || e === "127.0.0.1" || e === "::1"))) throw new O(`Refusing to send credential over non-https token endpoint "${r}"`);
}
async function sn(r, s) {
  let e = await lc(r), t;
  try {
    t = JSON.parse(e);
  } catch {
    throw new O(`Token endpoint returned non-JSON response (status ${r.status})`, r.status, Q(e), s);
  }
  if (!t.access_token) throw new O(`Token endpoint response missing access_token: ${JSON.stringify(Q(t))}`, r.status, Q(t), s);
  if (t.token_type && t.token_type.toLowerCase() !== "bearer") throw new O(`Token endpoint response: unsupported token_type "${t.token_type}" (want Bearer)`, r.status, Q(t), s);
  return t;
}
function Q(r) {
  if (r == null) return r;
  if (typeof r == "string") {
    let s;
    try {
      s = JSON.parse(r);
    } catch {
      return r.length <= Ns ? r : r.slice(0, Ns) + `... <${r.length - Ns} more chars>`;
    }
    return JSON.stringify(Q(s));
  }
  if (typeof r == "object" && !Array.isArray(r)) {
    let s = {};
    for (let [e, t] of Object.entries(r)) cc.has(e) && (s[e] = t);
    return s;
  }
  return null;
}
async function on(r, s = (e) => console.warn(`anthropic-sdk: ${e}`)) {
  if (typeof process > "u" || process.platform === "win32") return;
  let { fs: e } = await Promise.resolve().then(() => (be(), we)), t = r, n;
  try {
    t = await e.promises.realpath(r), n = await e.promises.stat(t);
  } catch {
    return;
  }
  let i = n.mode & 511;
  if (i & 18) throw new O(`Credentials file at ${t} is group/world-writable (mode 0o${i.toString(8)}); this allows other local users to plant tokens. Run \`chmod 600 ${t}\`.`);
  if (i & 36) throw new O(`Credentials file at ${t} is group/world-readable (mode 0o${i.toString(8)}); run \`chmod 600 ${t}\` before retrying.`);
  typeof process.getuid == "function" && n.uid !== process.getuid() && s(`credentials file at ${t} is owned by uid ${n.uid} (current process uid ${process.getuid()}); verify this is intentional.`);
}
async function an(r, s) {
  let { fs: e, path: t } = await Promise.resolve().then(() => (be(), we)), n = t.dirname(r);
  await e.promises.mkdir(n, { recursive: true, mode: 448 });
  let i = `${r}.${process.pid}.${Math.random().toString(36).slice(2)}.tmp`;
  try {
    let o = await e.promises.open(i, "w", 384);
    try {
      await o.writeFile(JSON.stringify(s, null, 2)), await o.sync();
    } finally {
      await o.close();
    }
    await e.promises.rename(i, r);
  } catch (o) {
    throw await e.promises.unlink(i).catch(() => {
    }), o;
  }
  try {
    let o = await e.promises.open(n, "r");
    try {
      await o.sync();
    } finally {
      await o.close();
    }
  } catch {
  }
}
async function lc(r) {
  if (!r.body) return "";
  let s = r.body.getReader(), e = [], t = 0;
  for (; ; ) {
    let { done: i, value: o } = await s.read();
    if (i) break;
    if (t + o.length > ao) {
      let c = ao - t;
      c > 0 && e.push(o.subarray(0, c)), await s.cancel();
      break;
    }
    e.push(o), t += o.length;
  }
  let n;
  if (e.length === 1) n = e[0];
  else {
    n = new Uint8Array(e.reduce((o, c) => o + c.length, 0));
    let i = 0;
    for (let o of e) n.set(o, i), i += o.length;
  }
  return new TextDecoder("utf-8").decode(n);
}
function pe() {
  return Math.floor(Date.now() / 1e3);
}
function _o(r) {
  let s = 0;
  for (let n of r) s += n.length;
  let e = new Uint8Array(s), t = 0;
  for (let n of r) e.set(n, t), t += n.length;
  return e;
}
function dr(r) {
  let s;
  return (po ?? (s = new globalThis.TextEncoder(), po = s.encode.bind(s)))(r);
}
function hr(r) {
  let s;
  return (mo ?? (s = new globalThis.TextDecoder(), mo = s.decode.bind(s)))(r);
}
function rt() {
}
function ln(r, s, e) {
  return !s || un[r] > un[e] ? rt : s[r].bind(s);
}
function Fs(r, s) {
  let e = wo.get(r);
  if (e && e[0] === s) return e[1];
  let t = { error: ln("error", r, s), warn: ln("warn", r, s), info: ln("info", r, s), debug: ln("debug", r, s) };
  return wo.set(r, [s, t]), t;
}
function T(r) {
  let s = r.logger, e = r.logLevel ?? "off";
  return s ? Fs(s, e) : uc;
}
function yo() {
  let r = P("ANTHROPIC_LOG");
  return (!Ls || r !== bo) && (bo = r, Ls = Fs(console, dn(r, "process.env['ANTHROPIC_LOG']", Fs(console, fr)) ?? fr)), Ls;
}
function ye(r, s, e) {
  r.debug !== rt && r.debug(s, dc(e));
}
function ko(r) {
  if (!r) throw new Error("profile name is empty");
  if (r === "." || r === "..") throw new Error(`profile name "${r}" is not allowed`);
  if (r.includes("/") || r.includes("\\")) throw new Error(`profile name "${r}" must not contain path separators`);
  if (!hc.test(r)) throw new Error(`profile name "${r}" contains disallowed characters (allowed: letters, digits, '_', '.', '-')`);
}
function Ds(r) {
  if (!r) throw new y("Identity token file path is empty");
  return async () => {
    let { fs: s } = await Promise.resolve().then(() => (be(), we)), e;
    try {
      e = await s.promises.readFile(r, "utf-8");
    } catch (n) {
      throw new y(`Failed to read identity token file at ${r}: ${n}`);
    }
    let t = e.trim();
    if (!t) throw new y(`Identity token file at ${r} is empty`);
    return t;
  };
}
function Ao(r) {
  if (!r) throw new y("Identity token value is empty");
  return () => r;
}
function Ro(r) {
  return async () => {
    nn(r.baseURL);
    let s = await r.identityTokenProvider();
    if (s.length > 16 * 1024) throw new O(`Identity token is ${Math.ceil(s.length / 1024)} KiB, exceeds the 16 KiB assertion limit`);
    let e = { grant_type: co, assertion: s, federation_rule_id: r.federationRuleId, organization_id: r.organizationId };
    r.serviceAccountId && (e.service_account_id = r.serviceAccountId), r.workspaceId && (e.workspace_id = r.workspaceId);
    let t = `${r.baseURL}${rn}`, n;
    try {
      n = await r.fetch(t, { method: "POST", headers: { "Content-Type": "application/json", "anthropic-beta": `${Be},${uo}`, "User-Agent": r.userAgent || `anthropic-sdk-typescript/${ae} oidcFederationProvider` }, body: JSON.stringify(e) });
    } catch (d) {
      throw new O(`Failed to reach token endpoint ${t}: ${d}`);
    }
    let i = n.headers.get("Request-Id");
    if (!n.ok) {
      let d = await n.text().catch(() => ""), u = Q(d), p = "";
      throw n.status === 401 && (p = ` Ensure your federation rule matches your identity token. ${r.workspaceId ? "" : "If your federation rule is scoped to multiple workspaces, set the ANTHROPIC_WORKSPACE_ID environment variable, the 'workspace_id' config key, or the `workspaceId` option. "}View your authentication events in the Workload identity page of Claude Console for more details.`), new O(`Token exchange failed with status ${n.status}${i ? ` (request-id ${i})` : ""}: ${u}${p}`, n.status, u, i);
    }
    let o = await sn(n, i), c = Number(o.expires_in);
    if (!Number.isFinite(c)) throw new O(`Token endpoint response missing required fields: ${JSON.stringify(Q(o))}`, n.status, Q(o), i);
    return { token: o.access_token, expiresAt: pe() + c };
  };
}
function Eo(r) {
  return async (s) => {
    let { fs: e } = await Promise.resolve().then(() => (be(), we));
    await on(r.credentialsPath, r.onSafetyWarning);
    let t;
    try {
      t = await e.promises.readFile(r.credentialsPath, "utf-8");
    } catch (A) {
      throw new O(`Credentials file not found at ${r.credentialsPath}: ${A}`);
    }
    let n;
    try {
      n = JSON.parse(t);
    } catch (A) {
      throw new O(`Credentials file at ${r.credentialsPath} is not valid JSON: ${A}`);
    }
    let i = n.access_token;
    if (!i) throw new O(`Credentials file at ${r.credentialsPath} must include 'access_token'`);
    let o = n.expires_at;
    if (!s?.forceRefresh && (o == null || pe() < o - tt)) return { token: i, expiresAt: o ?? null };
    let c = n.refresh_token;
    if (!r.clientId || !c) throw new O(`Access token at ${r.credentialsPath} has expired and no refresh is available (client_id ${r.clientId ? "set" : "empty"}, refresh_token ${c ? "set" : "empty"})`);
    nn(r.baseURL);
    let d = { grant_type: lo, refresh_token: c, client_id: r.clientId }, u = `${r.baseURL}${rn}`, p;
    try {
      p = await r.fetch(u, { method: "POST", headers: { "Content-Type": "application/json", "anthropic-beta": Be, "User-Agent": r.userAgent || `anthropic-sdk-typescript/${ae} userOAuthProvider` }, body: JSON.stringify(d) });
    } catch (A) {
      throw new O(`User OAuth refresh failed to reach token endpoint: ${A}`);
    }
    let f = p.headers.get("Request-Id");
    if (!p.ok) {
      let A = await p.text().catch(() => "");
      throw new O(`User OAuth refresh failed (HTTP ${p.status}): ${Q(A)}`, p.status, Q(A), f);
    }
    let m = await sn(p, f), b = Number(m.expires_in);
    if (!Number.isFinite(b)) throw new O(`User OAuth refresh response missing or invalid expires_in: ${JSON.stringify(Q(m))}`, p.status, Q(m), f);
    let g = pe() + b, x = m.refresh_token || c;
    return await an(r.credentialsPath, { ...n, version: fn, type: "oauth_token", access_token: m.access_token, expires_at: g, refresh_token: x }), { token: m.access_token, expiresAt: g };
  };
}
function Bs(r, s) {
  let e = r.authentication.credentials_path ?? null, t = (r.base_url || s.baseURL).replace(/\/+$/, ""), n = pc(r, e, t, s), i = {};
  return r.workspace_id && r.authentication.type === "user_oauth" && (i["anthropic-workspace-id"] = r.workspace_id), { provider: n, extraHeaders: i, baseURL: r.base_url || void 0 };
}
async function Po(r, s) {
  let e = await So(s);
  if (!e) return null;
  let { config: t, fromFile: n } = e, i = t.authentication.credentials_path || !n ? t : { ...t, authentication: { ...t.authentication, credentials_path: await xo(t, s) ?? void 0 } };
  return Bs(i, r);
}
function pc(r, s, e, t) {
  switch (r.authentication.type) {
    case "oidc_federation": {
      let n = r.authentication, i = mc(n);
      if (!i) throw new O("oidc_federation config requires an identity token (set authentication.identity_token, ANTHROPIC_IDENTITY_TOKEN_FILE, or ANTHROPIC_IDENTITY_TOKEN)");
      if (!n.federation_rule_id) throw new O("oidc_federation config requires 'federation_rule_id'. Set it in authentication.federation_rule_id in your profile, or via ANTHROPIC_FEDERATION_RULE_ID (profile takes precedence).");
      if (!r.organization_id) throw new O("oidc_federation config requires organization_id (set ANTHROPIC_ORGANIZATION_ID or config.organization_id)");
      let o = Ro({ identityTokenProvider: i, federationRuleId: n.federation_rule_id, organizationId: r.organization_id, serviceAccountId: n.service_account_id, workspaceId: r.workspace_id, baseURL: e, fetch: t.fetch, userAgent: t.userAgent });
      return s ? _c(o, s, t.onCacheWriteError, t.onSafetyWarning) : o;
    }
    case "user_oauth": {
      if (!s) throw new O("user_oauth config requires authentication.credentials_path (or load via a profile so it defaults to <config_dir>/credentials/<profile>.json)");
      return Eo({ credentialsPath: s, clientId: r.authentication.client_id, baseURL: e, fetch: t.fetch, userAgent: t.userAgent, onSafetyWarning: t.onSafetyWarning });
    }
    default: {
      let n = r.authentication.type;
      throw new O(`authentication.type "${n}" is not a known authentication type`);
    }
  }
}
function mc(r) {
  if (r.identity_token) {
    let t = r.identity_token.source;
    if (t !== "file") throw new O(`identity_token.source "${t}" is not supported by this SDK version (only "file")`);
    if (!r.identity_token.path) throw new O('identity_token.source "file" requires a non-empty path');
    return Ds(r.identity_token.path);
  }
  let s = P("ANTHROPIC_IDENTITY_TOKEN_FILE");
  if (s) return Ds(s);
  let e = P("ANTHROPIC_IDENTITY_TOKEN");
  return e ? Ao(e) : null;
}
function _c(r, s, e, t) {
  return async (n) => {
    let { fs: i } = await Promise.resolve().then(() => (be(), we));
    await on(s, t);
    let o;
    try {
      let d = await i.promises.readFile(s, "utf-8");
      o = JSON.parse(d);
      let u = o?.access_token;
      if (u && !n?.forceRefresh) {
        let p = o?.expires_at;
        if (p == null || pe() < p - tt) return { token: u, expiresAt: p ?? null };
      }
    } catch (d) {
      d?.code !== "ENOENT" && !(d instanceof SyntaxError) && e?.(d);
    }
    let c = await r(n);
    try {
      await an(s, { ...o ?? {}, version: fn, type: "oauth_token", access_token: c.token, expires_at: c.expiresAt });
    } catch (d) {
      e?.(d);
    }
    return c;
  };
}
function gc(r, s) {
  for (let n = s ?? 0; n < r.length; n++) {
    if (r[n] === 10) return { preceding: n, index: n + 1, carriage: false };
    if (r[n] === 13) return { preceding: n, index: n + 1, carriage: true };
  }
  return null;
}
function Io(r) {
  for (let t = 0; t < r.length - 1; t++) {
    if (r[t] === 10 && r[t + 1] === 10 || r[t] === 13 && r[t + 1] === 13) return t + 2;
    if (r[t] === 13 && r[t + 1] === 10 && t + 3 < r.length && r[t + 2] === 13 && r[t + 3] === 10) return t + 4;
  }
  return -1;
}
async function* To(r, s) {
  if (!r.body) throw s.abort(), typeof globalThis.navigator < "u" && globalThis.navigator.product === "ReactNative" ? new y("The default react-native fetch implementation does not support streaming. Please use expo/fetch: https://docs.expo.dev/versions/latest/sdk/expo/#expofetch-api") : new y("Attempted to iterate over a response with no body");
  let e = new Ws(), t = new pr(), n = ur(r.body);
  for await (let i of wc(n)) for (let o of t.decode(i)) {
    let c = e.decode(o);
    c && (yield c);
  }
  for (let i of t.flush()) {
    let o = e.decode(i);
    o && (yield o);
  }
}
async function* wc(r) {
  let s = new Uint8Array();
  for await (let e of r) {
    if (e == null) continue;
    let t = e instanceof ArrayBuffer ? new Uint8Array(e) : typeof e == "string" ? dr(e) : e, n = new Uint8Array(s.length + t.length);
    n.set(s), n.set(t, s.length), s = n;
    let i;
    for (; (i = Io(s)) !== -1; ) yield s.subarray(0, i), s = s.subarray(i);
  }
  s.length > 0 && (yield s);
}
function bc(r, s) {
  let e = r.indexOf(s);
  return e !== -1 ? [r.substring(0, e), s, r.substring(e + s.length)] : [r, "", ""];
}
async function pn(r, s) {
  let { response: e, requestLogID: t, retryOfRequestLogID: n, startTime: i } = s, o = await (async () => {
    if (s.options.stream) return T(r).debug("response", e.status, e.url, e.headers, e.body), ke.fromSSEResponse(e, s.controller, r);
    if (e.status === 204) return null;
    if (s.options.__binaryResponse) return e;
    let d = e.headers.get("content-type")?.split(";")[0]?.trim();
    if (d?.includes("application/json") || d?.endsWith("+json")) {
      if (e.headers.get("content-length") === "0") return;
      let m = await e.json();
      return _r(m, e);
    }
    return await e.text();
  })().finally(() => {
    !s.options.stream && !s.options.__binaryResponse && _e(s.controller);
  });
  return ye(T(r), `[${t}] response parsed`, { retryOfRequestLogID: n, url: e.url, status: e.status, body: o, durationMs: Date.now() - i }), o;
}
function _r(r, s) {
  return !r || typeof r != "object" || Array.isArray(r) ? r : Object.defineProperties(r, { _request_id: { value: s.headers.get("request-id"), enumerable: false }, _workspace_id: { value: s.headers.get("anthropic-workspace-id"), enumerable: false } });
}
function Us(r) {
  return typeof r == "object" && r !== null && Oo.has(r);
}
function Co(r) {
  let s = /* @__PURE__ */ new Set();
  for (; typeof r == "object" && r !== null && !s.has(r); ) {
    if (s.add(r), Us(r) || he(r) || r instanceof Ae || r instanceof Gr) return true;
    r = r.cause;
  }
  return false;
}
function qs(r, s, e, t) {
  return async (n, i = {}) => {
    if (s.length === 0) return r.call(void 0, n, i);
    let o = i.headers instanceof Headers ? i.headers : new Headers(i.headers), c = await kc(r, s, e, t)({ ...i, headers: o, url: typeof n == "string" ? n : n instanceof URL ? n.href : n.url });
    if (c.bodyUsed || c.body?.locked) throw new y("middleware consumed the response body; use response.clone() to inspect it, or return new Response(body, response) to consume and replace it");
    return c;
  };
}
function yc(r, s) {
  let e = /* @__PURE__ */ new WeakMap();
  return { options: r, logger: s ? T(s) : yo(), parse(t) {
    if (r?.stream && t.ok) return Mo(t, r, s);
    let n = e.get(t);
    return n || (n = Mo(t, r, s), e.set(t, n)), n;
  } };
}
async function Mo(r, s, e) {
  if (r.bodyUsed || r.body?.locked) throw new y("cannot ctx.parse() a response whose body was already consumed; call ctx.parse() instead of reading the body, or read via response.clone()");
  if (s?.stream && r.ok) return ke.fromSSEResponse(r.clone(), new AbortController(), e);
  if (r.status === 204) return null;
  if (s?.__binaryResponse) return r;
  let n = r.headers.get("content-type")?.split(";")[0]?.trim();
  return n?.includes("application/json") || n?.endsWith("+json") ? r.headers.get("content-length") === "0" ? void 0 : _r(await r.clone().json(), r) : await r.clone().text();
}
function kc(r, s, e, t) {
  let n = async ({ url: o, ...c }) => {
    try {
      return await r.call(void 0, o, c);
    } catch (d) {
      let u = Fe(d);
      throw Oo.add(u), u;
    }
  }, i = yc(e, t);
  for (let o = s.length - 1; o >= 0; o--) {
    let c = s[o], d = n;
    n = async (u) => c(u, d, i);
  }
  return n;
}
function We(r, s, e) {
  return Ks(), new File(r, s ?? "unknown_file", e);
}
function wr(r, s) {
  let e = typeof r == "object" && r !== null && ("name" in r && r.name && String(r.name) || "url" in r && r.url && String(r.url) || "filename" in r && r.filename && String(r.filename) || "path" in r && r.path && String(r.path)) || "";
  return s ? e.split(/[\\/]/).pop() || void 0 : e;
}
function xc(r) {
  let s = typeof r == "function" ? r : r.fetch, e = No.get(s);
  if (e) return e;
  let t = (async () => {
    try {
      let n = "Response" in s ? s.Response : (await s("data:,")).constructor, i = new FormData();
      return i.toString() !== await new n(i).text();
    } catch {
      return true;
    }
  })();
  return No.set(s, t), t;
}
async function Ys(r, s, e) {
  if (Ks(), r = await r, s || (s = wr(r, true)), Ac(r)) return r instanceof File && s == null && e == null ? r : We([await r.arrayBuffer()], s ?? r.name, { type: r.type, lastModified: r.lastModified, ...e });
  if (Rc(r)) {
    let n = await r.blob();
    return s || (s = new URL(r.url).pathname.split(/[\\/]/).pop()), We(await Js(n), s, e);
  }
  let t = await Js(r);
  if (!e?.type) {
    let n = t.find((i) => typeof i == "object" && "type" in i && i.type);
    typeof n == "string" && (e = { ...e, type: n });
  }
  return We(t, s, e);
}
async function Js(r) {
  let s = [];
  if (typeof r == "string" || ArrayBuffer.isView(r) || r instanceof ArrayBuffer) s.push(r);
  else if (Lo(r)) s.push(r instanceof Blob ? r : await r.arrayBuffer());
  else if (Vs(r)) for await (let e of r) s.push(...await Js(e));
  else {
    let e = r?.constructor?.name;
    throw new Error(`Unexpected data type: ${typeof r}${e ? `; constructor: ${e}` : ""}${Ec(r)}`);
  }
  return s;
}
function Ec(r) {
  return typeof r != "object" || r === null ? "" : `; props: [${Object.getOwnPropertyNames(r).map((e) => `"${e}"`).join(", ")}]`;
}
function* Ic(r) {
  if (!r) return;
  if (Fo in r) {
    let { values: t, nulls: n } = r;
    yield* t.entries();
    for (let i of n) yield [i, null];
    return;
  }
  let s = false, e;
  r instanceof Headers ? e = r.entries() : As(r) ? e = r : (s = true, e = Object.entries(r ?? {}));
  for (let t of e) {
    let n = t[0];
    if (typeof n != "string") throw new TypeError("expected header name to be a string");
    let i = As(t[1]) ? t[1] : [t[1]], o = false;
    for (let c of i) c !== void 0 && (s && !o && (o = true, yield [n, wn]), yield [n, c]);
  }
}
function Do(r) {
  return r.replace(/[^A-Za-z0-9\-._~!$&'()*+,;=:@]+/g, encodeURIComponent);
}
function yr(r) {
  return { [Ue]: r };
}
function br(r) {
  return typeof r == "object" && r !== null && ot in r;
}
function Gs(r, s) {
  let e = /* @__PURE__ */ new Set();
  if (r) for (let t of r) br(t) && e.add(t[ot]);
  if (s) for (let t of s) {
    br(t) && e.add(t[ot]);
    let n = t.content;
    if (Array.isArray(n)) for (let i of n) {
      br(i) && e.add(i[ot]);
      let o = i?.tool?.definition;
      br(o) && e.add(o[ot]);
    }
  }
  return Array.from(e);
}
function yn(r, s) {
  let e = Gs(r, s);
  return e.length === 0 ? {} : { [Ue]: e.join(", ") };
}
function kn(r) {
  return br(r) ? { [Ue]: r[ot] } : {};
}
function Pe(r, s) {
  if (!r) return () => {
  };
  if (r.aborted) return s.abort(), () => {
  };
  let e = () => s.abort();
  return r.addEventListener("abort", e), () => r.removeEventListener("abort", e);
}
function Ie(r, s) {
  return r instanceof D && r.status === s;
}
function Gc(r) {
  return r instanceof D && typeof r.status == "number" && r.status >= 400 && r.status < 500;
}
function qe(r) {
  return Gc(r) && !Ie(r, 408) && !Ie(r, 409) && !Ie(r, 429);
}
function An(r, s, e) {
  return Math.min(s * 2 ** r, e);
}
function Xo(r, s) {
  return r + Math.random() * (s - r);
}
function Rn(r) {
  return r * (1 - Math.random() * 0.25);
}
function En(r, { authToken: s, helper: e }) {
  if (!s) throw new y(`copyClientForHelper: expected a non-empty authToken but received ${JSON.stringify(s)}`);
  let t = r, n = t._options.defaultHeaders, i = t._authState?.extraHeaders, o = i ? Object.fromEntries(Object.entries(i).filter(([d]) => {
    let u = d.toLowerCase();
    return u !== "authorization" && u !== "x-api-key";
  })) : void 0, c = l([o, n, { [Ue]: e }]);
  return r.withOptions({ apiKey: null, authToken: s, baseURL: r.baseURL, credentials: void 0, defaultHeaders: c });
}
function tl(r) {
  return An(r, Qc, Zc);
}
function nl() {
  let s = globalThis.process?.env?.HOSTNAME;
  return s ? `${s}-${hn()}` : hn();
}
function ei(r) {
  return "name" in r ? r.name : "mcp_server_name" in r ? r.mcp_server_name : r.type;
}
function sl(r) {
  return r instanceof bt ? r.content : `Error: ${r instanceof Error ? r.message : String(r)}`;
}
async function Zo(r, s, e) {
  try {
    let t = r.parse ? r.parse(s) : s;
    return { content: await r.run(t, e), isError: false };
  } catch (t) {
    return { content: sl(t), isError: true };
  }
}
function ca(r) {
  return r.type === "session.status_idle" && r.stop_reason?.type === "end_turn";
}
function fl(r, s, e) {
  return r.type === "agent.custom_tool_use" ? { type: "user.custom_tool_result", custom_tool_use_id: r.id, is_error: s, content: e } : { type: "user.tool_result", tool_use_id: r.id, is_error: s, content: e };
}
function pl(r) {
  if (typeof r == "string") return [{ type: "text", text: r || "(no output)" }];
  let s = r.map((e) => e.type === "text" ? { type: "text", text: e.text || "(no output)" } : e.type === "image" || e.type === "document" ? e : e.type === "search_result" ? { type: "search_result", source: e.source, title: e.title, content: e.content.map((t) => ({ type: "text", text: t.text })), citations: { enabled: e.citations?.enabled ?? false } } : { type: "text", text: JSON.stringify(e) });
  return s.length > 0 ? s : [{ type: "text", text: "(no output)" }];
}
function Il(r) {
  return r.resources.some((s) => s.type === "memory_store");
}
function Tl(r) {
  if (!r) return null;
  let s;
  try {
    let t = r.replace(/-/g, "+").replace(/_/g, "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
    s = JSON.parse(hr(go(n)));
  } catch {
    return null;
  }
  if (s === null || typeof s != "object" || Array.isArray(s)) return null;
  let e = s.sessions_token;
  return typeof e == "string" && e !== "" ? e : null;
}
async function pa(r, s) {
  let e;
  try {
    return await Promise.race([r.then(() => false, () => false), new Promise((t) => {
      e = setTimeout(() => t(true), s);
    })]);
  } finally {
    e !== void 0 && clearTimeout(e);
  }
}
async function Ml(r, s, e, t) {
  try {
    await r.beta.environments.work.stop(s.id, { environment_id: s.environment_id, force: true }, { ...t, headers: l([t?.headers]) });
  } catch (n) {
    Ie(n, 409) || e.error("force-stop on exit failed", { work_id: s.id, error: String(n) });
  }
}
function Cl(r) {
  let s = r instanceof D ? r.error : void 0;
  for (let e of ["error", "details", "current_state"]) {
    if (!Es(s)) return {};
    s = s[e];
  }
  return Es(s) ? s : {};
}
async function $l(r, s, e, t, n, i) {
  let o = fa, c = El, d = Date.now(), u = Pl, p = async () => {
    let f = new AbortController(), m = Pe(e.signal, f), b = setTimeout(() => f.abort(), o);
    try {
      let g = await r.beta.environments.work.heartbeat(s.id, { environment_id: s.environment_id, expected_last_heartbeat: u }, { ...n, headers: l([n?.headers]), signal: f.signal });
      d = Date.now(), u = g.last_heartbeat, g.ttl_seconds > 0 && (c = g.ttl_seconds * 1e3, o = Math.max(1e3, Math.min(c / 2, fa)), i?.(c)), (g.state === "stopping" || g.state === "stopped") && (t.info("heartbeat signals shutdown", { work_id: s.id, state: g.state }), e.finish("control_plane_stop")), g.lease_extended || (t.warn("lease not extended, shutting down", { work_id: s.id }), e.finish("control_plane_stop"));
    } catch (g) {
      if (e.signal.throwIfAborted(), Ie(g, 412)) {
        let x = Cl(g);
        t.error("lease lost: heartbeat precondition failed", { work_id: s.id, server_state: x.state, server_ttl_seconds: x.ttl_seconds, server_last_heartbeat: x.last_heartbeat }), e.finish("lease_lost");
        return;
      }
      if (qe(g)) throw t.error("permanent heartbeat failure", { work_id: s.id, error: String(g) }), e.finish("heartbeat_rejected"), g;
      if (Date.now() - d > c) {
        t.error("lease assumed lost: no successful heartbeat in ttl", { work_id: s.id, ttl_ms: c, error: String(g) }), e.finish("assumed_lost");
        return;
      }
      t.warn("transient heartbeat failure", { work_id: s.id, error: String(g) });
    } finally {
      clearTimeout(b), m();
    }
  };
  for (await p(); !e.signal.aborted; ) await fe(o, e.signal), e.signal.throwIfAborted(), await p();
}
function ma(r) {
  return r?.output_format ?? r?.output_config?.format;
}
function ui(r, s, e) {
  let t = ma(s);
  return !s || !("parse" in (t ?? {})) ? { ...r, content: r.content.map((n) => {
    if (n.type === "text") {
      let i = Object.defineProperty({ ...n }, "parsed_output", { value: null, enumerable: false });
      return Object.defineProperty(i, "parsed", { get() {
        return e.logger.warn("The `parsed` property on `text` blocks is deprecated, please use `parsed_output` instead."), null;
      }, enumerable: false });
    }
    return n;
  }), parsed_output: null } : di(r, s, e);
}
function di(r, s, e) {
  let t = null, n = r.content.map((i) => {
    if (i.type === "text") {
      let o = Wl(s, i.text);
      t === null && (t = o);
      let c = Object.defineProperty({ ...i }, "parsed_output", { value: o, enumerable: false });
      return Object.defineProperty(c, "parsed", { get() {
        return e.logger.warn("The `parsed` property on `text` blocks is deprecated, please use `parsed_output` instead."), o;
      }, enumerable: false });
    }
    return i;
  });
  return { ...r, content: n, parsed_output: t };
}
function Wl(r, s) {
  let e = ma(r);
  if (e?.type !== "json_schema") return null;
  try {
    return "parse" in e ? e.parse(s) : JSON.parse(s);
  } catch (t) {
    throw new y(`Failed to parse structured output: ${t}`);
  }
}
function Jn(r, s) {
  let e = {};
  for (let i of Object.keys(r)) i !== "input" && (e[i] = r[i]);
  Object.defineProperty(e, Oe, { value: s, enumerable: false, writable: true });
  let t, n = false;
  return Object.defineProperty(e, "input", { enumerable: true, configurable: true, get() {
    return n || (t = s ? _a(s) : {}, n = true), t;
  } }), e;
}
function gi(r) {
  return r.type === "tool_use" || r.type === "server_tool_use" || r.type === "mcp_tool_use";
}
function wi() {
  let r, s;
  return { promise: new Promise((t, n) => {
    r = t, s = n;
  }), resolve: r, reject: s };
}
function xa(r) {
  if ("compaction" in r && r.compaction != null) throw new y("`compaction` cannot be set on a tool runner: every request in the loop would compact again. Call `runner.compactBeforeNextTurn()` when the conversation should be compacted instead.");
}
function Ri(r) {
  if (r.context_management?.edits?.some((s) => s.type.startsWith("compact_"))) throw new y("`compactBeforeNextTurn()` can't be used while `context_management` has a compaction edit, because the API doesn't accept a compaction block together with one. Remove the edit first.");
}
function Kl(r) {
  let { context_management: s, stop_sequences: e, output_format: t, ...n } = r, i = ({ format: o, ...c }) => c;
  return (n.tool_choice?.type === "any" || n.tool_choice?.type === "tool") && delete n.tool_choice, n.output_config && (n.output_config = i(n.output_config)), Array.isArray(n.fallbacks) && (n.fallbacks = n.fallbacks.map((o) => o.output_config ? { ...o, output_config: i(o.output_config) } : o)), n;
}
async function Vl(r, s, e, t) {
  if (!e || e.role !== "assistant" || !e.content || typeof e.content == "string") return null;
  let n = e.content.filter((o) => o.type === "tool_use");
  return n.length === 0 ? null : { role: "user", content: await Promise.all(n.map(async (o) => {
    let c = s.has(o.name) ? r.get(o.name) : void 0;
    if (!c) return Jl(o);
    try {
      let d = o.input;
      "parse" in c && c.parse && (d = c.parse(d));
      let u = await c.run(d, { toolUse: o, toolUseBlock: o, signal: t?.signal });
      return { type: "tool_result", tool_use_id: o.id, content: u };
    } catch (d) {
      return { type: "tool_result", tool_use_id: o.id, content: d instanceof bt ? d.content : `Error: ${d instanceof Error ? d.message : String(d)}`, is_error: true };
    }
  })) };
}
function Jl(r) {
  return { type: "tool_result", tool_use_id: r.id, content: `Error: Tool '${r.name}' not found`, is_error: true };
}
function va(r, s) {
  switch (r.type) {
    case "tool_removal":
    case "tool_addition":
      Yl(r, s);
      break;
  }
}
function Yl(r, s) {
  let e = Gl(r.tool);
  e !== void 0 && (r.type === "tool_removal" ? s.delete(e) : s.add(e));
}
function Gl(r) {
  switch (r.type) {
    case "tool_reference":
      return r.name;
    case "tool_definition":
      return "name" in r.definition ? r.definition.name : void 0;
    default:
      return;
  }
}
function Aa(r) {
  if (r === null) return "stop";
  switch (r) {
    case "tool_use":
      return "run_tools";
    case "pause_turn":
    case "compaction":
      return "resume";
    case "end_turn":
    case "stop_sequence":
    case "max_tokens":
    case "model_context_window_exceeded":
    case "refusal":
      return "stop";
    default:
      return "stop";
  }
}
function Ea(r) {
  if (!r.output_format) return r;
  if (r.output_config?.format) throw new y("Both output_format and output_config.format were provided. Please use only output_config.format (output_format is deprecated).");
  let { output_format: s, ...e } = r;
  return { ...e, output_config: { ...r.output_config, format: s } };
}
function Pa(r) {
  return r?.output_config?.format;
}
function Pi(r, s, e) {
  let t = Pa(s);
  return !s || !("parse" in (t ?? {})) ? { ...r, content: r.content.map((n) => n.type === "text" ? Object.defineProperty({ ...n }, "parsed_output", { value: null, enumerable: false }) : n), parsed_output: null } : Ii(r, s, e);
}
function Ii(r, s, e) {
  let t = null, n = r.content.map((i) => {
    if (i.type === "text") {
      let o = Eu(s, i.text);
      return t === null && (t = o), Object.defineProperty({ ...i }, "parsed_output", { value: o, enumerable: false });
    }
    return i;
  });
  return { ...r, content: n, parsed_output: t };
}
function Eu(r, s) {
  let e = Pa(r);
  if (e?.type !== "json_schema") return null;
  try {
    return "parse" in e ? e.parse(s) : JSON.parse(s);
  } catch (t) {
    throw new y(`Failed to parse structured output: ${t}`);
  }
}
function Ni(r) {
  return r.type === "tool_use" || r.type === "server_tool_use";
}
function Lu(r) {
  return JSON.parse(JSON.stringify(r));
}
function Na(r) {
  let s = Lu(r);
  return et(s);
}
function et(r) {
  let s = {}, e = X(r, "$defs");
  if (e !== void 0) {
    let p = {};
    s.$defs = p;
    for (let [f, m] of Object.entries(e)) p[f] = et(m);
  }
  let t = X(r, "$ref");
  if (t !== void 0) return s.$ref = t, s;
  let n = X(r, "type"), i = X(r, "anyOf"), o = X(r, "oneOf"), c = X(r, "allOf");
  if (Array.isArray(i)) s.anyOf = i.map((p) => et(p));
  else if (Array.isArray(o)) s.anyOf = o.map((p) => et(p));
  else if (Array.isArray(c)) s.allOf = c.map((p) => et(p));
  else {
    if (n === void 0) throw new Error("JSON schema must have a type defined if anyOf/oneOf/allOf are not used");
    s.type = n;
  }
  let d = X(r, "description");
  d !== void 0 && (s.description = d);
  let u = X(r, "title");
  if (u !== void 0 && (s.title = u), n === "object") {
    let p = X(r, "properties") || {};
    s.properties = Object.fromEntries(Object.entries(p).map(([m, b]) => [m, et(b)])), X(r, "additionalProperties"), s.additionalProperties = false;
    let f = X(r, "required");
    f !== void 0 && (s.required = f);
  } else if (n === "string") {
    let p = X(r, "format");
    p !== void 0 && Nu.has(p) ? s.format = p : p !== void 0 && (r.format = p);
  } else if (n === "array") {
    let p = X(r, "items");
    p !== void 0 && (s.items = et(p));
    let f = X(r, "minItems");
    f !== void 0 && (f === 0 || f === 1) ? s.minItems = f : f !== void 0 && (r.minItems = f);
  }
  if (Object.keys(r).length > 0) {
    let p = s.description;
    s.description = (p ? p + `

` : "") + "{" + Object.entries(r).map(([f, m]) => `${f}: ${JSON.stringify(m)}`).join(", ") + "}";
  }
  return s;
}
function Fu(r, s) {
  if (r.type !== "object") throw new Error(`JSON schema must be an object, but got ${r.type}`);
  return (s?.transform ?? true) && (r = Na(r)), { type: "json_schema", schema: { ...r }, parse: (t) => {
    try {
      return JSON.parse(t);
    } catch (n) {
      throw new y(`Failed to parse structured output: ${n instanceof Error ? n.message : String(n)}`);
    }
  } };
}
var Fa, vs, Ha, Da, Ba, Wa, Qt, Yr, Di, Ua, qa, Fe, He, y, D, J, Ae, Zt, Gr, er, tr, rr, nr, sr, ir, or, ar, L, we, tc, rc, nc, sc, ic, oc, ac, be, Uo, jo, Ko, Yo, la, Wn, ni, da, ml, _l, si, ii, oi, ai, ha, za, Bi, Y, As, Xr, Qr, X, fe, ae, zi, Va, Ui, qi, ji, lr, Zr, Ki, Xi, Is, Ts, Ms, Qi, tn, ge, Os, Zi, ro, no, to, K, $s, co, lo, rn, Be, uo, ho, tt, fo, ao, Ns, cc, O, cn, P, po, mo, go, fr, un, dn, uc, wo, bo, Ls, dc, hn, fn, hc, So, xo, Hs, fc, vo, te, re, pr, mr, ke, Ws, Oo, gr, mn, _n, js, $o, q, S, gn, Ks, Vs, ce, No, vc, zs, Lo, Ac, Rc, w, Fo, wn, Tc, Mc, l, Ho, Oc, h, nt, st, it, Ue, bn, ot, at, ct, lt, Go, dt, ht, vn, ft, Pn, le, In, Tn, Mn, Sr, xr, pt, mt, On, _t, vr, Xc, Qc, Zc, el, Ar, rl, gt, Te, wt, Qo, bt, Rr, Cn, yt, je, me, B, $n, V, Nn, Er, Dn, z, St, se, xt, Me, kt, Re, Bn, Pr, ue, Ln, oa, ea, ta, ra, ti, na, Fn, Hn, ri, sa3, aa, ia, il, ol, al, cl, ll, ul, dl, hl, Ir, Un, Tr, ci, Mr, vt, fa, El, Pl, li, Ol, qn, jn, At, Rt, zn, Kn, Et, Vn, Ul, Pt, ql, jl, _a, Oe, Z, Ce, It, Or, Yn, Cr, $r, Gn, Nr, Se, Lr, Xn, Qn, ze, Zn, es, ts, Fr, hi, ga, Hr, fi, pi, mi, wa, _i, ba, ya, U, Tt, Ke, C, ee, G, Ve, xe, $e, Dr, ie, Je, Mt, Ye, ka, bi, yi, rs, ki, Si, xi, vi, Sa, Ai, Ei, Ra, Xl, ns, Ot, Ct, $t, Nt, Lt, Ft, Ht, Dt, ss, is, Bt, os, Wt, Ut, qt, as, cs, ls, jt, zt, us, ds, Kt, hs, Vt, fs, Jt, ps, Br, Ge, Xe, de, Ne, Yt, Wr, ms, Ur, qr, _s, jr, ve, zr, gs, ws, Qe, bs, ys, ks, Kr, Ti, Ia, Mi, Oi, Ci, $i, Ta, Ma, Gt, Vr, Oa, Iu, Ze, Xt, Jr, Li, Fi, Ss, Ca, Ou, Cu, $u, $a, Nu;
var init_anthropic_sdk = __esm({
  "prueba/vendor/anthropic-sdk.mjs"() {
    "use strict";
    Fa = Object.create;
    vs = Object.defineProperty;
    Ha = Object.getOwnPropertyDescriptor;
    Da = Object.getOwnPropertyNames;
    Ba = Object.getPrototypeOf;
    Wa = Object.prototype.hasOwnProperty;
    Qt = (r, s, e) => () => {
      if (e) throw e[0];
      try {
        return r && (s = r(r = 0)), s;
      } catch (t) {
        throw e = [t], t;
      }
    };
    Yr = (r, s) => () => {
      try {
        return s || r((s = { exports: {} }).exports, s), s.exports;
      } catch (e) {
        throw s = 0, e;
      }
    };
    Di = (r, s) => {
      for (var e in s) vs(r, e, { get: s[e], enumerable: true });
    };
    Ua = (r, s, e, t) => {
      if (s && typeof s == "object" || typeof s == "function") for (let n of Da(s)) !Wa.call(r, n) && n !== e && vs(r, n, { get: () => s[n], enumerable: !(t = Ha(s, n)) || t.enumerable });
      return r;
    };
    qa = (r, s, e) => (e = r != null ? Fa(Ba(r)) : {}, Ua(s || !r || !r.__esModule ? vs(e, "default", { value: r, enumerable: true }) : e, r));
    He = Qt(() => {
      Fe = (r) => {
        if (r instanceof Error) return r;
        if (typeof r == "object" && r !== null) {
          try {
            let s = Object.prototype.toString.call(r);
            if (s === "[object Error]" || s === "[object DOMException]") {
              let e = new Error(r.message, r.cause ? { cause: r.cause } : {});
              return r.stack && (e.stack = r.stack), r.cause && !e.cause && (e.cause = r.cause), r.name && (e.name = r.name), e;
            }
          } catch {
          }
          try {
            return new Error(JSON.stringify(r));
          } catch {
          }
        }
        return new Error(r);
      };
    });
    L = Qt(() => {
      He();
      y = /* @__PURE__ */ (() => {
        class r extends Error {
        }
        return r;
      })(), D = class r extends y {
        constructor(s, e, t, n, i) {
          super(`${r.makeMessage(s, e, t)}`), this.status = s, this.headers = n, this.requestID = n?.get("request-id"), this.workspaceID = n?.get("anthropic-workspace-id"), this.error = e, this.type = i ?? null;
        }
        static makeMessage(s, e, t) {
          let n = e?.message ? typeof e.message == "string" ? e.message : JSON.stringify(e.message) : e ? JSON.stringify(e) : t;
          return s && n ? `${s} ${n}` : s ? `${s} status code (no body)` : n || "(no status code or body)";
        }
        static generate(s, e, t, n) {
          if (!s || !n) return new Ae({ message: t, cause: Fe(e) });
          let i = e, o = i?.error?.type;
          return s === 400 ? new er(s, i, t, n, o) : s === 401 ? new tr(s, i, t, n, o) : s === 403 ? new rr(s, i, t, n, o) : s === 404 ? new nr(s, i, t, n, o) : s === 409 ? new sr(s, i, t, n, o) : s === 422 ? new ir(s, i, t, n, o) : s === 429 ? new or(s, i, t, n, o) : s >= 500 ? new ar(s, i, t, n, o) : new r(s, i, t, n, o);
        }
      }, J = class extends D {
        constructor({ message: s } = {}) {
          super(void 0, void 0, s || "Request was aborted.", void 0);
        }
      }, Ae = class extends D {
        constructor({ message: s, cause: e }) {
          super(void 0, void 0, s || "Connection error.", void 0), e && (this.cause = e);
        }
      }, Zt = class extends Ae {
        constructor({ message: s } = {}) {
          super({ message: s ?? "Request timed out." });
        }
      }, Gr = class extends y {
        constructor(s, { cause: e } = {}) {
          super(s ?? "Retryable error."), e !== void 0 && (this.cause = e);
        }
      }, er = class extends D {
      }, tr = class extends D {
      }, rr = class extends D {
      }, nr = class extends D {
      }, sr = class extends D {
      }, ir = class extends D {
      }, or = class extends D {
      }, ar = class extends D {
      };
    });
    we = {};
    Di(we, { child_process: () => tc, crypto: () => rc, fs: () => nc, os: () => sc, path: () => ic, stream: () => oc, util: () => ac });
    be = Qt(() => {
      L();
      tc = De("child_process"), rc = De("crypto"), nc = De("fs"), sc = De("os"), ic = De("path"), oc = De("stream"), ac = De("util");
    });
    Uo = Yr((ne) => {
      "use strict";
      var Dc = ne && ne.__extends || /* @__PURE__ */ (function() {
        var r = function(s, e) {
          return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(t, n) {
            t.__proto__ = n;
          } || function(t, n) {
            for (var i in n) n.hasOwnProperty(i) && (t[i] = n[i]);
          }, r(s, e);
        };
        return function(s, e) {
          r(s, e);
          function t() {
            this.constructor = s;
          }
          s.prototype = e === null ? Object.create(e) : (t.prototype = e.prototype, new t());
        };
      })();
      Object.defineProperty(ne, "__esModule", { value: true });
      var j = 256, Xs = (function() {
        function r(s) {
          s === void 0 && (s = "="), this._paddingCharacter = s;
        }
        return r.prototype.encodedLength = function(s) {
          return this._paddingCharacter ? (s + 2) / 3 * 4 | 0 : (s * 8 + 5) / 6 | 0;
        }, r.prototype.encode = function(s) {
          for (var e = "", t = 0; t < s.length - 2; t += 3) {
            var n = s[t] << 16 | s[t + 1] << 8 | s[t + 2];
            e += this._encodeByte(n >>> 18 & 63), e += this._encodeByte(n >>> 12 & 63), e += this._encodeByte(n >>> 6 & 63), e += this._encodeByte(n >>> 0 & 63);
          }
          var i = s.length - t;
          if (i > 0) {
            var n = s[t] << 16 | (i === 2 ? s[t + 1] << 8 : 0);
            e += this._encodeByte(n >>> 18 & 63), e += this._encodeByte(n >>> 12 & 63), i === 2 ? e += this._encodeByte(n >>> 6 & 63) : e += this._paddingCharacter || "", e += this._paddingCharacter || "";
          }
          return e;
        }, r.prototype.maxDecodedLength = function(s) {
          return this._paddingCharacter ? s / 4 * 3 | 0 : (s * 6 + 7) / 8 | 0;
        }, r.prototype.decodedLength = function(s) {
          return this.maxDecodedLength(s.length - this._getPaddingLength(s));
        }, r.prototype.decode = function(s) {
          if (s.length === 0) return new Uint8Array(0);
          for (var e = this._getPaddingLength(s), t = s.length - e, n = new Uint8Array(this.maxDecodedLength(t)), i = 0, o = 0, c = 0, d = 0, u = 0, p = 0, f = 0; o < t - 4; o += 4) d = this._decodeChar(s.charCodeAt(o + 0)), u = this._decodeChar(s.charCodeAt(o + 1)), p = this._decodeChar(s.charCodeAt(o + 2)), f = this._decodeChar(s.charCodeAt(o + 3)), n[i++] = d << 2 | u >>> 4, n[i++] = u << 4 | p >>> 2, n[i++] = p << 6 | f, c |= d & j, c |= u & j, c |= p & j, c |= f & j;
          if (o < t - 1 && (d = this._decodeChar(s.charCodeAt(o)), u = this._decodeChar(s.charCodeAt(o + 1)), n[i++] = d << 2 | u >>> 4, c |= d & j, c |= u & j), o < t - 2 && (p = this._decodeChar(s.charCodeAt(o + 2)), n[i++] = u << 4 | p >>> 2, c |= p & j), o < t - 3 && (f = this._decodeChar(s.charCodeAt(o + 3)), n[i++] = p << 6 | f, c |= f & j), c !== 0) throw new Error("Base64Coder: incorrect characters for decoding");
          return n;
        }, r.prototype._encodeByte = function(s) {
          var e = s;
          return e += 65, e += 25 - s >>> 8 & 6, e += 51 - s >>> 8 & -75, e += 61 - s >>> 8 & -15, e += 62 - s >>> 8 & 3, String.fromCharCode(e);
        }, r.prototype._decodeChar = function(s) {
          var e = j;
          return e += (42 - s & s - 44) >>> 8 & -j + s - 43 + 62, e += (46 - s & s - 48) >>> 8 & -j + s - 47 + 63, e += (47 - s & s - 58) >>> 8 & -j + s - 48 + 52, e += (64 - s & s - 91) >>> 8 & -j + s - 65 + 0, e += (96 - s & s - 123) >>> 8 & -j + s - 97 + 26, e;
        }, r.prototype._getPaddingLength = function(s) {
          var e = 0;
          if (this._paddingCharacter) {
            for (var t = s.length - 1; t >= 0 && s[t] === this._paddingCharacter; t--) e++;
            if (s.length < 4 || e > 2) throw new Error("Base64Coder: incorrect padding");
          }
          return e;
        }, r;
      })();
      ne.Coder = Xs;
      var kr = new Xs();
      function Bc(r) {
        return kr.encode(r);
      }
      ne.encode = Bc;
      function Wc(r) {
        return kr.decode(r);
      }
      ne.decode = Wc;
      var Bo = (function(r) {
        Dc(s, r);
        function s() {
          return r !== null && r.apply(this, arguments) || this;
        }
        return s.prototype._encodeByte = function(e) {
          var t = e;
          return t += 65, t += 25 - e >>> 8 & 6, t += 51 - e >>> 8 & -75, t += 61 - e >>> 8 & -13, t += 62 - e >>> 8 & 49, String.fromCharCode(t);
        }, s.prototype._decodeChar = function(e) {
          var t = j;
          return t += (44 - e & e - 46) >>> 8 & -j + e - 45 + 62, t += (94 - e & e - 96) >>> 8 & -j + e - 95 + 63, t += (47 - e & e - 58) >>> 8 & -j + e - 48 + 52, t += (64 - e & e - 91) >>> 8 & -j + e - 65 + 0, t += (96 - e & e - 123) >>> 8 & -j + e - 97 + 26, t;
        }, s;
      })(Xs);
      ne.URLSafeCoder = Bo;
      var Wo = new Bo();
      function Uc(r) {
        return Wo.encode(r);
      }
      ne.encodeURLSafe = Uc;
      function qc(r) {
        return Wo.decode(r);
      }
      ne.decodeURLSafe = qc;
      ne.encodedLength = function(r) {
        return kr.encodedLength(r);
      };
      ne.maxDecodedLength = function(r) {
        return kr.maxDecodedLength(r);
      };
      ne.decodedLength = function(r) {
        return kr.decodedLength(r);
      };
    });
    jo = Yr((qo, Sn) => {
      (function(r, s) {
        var e = {};
        s(e);
        var t = e.default;
        for (var n in e) t[n] = e[n];
        typeof Sn == "object" && typeof Sn.exports == "object" ? Sn.exports = t : typeof define == "function" && define.amd ? define(function() {
          return t;
        }) : r.sha256 = t;
      })(qo, function(r) {
        "use strict";
        r.__esModule = true, r.digestLength = 32, r.blockSize = 64;
        var s = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
        function e(f, m, b, g, x) {
          for (var A, E, k, I, v, R, $, M, N, F, W, oe, Le; x >= 64; ) {
            for (A = m[0], E = m[1], k = m[2], I = m[3], v = m[4], R = m[5], $ = m[6], M = m[7], F = 0; F < 16; F++) W = g + F * 4, f[F] = (b[W] & 255) << 24 | (b[W + 1] & 255) << 16 | (b[W + 2] & 255) << 8 | b[W + 3] & 255;
            for (F = 16; F < 64; F++) N = f[F - 2], oe = (N >>> 17 | N << 15) ^ (N >>> 19 | N << 13) ^ N >>> 10, N = f[F - 15], Le = (N >>> 7 | N << 25) ^ (N >>> 18 | N << 14) ^ N >>> 3, f[F] = (oe + f[F - 7] | 0) + (Le + f[F - 16] | 0);
            for (F = 0; F < 64; F++) oe = (((v >>> 6 | v << 26) ^ (v >>> 11 | v << 21) ^ (v >>> 25 | v << 7)) + (v & R ^ ~v & $) | 0) + (M + (s[F] + f[F] | 0) | 0) | 0, Le = ((A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10)) + (A & E ^ A & k ^ E & k) | 0, M = $, $ = R, R = v, v = I + oe | 0, I = k, k = E, E = A, A = oe + Le | 0;
            m[0] += A, m[1] += E, m[2] += k, m[3] += I, m[4] += v, m[5] += R, m[6] += $, m[7] += M, g += 64, x -= 64;
          }
          return g;
        }
        var t = (function() {
          function f() {
            this.digestLength = r.digestLength, this.blockSize = r.blockSize, this.state = new Int32Array(8), this.temp = new Int32Array(64), this.buffer = new Uint8Array(128), this.bufferLength = 0, this.bytesHashed = 0, this.finished = false, this.reset();
          }
          return f.prototype.reset = function() {
            return this.state[0] = 1779033703, this.state[1] = 3144134277, this.state[2] = 1013904242, this.state[3] = 2773480762, this.state[4] = 1359893119, this.state[5] = 2600822924, this.state[6] = 528734635, this.state[7] = 1541459225, this.bufferLength = 0, this.bytesHashed = 0, this.finished = false, this;
          }, f.prototype.clean = function() {
            for (var m = 0; m < this.buffer.length; m++) this.buffer[m] = 0;
            for (var m = 0; m < this.temp.length; m++) this.temp[m] = 0;
            this.reset();
          }, f.prototype.update = function(m, b) {
            if (b === void 0 && (b = m.length), this.finished) throw new Error("SHA256: can't update because hash was finished.");
            var g = 0;
            if (this.bytesHashed += b, this.bufferLength > 0) {
              for (; this.bufferLength < 64 && b > 0; ) this.buffer[this.bufferLength++] = m[g++], b--;
              this.bufferLength === 64 && (e(this.temp, this.state, this.buffer, 0, 64), this.bufferLength = 0);
            }
            for (b >= 64 && (g = e(this.temp, this.state, m, g, b), b %= 64); b > 0; ) this.buffer[this.bufferLength++] = m[g++], b--;
            return this;
          }, f.prototype.finish = function(m) {
            if (!this.finished) {
              var b = this.bytesHashed, g = this.bufferLength, x = b / 536870912 | 0, A = b << 3, E = b % 64 < 56 ? 64 : 128;
              this.buffer[g] = 128;
              for (var k = g + 1; k < E - 8; k++) this.buffer[k] = 0;
              this.buffer[E - 8] = x >>> 24 & 255, this.buffer[E - 7] = x >>> 16 & 255, this.buffer[E - 6] = x >>> 8 & 255, this.buffer[E - 5] = x >>> 0 & 255, this.buffer[E - 4] = A >>> 24 & 255, this.buffer[E - 3] = A >>> 16 & 255, this.buffer[E - 2] = A >>> 8 & 255, this.buffer[E - 1] = A >>> 0 & 255, e(this.temp, this.state, this.buffer, 0, E), this.finished = true;
            }
            for (var k = 0; k < 8; k++) m[k * 4 + 0] = this.state[k] >>> 24 & 255, m[k * 4 + 1] = this.state[k] >>> 16 & 255, m[k * 4 + 2] = this.state[k] >>> 8 & 255, m[k * 4 + 3] = this.state[k] >>> 0 & 255;
            return this;
          }, f.prototype.digest = function() {
            var m = new Uint8Array(this.digestLength);
            return this.finish(m), m;
          }, f.prototype._saveState = function(m) {
            for (var b = 0; b < this.state.length; b++) m[b] = this.state[b];
          }, f.prototype._restoreState = function(m, b) {
            for (var g = 0; g < this.state.length; g++) this.state[g] = m[g];
            this.bytesHashed = b, this.finished = false, this.bufferLength = 0;
          }, f;
        })();
        r.Hash = t;
        var n = (function() {
          function f(m) {
            this.inner = new t(), this.outer = new t(), this.blockSize = this.inner.blockSize, this.digestLength = this.inner.digestLength;
            var b = new Uint8Array(this.blockSize);
            if (m.length > this.blockSize) new t().update(m).finish(b).clean();
            else for (var g = 0; g < m.length; g++) b[g] = m[g];
            for (var g = 0; g < b.length; g++) b[g] ^= 54;
            this.inner.update(b);
            for (var g = 0; g < b.length; g++) b[g] ^= 106;
            this.outer.update(b), this.istate = new Uint32Array(8), this.ostate = new Uint32Array(8), this.inner._saveState(this.istate), this.outer._saveState(this.ostate);
            for (var g = 0; g < b.length; g++) b[g] = 0;
          }
          return f.prototype.reset = function() {
            return this.inner._restoreState(this.istate, this.inner.blockSize), this.outer._restoreState(this.ostate, this.outer.blockSize), this;
          }, f.prototype.clean = function() {
            for (var m = 0; m < this.istate.length; m++) this.ostate[m] = this.istate[m] = 0;
            this.inner.clean(), this.outer.clean();
          }, f.prototype.update = function(m) {
            return this.inner.update(m), this;
          }, f.prototype.finish = function(m) {
            return this.outer.finished ? this.outer.finish(m) : (this.inner.finish(m), this.outer.update(m, this.digestLength).finish(m)), this;
          }, f.prototype.digest = function() {
            var m = new Uint8Array(this.digestLength);
            return this.finish(m), m;
          }, f;
        })();
        r.HMAC = n;
        function i(f) {
          var m = new t().update(f), b = m.digest();
          return m.clean(), b;
        }
        r.hash = i, r.default = i;
        function o(f, m) {
          var b = new n(f).update(m), g = b.digest();
          return b.clean(), g;
        }
        r.hmac = o;
        function c(f, m, b, g) {
          var x = g[0];
          if (x === 0) throw new Error("hkdf: cannot expand more");
          m.reset(), x > 1 && m.update(f), b && m.update(b), m.update(g), m.finish(f), g[0]++;
        }
        var d = new Uint8Array(r.digestLength);
        function u(f, m, b, g) {
          m === void 0 && (m = d), g === void 0 && (g = 32);
          for (var x = new Uint8Array([1]), A = o(m, f), E = new n(A), k = new Uint8Array(E.digestLength), I = k.length, v = new Uint8Array(g), R = 0; R < g; R++) I === k.length && (c(k, E, b, x), I = 0), v[R] = k[I++];
          return E.clean(), k.fill(0), x.fill(0), v;
        }
        r.hkdf = u;
        function p(f, m, b, g) {
          for (var x = new n(f), A = x.digestLength, E = new Uint8Array(4), k = new Uint8Array(A), I = new Uint8Array(A), v = new Uint8Array(g), R = 0; R * A < g; R++) {
            var $ = R + 1;
            E[0] = $ >>> 24 & 255, E[1] = $ >>> 16 & 255, E[2] = $ >>> 8 & 255, E[3] = $ >>> 0 & 255, x.reset(), x.update(m), x.update(E), x.finish(I);
            for (var M = 0; M < A; M++) k[M] = I[M];
            for (var M = 2; M <= b; M++) {
              x.reset(), x.update(I).finish(I);
              for (var N = 0; N < A; N++) k[N] ^= I[N];
            }
            for (var M = 0; M < A && R * A + M < g; M++) v[R * A + M] = k[M];
          }
          for (var R = 0; R < A; R++) k[R] = I[R] = 0;
          for (var R = 0; R < 4; R++) E[R] = 0;
          return x.clean(), v;
        }
        r.pbkdf2 = p;
      });
    });
    Ko = Yr((Qs) => {
      "use strict";
      Object.defineProperty(Qs, "__esModule", { value: true });
      Qs.timingSafeEqual = jc;
      function zo(r, s = "") {
        if (!r) throw new Error(s);
      }
      function jc(r, s) {
        if (r.byteLength !== s.byteLength) return false;
        r instanceof DataView || (r = new DataView(ArrayBuffer.isView(r) ? r.buffer : r)), s instanceof DataView || (s = new DataView(ArrayBuffer.isView(s) ? s.buffer : s)), zo(r instanceof DataView), zo(s instanceof DataView);
        let e = r.byteLength, t = 0, n = -1;
        for (; ++n < e; ) t |= r.getUint8(n) ^ s.getUint8(n);
        return t === 0;
      }
    });
    Yo = Yr((ut) => {
      "use strict";
      Object.defineProperty(ut, "__esModule", { value: true });
      ut.Webhook = ut.WebhookVerificationError = void 0;
      var Vo = Uo(), zc = jo(), Kc = Ko(), Jo = 300, Zs = class r extends Error {
        constructor(s) {
          super(s), Object.setPrototypeOf(this, r.prototype), this.name = "ExtendableError", this.stack = new Error(s).stack;
        }
      }, Ee = class r extends Zs {
        constructor(s) {
          super(s), Object.setPrototypeOf(this, r.prototype), this.name = "WebhookVerificationError";
        }
      };
      ut.WebhookVerificationError = Ee;
      var xn = class r {
        constructor(s, e) {
          if (e?.format === "raw") s instanceof Uint8Array ? this.key = s : this.key = Uint8Array.from(s, (t) => t.charCodeAt(0));
          else {
            if (typeof s != "string") throw new Error("Expected secret to be of type string");
            s.startsWith(r.prefix) && (s = s.substring(r.prefix.length)), this.key = Vo.decode(s);
          }
          if (this.key.length === 0) throw new Error("Secret can't be empty.");
        }
        verify(s, e, t) {
          var n;
          let i = (n = t?.jsonParse) !== null && n !== void 0 ? n : true, o = {};
          for (let x of Object.keys(e)) o[x.toLowerCase()] = e[x];
          let c = o["webhook-id"], d = o["webhook-signature"], u = o["webhook-timestamp"];
          if (!d || !c || !u) throw new Ee("Missing required headers");
          let p = this.verifyTimestamp(u), m = this.sign(c, p, s).split(",")[1], b = d.split(" "), g = new globalThis.TextEncoder();
          for (let x of b) {
            let [A, E] = x.split(",");
            if (A === "v1" && (0, Kc.timingSafeEqual)(g.encode(E), g.encode(m))) {
              let k = s.toString();
              return k === "" ? void 0 : i ? JSON.parse(k) : void 0;
            }
          }
          throw new Ee("No matching signature found");
        }
        sign(s, e, t) {
          if (typeof t != "string") if (t.constructor.name === "Buffer") t = t.toString();
          else throw new Error("Expected payload to be of type string or Buffer.");
          let n = new TextEncoder(), i = Math.floor(e.getTime() / 1e3), o = n.encode(`${s}.${i}.${t}`);
          return `v1,${Vo.encode(zc.hmac(this.key, o))}`;
        }
        verifyTimestamp(s) {
          let e = Math.floor(Date.now() / 1e3), t = parseInt(s, 10);
          if (Number.isNaN(t)) throw new Ee("Invalid Signature Headers");
          if (e - t > Jo) throw new Ee("Message timestamp too old");
          if (t > e + Jo) throw new Ee("Message timestamp too new");
          return new Date(t * 1e3);
        }
      };
      ut.Webhook = xn;
      xn.prefix = "whsec_";
    });
    ni = Qt(() => {
      L();
      la = 15e3, Wn = 5e3;
    });
    da = {};
    Di(da, { BashSession: () => ai, BashTimeoutError: () => oi, DEFAULT_MEMORY_SYNC_INTERVAL_MS: () => la, MARKER_PATH: () => _l, MEMORY_FLUSH_TIMEOUT_MS: () => ml, MIN_MEMORY_SYNC_INTERVAL_MS: () => Wn, SessionMemoryError: () => si, SessionMemoryStores: () => ii, betaAgentToolset20260401: () => bl, betaBashTool: () => kl, betaEditTool: () => vl, betaGlobTool: () => Al, betaGrepTool: () => Rl, betaReadTool: () => Sl, betaWriteTool: () => xl, extractSkillArchive: () => wl, resolvePath: () => yl, setupSkills: () => gl });
    ha = Qt(() => {
      L();
      ni();
      ml = 3e4, _l = ".anthropic-memory-store", si = class extends y {
        constructor(s, e) {
          super(s), this.name = "SessionMemoryError", e !== void 0 && (this.cause = e);
        }
      }, ii = class {
        constructor(s, e) {
          H("SessionMemoryStores");
        }
        get roots() {
          return H("SessionMemoryStores");
        }
        get readOnlyRoots() {
          return H("SessionMemoryStores");
        }
        download(s) {
          return H("SessionMemoryStores");
        }
        finish() {
          return H("SessionMemoryStores");
        }
        syncAll(s) {
          return H("SessionMemoryStores");
        }
        syncIfDue() {
          return H("SessionMemoryStores");
        }
        flushWrites(s) {
          return H("SessionMemoryStores");
        }
        dispose() {
          return H("SessionMemoryStores");
        }
      };
      oi = class extends y {
        constructor(s) {
          super(`bash command timed out after ${s}ms`), this.name = "BashTimeoutError", this.timeoutMs = s;
        }
      }, ai = class {
        constructor(s, e) {
          H("BashSession");
        }
        get closed() {
          return H("BashSession");
        }
        exec(s, e = {}) {
          return H("BashSession");
        }
        close() {
          H("BashSession");
        }
      };
    });
    L();
    za = /^[a-z][a-z0-9+.-]*:/i;
    Bi = (r) => za.test(r);
    Y = (r) => (Y = Array.isArray, Y(r));
    As = Y;
    Xr = (r, s) => {
      if (typeof s != "number" || !Number.isInteger(s)) throw new y(`${r} must be an integer`);
      if (s < 0) throw new y(`${r} must be a positive integer`);
      return s;
    };
    Qr = (r) => {
      try {
        return JSON.parse(r);
      } catch {
        return;
      }
    };
    X = (r, s) => {
      let e = r[s];
      return delete r[s], e;
    };
    fe = (r, s) => new Promise((e) => {
      if (s?.aborted) return e();
      let t = () => {
        clearTimeout(n), e();
      }, n = setTimeout(() => {
        s?.removeEventListener("abort", t), e();
      }, r);
      s?.addEventListener("abort", t, { once: true });
    });
    He();
    ae = "0.128.0";
    zi = () => typeof window < "u" && typeof window.document < "u" && typeof navigator < "u";
    Va = () => {
      let r = Ka();
      if (r === "deno") return { "X-Stainless-Lang": "js", "X-Stainless-Package-Version": ae, "X-Stainless-OS": qi(Deno.build.os), "X-Stainless-Arch": Ui(Deno.build.arch), "X-Stainless-Runtime": "deno", "X-Stainless-Runtime-Version": typeof Deno.version == "string" ? Deno.version : Deno.version?.deno ?? "unknown" };
      if (typeof EdgeRuntime < "u") return { "X-Stainless-Lang": "js", "X-Stainless-Package-Version": ae, "X-Stainless-OS": "Unknown", "X-Stainless-Arch": `other:${EdgeRuntime}`, "X-Stainless-Runtime": "edge", "X-Stainless-Runtime-Version": globalThis.process?.version ?? "unknown" };
      if (r === "node") return { "X-Stainless-Lang": "js", "X-Stainless-Package-Version": ae, "X-Stainless-OS": qi(globalThis.process.platform ?? "unknown"), "X-Stainless-Arch": Ui(globalThis.process.arch ?? "unknown"), "X-Stainless-Runtime": "node", "X-Stainless-Runtime-Version": globalThis.process.version ?? "unknown" };
      let s = Ja();
      return s ? { "X-Stainless-Lang": "js", "X-Stainless-Package-Version": ae, "X-Stainless-OS": "Unknown", "X-Stainless-Arch": "unknown", "X-Stainless-Runtime": `browser:${s.browser}`, "X-Stainless-Runtime-Version": s.version } : { "X-Stainless-Lang": "js", "X-Stainless-Package-Version": ae, "X-Stainless-OS": "Unknown", "X-Stainless-Arch": "unknown", "X-Stainless-Runtime": "unknown", "X-Stainless-Runtime-Version": "unknown" };
    };
    Ui = (r) => r === "x32" ? "x32" : r === "x86_64" || r === "x64" ? "x64" : r === "arm" ? "arm" : r === "aarch64" || r === "arm64" ? "arm64" : r ? `other:${r}` : "unknown";
    qi = (r) => (r = r.toLowerCase(), r.includes("ios") ? "iOS" : r === "android" ? "Android" : r === "darwin" ? "MacOS" : r === "win32" ? "Windows" : r === "freebsd" ? "FreeBSD" : r === "openbsd" ? "OpenBSD" : r === "linux" ? "Linux" : r ? `Other:${r}` : "Unknown");
    lr = () => ji ?? (ji = Va());
    Zr = /* @__PURE__ */ new WeakMap();
    Ki = typeof globalThis.FinalizationRegistry == "function" ? new globalThis.FinalizationRegistry((r) => _e(r)) : null;
    Xi = ({ headers: r, body: s }) => ({ bodyHeaders: { "content-type": "application/json" }, body: JSON.stringify(s) });
    Is = "RFC3986";
    Ts = (r) => String(r);
    Ms = { RFC1738: (r) => String(r).replace(/%20/g, "+"), RFC3986: Ts };
    Qi = "RFC1738";
    tn = (r, s) => (tn = Object.hasOwn ?? Function.prototype.call.bind(Object.prototype.hasOwnProperty), tn(r, s));
    ge = (() => {
      let r = [];
      for (let s = 0; s < 256; ++s) r.push("%" + ((s < 16 ? "0" : "") + s.toString(16)).toUpperCase());
      return r;
    })();
    Os = 1024;
    Zi = (r, s, e, t, n) => {
      if (r.length === 0) return r;
      let i = r;
      if (typeof r == "symbol" ? i = Symbol.prototype.toString.call(r) : typeof r != "string" && (i = String(r)), e === "iso-8859-1") return escape(i).replace(/%u[0-9a-f]{4}/gi, function(c) {
        return "%26%23" + parseInt(c.slice(2), 16) + "%3B";
      });
      let o = "";
      for (let c = 0; c < i.length; c += Os) {
        let d = i.length >= Os ? i.slice(c, c + Os) : i, u = [];
        for (let p = 0; p < d.length; ++p) {
          let f = d.charCodeAt(p);
          if (f === 45 || f === 46 || f === 95 || f === 126 || f >= 48 && f <= 57 || f >= 65 && f <= 90 || f >= 97 && f <= 122 || n === Qi && (f === 40 || f === 41)) {
            u[u.length] = d.charAt(p);
            continue;
          }
          if (f < 128) {
            u[u.length] = ge[f];
            continue;
          }
          if (f < 2048) {
            u[u.length] = ge[192 | f >> 6] + ge[128 | f & 63];
            continue;
          }
          if (f < 55296 || f >= 57344) {
            u[u.length] = ge[224 | f >> 12] + ge[128 | f >> 6 & 63] + ge[128 | f & 63];
            continue;
          }
          p += 1, f = 65536 + ((f & 1023) << 10 | d.charCodeAt(p) & 1023), u[u.length] = ge[240 | f >> 18] + ge[128 | f >> 12 & 63] + ge[128 | f >> 6 & 63] + ge[128 | f & 63];
        }
        o += u.join("");
      }
      return o;
    };
    ro = { brackets(r) {
      return String(r) + "[]";
    }, comma: "comma", indices(r, s) {
      return String(r) + "[" + s + "]";
    }, repeat(r) {
      return String(r);
    } };
    no = function(r, s) {
      Array.prototype.push.apply(r, Y(s) ? s : [s]);
    };
    K = { addQueryPrefix: false, allowDots: false, allowEmptyArrays: false, arrayFormat: "indices", charset: "utf-8", charsetSentinel: false, delimiter: "&", encode: true, encodeDotInKeys: false, encoder: Zi, encodeValuesOnly: false, format: Is, formatter: Ts, indices: false, serializeDate(r) {
      return (to ?? (to = Function.prototype.call.bind(Date.prototype.toISOString)))(r);
    }, skipNulls: false, strictNullHandling: false };
    $s = {};
    L();
    L();
    co = "urn:ietf:params:oauth:grant-type:jwt-bearer";
    lo = "refresh_token";
    rn = "/v1/oauth/token";
    Be = "oauth-2025-04-20";
    uo = "oidc-federation-2026-04-01";
    ho = 120;
    tt = 30;
    fo = 5;
    ao = 1 << 20;
    Ns = 2e3;
    cc = /* @__PURE__ */ new Set(["error", "error_description", "error_uri"]);
    O = class extends y {
      constructor(s, e = null, t = null, n = null) {
        super(s), this.statusCode = e, this.body = t, this.requestId = n;
      }
    };
    cn = class {
      constructor(s, e) {
        this.cached = null, this.pendingRefresh = null, this.nextForce = false, this.lastAdvisoryError = 0, this.provider = s, this.onAdvisoryRefreshError = e;
      }
      async getToken() {
        let s = this.nextForce;
        this.nextForce = false;
        let e = this.cached;
        if (s || e == null) return (await this.refresh(s)).token;
        if (e.expiresAt == null) return e.token;
        let t = e.expiresAt - pe();
        return t > ho ? e.token : t > tt ? (this.backgroundRefresh(), e.token) : (await this.refresh()).token;
      }
      invalidate() {
        this.cached = null, this.nextForce = true;
      }
      refresh(s = false) {
        return this.pendingRefresh && !s ? this.pendingRefresh : this.doRefresh(s);
      }
      backgroundRefresh() {
        this.pendingRefresh || pe() - this.lastAdvisoryError < fo || this.doRefresh().catch((s) => {
          this.lastAdvisoryError = pe(), this.onAdvisoryRefreshError?.(s);
        });
      }
      doRefresh(s = false) {
        return this.pendingRefresh = this.provider(s ? { forceRefresh: true } : void 0).then((e) => (this.cached = e, this.pendingRefresh = null, e), (e) => {
          throw this.pendingRefresh = null, e;
        }), this.pendingRefresh;
      }
    };
    P = (r) => {
      if (typeof globalThis.process < "u") return globalThis.process.env?.[r]?.trim() || void 0;
      if (typeof globalThis.Deno < "u") return globalThis.Deno.env?.get?.(r)?.trim() || void 0;
    };
    L();
    go = (r) => {
      if (typeof globalThis.Buffer < "u") {
        let s = globalThis.Buffer.from(r, "base64");
        return new Uint8Array(s.buffer, s.byteOffset, s.byteLength);
      }
      if (typeof atob < "u") {
        let s = atob(r), e = new Uint8Array(s.length);
        for (let t = 0; t < s.length; t++) e[t] = s.charCodeAt(t);
        return e;
      }
      throw new y("Cannot decode base64 string; Expected `Buffer` or `atob` to be defined");
    };
    fr = "warn";
    un = { off: 0, error: 200, warn: 300, info: 400, debug: 500 };
    dn = (r, s, e) => {
      if (r) {
        if (Wi(un, r)) return r;
        e.warn(`${s} was set to ${JSON.stringify(r)}, expected one of ${JSON.stringify(Object.keys(un))}`);
      }
    };
    uc = { error: rt, warn: rt, info: rt, debug: rt };
    wo = /* @__PURE__ */ new WeakMap();
    dc = (r) => (r.options && (r.options = { ...r.options }, delete r.options.headers), r.headers && (r.headers = Object.fromEntries((r.headers instanceof Headers ? [...r.headers] : Object.entries(r.headers)).map(([s, e]) => [s, s.toLowerCase() === "authorization" || s.toLowerCase() === "api-key" || s.toLowerCase() === "x-api-key" || s.toLowerCase() === "cookie" || s.toLowerCase() === "set-cookie" ? "***" : e]))), "retryOfRequestLogID" in r && (r.retryOfRequestLogID && (r.retryOf = r.retryOfRequestLogID), delete r.retryOfRequestLogID), r);
    hn = function() {
      let { crypto: r } = globalThis;
      if (r?.randomUUID) return hn = r.randomUUID.bind(r), r.randomUUID();
      let s = new Uint8Array(1), e = r ? () => r.getRandomValues(s)[0] : () => Math.random() * 255 & 255;
      return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (t) => (+t ^ e() & 15 >> +t / 4).toString(16));
    };
    fn = "1.0";
    hc = /^[A-Za-z0-9_.-]+$/;
    So = async (r) => {
      var s, e;
      let t = await Hs();
      if (t === null) return null;
      let n = r ?? await vo();
      if (n === null) return null;
      ko(n);
      let { fs: i, path: o } = await Promise.resolve().then(() => (be(), we)), c = o.join(t, "configs", `${n}.json`), d;
      try {
        d = await i.promises.readFile(c, "utf-8");
      } catch (f) {
        if (f?.code !== "ENOENT") throw new Error(`failed to read config file ${c}: ${f}`);
        d = null;
      }
      if (d === null) {
        let f = P("ANTHROPIC_ORGANIZATION_ID"), m = P("ANTHROPIC_IDENTITY_TOKEN_FILE"), b = P("ANTHROPIC_FEDERATION_RULE_ID");
        return b && f ? { fromFile: false, config: { organization_id: f, workspace_id: P("ANTHROPIC_WORKSPACE_ID"), base_url: P("ANTHROPIC_BASE_URL"), authentication: { type: "oidc_federation", federation_rule_id: b, service_account_id: P("ANTHROPIC_SERVICE_ACCOUNT_ID"), identity_token: m ? { source: "file", path: m } : void 0, scope: P("ANTHROPIC_SCOPE") } } } : null;
      }
      let u;
      try {
        u = JSON.parse(d);
      } catch (f) {
        throw new Error(`failed to parse config file ${c}: ${f}`);
      }
      if (!u.authentication) throw new Error(`config file ${c} is missing "authentication"`);
      let p = u.authentication.type;
      if (p !== "oidc_federation" && p !== "user_oauth") throw new Error(`authentication.type "${p}" is not a known authentication type`);
      if (u.organization_id ?? (u.organization_id = P("ANTHROPIC_ORGANIZATION_ID")), u.workspace_id ?? (u.workspace_id = P("ANTHROPIC_WORKSPACE_ID")), u.base_url ?? (u.base_url = P("ANTHROPIC_BASE_URL")), (s = u.authentication).scope ?? (s.scope = P("ANTHROPIC_SCOPE")), u.authentication.type === "oidc_federation") {
        if (!u.authentication.identity_token) {
          let f = P("ANTHROPIC_IDENTITY_TOKEN_FILE");
          f && (u.authentication.identity_token = { source: "file", path: f });
        }
        u.authentication.federation_rule_id || (u.authentication.federation_rule_id = P("ANTHROPIC_FEDERATION_RULE_ID") ?? ""), (e = u.authentication).service_account_id ?? (e.service_account_id = P("ANTHROPIC_SERVICE_ACCOUNT_ID"));
      }
      return { config: u, fromFile: true };
    };
    xo = async (r, s) => {
      if (r?.authentication.credentials_path) return r.authentication.credentials_path;
      let e = await Hs();
      if (!e) return null;
      let t = s ?? await vo();
      if (!t) return null;
      ko(t);
      let { path: n } = await Promise.resolve().then(() => (be(), we));
      return n.join(e, "credentials", `${t}.json`);
    };
    Hs = async () => {
      if (!fc()) return null;
      let { path: r } = await Promise.resolve().then(() => (be(), we)), s = P("ANTHROPIC_CONFIG_DIR");
      if (s) return s;
      if (lr()["X-Stainless-OS"] === "Windows") {
        let i = P("APPDATA");
        if (i) return r.join(i, "Anthropic");
        let o = P("USERPROFILE");
        return o ? r.join(o, "AppData", "Roaming", "Anthropic") : null;
      }
      let t = P("XDG_CONFIG_HOME");
      if (t) return r.join(t, "anthropic");
      let n = P("HOME");
      return n ? r.join(n, ".config", "anthropic") : null;
    };
    fc = () => {
      let r = lr()["X-Stainless-Runtime"];
      return r === "node" || r === "deno";
    };
    vo = async () => {
      let r = await Hs();
      if (!r) return null;
      let s = P("ANTHROPIC_PROFILE");
      if (s) return s;
      let { fs: e, path: t } = await Promise.resolve().then(() => (be(), we)), n = t.join(r, "active_config");
      try {
        return (await e.promises.readFile(n, "utf-8")).trim() || "default";
      } catch (i) {
        if (i?.code !== "ENOENT") throw new Error(`failed to read ${n}: ${i}`);
        return "default";
      }
    };
    L();
    He();
    L();
    pr = (() => {
      class r {
        constructor() {
          te.set(this, void 0), re.set(this, void 0), _(this, te, new Uint8Array(), "f"), _(this, re, null, "f");
        }
        decode(e) {
          if (e == null) return [];
          let t = e instanceof ArrayBuffer ? new Uint8Array(e) : typeof e == "string" ? dr(e) : e;
          _(this, te, _o([a(this, te, "f"), t]), "f");
          let n = [], i;
          for (; (i = gc(a(this, te, "f"), a(this, re, "f"))) != null; ) {
            if (i.carriage && a(this, re, "f") == null) {
              _(this, re, i.index, "f");
              continue;
            }
            if (a(this, re, "f") != null && (i.index !== a(this, re, "f") + 1 || i.carriage)) {
              n.push(hr(a(this, te, "f").subarray(0, a(this, re, "f") - 1))), _(this, te, a(this, te, "f").subarray(a(this, re, "f")), "f"), _(this, re, null, "f");
              continue;
            }
            let o = a(this, re, "f") !== null ? i.preceding - 1 : i.preceding, c = hr(a(this, te, "f").subarray(0, o));
            n.push(c), _(this, te, a(this, te, "f").subarray(i.index), "f"), _(this, re, null, "f");
          }
          return n;
        }
        flush() {
          return a(this, te, "f").length ? this.decode(`
`) : [];
        }
      }
      return te = /* @__PURE__ */ new WeakMap(), re = /* @__PURE__ */ new WeakMap(), r.NEWLINE_CHARS = /* @__PURE__ */ new Set([`
`, "\r"]), r.NEWLINE_REGEXP = /\r\n|[\n\r]/g, r;
    })();
    He();
    L();
    ke = (() => {
      class r {
        constructor(e, t, n) {
          this.iterator = e, mr.set(this, void 0), this.controller = t, _(this, mr, n, "f");
        }
        static rawEvents(e, t = new AbortController()) {
          return To(e, t);
        }
        static fromSSEResponse(e, t, n) {
          let i = false, o = n ? T(n) : console;
          async function* c() {
            if (i) throw new y("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
            i = true;
            let d = false;
            try {
              for await (let u of To(e, t)) {
                if (u.event === "completion") try {
                  yield JSON.parse(u.data);
                } catch (p) {
                  throw o.error("Could not parse message into JSON:", u.data), o.error("From chunk:", u.raw), p;
                }
                if (u.event === "message_start" || u.event === "message_delta" || u.event === "message_stop" || u.event === "content_block_start" || u.event === "content_block_delta" || u.event === "content_block_stop" || u.event === "message" || u.event === "user.message" || u.event === "user.interrupt" || u.event === "user.tool_confirmation" || u.event === "user.custom_tool_result" || u.event === "user.tool_result" || u.event === "agent.message" || u.event === "agent.thinking" || u.event === "agent.tool_use" || u.event === "agent.tool_result" || u.event === "agent.mcp_tool_use" || u.event === "agent.mcp_tool_result" || u.event === "agent.custom_tool_use" || u.event === "agent.thread_context_compacted" || u.event === "session.status_running" || u.event === "session.status_idle" || u.event === "session.status_rescheduled" || u.event === "session.status_terminated" || u.event === "session.error" || u.event === "session.deleted" || u.event === "session.updated" || u.event === "span.model_request_start" || u.event === "span.model_request_end" || u.event === "span.outcome_evaluation_start" || u.event === "span.outcome_evaluation_ongoing" || u.event === "span.outcome_evaluation_end" || u.event === "user.define_outcome" || u.event === "agent.thread_message_received" || u.event === "agent.thread_message_sent" || u.event === "agent.session_thread_message_received" || u.event === "agent.session_thread_message_sent" || u.event === "session.thread_created" || u.event === "session.thread_status_created" || u.event === "session.thread_status_running" || u.event === "session.thread_status_idle" || u.event === "session.thread_status_rescheduled" || u.event === "session.thread_status_terminated" || u.event === "event_start" || u.event === "event_delta" || u.event === "system.message") try {
                  yield JSON.parse(u.data);
                } catch (p) {
                  throw o.error("Could not parse message into JSON:", u.data), o.error("From chunk:", u.raw), p;
                }
                if (u.event !== "ping" && u.event === "error") {
                  let p = Qr(u.data) ?? u.data, f = p?.error?.type;
                  throw new D(void 0, p, void 0, e.headers, f);
                }
              }
              d = true;
            } catch (u) {
              if (he(u)) return;
              throw u;
            } finally {
              d || t.abort(), _e(t);
            }
          }
          return new r(c, t, n);
        }
        static fromReadableStream(e, t, n) {
          let i = false;
          async function* o() {
            let d = new pr(), u = ur(e);
            for await (let p of u) for (let f of d.decode(p)) yield f;
            for (let p of d.flush()) yield p;
          }
          async function* c() {
            if (i) throw new y("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");
            i = true;
            let d = false;
            try {
              for await (let u of o()) d || u && (yield JSON.parse(u));
              d = true;
            } catch (u) {
              if (he(u)) return;
              throw u;
            } finally {
              d || t.abort(), _e(t);
            }
          }
          return new r(c, t, n);
        }
        [(mr = /* @__PURE__ */ new WeakMap(), Symbol.asyncIterator)]() {
          return this.iterator();
        }
        tee() {
          let e = [], t = [], n = this.iterator(), i = (o) => ({ next: () => {
            if (o.length === 0) {
              let c = n.next();
              e.push(c), t.push(c);
            }
            return o.shift();
          } });
          return [new r(() => i(e), this.controller, a(this, mr, "f")), new r(() => i(t), this.controller, a(this, mr, "f"))];
        }
        toReadableStream() {
          let e = this, t;
          return Ps({ async start() {
            t = e[Symbol.asyncIterator]();
          }, async pull(n) {
            try {
              let { value: i, done: o } = await t.next();
              if (o) return n.close();
              let c = dr(JSON.stringify(i) + `
`);
              n.enqueue(c);
            } catch (i) {
              n.error(i);
            }
          }, async cancel() {
            await t.return?.();
          } });
        }
      }
      return r;
    })();
    Ws = class {
      constructor() {
        this.event = null, this.data = [], this.chunks = [];
      }
      decode(s) {
        if (s.endsWith("\r") && (s = s.substring(0, s.length - 1)), !s) {
          if (!this.event && !this.data.length) return null;
          let i = { event: this.event, data: this.data.join(`
`), raw: this.chunks };
          return this.event = null, this.data = [], this.chunks = [], i;
        }
        if (this.chunks.push(s), s.startsWith(":")) return null;
        let [e, t, n] = bc(s, ":");
        return n.startsWith(" ") && (n = n.substring(1)), e === "event" ? this.event = n : e === "data" && this.data.push(n), null;
      }
    };
    L();
    Oo = /* @__PURE__ */ new WeakSet();
    L();
    mn = (() => {
      class r extends Promise {
        constructor(e, t, n = pn) {
          super((i) => {
            i(null);
          }), this.responsePromise = t, this.parseResponse = n, gr.set(this, void 0), _(this, gr, e, "f");
        }
        _thenUnwrap(e) {
          return new r(a(this, gr, "f"), this.responsePromise, async (t, n) => _r(e(await this.parseResponse(t, n), n), n.response));
        }
        asResponse() {
          return this.responsePromise.then((e) => e.response);
        }
        async withResponse() {
          let [e, t] = await Promise.all([this.parse(), this.asResponse()]);
          return { data: e, response: t, request_id: t.headers.get("request-id"), workspace_id: t.headers.get("anthropic-workspace-id") };
        }
        parse() {
          return this.parsedPromise || (this.parsedPromise = this.responsePromise.then((e) => this.parseResponse(a(this, gr, "f"), e))), this.parsedPromise;
        }
        then(e, t) {
          return this.parse().then(e, t);
        }
        catch(e) {
          return this.parse().catch(e);
        }
        finally(e) {
          return this.parse().finally(e);
        }
      }
      return gr = /* @__PURE__ */ new WeakMap(), r;
    })();
    js = (() => {
      class r {
        constructor(e, t, n, i) {
          _n.set(this, void 0), _(this, _n, e, "f"), this.options = i, this.response = t, this.body = n;
        }
        hasNextPage() {
          return this.getPaginatedItems().length ? this.nextPageRequestOptions() != null : false;
        }
        async getNextPage() {
          let e = this.nextPageRequestOptions();
          if (!e) throw new y("No next page expected; please check `.hasNextPage()` before calling `.getNextPage()`.");
          return await a(this, _n, "f").requestAPIList(this.constructor, e);
        }
        async *iterPages() {
          let e = this;
          for (yield e; e.hasNextPage(); ) e = await e.getNextPage(), yield e;
        }
        async *[(_n = /* @__PURE__ */ new WeakMap(), Symbol.asyncIterator)]() {
          for await (let e of this.iterPages()) for (let t of e.getPaginatedItems()) yield t;
        }
      }
      return r;
    })();
    $o = /* @__PURE__ */ (() => {
      class r extends mn {
        constructor(e, t, n) {
          super(e, t, async (i, o) => new n(i, o.response, await pn(i, o), o.options));
        }
        async *[Symbol.asyncIterator]() {
          let e = await this;
          for await (let t of e) yield t;
        }
      }
      return r;
    })();
    q = class extends js {
      constructor(s, e, t, n) {
        super(s, e, t, n), this.data = t.data || [], this.has_more = t.has_more || false, this.first_id = t.first_id || null, this.last_id = t.last_id || null;
      }
      getPaginatedItems() {
        return this.data ?? [];
      }
      hasNextPage() {
        return this.has_more === false ? false : super.hasNextPage();
      }
      nextPageRequestOptions() {
        if (this.options.query?.before_id) {
          let e = this.first_id;
          return e ? { ...this.options, query: { ...cr(this.options.query), before_id: e } } : null;
        }
        let s = this.last_id;
        return s ? { ...this.options, query: { ...cr(this.options.query), after_id: s } } : null;
      }
    };
    S = class extends js {
      constructor(s, e, t, n) {
        super(s, e, t, n), this.data = t.data || [], this.next_page = t.next_page || null;
      }
      getPaginatedItems() {
        return this.data ?? [];
      }
      nextPageRequestOptions() {
        let s = this.next_page;
        return s ? { ...this.options, query: { ...cr(this.options.query), page: s } } : null;
      }
    };
    gn = class extends js {
      constructor(s, e, t, n) {
        super(s, e, t, n), this.data = t.data || [], this.next_page = t.next_page || null, this.prev_page = t.prev_page || null;
      }
      getPaginatedItems() {
        return this.data ?? [];
      }
      nextPageRequestOptions() {
        let s = this.next_page;
        return s ? { ...this.options, query: { ...cr(this.options.query), page: s } } : null;
      }
    };
    Ks = () => {
      if (typeof File > "u") {
        let { process: r } = globalThis, s = typeof r?.versions?.node == "string" && parseInt(r.versions.node.split(".")) < 20;
        throw new Error("`File` is not defined as a global, which is required for file uploads." + (s ? " Update to Node 20 LTS or newer, or set `globalThis.File` to `import('node:buffer').File`." : ""));
      }
    };
    Vs = (r) => r != null && typeof r == "object" && typeof r[Symbol.asyncIterator] == "function";
    ce = async (r, s, e = true) => ({ ...r, body: await vc(r.body, s, e) });
    No = /* @__PURE__ */ new WeakMap();
    vc = async (r, s, e = true) => {
      if (!await xc(s)) throw new TypeError("The provided fetch function does not support file uploads with the current global FormData class.");
      let t = new FormData();
      return await Promise.all(Object.entries(r || {}).map(([n, i]) => zs(t, n, i, e))), t;
    };
    zs = async (r, s, e, t) => {
      if (e !== void 0) {
        if (e == null) throw new TypeError(`Received null for "${s}"; to pass null in FormData, you must use the string 'null'`);
        if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") r.append(s, String(e));
        else if (e instanceof Response) {
          let n = {}, i = e.headers.get("Content-Type");
          i && (n = { type: i }), r.append(s, We([await e.blob()], wr(e, t), n));
        } else if (Vs(e)) r.append(s, We([await new Response(en(e)).blob()], wr(e, t)));
        else if (e instanceof Blob) r.append(s, We([e], wr(e, t) || void 0, { type: e.type }));
        else if (Array.isArray(e)) await Promise.all(e.map((n) => zs(r, s + "[]", n, t)));
        else {
          if (typeof e.then == "function") throw new TypeError(`Received a Promise for "${s}"; await it first, e.g. \`await toFile(...)\``);
          if (e instanceof ArrayBuffer || ArrayBuffer.isView(e)) throw new TypeError(`Received ${e.constructor.name} for "${s}"; to upload raw bytes, wrap them with \`await toFile(bytes, 'filename')\``);
          if (typeof e == "object") await Promise.all(Object.entries(e).map(([n, i]) => zs(r, `${s}[${n}]`, i, t)));
          else throw new TypeError(`Invalid value given to form, expected a string, number, boolean, object, Array, File or Blob but got ${e} instead`);
        }
      }
    };
    Lo = (r) => r != null && typeof r == "object" && typeof r.size == "number" && typeof r.type == "string" && typeof r.text == "function" && typeof r.slice == "function" && typeof r.arrayBuffer == "function";
    Ac = (r) => r != null && typeof r == "object" && typeof r.name == "string" && typeof r.lastModified == "number" && Lo(r);
    Rc = (r) => r != null && typeof r == "object" && typeof r.url == "string" && typeof r.blob == "function";
    w = class {
      constructor(s) {
        this._client = s;
      }
    };
    Fo = /* @__PURE__ */ Symbol.for("brand.privateNullableHeaders");
    wn = /* @__PURE__ */ Symbol("clear");
    Tc = /* @__PURE__ */ new Set(["x-stainless-helper"]);
    Mc = (r, s) => {
      let e = r ? r.split(",").map((t) => t.trim()).filter(Boolean) : [];
      for (let t of s.split(",").map((n) => n.trim())) t && !e.includes(t) && e.push(t);
      return e.join(", ");
    };
    l = (r) => {
      let s = new Headers(), e = /* @__PURE__ */ new Set();
      for (let t of r) {
        let n = /* @__PURE__ */ new Set();
        for (let [i, o] of Ic(t)) {
          let c = i.toLowerCase();
          if (Tc.has(c)) {
            if (o === wn) continue;
            o === null ? (s.delete(i), e.add(c)) : (s.set(i, Mc(s.get(i), o)), e.delete(c));
            continue;
          }
          (o === wn || !n.has(c)) && (s.delete(i), n.add(c), o === wn) || (o === null ? (s.delete(i), e.add(c)) : (s.append(i, o), e.delete(c)));
        }
      }
      return { [Fo]: true, values: s, nulls: e };
    };
    L();
    Ho = Object.freeze(/* @__PURE__ */ Object.create(null));
    Oc = (r = Do) => function(e, ...t) {
      if (e.length === 1) return e[0];
      let n = false, i = [], o = e.reduce((p, f, m) => {
        /[?#]/.test(f) && (n = true);
        let b = t[m], g = (n ? encodeURIComponent : r)("" + b);
        return m !== t.length && (b == null || typeof b == "object" && b.toString === Object.getPrototypeOf(Object.getPrototypeOf(b.hasOwnProperty ?? Ho) ?? Ho)?.toString) && (g = b + "", i.push({ start: p.length + f.length, length: g.length, error: `Value of type ${Object.prototype.toString.call(b).slice(8, -1)} is not a valid path parameter` })), p + f + (m === t.length ? "" : g);
      }, ""), c = o.split(/[?#]/, 1)[0], d = /(?<=^|\/)(?:\.|%2e){1,2}(?=\/|$)/gi, u;
      for (; (u = d.exec(c)) !== null; ) i.push({ start: u.index, length: u[0].length, error: `Value "${u[0]}" can't be safely passed as a path parameter` });
      if (i.sort((p, f) => p.start - f.start), i.length > 0) {
        let p = 0, f = i.reduce((m, b) => {
          let g = " ".repeat(b.start - p), x = "^".repeat(b.length);
          return p = b.start + b.length, m + g + x;
        }, "");
        throw new y(`Path parameters result in path with invalid segments:
${i.map((m) => m.error).join(`
`)}
${o}
${f}`);
      }
      return o;
    };
    h = Oc(Do);
    nt = class extends w {
      retrieve(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/deployment_runs/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { betas: t, workspace_id: n, ...i } = s ?? {};
        return this._client.getAPIList("/v1/deployment_runs?beta=true", S, { query: i, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "managed-agents-2026-04-01"].toString(), ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
    };
    st = class extends w {
      create(s, e) {
        let { betas: t, workspace_id: n, ...i } = s;
        return this._client.post("/v1/deployments?beta=true", { body: i, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "managed-agents-2026-04-01"].toString(), ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      retrieve(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/deployments/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      update(s, e, t) {
        let { betas: n, workspace_id: i, ...o } = e;
        return this._client.post(h`/v1/deployments/${s}?beta=true`, { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { betas: t, workspace_id: n, ...i } = s ?? {};
        return this._client.getAPIList("/v1/deployments?beta=true", S, { query: i, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "managed-agents-2026-04-01"].toString(), ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      archive(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.post(h`/v1/deployments/${s}/archive?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      pause(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.post(h`/v1/deployments/${s}/pause?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      run(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.post(h`/v1/deployments/${s}/run?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      unpause(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.post(h`/v1/deployments/${s}/unpause?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
    };
    it = class extends w {
      create(s, e) {
        let { betas: t, workspace_id: n, ...i } = s;
        return this._client.post("/v1/dreams?beta=true", { body: i, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "dreaming-2026-04-21"].toString(), ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      retrieve(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/dreams/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "dreaming-2026-04-21"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { betas: t, workspace_id: n, ...i } = s ?? {};
        return this._client.getAPIList("/v1/dreams?beta=true", S, { query: i, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "dreaming-2026-04-21"].toString(), ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      archive(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.post(h`/v1/dreams/${s}/archive?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "dreaming-2026-04-21"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      cancel(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.post(h`/v1/dreams/${s}/cancel?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "dreaming-2026-04-21"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
    };
    Ue = "x-stainless-helper";
    bn = "x-stainless-helper-method";
    ot = /* @__PURE__ */ Symbol("anthropic.sdk.stainlessHelper");
    at = class extends w {
      list(s = {}, e) {
        let { betas: t, workspace_id: n, ...i } = s ?? {};
        return this._client.getAPIList("/v1/files?beta=true", S, { query: i, ...e, headers: l([{ ...t?.toString() != null ? { "anthropic-beta": t?.toString() } : void 0, ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      delete(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.delete(h`/v1/files/${s}?beta=true`, { ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      download(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/files/${s}/content?beta=true`, { ...t, headers: l([{ Accept: "application/binary", ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]), __binaryResponse: true });
      }
      retrieveMetadata(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/files/${s}?beta=true`, { ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      upload(s, e) {
        let { betas: t, workspace_id: n, ...i } = s;
        return this._client.post("/v1/files?beta=true", ce({ body: i, ...e, headers: l([{ ...t?.toString() != null ? { "anthropic-beta": t?.toString() } : void 0, ...n != null ? { "anthropic-workspace-id": n } : void 0 }, kn(i.file), e?.headers]) }, this._client));
      }
    };
    ct = class extends w {
      retrieve(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/models/${s}?beta=true`, { ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { betas: t, workspace_id: n, ...i } = s ?? {};
        return this._client.getAPIList("/v1/models?beta=true", q, { query: i, ...e, headers: l([{ ...t?.toString() != null ? { "anthropic-beta": t?.toString() } : void 0, ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
    };
    lt = class extends w {
      create(s, e) {
        let { betas: t, workspace_id: n, ...i } = s;
        return this._client.post("/v1/user_profiles?beta=true", { body: i, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "user-profiles-2026-08-18"].toString(), ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      retrieve(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/user_profiles/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "user-profiles-2026-08-18"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      update(s, e, t) {
        let { betas: n, workspace_id: i, ...o } = e;
        return this._client.post(h`/v1/user_profiles/${s}?beta=true`, { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "user-profiles-2026-08-18"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { betas: t, workspace_id: n, ...i } = s ?? {};
        return this._client.getAPIList("/v1/user_profiles?beta=true", S, { query: i, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "user-profiles-2026-08-18"].toString(), ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      createEnrollmentURL(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.post(h`/v1/user_profiles/${s}/enrollment_url?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "user-profiles-2026-08-18"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
    };
    Go = qa(Yo(), 1);
    dt = class extends w {
      parseUnverified(s) {
        return JSON.parse(s);
      }
      unwrap(s, e) {
        let t = e?.headers;
        if (t == null) throw new Error("Webhook headers are required in order to verify the signature");
        let n = e.key === void 0 ? this._client.webhookKey : e.key;
        if (!n) throw new Error("Webhook key must not be null or empty in order to unwrap");
        return new Go.Webhook(n).verify(s, t), JSON.parse(s);
      }
    };
    ht = class extends w {
      list(s, e = {}, t) {
        let { betas: n, workspace_id: i, ...o } = e ?? {};
        return this._client.getAPIList(h`/v1/agents/${s}/versions?beta=true`, S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
    };
    vn = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.versions = new ht(this._client);
        }
        create(e, t) {
          let { betas: n, workspace_id: i, ...o } = e;
          return this._client.post("/v1/agents?beta=true", { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        retrieve(e, t = {}, n) {
          let { betas: i, workspace_id: o, ...c } = t ?? {};
          return this._client.get(h`/v1/agents/${e}?beta=true`, { query: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        update(e, t, n) {
          let { betas: i, workspace_id: o, ...c } = t;
          return this._client.post(h`/v1/agents/${e}?beta=true`, { body: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, workspace_id: i, ...o } = e ?? {};
          return this._client.getAPIList("/v1/agents?beta=true", S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        archive(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.post(h`/v1/agents/${e}/archive?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
      }
      return r.Versions = ht, r;
    })();
    L();
    L();
    L();
    Xc = 999;
    Qc = 1e3;
    Zc = 6e4;
    el = 3e5;
    Ar = (() => {
      class r {
        constructor(e) {
          ft.set(this, void 0), Pn.set(this, false), le.set(this, void 0), In.set(this, void 0), Tn.set(this, void 0), Mn.set(this, void 0), Sr.set(this, void 0), xr.set(this, void 0), pt.set(this, void 0), this.client = e.client, this.environmentId = e.environmentId, this.environmentKey = e.environmentKey, this.workerId = e.workerId ?? nl(), _(this, ft, En(e.client, { authToken: e.environmentKey, helper: "environments-work-poller" }), "f"), _(this, Tn, e.autoStop ?? true, "f"), _(this, Mn, e.drain ?? false, "f"), _(this, Sr, e.blockMs === void 0 ? Xc : e.blockMs, "f"), _(this, xr, e.reclaimOlderThanMs ?? null, "f"), _(this, pt, e.requestOptions, "f"), _(this, le, new AbortController(), "f"), _(this, In, Pe(e.signal, a(this, le, "f")), "f");
        }
        get signal() {
          return a(this, le, "f").signal;
        }
        abort() {
          a(this, le, "f").abort();
        }
        async *[(ft = /* @__PURE__ */ new WeakMap(), Pn = /* @__PURE__ */ new WeakMap(), le = /* @__PURE__ */ new WeakMap(), In = /* @__PURE__ */ new WeakMap(), Tn = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), pt = /* @__PURE__ */ new WeakMap(), Symbol.asyncIterator)]() {
          if (a(this, Pn, "f")) throw new y("Cannot iterate over a consumed WorkPoller");
          _(this, Pn, true, "f");
          let e = T(this.client);
          e.info("poller starting", { component: "work-poller", environment_id: this.environmentId });
          let t = new rl(e, this.environmentId);
          try {
            let n = 0;
            for (; !a(this, le, "f").signal.aborted; ) {
              let i;
              try {
                i = await a(this, ft, "f").beta.environments.work.poll(this.environmentId, { "Anthropic-Worker-ID": this.workerId, ...a(this, Sr, "f") !== null ? { block_ms: a(this, Sr, "f") } : {}, ...a(this, xr, "f") !== null ? { reclaim_older_than_ms: a(this, xr, "f") } : {} }, { headers: l([a(this, pt, "f")?.headers]), signal: a(this, le, "f").signal });
              } catch (o) {
                if (a(this, le, "f").signal.aborted) return;
                if (qe(o)) throw e.error("poll failed permanently, stopping poller", { error: String(o) }), o;
                let c = Rn(tl(n));
                e.warn("poll failed, backing off", { error: String(o), backoff_ms: c }), n++, await fe(c, a(this, le, "f").signal);
                continue;
              }
              if (n = 0, i == null) {
                if (a(this, Mn, "f")) return;
                t.onEmptyPoll(), await fe(Xo(1e3, 3e3), a(this, le, "f").signal);
                continue;
              }
              t.onClaim(), e.info("claimed work", { component: "work-poller", environment_id: this.environmentId, work_id: i.id, work_type: i.data.type });
              try {
                await a(this, ft, "f").beta.environments.work.ack(i.id, { environment_id: i.environment_id }, { headers: l([a(this, pt, "f")?.headers]), signal: a(this, le, "f").signal });
              } catch (o) {
                e.error("ack failed", { work_id: i.id, error: String(o) });
                continue;
              }
              try {
                yield i;
              } finally {
                if (a(this, Tn, "f")) try {
                  await a(this, ft, "f").beta.environments.work.stop(i.id, { environment_id: i.environment_id }, { headers: l([a(this, pt, "f")?.headers]) });
                } catch (o) {
                  Ie(o, 409) || e.warn("stop failed", { work_id: i.id, error: String(o) });
                }
              }
            }
          } finally {
            a(this, In, "f").call(this);
          }
        }
      }
      return r;
    })();
    rl = (() => {
      class r {
        constructor(e, t) {
          mt.set(this, void 0), On.set(this, void 0), _t.set(this, void 0), vr.set(this, 0), _(this, mt, e, "f"), _(this, On, t, "f");
        }
        onEmptyPoll() {
          let e = Date.now(), t = { component: "work-poller", environment_id: a(this, On, "f") };
          a(this, _t, "f") === void 0 ? (_(this, _t, _(this, vr, e, "f"), "f"), a(this, mt, "f").info("idle; polling for work", t)) : e - a(this, vr, "f") >= el ? (_(this, vr, e, "f"), a(this, mt, "f").info(`still polling; idle for ${Math.round((e - a(this, _t, "f")) / 1e3)}s`, t)) : a(this, mt, "f").debug("poll returned no work", t);
        }
        onClaim() {
          _(this, _t, void 0, "f");
        }
      }
      return mt = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), _t = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakMap(), r;
    })();
    L();
    L();
    Qo = (() => {
      class r {
        constructor() {
          gt.set(this, []), Te.set(this, []), wt.set(this, false);
        }
        push(e) {
          if (a(this, wt, "f")) return false;
          let t = a(this, Te, "f").shift();
          return t ? t({ done: false, value: e }) : a(this, gt, "f").push(e), true;
        }
        close() {
          if (!a(this, wt, "f")) for (_(this, wt, true, "f"); a(this, Te, "f").length > 0; ) a(this, Te, "f").shift()({ done: true, value: void 0 });
        }
        next(e) {
          return a(this, gt, "f").length > 0 ? Promise.resolve({ done: false, value: a(this, gt, "f").shift() }) : a(this, wt, "f") || e?.aborted ? Promise.resolve({ done: true, value: void 0 }) : new Promise((t) => {
            let n = (o) => {
              e?.removeEventListener("abort", i), t(o);
            }, i = () => {
              let o = a(this, Te, "f").indexOf(n);
              o >= 0 && a(this, Te, "f").splice(o, 1), t({ done: true, value: void 0 });
            };
            a(this, Te, "f").push(n), e?.addEventListener("abort", i, { once: true });
          });
        }
        tryShift() {
          return a(this, gt, "f").shift();
        }
      }
      return gt = /* @__PURE__ */ new WeakMap(), Te = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), r;
    })();
    bt = /* @__PURE__ */ (() => {
      class r extends Error {
        constructor(e) {
          let t = typeof e == "string" ? e : e.map((n) => n.type === "text" ? n.text : `[${n.type}]`).join(" ");
          super(t), this.name = "ToolError", this.content = e;
        }
      }
      return r;
    })();
    ia = 500;
    il = 1e4;
    ol = 12e4;
    al = 3e4;
    cl = 1e3;
    ll = 3e4;
    ul = 5 * 6e4;
    dl = 6e4;
    hl = (() => {
      class r {
        constructor(e, t) {
          Rr.set(this, void 0), Cn.set(this, void 0), yt.set(this, /* @__PURE__ */ new Set()), je.set(this, false), me.set(this, void 0), _(this, Rr, e, "f"), _(this, Cn, t, "f");
        }
        noteEvent(e) {
          e.type !== "user.tool_confirmation" && (ca(e) ? this.arm() : this.disarm());
        }
        block(e) {
          a(this, yt, "f").add(e), a(this, me, "f") !== void 0 && (_(this, je, true, "f"), clearTimeout(a(this, me, "f")), _(this, me, void 0, "f"));
        }
        unblock(e) {
          a(this, yt, "f").delete(e), a(this, yt, "f").size === 0 && a(this, je, "f") && this.arm();
        }
        arm() {
          if (!(a(this, Rr, "f") <= 0)) {
            if (a(this, yt, "f").size > 0) {
              _(this, je, true, "f");
              return;
            }
            _(this, je, false, "f"), a(this, me, "f") !== void 0 && clearTimeout(a(this, me, "f")), _(this, me, setTimeout(a(this, Cn, "f"), a(this, Rr, "f")), "f");
          }
        }
        disarm() {
          _(this, je, false, "f"), a(this, me, "f") !== void 0 && (clearTimeout(a(this, me, "f")), _(this, me, void 0, "f"));
        }
      }
      return Rr = /* @__PURE__ */ new WeakMap(), Cn = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), me = /* @__PURE__ */ new WeakMap(), r;
    })();
    Ir = (() => {
      class r {
        constructor(e, t) {
          B.add(this), $n.set(this, false), V.set(this, void 0), Nn.set(this, void 0), Er.set(this, void 0), Dn.set(this, void 0), z.set(this, void 0), St.set(this, /* @__PURE__ */ new Set()), se.set(this, /* @__PURE__ */ new Set()), xt.set(this, /* @__PURE__ */ new Map()), Me.set(this, /* @__PURE__ */ new Map()), kt.set(this, new Qo()), Re.set(this, 0), Bn.set(this, ul), Pr.set(this, null), ue.set(this, void 0), this.client = t.client, this.sessionId = e, this.tools = t.tools, this.maxIdleMs = t.maxIdleMs ?? dl, _(this, z, T(t.client), "f"), _(this, Dn, new Map(t.tools.map((n) => [ei(n), n])), "f"), _(this, V, new AbortController(), "f"), _(this, Nn, Pe(t.signal, a(this, V, "f")), "f"), _(this, Er, t.requestOptions, "f"), _(this, ue, new hl(this.maxIdleMs, () => {
            a(this, z, "f").info("session idle after end_turn; stopping", { component: "session-tool-runner", session_id: this.sessionId, max_idle_ms: this.maxIdleMs }), a(this, V, "f").abort();
          }), "f");
        }
        get signal() {
          return a(this, V, "f").signal;
        }
        abort() {
          a(this, V, "f").abort();
        }
        _setSendRetryWindow(e) {
          _(this, Bn, e, "f");
        }
        async *[($n = /* @__PURE__ */ new WeakMap(), V = /* @__PURE__ */ new WeakMap(), Nn = /* @__PURE__ */ new WeakMap(), Er = /* @__PURE__ */ new WeakMap(), Dn = /* @__PURE__ */ new WeakMap(), z = /* @__PURE__ */ new WeakMap(), St = /* @__PURE__ */ new WeakMap(), se = /* @__PURE__ */ new WeakMap(), xt = /* @__PURE__ */ new WeakMap(), Me = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), Re = /* @__PURE__ */ new WeakMap(), Bn = /* @__PURE__ */ new WeakMap(), Pr = /* @__PURE__ */ new WeakMap(), ue = /* @__PURE__ */ new WeakMap(), B = /* @__PURE__ */ new WeakSet(), Symbol.asyncIterator)]() {
          if (a(this, $n, "f")) throw new y("Cannot iterate over a consumed SessionToolRunner");
          _(this, $n, true, "f"), a(this, z, "f").info("session tool runner starting", { component: "session-tool-runner", session_id: this.sessionId });
          let e = a(this, B, "m", oa).call(this).catch((t) => {
            a(this, V, "f").signal.aborted || a(this, z, "f").error("stream loop failed", { error: String(t) }), a(this, V, "f").abort();
          });
          try {
            for (; ; ) {
              let n = await a(this, kt, "f").next(a(this, V, "f").signal);
              if (n.done) break;
              yield n.value;
            }
            await e;
            let t;
            for (; (t = a(this, kt, "f").tryShift()) !== void 0; ) yield t;
          } finally {
            a(this, V, "f").abort(), a(this, ue, "f").disarm(), await e;
            try {
              await a(this, B, "m", aa).call(this);
            } catch (t) {
              a(this, z, "f").warn("drain failed", { error: String(t) });
            }
            a(this, kt, "f").close();
            for (let t of this.tools) try {
              await t.close?.();
            } catch (n) {
              a(this, z, "f").warn("tool.close failed", { tool: ei(t), error: String(n) });
            }
            a(this, Nn, "f").call(this);
          }
        }
      }
      return r;
    })();
    Ln = function() {
      return { ...a(this, Er, "f"), headers: l([yr("session-tool-runner"), a(this, Er, "f")?.headers]), signal: a(this, V, "f").signal };
    }, oa = async function() {
      let s = a(this, V, "f"), e = ia;
      for (; !s.signal.aborted; ) {
        try {
          let t = await this.client.beta.sessions.events.stream(this.sessionId, {}, a(this, B, "m", Ln).call(this));
          await a(this, B, "m", ea).call(this);
          for await (let n of t) if (e = ia, await a(this, B, "m", ra).call(this, n)) return;
        } catch (t) {
          if (s.signal.throwIfAborted(), qe(t)) throw a(this, z, "f").error("permanent stream failure, shutting down", { error: String(t) }), s.abort(), t;
          a(this, z, "f").warn("stream disconnected, reconnecting", { error: String(t), backoff_ms: e });
        }
        s.signal.throwIfAborted(), await fe(e, s.signal), e = Math.min(e * 2, il);
      }
    }, ea = async function() {
      let s = a(this, V, "f"), e = [], t = false;
      try {
        for await (let o of this.client.beta.sessions.events.list(this.sessionId, { limit: 1e3 }, a(this, B, "m", Ln).call(this))) a(this, B, "m", ta).call(this, o, e), t = ca(o);
      } catch (o) {
        s.signal.throwIfAborted(), a(this, z, "f").warn("reconcile list failed", { error: String(o) });
        for (let c of e) a(this, St, "f").delete(c.id);
        return;
      }
      let n = e.filter((o) => !a(this, se, "f").has(o.id));
      a(this, ue, "f").disarm();
      for (let o of n) await a(this, B, "m", ti).call(this, o);
      for (let o of [...a(this, Me, "f").values()]) {
        let c = a(this, xt, "f").get(o.id);
        c !== void 0 && await a(this, B, "m", Fn).call(this, o, c);
      }
      let i = n.filter((o) => !a(this, se, "f").has(o.id) && !a(this, Me, "f").has(o.id));
      t && i.length === 0 ? a(this, ue, "f").arm() : a(this, ue, "f").disarm();
    }, ta = function(s, e) {
      s.type === "agent.tool_use" || s.type === "agent.custom_tool_use" ? (a(this, St, "f").add(s.id), a(this, se, "f").has(s.id) || e.push(s)) : s.type === "user.tool_result" ? a(this, se, "f").add(s.tool_use_id) : s.type === "user.custom_tool_result" ? a(this, se, "f").add(s.custom_tool_use_id) : s.type === "user.tool_confirmation" && (a(this, se, "f").has(s.tool_use_id) || a(this, xt, "f").set(s.tool_use_id, s.result));
    }, ra = async function(s) {
      switch (a(this, ue, "f").noteEvent(s), s.type) {
        case "agent.tool_use":
        case "agent.custom_tool_use":
          return a(this, St, "f").has(s.id) || (a(this, St, "f").add(s.id), await a(this, B, "m", ti).call(this, s)), false;
        case "user.tool_confirmation":
          return await a(this, B, "m", na).call(this, s), false;
        case "user.tool_result":
          return a(this, se, "f").add(s.tool_use_id), false;
        case "user.custom_tool_result":
          return a(this, se, "f").add(s.custom_tool_use_id), false;
        case "session.status_terminated":
        case "session.deleted":
          return a(this, z, "f").info("session terminated", { component: "session-tool-runner", session_id: this.sessionId }), a(this, V, "f").abort(), true;
        default:
          return false;
      }
    }, ti = async function(s) {
      let e = s.evaluated_permission, t = e === "deny" ? "deny" : a(this, xt, "f").get(s.id);
      if (t === void 0) {
        e === void 0 || e === "allow" ? await a(this, B, "m", ri).call(this, s, void 0) : a(this, Me, "f").has(s.id) || (a(this, z, "f").info("tool call awaiting confirmation; holding", { component: "session-tool-runner", session_id: this.sessionId, tool: s.name, tool_use_id: s.id }), a(this, Me, "f").set(s.id, s), a(this, ue, "f").block(s.id));
        return;
      }
      await a(this, B, "m", Fn).call(this, s, t);
    }, na = async function(s) {
      a(this, xt, "f").set(s.tool_use_id, s.result);
      let e = a(this, Me, "f").get(s.tool_use_id);
      e !== void 0 && await a(this, B, "m", Fn).call(this, e, s.result);
    }, Fn = async function(s, e) {
      let t = a(this, Me, "f").delete(s.id);
      if (e === "allow") {
        a(this, z, "f").info("tool call confirmed", { component: "session-tool-runner", session_id: this.sessionId, tool: s.name, tool_use_id: s.id }), t || a(this, ue, "f").block(s.id);
        try {
          await a(this, B, "m", ri).call(this, s, "allow");
        } finally {
          a(this, ue, "f").unblock(s.id);
        }
        return;
      }
      t && a(this, ue, "f").unblock(s.id), a(this, se, "f").add(s.id), a(this, z, "f").info("tool call denied; not executing", { component: "session-tool-runner", session_id: this.sessionId, tool: s.name, tool_use_id: s.id }), a(this, B, "m", Hn).call(this, { event: s, toolUseId: s.id, name: s.name, isError: false, posted: false, confirmation: "deny" });
    }, Hn = function(s) {
      a(this, kt, "f").push(s);
    }, ri = async function(s, e) {
      var t, n;
      if (!a(this, se, "f").has(s.id)) {
        a(this, z, "f").info("executing tool", { component: "session-tool-runner", session_id: this.sessionId, tool: s.name, tool_use_id: s.id }), _(this, Re, (t = a(this, Re, "f"), t++, t), "f");
        try {
          let i = a(this, Dn, "f").get(s.name);
          if (!i) {
            a(this, z, "f").info("tool not owned by this runner; leaving the tool_use_id pending for its owner", { component: "session-tool-runner", session_id: this.sessionId, tool: s.name, tool_use_id: s.id }), a(this, B, "m", Hn).call(this, { event: s, toolUseId: s.id, name: s.name, isError: false, posted: false, confirmation: e });
            return;
          }
          let o, c, d = new AbortController(), u = Pe(a(this, V, "f").signal, d), p = setTimeout(() => d.abort(), ol);
          try {
            let b = await Zo(i, s.input, { toolUse: s, toolUseBlock: s, signal: d.signal });
            o = b.content, c = b.isError;
          } finally {
            clearTimeout(p), u();
          }
          let f = fl(s, c, pl(o)), m = await a(this, B, "m", sa3).call(this, f, s.id);
          a(this, B, "m", Hn).call(this, { event: s, result: f, toolUseId: s.id, name: s.name, isError: c, posted: m, confirmation: e });
        } finally {
          _(this, Re, (n = a(this, Re, "f"), n--, n), "f"), a(this, Re, "f") === 0 && a(this, Pr, "f")?.call(this);
        }
      }
    }, sa3 = async function(s, e) {
      let t = a(this, V, "f"), n = Date.now(), i, o = 0;
      for (; ; ) {
        o++, t.signal.throwIfAborted();
        try {
          return await this.client.beta.sessions.events.send(this.sessionId, { events: [s] }, a(this, B, "m", Ln).call(this)), a(this, se, "f").add(e), true;
        } catch (c) {
          if (i = c, qe(c)) break;
          let d = a(this, Bn, "f") - (Date.now() - n);
          if (d <= 0) break;
          let u = Math.min(Rn(An(o - 1, cl, ll)), d);
          a(this, z, "f").warn("tool result send failed; retrying", { tool_use_id: e, attempt: o, backoff_ms: u, error: String(c) }), await fe(u, t.signal);
        }
      }
      return a(this, z, "f").error("failed to send tool result", { tool_use_id: e, attempts: o, error: String(i) }), false;
    }, aa = async function() {
      a(this, Re, "f") !== 0 && (await Promise.race([new Promise((s) => _(this, Pr, s, "f")), fe(al)]), _(this, Pr, null, "f"), a(this, Re, "f") > 0 && a(this, z, "f").warn("drain timeout exceeded"));
    };
    ni();
    fa = 3e4;
    El = 9e4;
    Pl = "NO_HEARTBEAT";
    li = (() => {
      class r {
        constructor(e) {
          if (Un.add(this), Tr.set(this, void 0), e.unrestrictedPaths !== void 0) throw new y("The `unrestrictedPaths` option you passed to EnvironmentWorker (or client.beta.environments.work.worker()) is no longer supported. The worker's file tools (read, write, edit, glob, grep) are now always confined to `workdir` plus the session's memory folders. Remove `unrestrictedPaths` from your options; to let the file tools reach any other directory, add it to `AgentToolContext.allowedRoots` from a `tools` factory.");
          this.client = e.client, this.environmentId = e.environmentId, this.environmentKey = e.environmentKey, this.tools = e.tools, this.workdir = e.workdir ?? process.cwd(), this.maxFileBytes = e.maxFileBytes, this.maxIdleMs = e.maxIdleMs, e.memorySyncIntervalMs != null && ua(e.memorySyncIntervalMs, "memorySyncIntervalMs"), this.memorySyncIntervalMs = e.memorySyncIntervalMs, this.memorySyncDeletions = e.memorySyncDeletions ?? "enabled", this.workerId = e.workerId, this.requestOptions = e.requestOptions, _(this, Tr, e.signal, "f");
        }
        async run(e) {
          let { environmentId: t, environmentKey: n } = this;
          if (t === void 0 || n === void 0) throw new y("EnvironmentWorker.run: environmentId and environmentKey are required to poll for work");
          let i = e ?? a(this, Tr, "f"), o = new Ar({ client: this.client, environmentId: t, environmentKey: n, ...this.workerId !== void 0 ? { workerId: this.workerId } : {}, ...i ? { signal: i } : {}, ...this.requestOptions !== void 0 ? { requestOptions: this.requestOptions } : {}, autoStop: false });
          for await (let c of o) try {
            await a(this, Un, "m", ci).call(this, c, n, o.signal);
          } catch (d) {
            if (o.signal?.aborted) throw d;
            T(this.client).error("work item failed", { work_id: c.id, error: String(d) });
          }
        }
        async handleItem(e) {
          let t = e?.workId ?? P("ANTHROPIC_WORK_ID"), n = e?.environmentId ?? P("ANTHROPIC_ENVIRONMENT_ID"), i = e?.sessionId ?? P("ANTHROPIC_SESSION_ID"), o = (e?.environmentKey ?? this.environmentKey ?? P("ANTHROPIC_ENVIRONMENT_KEY")) || void 0, c = e?.workSecret || P("ANTHROPIC_WORK_SECRET") || null;
          if (!t) throw new y("handleItem: workId is required \u2014 pass it or set ANTHROPIC_WORK_ID");
          if (!n) throw new y("handleItem: environmentId is required \u2014 pass it or set ANTHROPIC_ENVIRONMENT_ID");
          if (!i) throw new y("handleItem: sessionId is required \u2014 pass it or set ANTHROPIC_SESSION_ID");
          if (!o && !c) throw new y("handleItem: environmentKey is required when there is no work secret \u2014 pass it, construct the worker with it, or set ANTHROPIC_ENVIRONMENT_KEY");
          let d = { id: t, environment_id: n, secret: c, data: { type: "session", id: i } };
          await a(this, Un, "m", ci).call(this, d, o, e?.signal ?? a(this, Tr, "f"));
        }
      }
      return Tr = /* @__PURE__ */ new WeakMap(), Un = /* @__PURE__ */ new WeakSet(), ci = async function(e, t, n) {
        let i = T(this.client), o = Tl(e.secret), c = o ?? t;
        if (c === void 0) throw new y("handleItem: the work item carried a secret payload but no sessions token could be extracted, and there is no environment key to fall back to; the poller must issue a secret whose payload carries `sessions_token`, or provide the environment key (pass it, construct the worker with it, or set ANTHROPIC_ENVIRONMENT_KEY)");
        e.secret && o === null && i.warn("work item carried a secret payload but no sessions token could be extracted; falling back to the environment key", { work_id: e.id });
        let d = En(this.client, { authToken: c, helper: "environments-worker" }), u = e.data.id, p = new AbortController(), f = Pe(n, p), m = new Ol(p), b = await Promise.resolve().then(() => (ha(), da)), g, x, A = $l(d, e, m, i, this.requestOptions, (v) => {
          g = v, x?._setSendRetryWindow(v);
        }).catch((v) => {
          p.signal.aborted || i.error("heartbeat loop failed", { work_id: e.id, error: String(v) }), p.abort();
        }), E = async () => {
        }, k, I = false;
        try {
          if (e.data.type !== "session") {
            i.debug("skipping non-session work item", { work_id: e.id, type: e.data.type });
            return;
          }
          let v = await d.beta.sessions.retrieve(u);
          if (o === null && this.memorySyncIntervalMs !== null && Il(v)) throw new b.SessionMemoryError(`cannot mount the session's memories: the work item carried no sessions token (work_id=${e.id}, session_id=${u}); the memory endpoints reject the environment key, so the poller must issue a per-item \`secret\` carrying \`sessions_token\`, or set \`memorySyncIntervalMs: null\` to run without memory`);
          let R = { workdir: this.workdir, client: d, session: v, ...this.maxFileBytes !== void 0 ? { maxFileBytes: this.maxFileBytes } : {} };
          try {
            E = await b.setupSkills(R);
          } catch (M) {
            i.warn("skill setup failed", { session_id: u, work_id: e.id, error: String(M) });
          }
          o !== null && this.memorySyncIntervalMs !== null ? (k = new b.SessionMemoryStores(d, { workdir: this.workdir, ...this.memorySyncIntervalMs !== void 0 ? { syncIntervalMs: this.memorySyncIntervalMs } : {}, syncDeletions: this.memorySyncDeletions }), await k.download(v), R.allowedRoots = k.roots, R.readOnlyRoots = k.readOnlyRoots) : i.debug("memory stores disabled for this item", { work_id: e.id });
          let $ = typeof this.tools == "function" ? this.tools(R) : this.tools ?? b.betaAgentToolset20260401(R);
          x = new Ir(u, { client: d, tools: $, ...this.maxIdleMs !== void 0 ? { maxIdleMs: this.maxIdleMs } : {}, ...this.requestOptions !== void 0 ? { requestOptions: this.requestOptions } : {}, signal: p.signal }), g !== void 0 && x._setSendRetryWindow(g);
          for await (let M of x) k && await k.syncIfDue();
          I = !p.signal.aborted;
        } finally {
          try {
            await E().catch((v) => {
              i.warn("skill cleanup failed", { session_id: u, work_id: e.id, error: String(v) });
            });
          } finally {
            if (k) {
              let v = b.MEMORY_FLUSH_TIMEOUT_MS;
              I && await pa(k.finish(), v) && i.warn(`final memory sync cut off after ${v}ms; the flush that follows still uploads changed files`, { session_id: u, work_id: e.id });
              let R = new AbortController();
              await pa(k.flushWrites(R.signal), v) && (R.abort(), i.warn(`memory flush cut off after ${v}ms; changed files it had not uploaded yet are not saved`, { session_id: u, work_id: e.id })), await k.dispose().catch((M) => {
                i.warn("memory store cleanup failed", { session_id: u, work_id: e.id, error: String(M) });
              });
            }
          }
          m.finish("runner_done"), f(), await A, m.lost ? i.info("lease lost; released without stopping it", { session_id: u, work_id: e.id }) : await Ml(d, e, i, this.requestOptions);
        }
      }, r;
    })();
    Ol = (() => {
      class r {
        constructor(e) {
          Mr.set(this, void 0), vt.set(this, void 0), _(this, Mr, e, "f");
        }
        get signal() {
          return a(this, Mr, "f").signal;
        }
        finish(e) {
          _(this, vt, a(this, vt, "f") ?? e, "f"), a(this, Mr, "f").abort();
        }
        get lost() {
          return a(this, vt, "f") === "lease_lost" || a(this, vt, "f") === "assumed_lost";
        }
      }
      return Mr = /* @__PURE__ */ new WeakMap(), vt = /* @__PURE__ */ new WeakMap(), r;
    })();
    qn = (() => {
      class r extends w {
        retrieve(e, t, n) {
          let { environment_id: i, betas: o, workspace_id: c } = t;
          return this._client.get(h`/v1/environments/${i}/work/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...o ?? [], "managed-agents-2026-04-01"].toString(), ...c != null ? { "anthropic-workspace-id": c } : void 0 }, n?.headers]) });
        }
        update(e, t, n) {
          let { environment_id: i, betas: o, workspace_id: c, ...d } = t;
          return this._client.post(h`/v1/environments/${i}/work/${e}?beta=true`, { body: d, ...n, headers: l([{ "anthropic-beta": [...o ?? [], "managed-agents-2026-04-01"].toString(), ...c != null ? { "anthropic-workspace-id": c } : void 0 }, n?.headers]) });
        }
        list(e, t = {}, n) {
          let { betas: i, ...o } = t ?? {};
          return this._client.getAPIList(h`/v1/environments/${e}/work?beta=true`, S, { query: o, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString() }, n?.headers]) });
        }
        ack(e, t, n) {
          let { environment_id: i, betas: o } = t;
          return this._client.post(h`/v1/environments/${i}/work/${e}/ack?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...o ?? [], "managed-agents-2026-04-01"].toString() }, n?.headers]) });
        }
        heartbeat(e, t, n) {
          let { environment_id: i, desired_ttl_seconds: o, expected_last_heartbeat: c, betas: d } = t;
          return this._client.post(h`/v1/environments/${i}/work/${e}/heartbeat?beta=true`, { query: { desired_ttl_seconds: o, expected_last_heartbeat: c }, ...n, headers: l([{ "anthropic-beta": [...d ?? [], "managed-agents-2026-04-01"].toString() }, n?.headers]) });
        }
        poll(e, t = {}, n) {
          let { betas: i, "Anthropic-Worker-ID": o, ...c } = t ?? {};
          return this._client.get(h`/v1/environments/${e}/work/poll?beta=true`, { query: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "Anthropic-Worker-ID": o } : void 0 }, n?.headers]) });
        }
        stats(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.get(h`/v1/environments/${e}/work/stats?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        stop(e, t, n) {
          let { environment_id: i, betas: o, workspace_id: c, ...d } = t;
          return this._client.post(h`/v1/environments/${i}/work/${e}/stop?beta=true`, { body: d, ...n, headers: l([{ "anthropic-beta": [...o ?? [], "managed-agents-2026-04-01"].toString(), ...c != null ? { "anthropic-workspace-id": c } : void 0 }, n?.headers]) });
        }
        poller(e) {
          return new Ar({ ...e, client: this._client });
        }
        worker(e) {
          return new li({ ...e, client: this._client });
        }
      }
      return r.WorkPoller = Ar, r.EnvironmentWorker = li, r;
    })();
    jn = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.work = new qn(this._client);
        }
        create(e, t) {
          let { betas: n, workspace_id: i, ...o } = e;
          return this._client.post("/v1/environments?beta=true", { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        retrieve(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.get(h`/v1/environments/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        update(e, t, n) {
          let { betas: i, workspace_id: o, ...c } = t;
          return this._client.post(h`/v1/environments/${e}?beta=true`, { body: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, workspace_id: i, ...o } = e ?? {};
          return this._client.getAPIList("/v1/environments?beta=true", S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        delete(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.delete(h`/v1/environments/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        archive(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.post(h`/v1/environments/${e}/archive?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
      }
      return r.Work = qn, r;
    })();
    At = class extends w {
      create(s, e, t) {
        let { view: n, betas: i, workspace_id: o, ...c } = e;
        return this._client.post(h`/v1/memory_stores/${s}/memories?beta=true`, { query: { view: n }, body: c, ...t, headers: l([{ "anthropic-beta": [...i ?? [], "agent-memory-2026-07-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      retrieve(s, e, t) {
        let { memory_store_id: n, betas: i, workspace_id: o, ...c } = e;
        return this._client.get(h`/v1/memory_stores/${n}/memories/${s}?beta=true`, { query: c, ...t, headers: l([{ "anthropic-beta": [...i ?? [], "agent-memory-2026-07-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      update(s, e, t) {
        let { memory_store_id: n, view: i, betas: o, workspace_id: c, ...d } = e;
        return this._client.post(h`/v1/memory_stores/${n}/memories/${s}?beta=true`, { query: { view: i }, body: d, ...t, headers: l([{ "anthropic-beta": [...o ?? [], "agent-memory-2026-07-22"].toString(), ...c != null ? { "anthropic-workspace-id": c } : void 0 }, t?.headers]) });
      }
      list(s, e = {}, t) {
        let { betas: n, workspace_id: i, ...o } = e ?? {};
        return this._client.getAPIList(h`/v1/memory_stores/${s}/memories?beta=true`, S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "agent-memory-2026-07-22"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      delete(s, e, t) {
        let { memory_store_id: n, expected_content_sha256: i, betas: o, workspace_id: c } = e;
        return this._client.delete(h`/v1/memory_stores/${n}/memories/${s}?beta=true`, { query: { expected_content_sha256: i }, ...t, headers: l([{ "anthropic-beta": [...o ?? [], "agent-memory-2026-07-22"].toString(), ...c != null ? { "anthropic-workspace-id": c } : void 0 }, t?.headers]) });
      }
    };
    Rt = class extends w {
      retrieve(s, e, t) {
        let { memory_store_id: n, betas: i, workspace_id: o, ...c } = e;
        return this._client.get(h`/v1/memory_stores/${n}/memory_versions/${s}?beta=true`, { query: c, ...t, headers: l([{ "anthropic-beta": [...i ?? [], "agent-memory-2026-07-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      list(s, e = {}, t) {
        let { betas: n, workspace_id: i, ...o } = e ?? {};
        return this._client.getAPIList(h`/v1/memory_stores/${s}/memory_versions?beta=true`, S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "agent-memory-2026-07-22"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      redact(s, e, t) {
        let { memory_store_id: n, betas: i, workspace_id: o } = e;
        return this._client.post(h`/v1/memory_stores/${n}/memory_versions/${s}/redact?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "agent-memory-2026-07-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
    };
    zn = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.memories = new At(this._client), this.memoryVersions = new Rt(this._client);
        }
        create(e, t) {
          let { betas: n, workspace_id: i, ...o } = e;
          return this._client.post("/v1/memory_stores?beta=true", { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "agent-memory-2026-07-22"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        retrieve(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.get(h`/v1/memory_stores/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "agent-memory-2026-07-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        update(e, t, n) {
          let { betas: i, workspace_id: o, ...c } = t;
          return this._client.post(h`/v1/memory_stores/${e}?beta=true`, { body: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "agent-memory-2026-07-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, workspace_id: i, ...o } = e ?? {};
          return this._client.getAPIList("/v1/memory_stores?beta=true", S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "agent-memory-2026-07-22"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        delete(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.delete(h`/v1/memory_stores/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "agent-memory-2026-07-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        archive(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.post(h`/v1/memory_stores/${e}/archive?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "agent-memory-2026-07-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
      }
      return r.Memories = At, r.MemoryVersions = Rt, r;
    })();
    L();
    Kn = /* @__PURE__ */ (() => {
      class r {
        constructor(e, t) {
          this.iterator = e, this.controller = t;
        }
        async *decoder() {
          let e = new pr();
          for await (let t of this.iterator) for (let n of e.decode(t)) yield JSON.parse(n);
          for (let t of e.flush()) yield JSON.parse(t);
        }
        [Symbol.asyncIterator]() {
          return this.decoder();
        }
        static fromResponse(e, t) {
          if (!e.body) throw t.abort(), typeof globalThis.navigator < "u" && globalThis.navigator.product === "ReactNative" ? new y("The default react-native fetch implementation does not support streaming. Please use expo/fetch: https://docs.expo.dev/versions/latest/sdk/expo/#expofetch-api") : new y("Attempted to iterate over a response with no body");
          return new r(ur(e.body), t);
        }
      }
      return r;
    })();
    Et = class extends w {
      create(s, e) {
        let { betas: t, user_profile_id: n, workspace_id: i, ...o } = s;
        return this._client.post("/v1/messages/batches?beta=true", { body: o, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "message-batches-2024-09-24"].toString(), ...n != null ? { "anthropic-user-profile-id": n } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, e?.headers]) });
      }
      retrieve(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/messages/batches/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "message-batches-2024-09-24"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { betas: t, workspace_id: n, ...i } = s ?? {};
        return this._client.getAPIList("/v1/messages/batches?beta=true", q, { query: i, ...e, headers: l([{ "anthropic-beta": [...t ?? [], "message-batches-2024-09-24"].toString(), ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      delete(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.delete(h`/v1/messages/batches/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "message-batches-2024-09-24"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      cancel(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.post(h`/v1/messages/batches/${s}/cancel?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...n ?? [], "message-batches-2024-09-24"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      async results(s, e = {}, t) {
        let n = await this.retrieve(s, e, t);
        if (!n.results_url) throw new y(`No batch \`results_url\`; Has it finished processing? ${n.processing_status} - ${n.id}`);
        let { betas: i, workspace_id: o } = e ?? {};
        return this._client.get(n.results_url, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "message-batches-2024-09-24"].toString(), Accept: "application/binary", ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]), stream: true, __binaryResponse: true })._thenUnwrap((c, d) => Kn.fromResponse(d.response, d.controller));
      }
    };
    Vn = { "claude-opus-4@20250514": 8192, "anthropic.claude-opus-4-1-20250805-v1:0": 8192, "claude-opus-4-1@20250805": 8192 };
    L();
    He();
    Ul = (r) => {
      let s = 0, e = [];
      for (; s < r.length; ) {
        let t = r[s];
        if (t === "\\") {
          s++;
          continue;
        }
        if (t === "{") {
          e.push({ type: "brace", value: "{" }), s++;
          continue;
        }
        if (t === "}") {
          e.push({ type: "brace", value: "}" }), s++;
          continue;
        }
        if (t === "[") {
          e.push({ type: "paren", value: "[" }), s++;
          continue;
        }
        if (t === "]") {
          e.push({ type: "paren", value: "]" }), s++;
          continue;
        }
        if (t === ":") {
          e.push({ type: "separator", value: ":" }), s++;
          continue;
        }
        if (t === ",") {
          e.push({ type: "delimiter", value: "," }), s++;
          continue;
        }
        if (t === '"') {
          let c = "", d = false;
          for (t = r[++s]; t !== '"'; ) {
            if (s === r.length) {
              d = true;
              break;
            }
            if (t === "\\") {
              if (s++, s === r.length) {
                d = true;
                break;
              }
              c += t + r[s], t = r[++s];
            } else c += t, t = r[++s];
          }
          t = r[++s], d || e.push({ type: "string", value: c });
          continue;
        }
        if (t && /\s/.test(t)) {
          s++;
          continue;
        }
        let i = /[0-9]/;
        if (t && i.test(t) || t === "-" || t === ".") {
          let c = "";
          for (t === "-" && (c += t, t = r[++s]); t && (i.test(t) || t === "." || t === "e" || t === "E" || (t === "-" || t === "+") && (c[c.length - 1] === "e" || c[c.length - 1] === "E")); ) c += t, t = r[++s];
          e.push({ type: "number", value: c });
          continue;
        }
        let o = /[a-z]/i;
        if (t && o.test(t)) {
          let c = "";
          for (; t && o.test(t) && s !== r.length; ) c += t, t = r[++s];
          if (c == "true" || c == "false" || c === "null") e.push({ type: "name", value: c });
          else {
            s++;
            continue;
          }
          continue;
        }
        s++;
      }
      return e;
    };
    Pt = (r) => {
      if (r.length === 0) return r;
      let s = r[r.length - 1];
      switch (s.type) {
        case "separator":
          return r = r.slice(0, r.length - 1), Pt(r);
          break;
        case "number":
          let e = s.value[s.value.length - 1];
          if (e === "." || e === "-" || e === "+" || e === "e" || e === "E") return r = r.slice(0, r.length - 1), Pt(r);
        case "string":
          let t = r[r.length - 2];
          if (t?.type === "delimiter") return r = r.slice(0, r.length - 1), Pt(r);
          if (t?.type === "brace" && t.value === "{") return r = r.slice(0, r.length - 1), Pt(r);
          break;
        case "delimiter":
          return r = r.slice(0, r.length - 1), Pt(r);
          break;
      }
      return r;
    };
    ql = (r) => {
      let s = [];
      return r.map((e) => {
        e.type === "brace" && (e.value === "{" ? s.push("}") : s.splice(s.lastIndexOf("}"), 1)), e.type === "paren" && (e.value === "[" ? s.push("]") : s.splice(s.lastIndexOf("]"), 1));
      }), s.length > 0 && s.reverse().map((e) => {
        e === "}" ? r.push({ type: "brace", value: "}" }) : e === "]" && r.push({ type: "paren", value: "]" });
      }), r;
    };
    jl = (r) => {
      let s = "";
      return r.map((e) => {
        e.type === "string" ? s += '"' + e.value + '"' : s += e.value;
      }), s;
    };
    _a = (r) => JSON.parse(jl(ql(Pt(Ul(r)))));
    Oe = "__json_buf";
    ba = (() => {
      class r {
        constructor(e, t) {
          Z.add(this), this.messages = [], this.receivedMessages = [], Ce.set(this, void 0), It.set(this, null), this.controller = new AbortController(), Or.set(this, void 0), Yn.set(this, () => {
          }), Cr.set(this, () => {
          }), $r.set(this, void 0), Gn.set(this, () => {
          }), Nr.set(this, () => {
          }), Se.set(this, {}), Lr.set(this, false), Xn.set(this, false), Qn.set(this, false), ze.set(this, false), Zn.set(this, void 0), es.set(this, void 0), ts.set(this, void 0), Fr.set(this, void 0), Hr.set(this, (n) => {
            if (_(this, Xn, true, "f"), he(n) && (n = new J()), n instanceof J) return _(this, Qn, true, "f"), this._emit("abort", n);
            if (n instanceof y) return this._emit("error", n);
            if (n instanceof Error) {
              let i = new y(n.message);
              return i.cause = n, this._emit("error", i);
            }
            return this._emit("error", new y(String(n)));
          }), _(this, Or, new Promise((n, i) => {
            _(this, Yn, n, "f"), _(this, Cr, i, "f");
          }), "f"), _(this, $r, new Promise((n, i) => {
            _(this, Gn, n, "f"), _(this, Nr, i, "f");
          }), "f"), a(this, Or, "f").catch(() => {
          }), a(this, $r, "f").catch(() => {
          }), _(this, It, e, "f"), _(this, Fr, t?.logger ?? console, "f");
        }
        get response() {
          return a(this, Zn, "f");
        }
        get request_id() {
          return a(this, es, "f");
        }
        get workspace_id() {
          return a(this, ts, "f");
        }
        async withResponse() {
          _(this, ze, true, "f");
          let e = await a(this, Or, "f");
          if (!e) throw new Error("Could not resolve a `Response` object");
          return { data: this, response: e, request_id: e.headers.get("request-id"), workspace_id: e.headers.get("anthropic-workspace-id") };
        }
        static fromReadableStream(e) {
          let t = new r(null);
          return t._run(() => t._fromReadableStream(e)), t;
        }
        static createMessage(e, t, n, { logger: i } = {}) {
          let o = new r(t, { logger: i });
          for (let c of t.messages) o._addMessageParam(c);
          return _(o, It, { ...t, stream: true }, "f"), o._run(() => o._createMessage(e, { ...t, stream: true }, { ...n, headers: { ...n?.headers, [bn]: "stream" } })), o;
        }
        _run(e) {
          e().then(() => {
            this._emitFinal(), this._emit("end");
          }, a(this, Hr, "f"));
        }
        _addMessageParam(e) {
          this.messages.push(e);
        }
        _addMessage(e, t = true) {
          this.receivedMessages.push(e), t && this._emit("message", e);
        }
        async _createMessage(e, t, n) {
          let i = n?.signal, o;
          i && (i.aborted && this.controller.abort(), o = this.controller.abort.bind(this.controller), i.addEventListener("abort", o));
          try {
            a(this, Z, "m", fi).call(this);
            let { response: c, data: d } = await e.create({ ...t, stream: true }, { ...n, signal: this.controller.signal }).withResponse();
            this._connected(c);
            for await (let u of d) a(this, Z, "m", pi).call(this, u);
            if (d.controller.signal?.aborted) throw new J();
            a(this, Z, "m", mi).call(this);
          } finally {
            i && o && i.removeEventListener("abort", o);
          }
        }
        _connected(e) {
          this.ended || (_(this, Zn, e, "f"), _(this, es, e?.headers.get("request-id"), "f"), _(this, ts, e?.headers.get("anthropic-workspace-id"), "f"), a(this, Yn, "f").call(this, e), this._emit("connect"));
        }
        get ended() {
          return a(this, Lr, "f");
        }
        get errored() {
          return a(this, Xn, "f");
        }
        get aborted() {
          return a(this, Qn, "f");
        }
        abort() {
          this.controller.abort();
        }
        on(e, t) {
          return (a(this, Se, "f")[e] || (a(this, Se, "f")[e] = [])).push({ listener: t }), this;
        }
        off(e, t) {
          let n = a(this, Se, "f")[e];
          if (!n) return this;
          let i = n.findIndex((o) => o.listener === t);
          return i >= 0 && n.splice(i, 1), this;
        }
        once(e, t) {
          return (a(this, Se, "f")[e] || (a(this, Se, "f")[e] = [])).push({ listener: t, once: true }), this;
        }
        emitted(e) {
          return new Promise((t, n) => {
            _(this, ze, true, "f"), e !== "error" && this.once("error", n), this.once(e, t);
          });
        }
        async done() {
          _(this, ze, true, "f"), await a(this, $r, "f");
        }
        get currentMessage() {
          return a(this, Ce, "f");
        }
        async finalMessage() {
          return await this.done(), a(this, Z, "m", hi).call(this);
        }
        async finalText() {
          return await this.done(), a(this, Z, "m", ga).call(this);
        }
        _emit(e, ...t) {
          if (a(this, Lr, "f")) return;
          e === "end" && (_(this, Lr, true, "f"), a(this, Gn, "f").call(this));
          let n = a(this, Se, "f")[e];
          if (n && (a(this, Se, "f")[e] = n.filter((i) => !i.once), n.forEach(({ listener: i }) => i(...t))), e === "abort") {
            let i = t[0];
            !a(this, ze, "f") && !n?.length && Promise.reject(i), a(this, Cr, "f").call(this, i), a(this, Nr, "f").call(this, i), this._emit("end");
            return;
          }
          if (e === "error") {
            let i = t[0];
            !a(this, ze, "f") && !n?.length && Promise.reject(i), a(this, Cr, "f").call(this, i), a(this, Nr, "f").call(this, i), this._emit("end");
          }
        }
        _emitFinal() {
          this.receivedMessages.at(-1) && this._emit("finalMessage", a(this, Z, "m", hi).call(this));
        }
        async _fromReadableStream(e, t) {
          let n = t?.signal, i;
          n && (n.aborted && this.controller.abort(), i = this.controller.abort.bind(this.controller), n.addEventListener("abort", i));
          try {
            a(this, Z, "m", fi).call(this), this._connected(null);
            let o = ke.fromReadableStream(e, this.controller);
            for await (let c of o) a(this, Z, "m", pi).call(this, c);
            if (o.controller.signal?.aborted) throw new J();
            a(this, Z, "m", mi).call(this);
          } finally {
            n && i && n.removeEventListener("abort", i);
          }
        }
        [(Ce = /* @__PURE__ */ new WeakMap(), It = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ new WeakMap(), Yn = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap(), $r = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ new WeakMap(), Nr = /* @__PURE__ */ new WeakMap(), Se = /* @__PURE__ */ new WeakMap(), Lr = /* @__PURE__ */ new WeakMap(), Xn = /* @__PURE__ */ new WeakMap(), Qn = /* @__PURE__ */ new WeakMap(), ze = /* @__PURE__ */ new WeakMap(), Zn = /* @__PURE__ */ new WeakMap(), es = /* @__PURE__ */ new WeakMap(), ts = /* @__PURE__ */ new WeakMap(), Fr = /* @__PURE__ */ new WeakMap(), Hr = /* @__PURE__ */ new WeakMap(), Z = /* @__PURE__ */ new WeakSet(), hi = function() {
          if (this.receivedMessages.length === 0) throw new y("stream ended without producing a Message with role=assistant");
          return this.receivedMessages.at(-1);
        }, ga = function() {
          if (this.receivedMessages.length === 0) throw new y("stream ended without producing a Message with role=assistant");
          let t = this.receivedMessages.at(-1).content.filter((n) => n.type === "text").map((n) => n.text);
          if (t.length === 0) throw new y("stream ended without producing a content block with type=text");
          return t.join(" ");
        }, fi = function() {
          this.ended || _(this, Ce, void 0, "f");
        }, pi = function(t) {
          if (this.ended) return;
          let n = a(this, Z, "m", wa).call(this, t);
          switch (this._emit("streamEvent", t, n), t.type) {
            case "content_block_delta": {
              let i = n.content.at(-1);
              switch (t.delta.type) {
                case "text_delta": {
                  i.type === "text" && this._emit("text", t.delta.text, i.text || "");
                  break;
                }
                case "citations_delta": {
                  i.type === "text" && this._emit("citation", t.delta.citation, i.citations ?? []);
                  break;
                }
                case "input_json_delta": {
                  if (gi(i) && a(this, Se, "f").inputJson?.length) {
                    let o;
                    try {
                      o = i.input;
                    } catch (c) {
                      a(this, Hr, "f").call(this, a(this, Z, "m", _i).call(this, i, c));
                      break;
                    }
                    this._emit("inputJson", t.delta.partial_json, o);
                  }
                  break;
                }
                case "thinking_delta": {
                  i.type === "thinking" && this._emit("thinking", t.delta.thinking, i.thinking);
                  break;
                }
                case "signature_delta": {
                  i.type === "thinking" && this._emit("signature", i.signature);
                  break;
                }
                case "compaction_delta": {
                  i.type === "compaction" && i.content && this._emit("compaction", i.content);
                  break;
                }
                default:
                  t.delta;
              }
              break;
            }
            case "message_stop": {
              this._addMessageParam(n), this._addMessage(ui(n, a(this, It, "f"), { logger: a(this, Fr, "f") }), true);
              break;
            }
            case "content_block_stop": {
              this._emit("contentBlock", n.content.at(-1));
              break;
            }
            case "message_start": {
              _(this, Ce, n, "f");
              break;
            }
            case "content_block_start":
            case "message_delta":
              break;
          }
        }, mi = function() {
          if (this.ended) throw new y("stream has ended, this shouldn't happen");
          let t = a(this, Ce, "f");
          if (!t) throw new y("request ended without sending any chunks");
          return _(this, Ce, void 0, "f"), ui(t, a(this, It, "f"), { logger: a(this, Fr, "f") });
        }, wa = function(t) {
          let n = a(this, Ce, "f");
          if (t.type === "message_start") {
            if (n) throw new y(`Unexpected event order, got ${t.type} before receiving "message_stop"`);
            return t.message;
          }
          if (!n) throw new y(`Unexpected event order, got ${t.type} before "message_start"`);
          switch (t.type) {
            case "message_stop":
              return n;
            case "message_delta":
              return n.stop_reason = t.delta.stop_reason, n.stop_sequence = t.delta.stop_sequence, n.stop_details = t.delta.stop_details, n.usage.output_tokens = t.usage.output_tokens, t.delta.container != null && (n.container = t.delta.container), t.context_management != null && (n.context_management = t.context_management), t.input_transformations != null && (n.input_transformations = t.input_transformations), t.usage.input_tokens != null && (n.usage.input_tokens = t.usage.input_tokens), t.usage.cache_creation_input_tokens != null && (n.usage.cache_creation_input_tokens = t.usage.cache_creation_input_tokens), t.usage.cache_read_input_tokens != null && (n.usage.cache_read_input_tokens = t.usage.cache_read_input_tokens), t.usage.server_tool_use != null && (n.usage.server_tool_use = t.usage.server_tool_use), t.usage.iterations != null && (n.usage.iterations = t.usage.iterations), t.usage.fallback_credit != null && (n.usage.fallback_credit = t.usage.fallback_credit), t.usage.output_tokens_details != null && (n.usage.output_tokens_details = t.usage.output_tokens_details), n;
            case "content_block_start":
              return n.content.push(t.content_block), t.content_block.type === "fallback" && (n.model = t.content_block.to.model), n;
            case "content_block_delta": {
              let i = n.content.at(t.index);
              switch (t.delta.type) {
                case "text_delta": {
                  i?.type === "text" && (n.content[t.index] = { ...i, text: (i.text || "") + t.delta.text });
                  break;
                }
                case "citations_delta": {
                  i?.type === "text" && (n.content[t.index] = { ...i, citations: [...i.citations ?? [], t.delta.citation] });
                  break;
                }
                case "input_json_delta": {
                  if (i && gi(i)) {
                    let o = (i[Oe] || "") + t.delta.partial_json;
                    n.content[t.index] = Jn(i, o);
                  }
                  break;
                }
                case "thinking_delta": {
                  i?.type === "thinking" && (n.content[t.index] = { ...i, thinking: i.thinking + t.delta.thinking });
                  break;
                }
                case "signature_delta": {
                  i?.type === "thinking" && (n.content[t.index] = { ...i, signature: t.delta.signature });
                  break;
                }
                case "compaction_delta": {
                  if (i?.type === "compaction") {
                    let o = { ...i, content: t.delta.content };
                    "encrypted_content" in t.delta && (o.encrypted_content = t.delta.encrypted_content), n.content[t.index] = o;
                  }
                  break;
                }
                default:
                  t.delta;
              }
              return n;
            }
            case "content_block_stop": {
              let i = n.content.at(t.index);
              if (i && gi(i) && Oe in i) {
                let o;
                try {
                  o = i.input;
                } catch (c) {
                  o = {}, a(this, Hr, "f").call(this, a(this, Z, "m", _i).call(this, i, c));
                }
                Object.defineProperty(i, "input", { value: o, enumerable: true, configurable: true, writable: true });
              }
              return n;
            }
          }
        }, _i = function(t, n) {
          let i = t[Oe];
          return new y(`Unable to parse tool parameter JSON from model. Please retry your request or adjust your prompt. Error: ${n}. JSON: ${i}`);
        }, Symbol.asyncIterator)]() {
          let e = [], t = [], n = false;
          return this.on("streamEvent", (i) => {
            let o = t.shift();
            o ? o.resolve(i) : e.push(i);
          }), this.on("end", () => {
            n = true;
            for (let i of t) i.resolve(void 0);
            t.length = 0;
          }), this.on("abort", (i) => {
            n = true;
            for (let o of t) o.reject(i);
            t.length = 0;
          }), this.on("error", (i) => {
            n = true;
            for (let o of t) o.reject(i);
            t.length = 0;
          }), { next: async () => e.length ? { value: e.shift(), done: false } : n ? { value: void 0, done: true } : new Promise((o, c) => t.push({ resolve: o, reject: c })).then((o) => o ? { value: o, done: false } : { value: void 0, done: true }), return: async () => (this.abort(), { value: void 0, done: true }) };
        }
        toReadableStream() {
          return new ke(this[Symbol.asyncIterator].bind(this), this.controller).toReadableStream();
        }
      }
      return r;
    })();
    L();
    ya = `You have been working on the task described above but have not yet completed it. Write a continuation summary that will allow you (or another instance of yourself) to resume work efficiently in a future context window where the conversation history will be replaced with this summary. Your summary should be structured, concise, and actionable. Include:
1. Task Overview
The user's core request and success criteria
Any clarifications or constraints they specified
2. Current State
What has been completed so far
Files created, modified, or analyzed (with paths if relevant)
Key outputs or artifacts produced
3. Important Discoveries
Technical constraints or requirements uncovered
Decisions made and their rationale
Errors encountered and how they were resolved
What approaches were tried that didn't work (and why)
4. Next Steps
Specific actions needed to complete the task
Any blockers or open questions to resolve
Priority order if multiple steps remain
5. Context to Preserve
User preferences or style requirements
Domain-specific details that aren't obvious
Any promises made to the user
Be concise but complete\u2014err on the side of including information that would prevent duplicate work or repeated mistakes. Write in a way that enables immediate resumption of the task.
Wrap your summary in <summary></summary> tags.`;
    Ei = (() => {
      class r {
        constructor(e, t, n) {
          U.add(this), this.client = e, Tt.set(this, false), Ke.set(this, false), C.set(this, void 0), ee.set(this, void 0), G.set(this, void 0), Ve.set(this, void 0), xe.set(this, void 0), $e.set(this, void 0), Dr.set(this, 0), ie.set(this, { status: "idle" }), Je.set(this, null), Mt.set(this, /* @__PURE__ */ new Map()), Ye.set(this, []), xa(t), _(this, C, { params: { ...t, messages: JSON.parse(JSON.stringify(t.messages)) } }, "f");
          let i = Gs(t.tools, t.messages);
          _(this, ee, { ...n, headers: l([yr("BetaToolRunner"), i.length ? { [Ue]: i.join(", ") } : void 0, n?.headers]) }, "f"), _(this, $e, wi(), "f"), t.compactionControl?.enabled && console.warn('Anthropic: The `compactionControl` parameter is deprecated and will be removed in a future version. Use server-side compaction instead by passing `edits: [{ type: "compact_20260112" }]` in the params passed to `toolRunner()`. See https://platform.claude.com/docs/en/build-with-claude/compaction');
        }
        async *[(Tt = /* @__PURE__ */ new WeakMap(), Ke = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new WeakMap(), ee = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), Ve = /* @__PURE__ */ new WeakMap(), xe = /* @__PURE__ */ new WeakMap(), $e = /* @__PURE__ */ new WeakMap(), Dr = /* @__PURE__ */ new WeakMap(), ie = /* @__PURE__ */ new WeakMap(), Je = /* @__PURE__ */ new WeakMap(), Mt = /* @__PURE__ */ new WeakMap(), Ye = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ new WeakSet(), ka = async function() {
          let t = a(this, C, "f").params.compactionControl;
          if (!t || !t.enabled) return false;
          let n = 0;
          if (a(this, G, "f") !== void 0) try {
            let p = await a(this, G, "f");
            n = p.usage.input_tokens + (p.usage.cache_creation_input_tokens ?? 0) + (p.usage.cache_read_input_tokens ?? 0) + p.usage.output_tokens;
          } catch {
            return false;
          }
          let i = t.contextTokenThreshold ?? 1e5;
          if (n < i) return false;
          let o = t.model ?? a(this, C, "f").params.model, c = t.summaryPrompt ?? ya, d = a(this, C, "f").params.messages;
          if (d[d.length - 1].role === "assistant") {
            let p = d[d.length - 1];
            if (Array.isArray(p.content)) {
              let f = p.content.filter((m) => m.type !== "tool_use");
              f.length === 0 ? d.pop() : p.content = f;
            }
          }
          let u = await this.client.beta.messages.create({ model: o, messages: [...d, { role: "user", content: [{ type: "text", text: c }] }], max_tokens: a(this, C, "f").params.max_tokens }, { signal: a(this, ee, "f").signal, headers: l([a(this, ee, "f").headers, yr("compaction")]) });
          if (u.content[0]?.type !== "text") throw new y("Expected text response for compaction");
          return a(this, U, "m", Si).call(this), _(this, Je, null, "f"), a(this, C, "f").params.messages = [{ role: "user", content: u.content }], true;
        }, Symbol.asyncIterator)]() {
          var e;
          if (a(this, Tt, "f")) throw new y("Cannot iterate over a consumed stream");
          _(this, Tt, true, "f"), _(this, Ke, true, "f"), _(this, xe, void 0, "f");
          try {
            for (; ; ) try {
              if (a(this, C, "f").params.max_iterations && a(this, Dr, "f") >= a(this, C, "f").params.max_iterations) break;
              if (a(this, U, "m", Sa).call(this), a(this, ie, "f").status === "scheduled" && Aa(a(this, Je, "f")) !== "resume") {
                yield* a(this, U, "m", yi).call(this, a(this, ie, "f").config);
                continue;
              }
              _(this, Ke, false, "f"), _(this, xe, void 0, "f"), _(this, Dr, (e = a(this, Dr, "f"), e++, e), "f"), _(this, G, void 0, "f");
              let { max_iterations: t, compactionControl: n, ...i } = a(this, C, "f").params;
              if (yield* a(this, U, "m", bi).call(this, i), !await a(this, U, "m", ka).call(this)) {
                if (a(this, Ke, "f")) _(this, Je, null, "f");
                else {
                  let d = await a(this, G, "f"), u = Aa(d.stop_reason);
                  _(this, Je, d.stop_reason, "f"), a(this, C, "f").params.messages.push({ role: d.role, content: d.content });
                  let { container: p } = a(this, C, "f").params;
                  if (d.container && (p == null ? a(this, C, "f").params.container = d.container.id : typeof p == "object" && p.id == null && (a(this, C, "f").params.container = { ...p, id: d.container.id })), u === "stop") {
                    yield* a(this, U, "m", xi).call(this);
                    break;
                  }
                  if (u === "resume") continue;
                }
                let c = await a(this, U, "m", vi).call(this, a(this, C, "f").params.messages.at(-1));
                if (c) a(this, C, "f").params.messages.push(c);
                else if (!a(this, Ke, "f")) {
                  yield* a(this, U, "m", xi).call(this);
                  break;
                }
              }
            } finally {
              a(this, Ve, "f")?.abort(), _(this, Ve, void 0, "f");
            }
            if (!a(this, G, "f")) throw new y("ToolRunner concluded without a message from the server");
            a(this, $e, "f").resolve(await a(this, G, "f"));
          } catch (t) {
            throw _(this, Tt, false, "f"), a(this, $e, "f").promise.catch(() => {
            }), a(this, $e, "f").reject(t), _(this, $e, wi(), "f"), t;
          }
        }
        setMessagesParams(e) {
          let t = typeof e == "function" ? e(a(this, C, "f").params) : e;
          if (xa(t), a(this, ie, "f").status !== "idle" && Ri(t), a(this, ie, "f").status === "in_flight" && t.messages !== a(this, C, "f").params.messages) throw new y("Message params can't be changed while the conversation is being compacted, because the compaction response is about to replace them. Change them after this iteration instead.");
          a(this, C, "f").params = t, _(this, Ke, true, "f"), _(this, xe, void 0, "f");
        }
        setRequestOptions(e) {
          typeof e == "function" ? _(this, ee, e(a(this, ee, "f")), "f") : _(this, ee, { ...a(this, ee, "f"), ...e }, "f");
        }
        async generateToolResponse(e = a(this, ee, "f").signal) {
          let t = await a(this, G, "f") ?? this.params.messages.at(-1);
          return t ? a(this, U, "m", vi).call(this, t, e) : null;
        }
        done() {
          return a(this, $e, "f").promise;
        }
        async runUntilDone() {
          if (!a(this, Tt, "f")) for await (let e of this) ;
          return this.done();
        }
        get params() {
          return a(this, C, "f").params;
        }
        pushMessages(...e) {
          this.setMessagesParams((t) => ({ ...t, messages: [...t.messages, ...e] }));
        }
        compactBeforeNextTurn(e) {
          a(this, ie, "f").status !== "in_flight" && (Ri(a(this, C, "f").params), _(this, ie, { status: "scheduled", config: e ?? { type: "summarize" } }, "f"));
        }
        addTools(...e) {
          for (let t of e) "name" in t && a(this, Mt, "f").set(t.name, "run" in t ? t : null), a(this, Ye, "f").push({ type: "addition", tool: t });
        }
        removeTools(...e) {
          for (let t of e) {
            let n = typeof t == "string" ? t : t.name;
            a(this, Mt, "f").set(n, null), a(this, Ye, "f").push({ type: "removal", name: n });
          }
        }
        then(e, t) {
          return this.runUntilDone().then(e, t);
        }
      }
      return bi = async function* (e) {
        e.stream ? (_(this, Ve, this.client.beta.messages.stream({ ...e }, a(this, ee, "f")), "f"), _(this, G, a(this, Ve, "f").finalMessage(), "f"), a(this, G, "f").catch(() => {
        }), yield a(this, Ve, "f")) : (_(this, G, this.client.beta.messages.create({ ...e, stream: false }, a(this, ee, "f")), "f"), yield a(this, G, "f"));
      }, yi = async function* (e) {
        Ri(a(this, C, "f").params);
        let { max_iterations: t, compactionControl: n, ...i } = a(this, C, "f").params, o = Kl(i);
        _(this, ie, { status: "in_flight" }, "f"), _(this, xe, void 0, "f");
        let c = a(this, G, "f");
        try {
          yield* a(this, U, "m", bi).call(this, { ...o, compaction: e });
          let d = await a(this, G, "f");
          d.content.some((u) => u.type === "compaction" && u.content) ? (a(this, U, "m", Si).call(this), a(this, C, "f").params.messages = [{ role: d.role, content: d.content }]) : (T(this.client).warn("Compaction produced no summary; keeping the conversation as it is."), _(this, G, c, "f"));
        } finally {
          _(this, ie, { status: "idle" }, "f");
        }
      }, rs = function() {
        let e = /* @__PURE__ */ new Map();
        for (let t of a(this, C, "f").params.tools) "run" in t && e.set(t.name, t);
        for (let [t, n] of a(this, Mt, "f")) n ? e.set(t, n) : e.delete(t);
        return e;
      }, ki = function() {
        let e = new Set(a(this, U, "m", rs).call(this).keys());
        for (let t of [...a(this, C, "f").params.messages, a(this, U, "m", Ai).call(this)]) if (typeof t.content != "string") {
          for (let n of t.content) if (t.role === "system") va(n, e);
          else if (t.role === "assistant" && n.type === "compaction") for (let i of n.tool_changes ?? []) va(i, e);
        }
        return e;
      }, Si = function() {
        let e = a(this, U, "m", ki).call(this);
        for (let t of a(this, U, "m", rs).call(this).keys()) e.has(t) || a(this, Mt, "f").set(t, null);
      }, xi = async function* () {
        if (a(this, ie, "f").status !== "scheduled") return;
        let e = a(this, C, "f").params.messages.at(-1)?.content;
        if (Array.isArray(e) && e.some((t) => t.type === "tool_use")) {
          T(this.client).warn("The pending compaction was skipped because the last turn ended with tool calls that were not run. Call `compactBeforeNextTurn()` again if you continue the conversation."), _(this, ie, { status: "idle" }, "f");
          return;
        }
        yield* a(this, U, "m", yi).call(this, a(this, ie, "f").config);
      }, vi = async function(e, t = a(this, ee, "f").signal) {
        return a(this, xe, "f") !== void 0 ? a(this, xe, "f") : (_(this, xe, Vl(a(this, U, "m", rs).call(this), a(this, U, "m", ki).call(this), e, { ...a(this, ee, "f"), signal: t }), "f"), a(this, xe, "f"));
      }, Sa = function() {
        a(this, Je, "f") === "pause_turn" || a(this, Ye, "f").length === 0 || (a(this, C, "f").params.messages.push(a(this, U, "m", Ai).call(this)), _(this, Ye, [], "f"));
      }, Ai = function() {
        let e = [];
        for (let t of a(this, Ye, "f")) {
          if (t.type === "removal") {
            e.push({ type: "tool_removal", tool: { type: "tool_reference", name: t.name } });
            continue;
          }
          let n = t.tool;
          if ("run" in t.tool) {
            let { run: i, parse: o, close: c, ...d } = t.tool;
            n = d;
          }
          e.push({ type: "tool_addition", tool: { type: "tool_definition", definition: n } });
        }
        return { role: "system", content: e };
      }, r;
    })();
    Ra = {};
    Xl = ["claude-mythos-preview", "claude-opus-4-6"];
    ns = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.batches = new Et(this._client);
        }
        create(e, t) {
          let n = Ea(e), { betas: i, user_profile_id: o, workspace_id: c, ...d } = n;
          d.model in Ra && console.warn(`The model '${d.model}' is deprecated and will reach end-of-life on ${Ra[d.model]}
Please migrate to a newer model. Visit https://docs.anthropic.com/en/docs/resources/model-deprecations for more information.`), Xl.includes(d.model) && d.thinking && d.thinking.type === "enabled" && console.warn(`Using Claude with ${d.model} and 'thinking.type=enabled' is deprecated. Use 'thinking.type=adaptive' instead which results in better model performance in our testing: https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking`);
          let u = t?.timeout ?? this._client._options.timeout;
          if (!d.stream && u == null) {
            let f = Vn[d.model] ?? void 0;
            u = this._client.calculateNonstreamingTimeout(d.max_tokens, f);
          }
          let p = yn(d.tools, d.messages);
          return this._client.post("/v1/messages?beta=true", { body: d, timeout: u ?? 6e5, ...t, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0, ...o != null ? { "anthropic-user-profile-id": o } : void 0, ...c != null ? { "anthropic-workspace-id": c } : void 0 }, p, t?.headers]), stream: n.stream ?? false });
        }
        parse(e, t) {
          return t = { ...t, headers: l([{ "anthropic-beta": [...e.betas ?? [], "structured-outputs-2025-12-15"].toString() }, t?.headers]) }, this.create(e, t).then((n) => di(n, e, { logger: this._client.logger ?? console }));
        }
        stream(e, t) {
          return ba.createMessage(this, e, t);
        }
        countTokens(e, t) {
          let n = Ea(e), { betas: i, user_profile_id: o, workspace_id: c, ...d } = n;
          return this._client.post("/v1/messages/count_tokens?beta=true", { body: d, ...t, headers: l([{ "anthropic-beta": [...i ?? [], "token-counting-2024-11-01"].toString(), ...o != null ? { "anthropic-user-profile-id": o } : void 0, ...c != null ? { "anthropic-workspace-id": c } : void 0 }, t?.headers]) });
        }
        toolRunner(e, t) {
          return new Ei(this._client, e, t);
        }
      }
      return r.Batches = Et, r.BetaToolRunner = Ei, r.ToolError = bt, r;
    })();
    Ot = class extends w {
      retrieve(s, e) {
        return this._client.get(h`/v1/organizations/api_keys/${s}?beta=true`, e);
      }
      update(s, e, t) {
        return this._client.post(h`/v1/organizations/api_keys/${s}?beta=true`, { body: e, ...t });
      }
      list(s = {}, e) {
        return this._client.getAPIList("/v1/organizations/api_keys?beta=true", q, { query: s, ...e });
      }
    };
    Ct = class extends w {
      retrieve(s) {
        return this._client.get("/v1/organizations/compliance_settings?beta=true", s);
      }
      update(s, e) {
        return this._client.post("/v1/organizations/compliance_settings?beta=true", { body: s, ...e });
      }
    };
    $t = class extends w {
      create(s, e) {
        return this._client.post("/v1/organizations/external_keys?beta=true", { body: s, ...e });
      }
      retrieve(s, e) {
        return this._client.get(h`/v1/organizations/external_keys/${s}?beta=true`, e);
      }
      update(s, e, t) {
        return this._client.post(h`/v1/organizations/external_keys/${s}?beta=true`, { body: e, ...t });
      }
      list(s = {}, e) {
        return this._client.getAPIList("/v1/organizations/external_keys?beta=true", S, { query: s, ...e });
      }
      delete(s, e) {
        return this._client.delete(h`/v1/organizations/external_keys/${s}?beta=true`, e);
      }
      validate(s, e) {
        return this._client.post(h`/v1/organizations/external_keys/${s}/validate?beta=true`, e);
      }
    };
    Nt = class extends w {
      create(s, e) {
        return this._client.post("/v1/organizations/invites?beta=true", { body: s, ...e });
      }
      retrieve(s, e) {
        return this._client.get(h`/v1/organizations/invites/${s}?beta=true`, e);
      }
      list(s = {}, e) {
        return this._client.getAPIList("/v1/organizations/invites?beta=true", q, { query: s, ...e });
      }
      delete(s, e) {
        return this._client.delete(h`/v1/organizations/invites/${s}?beta=true`, e);
      }
    };
    Lt = class extends w {
      list(s = {}, e) {
        return this._client.getAPIList("/v1/organizations/rate_limits?beta=true", S, { query: s, ...e });
      }
    };
    Ft = class extends w {
      retrieve(s, e) {
        return this._client.get(h`/v1/organizations/users/${s}?beta=true`, e);
      }
      update(s, e, t) {
        return this._client.post(h`/v1/organizations/users/${s}?beta=true`, { body: e, ...t });
      }
      list(s = {}, e) {
        return this._client.getAPIList("/v1/organizations/users?beta=true", q, { query: s, ...e });
      }
      remove(s, e) {
        return this._client.delete(h`/v1/organizations/users/${s}?beta=true`, e);
      }
    };
    Ht = class extends w {
      create(s, e) {
        let { betas: t, ...n } = s;
        return this._client.post("/v1/organizations/federation_issuers?beta=true", { body: n, ...e, headers: l([{ ...t?.toString() != null ? { "anthropic-beta": t?.toString() } : void 0 }, e?.headers]) });
      }
      retrieve(s, e = {}, t) {
        let { betas: n } = e ?? {};
        return this._client.get(h`/v1/organizations/federation_issuers/${s}?beta=true`, { ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
      update(s, e, t) {
        let { betas: n, ...i } = e;
        return this._client.post(h`/v1/organizations/federation_issuers/${s}?beta=true`, { body: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { betas: t, ...n } = s ?? {};
        return this._client.getAPIList("/v1/organizations/federation_issuers?beta=true", S, { query: n, ...e, headers: l([{ ...t?.toString() != null ? { "anthropic-beta": t?.toString() } : void 0 }, e?.headers]) });
      }
      archive(s, e = {}, t) {
        let { betas: n } = e ?? {};
        return this._client.post(h`/v1/organizations/federation_issuers/${s}/archive?beta=true`, { ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
    };
    Dt = class extends w {
      list(s, e = {}, t) {
        let { betas: n, ...i } = e ?? {};
        return this._client.getAPIList(h`/v1/organizations/federation_rules/${s}/workspaces?beta=true`, S, { query: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
      add(s, e, t) {
        let { betas: n, ...i } = e;
        return this._client.post(h`/v1/organizations/federation_rules/${s}/workspaces?beta=true`, { body: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
      remove(s, e, t) {
        let { federation_rule_id: n, betas: i } = e;
        return this._client.delete(h`/v1/organizations/federation_rules/${n}/workspaces/${s}?beta=true`, { ...t, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, t?.headers]) });
      }
    };
    ss = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.workspaces = new Dt(this._client);
        }
        create(e, t) {
          let { betas: n, ...i } = e;
          return this._client.post("/v1/organizations/federation_rules?beta=true", { body: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
        }
        retrieve(e, t = {}, n) {
          let { betas: i } = t ?? {};
          return this._client.get(h`/v1/organizations/federation_rules/${e}?beta=true`, { ...n, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, n?.headers]) });
        }
        update(e, t, n) {
          let { betas: i, ...o } = t;
          return this._client.post(h`/v1/organizations/federation_rules/${e}?beta=true`, { body: o, ...n, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, ...i } = e ?? {};
          return this._client.getAPIList("/v1/organizations/federation_rules?beta=true", S, { query: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
        }
        archive(e, t = {}, n) {
          let { betas: i } = t ?? {};
          return this._client.post(h`/v1/organizations/federation_rules/${e}/archive?beta=true`, { ...n, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, n?.headers]) });
        }
      }
      return r.Workspaces = Dt, r;
    })();
    is = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.issuers = new Ht(this._client), this.rules = new ss(this._client);
        }
      }
      return r.Issuers = Ht, r.Rules = ss, r;
    })();
    Bt = class extends w {
      list(s, e = {}, t) {
        let { betas: n, ...i } = e ?? {};
        return this._client.getAPIList(h`/v1/organizations/service_accounts/${s}/workspaces?beta=true`, S, { query: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
      add(s, e, t) {
        let { betas: n, ...i } = e;
        return this._client.post(h`/v1/organizations/service_accounts/${s}/workspaces?beta=true`, { body: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
      remove(s, e, t) {
        let { service_account_id: n, betas: i } = e;
        return this._client.delete(h`/v1/organizations/service_accounts/${n}/workspaces/${s}?beta=true`, { ...t, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, t?.headers]) });
      }
    };
    os = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.workspaces = new Bt(this._client);
        }
        create(e, t) {
          let { betas: n, ...i } = e;
          return this._client.post("/v1/organizations/service_accounts?beta=true", { body: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
        }
        retrieve(e, t = {}, n) {
          let { betas: i } = t ?? {};
          return this._client.get(h`/v1/organizations/service_accounts/${e}?beta=true`, { ...n, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, n?.headers]) });
        }
        update(e, t, n) {
          let { betas: i, ...o } = t;
          return this._client.post(h`/v1/organizations/service_accounts/${e}?beta=true`, { body: o, ...n, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, ...i } = e ?? {};
          return this._client.getAPIList("/v1/organizations/service_accounts?beta=true", S, { query: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
        }
        archive(e, t = {}, n) {
          let { betas: i } = t ?? {};
          return this._client.post(h`/v1/organizations/service_accounts/${e}/archive?beta=true`, { ...n, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, n?.headers]) });
        }
      }
      return r.Workspaces = Bt, r;
    })();
    Wt = class extends w {
      retrieve(s, e, t) {
        let { workspace_id: n } = e;
        return this._client.get(h`/v1/organizations/workspaces/${n}/members/${s}?beta=true`, t);
      }
      update(s, e, t) {
        let { workspace_id: n, ...i } = e;
        return this._client.post(h`/v1/organizations/workspaces/${n}/members/${s}?beta=true`, { body: i, ...t });
      }
      list(s, e = {}, t) {
        return this._client.getAPIList(h`/v1/organizations/workspaces/${s}/members?beta=true`, q, { query: e, ...t });
      }
      add(s, e, t) {
        return this._client.post(h`/v1/organizations/workspaces/${s}/members?beta=true`, { body: e, ...t });
      }
      remove(s, e, t) {
        let { workspace_id: n } = e;
        return this._client.delete(h`/v1/organizations/workspaces/${n}/members/${s}?beta=true`, t);
      }
    };
    Ut = class extends w {
      list(s, e = {}, t) {
        return this._client.getAPIList(h`/v1/organizations/workspaces/${s}/rate_limits?beta=true`, S, { query: e, ...t });
      }
    };
    qt = class extends w {
      retrieve(s, e, t) {
        let { workspace_id: n, betas: i } = e;
        return this._client.get(h`/v1/organizations/workspaces/${n}/service_accounts/${s}?beta=true`, { ...t, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, t?.headers]) });
      }
      update(s, e, t) {
        let { workspace_id: n, betas: i, ...o } = e;
        return this._client.post(h`/v1/organizations/workspaces/${n}/service_accounts/${s}?beta=true`, { body: o, ...t, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, t?.headers]) });
      }
      list(s, e = {}, t) {
        let { betas: n, ...i } = e ?? {};
        return this._client.getAPIList(h`/v1/organizations/workspaces/${s}/service_accounts?beta=true`, S, { query: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
      add(s, e, t) {
        let { betas: n, ...i } = e;
        return this._client.post(h`/v1/organizations/workspaces/${s}/service_accounts?beta=true`, { body: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
      }
      remove(s, e, t) {
        let { workspace_id: n, betas: i } = e;
        return this._client.delete(h`/v1/organizations/workspaces/${n}/service_accounts/${s}?beta=true`, { ...t, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0 }, t?.headers]) });
      }
    };
    as = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.rateLimits = new Ut(this._client), this.members = new Wt(this._client), this.serviceAccounts = new qt(this._client);
        }
        create(e, t) {
          let { betas: n, ...i } = e;
          return this._client.post("/v1/organizations/workspaces?beta=true", { body: i, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0 }, t?.headers]) });
        }
        retrieve(e, t) {
          return this._client.get(h`/v1/organizations/workspaces/${e}?beta=true`, t);
        }
        update(e, t, n) {
          return this._client.post(h`/v1/organizations/workspaces/${e}?beta=true`, { body: t, ...n });
        }
        list(e = {}, t) {
          return this._client.getAPIList("/v1/organizations/workspaces?beta=true", q, { query: e, ...t });
        }
        archive(e, t) {
          return this._client.post(h`/v1/organizations/workspaces/${e}/archive?beta=true`, t);
        }
      }
      return r.RateLimits = Ut, r.Members = Wt, r.ServiceAccounts = qt, r;
    })();
    cs = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.apiKeys = new Ot(this._client), this.externalKeys = new $t(this._client), this.federation = new is(this._client), this.invites = new Nt(this._client), this.serviceAccounts = new os(this._client), this.users = new Ft(this._client), this.workspaces = new as(this._client), this.rateLimits = new Lt(this._client), this.complianceSettings = new Ct(this._client);
        }
        retrieve(e) {
          return this._client.get("/v1/organizations/me?beta=true", e);
        }
      }
      return r.APIKeys = Ot, r.ExternalKeys = $t, r.Federation = is, r.Invites = Nt, r.ServiceAccounts = os, r.Users = Ft, r.Workspaces = as, r.RateLimits = Lt, r.ComplianceSettings = Ct, r;
    })();
    ls = (() => {
      class r extends w {
        list(e, t = {}, n) {
          let { betas: i, workspace_id: o, ...c } = t ?? {};
          return this._client.getAPIList(h`/v1/sessions/${e}/events?beta=true`, S, { query: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        send(e, t, n) {
          let { betas: i, workspace_id: o, ...c } = t;
          return this._client.post(h`/v1/sessions/${e}/events?beta=true`, { body: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        stream(e, t = {}, n) {
          let { betas: i, workspace_id: o, ...c } = t ?? {};
          return this._client.get(h`/v1/sessions/${e}/events/stream?beta=true`, { query: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]), stream: true });
        }
        toolRunner(e, t) {
          return new Ir(e, { ...t, client: this._client });
        }
      }
      return r.SessionToolRunner = Ir, r;
    })();
    jt = class extends w {
      retrieve(s, e, t) {
        let { session_id: n, betas: i, workspace_id: o } = e;
        return this._client.get(h`/v1/sessions/${n}/resources/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      update(s, e, t) {
        let { session_id: n, betas: i, workspace_id: o, ...c } = e;
        return this._client.post(h`/v1/sessions/${n}/resources/${s}?beta=true`, { body: c, ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      list(s, e = {}, t) {
        let { betas: n, workspace_id: i, ...o } = e ?? {};
        return this._client.getAPIList(h`/v1/sessions/${s}/resources?beta=true`, S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      delete(s, e, t) {
        let { session_id: n, betas: i, workspace_id: o } = e;
        return this._client.delete(h`/v1/sessions/${n}/resources/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      add(s, e, t) {
        let { betas: n, workspace_id: i, ...o } = e;
        return this._client.post(h`/v1/sessions/${s}/resources?beta=true`, { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
    };
    zt = class extends w {
      list(s, e, t) {
        let { session_id: n, betas: i, workspace_id: o, ...c } = e;
        return this._client.getAPIList(h`/v1/sessions/${n}/threads/${s}/events?beta=true`, S, { query: c, ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      stream(s, e, t) {
        let { session_id: n, betas: i, workspace_id: o, ...c } = e;
        return this._client.get(h`/v1/sessions/${n}/threads/${s}/stream?beta=true`, { query: c, ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]), stream: true });
      }
    };
    us = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.events = new zt(this._client);
        }
        retrieve(e, t, n) {
          let { session_id: i, betas: o, workspace_id: c } = t;
          return this._client.get(h`/v1/sessions/${i}/threads/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...o ?? [], "managed-agents-2026-04-01"].toString(), ...c != null ? { "anthropic-workspace-id": c } : void 0 }, n?.headers]) });
        }
        list(e, t = {}, n) {
          let { betas: i, workspace_id: o, ...c } = t ?? {};
          return this._client.getAPIList(h`/v1/sessions/${e}/threads?beta=true`, S, { query: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        archive(e, t, n) {
          let { session_id: i, betas: o, workspace_id: c } = t;
          return this._client.post(h`/v1/sessions/${i}/threads/${e}/archive?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...o ?? [], "managed-agents-2026-04-01"].toString(), ...c != null ? { "anthropic-workspace-id": c } : void 0 }, n?.headers]) });
        }
      }
      return r.Events = zt, r;
    })();
    ds = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.events = new ls(this._client), this.resources = new jt(this._client), this.threads = new us(this._client);
        }
        create(e, t) {
          let { betas: n, workspace_id: i, ...o } = e;
          return this._client.post("/v1/sessions?beta=true", { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        retrieve(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.get(h`/v1/sessions/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        update(e, t, n) {
          let { betas: i, workspace_id: o, ...c } = t;
          return this._client.post(h`/v1/sessions/${e}?beta=true`, { body: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, workspace_id: i, ...o } = e ?? {};
          return this._client.getAPIList("/v1/sessions?beta=true", gn, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        delete(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.delete(h`/v1/sessions/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        archive(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.post(h`/v1/sessions/${e}/archive?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
      }
      return r.Events = ls, r.Resources = jt, r.Threads = us, r;
    })();
    Kt = class extends w {
      create(s, e, t) {
        let { betas: n, workspace_id: i, ...o } = e;
        return this._client.post(h`/v1/skills/${s}/versions?beta=true`, ce({ body: o, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) }, this._client, false));
      }
      retrieve(s, e, t) {
        let { skill_id: n, betas: i, workspace_id: o } = e;
        return this._client.get(h`/v1/skills/${n}/versions/${s}?beta=true`, { ...t, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0, ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      list(s, e = {}, t) {
        let { betas: n, workspace_id: i, ...o } = e ?? {};
        return this._client.getAPIList(h`/v1/skills/${s}/versions?beta=true`, S, { query: o, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      delete(s, e, t) {
        let { skill_id: n, betas: i, workspace_id: o } = e;
        return this._client.delete(h`/v1/skills/${n}/versions/${s}?beta=true`, { ...t, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0, ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      download(s, e, t) {
        let { skill_id: n, betas: i, workspace_id: o } = e;
        return this._client.get(h`/v1/skills/${n}/versions/${s}/content?beta=true`, { ...t, headers: l([{ Accept: "application/binary", ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0, ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]), __binaryResponse: true });
      }
    };
    hs = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.versions = new Kt(this._client);
        }
        create(e, t) {
          let { betas: n, workspace_id: i, ...o } = e;
          return this._client.post("/v1/skills?beta=true", ce({ body: o, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) }, this._client, false));
        }
        retrieve(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.get(h`/v1/skills/${e}?beta=true`, { ...n, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0, ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, workspace_id: i, ...o } = e ?? {};
          return this._client.getAPIList("/v1/skills?beta=true", S, { query: o, ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        delete(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.delete(h`/v1/skills/${e}?beta=true`, { ...n, headers: l([{ ...i?.toString() != null ? { "anthropic-beta": i?.toString() } : void 0, ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
      }
      return r.Versions = Kt, r;
    })();
    Vt = class extends w {
      create(s, e, t) {
        let { betas: n, workspace_id: i, ...o } = e;
        return this._client.post(h`/v1/tunnels/${s}/certificates?beta=true`, { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "mcp-tunnels-2026-06-22"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      retrieve(s, e, t) {
        let { tunnel_id: n, betas: i, workspace_id: o } = e;
        return this._client.get(h`/v1/tunnels/${n}/certificates/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "mcp-tunnels-2026-06-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      list(s, e = {}, t) {
        let { betas: n, workspace_id: i, ...o } = e ?? {};
        return this._client.getAPIList(h`/v1/tunnels/${s}/certificates?beta=true`, S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "mcp-tunnels-2026-06-22"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      archive(s, e, t) {
        let { tunnel_id: n, betas: i, workspace_id: o } = e;
        return this._client.post(h`/v1/tunnels/${n}/certificates/${s}/archive?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "mcp-tunnels-2026-06-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
    };
    fs = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.certificates = new Vt(this._client);
        }
        create(e, t) {
          let { betas: n, workspace_id: i, ...o } = e;
          return this._client.post("/v1/tunnels?beta=true", { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "mcp-tunnels-2026-06-22"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        retrieve(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.get(h`/v1/tunnels/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "mcp-tunnels-2026-06-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, workspace_id: i, ...o } = e ?? {};
          return this._client.getAPIList("/v1/tunnels?beta=true", S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "mcp-tunnels-2026-06-22"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        archive(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.post(h`/v1/tunnels/${e}/archive?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "mcp-tunnels-2026-06-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        revealToken(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.post(h`/v1/tunnels/${e}/reveal_token?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "mcp-tunnels-2026-06-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        rotateToken(e, t, n) {
          let { betas: i, workspace_id: o, ...c } = t;
          return this._client.post(h`/v1/tunnels/${e}/rotate_token?beta=true`, { body: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "mcp-tunnels-2026-06-22"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
      }
      return r.Certificates = Vt, r;
    })();
    Jt = class extends w {
      create(s, e, t) {
        let { betas: n, workspace_id: i, ...o } = e;
        return this._client.post(h`/v1/vaults/${s}/credentials?beta=true`, { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      retrieve(s, e, t) {
        let { vault_id: n, betas: i, workspace_id: o } = e;
        return this._client.get(h`/v1/vaults/${n}/credentials/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      update(s, e, t) {
        let { vault_id: n, betas: i, workspace_id: o, ...c } = e;
        return this._client.post(h`/v1/vaults/${n}/credentials/${s}?beta=true`, { body: c, ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      list(s, e = {}, t) {
        let { betas: n, workspace_id: i, ...o } = e ?? {};
        return this._client.getAPIList(h`/v1/vaults/${s}/credentials?beta=true`, S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      delete(s, e, t) {
        let { vault_id: n, betas: i, workspace_id: o } = e;
        return this._client.delete(h`/v1/vaults/${n}/credentials/${s}?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      archive(s, e, t) {
        let { vault_id: n, betas: i, workspace_id: o } = e;
        return this._client.post(h`/v1/vaults/${n}/credentials/${s}/archive?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
      mcpOAuthValidate(s, e, t) {
        let { vault_id: n, betas: i, workspace_id: o } = e;
        return this._client.post(h`/v1/vaults/${n}/credentials/${s}/mcp_oauth_validate?beta=true`, { ...t, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, t?.headers]) });
      }
    };
    ps = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.credentials = new Jt(this._client);
        }
        create(e, t) {
          let { betas: n, workspace_id: i, ...o } = e;
          return this._client.post("/v1/vaults?beta=true", { body: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        retrieve(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.get(h`/v1/vaults/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        update(e, t, n) {
          let { betas: i, workspace_id: o, ...c } = t;
          return this._client.post(h`/v1/vaults/${e}?beta=true`, { body: c, ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { betas: n, workspace_id: i, ...o } = e ?? {};
          return this._client.getAPIList("/v1/vaults?beta=true", S, { query: o, ...t, headers: l([{ "anthropic-beta": [...n ?? [], "managed-agents-2026-04-01"].toString(), ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
        delete(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.delete(h`/v1/vaults/${e}?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
        archive(e, t = {}, n) {
          let { betas: i, workspace_id: o } = t ?? {};
          return this._client.post(h`/v1/vaults/${e}/archive?beta=true`, { ...n, headers: l([{ "anthropic-beta": [...i ?? [], "managed-agents-2026-04-01"].toString(), ...o != null ? { "anthropic-workspace-id": o } : void 0 }, n?.headers]) });
        }
      }
      return r.Credentials = Jt, r;
    })();
    Br = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.models = new ct(this._client), this.messages = new ns(this._client), this.agents = new vn(this._client), this.environments = new jn(this._client), this.sessions = new ds(this._client), this.deployments = new st(this._client), this.deploymentRuns = new nt(this._client), this.vaults = new ps(this._client), this.memoryStores = new zn(this._client), this.files = new at(this._client), this.skills = new hs(this._client), this.webhooks = new dt(this._client), this.userProfiles = new lt(this._client), this.dreams = new it(this._client), this.tunnels = new fs(this._client), this.organization = new cs(this._client);
        }
      }
      return r.Models = ct, r.Messages = ns, r.Agents = vn, r.Environments = jn, r.Sessions = ds, r.Deployments = st, r.DeploymentRuns = nt, r.Vaults = ps, r.MemoryStores = zn, r.Files = at, r.Skills = hs, r.Webhooks = dt, r.UserProfiles = lt, r.Dreams = it, r.Tunnels = fs, r.Organization = cs, r;
    })();
    Ge = class extends w {
      create(s, e) {
        let { betas: t, workspace_id: n, ...i } = s;
        return this._client.post("/v1/complete", { body: i, timeout: this._client._options.timeout ?? 6e5, ...e, headers: l([{ ...t?.toString() != null ? { "anthropic-beta": t?.toString() } : void 0, ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]), stream: s.stream ?? false });
      }
    };
    Xe = class extends w {
      list(s = {}, e) {
        let { workspace_id: t, ...n } = s ?? {};
        return this._client.getAPIList("/v1/files", S, { query: n, ...e, headers: l([{ ...t != null ? { "anthropic-workspace-id": t } : void 0 }, e?.headers]) });
      }
      delete(s, e = {}, t) {
        let { workspace_id: n } = e ?? {};
        return this._client.delete(h`/v1/files/${s}`, { ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) });
      }
      download(s, e = {}, t) {
        let { workspace_id: n } = e ?? {};
        return this._client.get(h`/v1/files/${s}/content`, { ...t, headers: l([{ Accept: "application/binary", ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]), __binaryResponse: true });
      }
      retrieveMetadata(s, e = {}, t) {
        let { workspace_id: n } = e ?? {};
        return this._client.get(h`/v1/files/${s}`, { ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) });
      }
      upload(s, e) {
        let { workspace_id: t, ...n } = s;
        return this._client.post("/v1/files", ce({ body: n, ...e, headers: l([{ ...t != null ? { "anthropic-workspace-id": t } : void 0 }, kn(n.file), e?.headers]) }, this._client));
      }
    };
    He();
    L();
    Ma = (() => {
      class r {
        constructor(e, t) {
          de.add(this), this.messages = [], this.receivedMessages = [], Ne.set(this, void 0), Yt.set(this, null), this.controller = new AbortController(), Wr.set(this, void 0), ms.set(this, () => {
          }), Ur.set(this, () => {
          }), qr.set(this, void 0), _s.set(this, () => {
          }), jr.set(this, () => {
          }), ve.set(this, {}), zr.set(this, false), gs.set(this, false), ws.set(this, false), Qe.set(this, false), bs.set(this, void 0), ys.set(this, void 0), ks.set(this, void 0), Kr.set(this, void 0), Mi.set(this, (n) => {
            if (_(this, gs, true, "f"), he(n) && (n = new J()), n instanceof J) return _(this, ws, true, "f"), this._emit("abort", n);
            if (n instanceof y) return this._emit("error", n);
            if (n instanceof Error) {
              let i = new y(n.message);
              return i.cause = n, this._emit("error", i);
            }
            return this._emit("error", new y(String(n)));
          }), _(this, Wr, new Promise((n, i) => {
            _(this, ms, n, "f"), _(this, Ur, i, "f");
          }), "f"), _(this, qr, new Promise((n, i) => {
            _(this, _s, n, "f"), _(this, jr, i, "f");
          }), "f"), a(this, Wr, "f").catch(() => {
          }), a(this, qr, "f").catch(() => {
          }), _(this, Yt, e, "f"), _(this, Kr, t?.logger ?? console, "f");
        }
        get response() {
          return a(this, bs, "f");
        }
        get request_id() {
          return a(this, ys, "f");
        }
        get workspace_id() {
          return a(this, ks, "f");
        }
        async withResponse() {
          _(this, Qe, true, "f");
          let e = await a(this, Wr, "f");
          if (!e) throw new Error("Could not resolve a `Response` object");
          return { data: this, response: e, request_id: e.headers.get("request-id"), workspace_id: e.headers.get("anthropic-workspace-id") };
        }
        static fromReadableStream(e) {
          let t = new r(null);
          return t._run(() => t._fromReadableStream(e)), t;
        }
        static createMessage(e, t, n, { logger: i } = {}) {
          let o = new r(t, { logger: i });
          for (let c of t.messages) o._addMessageParam(c);
          return _(o, Yt, { ...t, stream: true }, "f"), o._run(() => o._createMessage(e, { ...t, stream: true }, { ...n, headers: { ...n?.headers, [bn]: "stream" } })), o;
        }
        _run(e) {
          e().then(() => {
            this._emitFinal(), this._emit("end");
          }, a(this, Mi, "f"));
        }
        _addMessageParam(e) {
          this.messages.push(e);
        }
        _addMessage(e, t = true) {
          this.receivedMessages.push(e), t && this._emit("message", e);
        }
        async _createMessage(e, t, n) {
          let i = n?.signal, o;
          i && (i.aborted && this.controller.abort(), o = this.controller.abort.bind(this.controller), i.addEventListener("abort", o));
          try {
            a(this, de, "m", Oi).call(this);
            let { response: c, data: d } = await e.create({ ...t, stream: true }, { ...n, signal: this.controller.signal }).withResponse();
            this._connected(c);
            for await (let u of d) a(this, de, "m", Ci).call(this, u);
            if (d.controller.signal?.aborted) throw new J();
            a(this, de, "m", $i).call(this);
          } finally {
            i && o && i.removeEventListener("abort", o);
          }
        }
        _connected(e) {
          this.ended || (_(this, bs, e, "f"), _(this, ys, e?.headers.get("request-id"), "f"), _(this, ks, e?.headers.get("anthropic-workspace-id"), "f"), a(this, ms, "f").call(this, e), this._emit("connect"));
        }
        get ended() {
          return a(this, zr, "f");
        }
        get errored() {
          return a(this, gs, "f");
        }
        get aborted() {
          return a(this, ws, "f");
        }
        abort() {
          this.controller.abort();
        }
        on(e, t) {
          return (a(this, ve, "f")[e] || (a(this, ve, "f")[e] = [])).push({ listener: t }), this;
        }
        off(e, t) {
          let n = a(this, ve, "f")[e];
          if (!n) return this;
          let i = n.findIndex((o) => o.listener === t);
          return i >= 0 && n.splice(i, 1), this;
        }
        once(e, t) {
          return (a(this, ve, "f")[e] || (a(this, ve, "f")[e] = [])).push({ listener: t, once: true }), this;
        }
        emitted(e) {
          return new Promise((t, n) => {
            _(this, Qe, true, "f"), e !== "error" && this.once("error", n), this.once(e, t);
          });
        }
        async done() {
          _(this, Qe, true, "f"), await a(this, qr, "f");
        }
        get currentMessage() {
          return a(this, Ne, "f");
        }
        async finalMessage() {
          return await this.done(), a(this, de, "m", Ti).call(this);
        }
        async finalText() {
          return await this.done(), a(this, de, "m", Ia).call(this);
        }
        _emit(e, ...t) {
          if (a(this, zr, "f")) return;
          e === "end" && (_(this, zr, true, "f"), a(this, _s, "f").call(this));
          let n = a(this, ve, "f")[e];
          if (n && (a(this, ve, "f")[e] = n.filter((i) => !i.once), n.forEach(({ listener: i }) => i(...t))), e === "abort") {
            let i = t[0];
            !a(this, Qe, "f") && !n?.length && Promise.reject(i), a(this, Ur, "f").call(this, i), a(this, jr, "f").call(this, i), this._emit("end");
            return;
          }
          if (e === "error") {
            let i = t[0];
            !a(this, Qe, "f") && !n?.length && Promise.reject(i), a(this, Ur, "f").call(this, i), a(this, jr, "f").call(this, i), this._emit("end");
          }
        }
        _emitFinal() {
          this.receivedMessages.at(-1) && this._emit("finalMessage", a(this, de, "m", Ti).call(this));
        }
        async _fromReadableStream(e, t) {
          let n = t?.signal, i;
          n && (n.aborted && this.controller.abort(), i = this.controller.abort.bind(this.controller), n.addEventListener("abort", i));
          try {
            a(this, de, "m", Oi).call(this), this._connected(null);
            let o = ke.fromReadableStream(e, this.controller);
            for await (let c of o) a(this, de, "m", Ci).call(this, c);
            if (o.controller.signal?.aborted) throw new J();
            a(this, de, "m", $i).call(this);
          } finally {
            n && i && n.removeEventListener("abort", i);
          }
        }
        [(Ne = /* @__PURE__ */ new WeakMap(), Yt = /* @__PURE__ */ new WeakMap(), Wr = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), qr = /* @__PURE__ */ new WeakMap(), _s = /* @__PURE__ */ new WeakMap(), jr = /* @__PURE__ */ new WeakMap(), ve = /* @__PURE__ */ new WeakMap(), zr = /* @__PURE__ */ new WeakMap(), gs = /* @__PURE__ */ new WeakMap(), ws = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), bs = /* @__PURE__ */ new WeakMap(), ys = /* @__PURE__ */ new WeakMap(), ks = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap(), Mi = /* @__PURE__ */ new WeakMap(), de = /* @__PURE__ */ new WeakSet(), Ti = function() {
          if (this.receivedMessages.length === 0) throw new y("stream ended without producing a Message with role=assistant");
          return this.receivedMessages.at(-1);
        }, Ia = function() {
          if (this.receivedMessages.length === 0) throw new y("stream ended without producing a Message with role=assistant");
          let t = this.receivedMessages.at(-1).content.filter((n) => n.type === "text").map((n) => n.text);
          if (t.length === 0) throw new y("stream ended without producing a content block with type=text");
          return t.join(" ");
        }, Oi = function() {
          this.ended || _(this, Ne, void 0, "f");
        }, Ci = function(t) {
          if (this.ended) return;
          let n = a(this, de, "m", Ta).call(this, t);
          switch (this._emit("streamEvent", t, n), t.type) {
            case "content_block_delta": {
              let i = n.content.at(-1);
              switch (t.delta.type) {
                case "text_delta": {
                  i.type === "text" && this._emit("text", t.delta.text, i.text || "");
                  break;
                }
                case "citations_delta": {
                  i.type === "text" && this._emit("citation", t.delta.citation, i.citations ?? []);
                  break;
                }
                case "input_json_delta": {
                  Ni(i) && a(this, ve, "f").inputJson?.length && this._emit("inputJson", t.delta.partial_json, i.input);
                  break;
                }
                case "thinking_delta": {
                  i.type === "thinking" && this._emit("thinking", t.delta.thinking, i.thinking);
                  break;
                }
                case "signature_delta": {
                  i.type === "thinking" && this._emit("signature", i.signature);
                  break;
                }
                default:
                  t.delta;
              }
              break;
            }
            case "message_stop": {
              this._addMessageParam(n), this._addMessage(Pi(n, a(this, Yt, "f"), { logger: a(this, Kr, "f") }), true);
              break;
            }
            case "content_block_stop": {
              this._emit("contentBlock", n.content.at(-1));
              break;
            }
            case "message_start": {
              _(this, Ne, n, "f");
              break;
            }
            case "content_block_start":
            case "message_delta":
              break;
          }
        }, $i = function() {
          if (this.ended) throw new y("stream has ended, this shouldn't happen");
          let t = a(this, Ne, "f");
          if (!t) throw new y("request ended without sending any chunks");
          return _(this, Ne, void 0, "f"), Pi(t, a(this, Yt, "f"), { logger: a(this, Kr, "f") });
        }, Ta = function(t) {
          let n = a(this, Ne, "f");
          if (t.type === "message_start") {
            if (n) throw new y(`Unexpected event order, got ${t.type} before receiving "message_stop"`);
            return t.message;
          }
          if (!n) throw new y(`Unexpected event order, got ${t.type} before "message_start"`);
          switch (t.type) {
            case "message_stop":
              return n;
            case "message_delta":
              return n.stop_reason = t.delta.stop_reason, n.stop_sequence = t.delta.stop_sequence, n.stop_details = t.delta.stop_details, n.usage.output_tokens = t.usage.output_tokens, t.delta.container != null && (n.container = t.delta.container), t.usage.input_tokens != null && (n.usage.input_tokens = t.usage.input_tokens), t.usage.cache_creation_input_tokens != null && (n.usage.cache_creation_input_tokens = t.usage.cache_creation_input_tokens), t.usage.cache_read_input_tokens != null && (n.usage.cache_read_input_tokens = t.usage.cache_read_input_tokens), t.usage.server_tool_use != null && (n.usage.server_tool_use = t.usage.server_tool_use), t.usage.output_tokens_details != null && (n.usage.output_tokens_details = t.usage.output_tokens_details), n;
            case "content_block_start":
              return n.content.push({ ...t.content_block }), n;
            case "content_block_delta": {
              let i = n.content.at(t.index);
              switch (t.delta.type) {
                case "text_delta": {
                  i?.type === "text" && (n.content[t.index] = { ...i, text: (i.text || "") + t.delta.text });
                  break;
                }
                case "citations_delta": {
                  i?.type === "text" && (n.content[t.index] = { ...i, citations: [...i.citations ?? [], t.delta.citation] });
                  break;
                }
                case "input_json_delta": {
                  if (i && Ni(i)) {
                    let o = (i[Oe] || "") + t.delta.partial_json;
                    n.content[t.index] = Jn(i, o);
                  }
                  break;
                }
                case "thinking_delta": {
                  i?.type === "thinking" && (n.content[t.index] = { ...i, thinking: i.thinking + t.delta.thinking });
                  break;
                }
                case "signature_delta": {
                  i?.type === "thinking" && (n.content[t.index] = { ...i, signature: t.delta.signature });
                  break;
                }
                default:
                  t.delta;
              }
              return n;
            }
            case "content_block_stop": {
              let i = n.content.at(t.index);
              return i && Ni(i) && Oe in i && Object.defineProperty(i, "input", { value: i.input, enumerable: true, configurable: true, writable: true }), n;
            }
          }
        }, Symbol.asyncIterator)]() {
          let e = [], t = [], n = false;
          return this.on("streamEvent", (i) => {
            let o = t.shift();
            o ? o.resolve(i) : e.push(i);
          }), this.on("end", () => {
            n = true;
            for (let i of t) i.resolve(void 0);
            t.length = 0;
          }), this.on("abort", (i) => {
            n = true;
            for (let o of t) o.reject(i);
            t.length = 0;
          }), this.on("error", (i) => {
            n = true;
            for (let o of t) o.reject(i);
            t.length = 0;
          }), { next: async () => e.length ? { value: e.shift(), done: false } : n ? { value: void 0, done: true } : new Promise((o, c) => t.push({ resolve: o, reject: c })).then((o) => o ? { value: o, done: false } : { value: void 0, done: true }), return: async () => (this.abort(), { value: void 0, done: true }) };
        }
        toReadableStream() {
          return new ke(this[Symbol.asyncIterator].bind(this), this.controller).toReadableStream();
        }
      }
      return r;
    })();
    Gt = class extends w {
      create(s, e) {
        let { user_profile_id: t, workspace_id: n, ...i } = s;
        return this._client.post("/v1/messages/batches", { body: i, ...e, headers: l([{ ...t != null ? { "anthropic-user-profile-id": t } : void 0, ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
      retrieve(s, e = {}, t) {
        let { workspace_id: n } = e ?? {};
        return this._client.get(h`/v1/messages/batches/${s}`, { ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { workspace_id: t, ...n } = s ?? {};
        return this._client.getAPIList("/v1/messages/batches", q, { query: n, ...e, headers: l([{ ...t != null ? { "anthropic-workspace-id": t } : void 0 }, e?.headers]) });
      }
      delete(s, e = {}, t) {
        let { workspace_id: n } = e ?? {};
        return this._client.delete(h`/v1/messages/batches/${s}`, { ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) });
      }
      cancel(s, e = {}, t) {
        let { workspace_id: n } = e ?? {};
        return this._client.post(h`/v1/messages/batches/${s}/cancel`, { ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) });
      }
      async results(s, e = {}, t) {
        let n = await this.retrieve(s, e, t);
        if (!n.results_url) throw new y(`No batch \`results_url\`; Has it finished processing? ${n.processing_status} - ${n.id}`);
        let { workspace_id: i } = e ?? {};
        return this._client.get(n.results_url, { ...t, headers: l([{ Accept: "application/binary", ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]), stream: true, __binaryResponse: true })._thenUnwrap((o, c) => Kn.fromResponse(c.response, c.controller));
      }
    };
    Vr = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.batches = new Gt(this._client);
        }
        create(e, t) {
          let { user_profile_id: n, workspace_id: i, ...o } = e;
          o.model in Oa && console.warn(`The model '${o.model}' is deprecated and will reach end-of-life on ${Oa[o.model]}
Please migrate to a newer model. Visit https://docs.anthropic.com/en/docs/resources/model-deprecations for more information.`), Iu.includes(o.model) && o.thinking && o.thinking.type === "enabled" && console.warn(`Using Claude with ${o.model} and 'thinking.type=enabled' is deprecated. Use 'thinking.type=adaptive' instead which results in better model performance in our testing: https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking`);
          let c = t?.timeout ?? this._client._options.timeout;
          if (!o.stream && c == null) {
            let u = Vn[o.model] ?? void 0;
            c = this._client.calculateNonstreamingTimeout(o.max_tokens, u);
          }
          let d = yn(o.tools, o.messages);
          return this._client.post("/v1/messages", { body: o, timeout: c ?? 6e5, ...t, headers: l([{ ...n != null ? { "anthropic-user-profile-id": n } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, d, t?.headers]), stream: e.stream ?? false });
        }
        parse(e, t) {
          return this.create(e, t).then((n) => Ii(n, e, { logger: this._client.logger ?? console }));
        }
        stream(e, t) {
          return Ma.createMessage(this, e, t, { logger: this._client.logger ?? console });
        }
        countTokens(e, t) {
          let { user_profile_id: n, workspace_id: i, ...o } = e;
          return this._client.post("/v1/messages/count_tokens", { body: o, ...t, headers: l([{ ...n != null ? { "anthropic-user-profile-id": n } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
        }
      }
      return r.Batches = Gt, r;
    })();
    Oa = {};
    Iu = ["claude-mythos-preview", "claude-opus-4-6"];
    Ze = class extends w {
      retrieve(s, e = {}, t) {
        let { betas: n, workspace_id: i } = e ?? {};
        return this._client.get(h`/v1/models/${s}`, { ...t, headers: l([{ ...n?.toString() != null ? { "anthropic-beta": n?.toString() } : void 0, ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      list(s = {}, e) {
        let { betas: t, workspace_id: n, ...i } = s ?? {};
        return this._client.getAPIList("/v1/models", q, { query: i, ...e, headers: l([{ ...t?.toString() != null ? { "anthropic-beta": t?.toString() } : void 0, ...n != null ? { "anthropic-workspace-id": n } : void 0 }, e?.headers]) });
      }
    };
    Xt = class extends w {
      create(s, e, t) {
        let { workspace_id: n, ...i } = e;
        return this._client.post(h`/v1/skills/${s}/versions`, ce({ body: i, ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) }, this._client, false));
      }
      retrieve(s, e, t) {
        let { skill_id: n, workspace_id: i } = e;
        return this._client.get(h`/v1/skills/${n}/versions/${s}`, { ...t, headers: l([{ ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
      list(s, e = {}, t) {
        let { workspace_id: n, ...i } = e ?? {};
        return this._client.getAPIList(h`/v1/skills/${s}/versions`, S, { query: i, ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) });
      }
      delete(s, e, t) {
        let { skill_id: n, workspace_id: i } = e;
        return this._client.delete(h`/v1/skills/${n}/versions/${s}`, { ...t, headers: l([{ ...i != null ? { "anthropic-workspace-id": i } : void 0 }, t?.headers]) });
      }
    };
    Jr = (() => {
      class r extends w {
        constructor() {
          super(...arguments), this.versions = new Xt(this._client);
        }
        create(e, t) {
          let { workspace_id: n, ...i } = e;
          return this._client.post("/v1/skills", ce({ body: i, ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) }, this._client, false));
        }
        retrieve(e, t = {}, n) {
          let { workspace_id: i } = t ?? {};
          return this._client.get(h`/v1/skills/${e}`, { ...n, headers: l([{ ...i != null ? { "anthropic-workspace-id": i } : void 0 }, n?.headers]) });
        }
        list(e = {}, t) {
          let { workspace_id: n, ...i } = e ?? {};
          return this._client.getAPIList("/v1/skills", S, { query: i, ...t, headers: l([{ ...n != null ? { "anthropic-workspace-id": n } : void 0 }, t?.headers]) });
        }
        delete(e, t = {}, n) {
          let { workspace_id: i } = t ?? {};
          return this._client.delete(h`/v1/skills/${e}`, { ...n, headers: l([{ ...i != null ? { "anthropic-workspace-id": i } : void 0 }, n?.headers]) });
        }
      }
      return r.Versions = Xt, r;
    })();
    Ou = "\\n\\nHuman:";
    Cu = "\\n\\nAssistant:";
    $u = (() => {
      class r {
        get credentials() {
          return this._authState.provider;
        }
        constructor({ baseURL: e = P("ANTHROPIC_BASE_URL"), apiKey: t, authToken: n, webhookKey: i = P("ANTHROPIC_WEBHOOK_SIGNING_KEY") ?? null, ...o } = {}) {
          if (Li.add(this), this._requestAuthFlags = /* @__PURE__ */ new WeakMap(), Ss.set(this, void 0), t === void 0 && (t = o.profile != null ? null : P("ANTHROPIC_API_KEY") ?? null), n === void 0 && (n = o.profile != null ? null : P("ANTHROPIC_AUTH_TOKEN") ?? null), o.profile != null && (o.credentials != null || o.config != null)) throw new TypeError("Pass at most one of `profile`, `credentials`, or `config`.");
          let c = { apiKey: t, authToken: n, webhookKey: i, ...o, baseURL: e || "https://api.anthropic.com" };
          if (!c.dangerouslyAllowBrowser && zi()) throw new y(`It looks like you're running in a browser-like environment.

This is disabled by default, as it risks exposing your secret API credentials to attackers.
If you understand the risks and have appropriate mitigations in place,
you can set the \`dangerouslyAllowBrowser\` option to \`true\`, e.g.,

new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
`);
          this.baseURL = c.baseURL, this._baseURLIsExplicit = o.__baseURLIsExplicit ?? !!e, this.timeout = c.timeout ?? Fi.DEFAULT_TIMEOUT, this.logger = c.logger ?? console, this.logLevel = fr, this.logLevel = dn(c.logLevel, "ClientOptions.logLevel", T(this)) ?? dn(P("ANTHROPIC_LOG"), "process.env['ANTHROPIC_LOG']", T(this)) ?? fr, this.fetchOptions = c.fetchOptions, this.maxRetries = Xr("maxRetries", c.maxRetries ?? 2), this.fetch = c.fetch ?? Yi(), _(this, Ss, Xi, "f"), this.middleware = [...c.middleware ?? []];
          let d = P("ANTHROPIC_CUSTOM_HEADERS");
          if (d) {
            let p = {};
            for (let f of d.split(`
`)) {
              let m = f.indexOf(":");
              m >= 0 && (p[f.substring(0, m).trim()] = f.substring(m + 1).trim());
            }
            c.defaultHeaders = { ...p, ...c.defaultHeaders };
          }
          let u = o.__auth;
          if (delete c.__auth, delete c.__baseURLIsExplicit, this._options = c, this.apiKey = typeof t == "string" ? t : null, this.authToken = n, this.webhookKey = i, u) this._authState = u, !this._baseURLIsExplicit && u.baseURL && (this.baseURL = u.baseURL);
          else if (this._authState = { provider: null, tokenCache: null, resolution: null, error: null, extraHeaders: {} }, this.apiKey == null && this.authToken == null) {
            let p = c.credentials ?? null;
            if (p) this._authState.provider = p, this._authState.tokenCache = this._makeTokenCache(p);
            else if (c.config != null) {
              let f = Bs(c.config, this._credentialResolverOptions());
              this._authState.provider = f.provider, this._authState.tokenCache = this._makeTokenCache(f.provider), this._authState.extraHeaders = f.extraHeaders, this._applyCredentialBaseURL(f.baseURL);
            } else c.profile != null ? this._authState.resolution = this._resolveDefaultCredentials(c.profile) : this._shouldResolveDefaultCredentials() && (this._authState.resolution = this._resolveDefaultCredentials());
          }
        }
        _shouldResolveDefaultCredentials() {
          return true;
        }
        _applyCredentialBaseURL(e) {
          if (!e) return;
          let t = e.replace(/\/+$/, "");
          this._authState.baseURL = t, this._baseURLIsExplicit || (this.baseURL = t);
        }
        _credentialResolverOptions() {
          return { baseURL: this.baseURL, fetch: this._credentialsFetch(), userAgent: this.getUserAgent(), onCacheWriteError: (e) => {
            T(this).debug("credential cache write failed (best-effort)", e);
          }, onSafetyWarning: (e) => {
            T(this).warn(e);
          } };
        }
        _credentialsFetch() {
          return qs(this.fetch, this.middleware, void 0, this);
        }
        _makeTokenCache(e) {
          return new cn(e, (t) => {
            T(this).debug("advisory token refresh failed; serving cached token", t);
          });
        }
        withOptions(e) {
          let t = "credentials" in e || "config" in e || "profile" in e, n = "apiKey" in e || "authToken" in e || t, i = { ...this._options, ...this._baseURLIsExplicit ? { baseURL: this.baseURL } : {}, maxRetries: this.maxRetries, timeout: this.timeout, logger: this.logger, logLevel: this.logLevel, fetch: this.fetch, fetchOptions: this.fetchOptions, middleware: this.middleware, apiKey: this.apiKey, authToken: this.authToken, webhookKey: this.webhookKey, credentials: this.credentials, ...t ? { credentials: void 0, config: void 0, profile: void 0 } : {}, ...e, __auth: n ? void 0 : this._authState, __baseURLIsExplicit: "baseURL" in e ? true : this._baseURLIsExplicit };
          return new this.constructor(i);
        }
        async _resolveDefaultCredentials(e) {
          try {
            let t = await Po(this._credentialResolverOptions(), e);
            if (t) this._authState.provider = t.provider, this._authState.tokenCache = this._makeTokenCache(t.provider), this._authState.extraHeaders = t.extraHeaders, this._applyCredentialBaseURL(t.baseURL);
            else if (e != null) throw new y(`Profile "${e}" could not be resolved (no <config_dir>/configs/${e}.json found).`);
          } catch (t) {
            this._authState.error = t;
          } finally {
            this._authState.resolution = null;
          }
        }
        defaultQuery() {
          return this._options.defaultQuery;
        }
        validateHeaders({ values: e, nulls: t }) {
          if (!(e.get("x-api-key") || e.get("authorization"))) {
            if (this._authState.error) throw this._authState.error;
            if (!(this._authState.tokenCache || this._authState.resolution) && !(this.apiKey && e.get("x-api-key")) && !t.has("x-api-key") && !(this.authToken && e.get("authorization")) && !t.has("authorization")) throw new Error('Could not resolve authentication method. Expected one of apiKey, authToken, credentials, config, or profile to be set. Or for one of the "X-Api-Key" or "Authorization" headers to be explicitly omitted');
          }
        }
        _authFlags(e) {
          let t = this._requestAuthFlags.get(e);
          return t || (t = { usedTokenCache: false, didRefreshFor401: false }, this._requestAuthFlags.set(e, t)), t;
        }
        async authHeaders(e) {
          if (this._authState.resolution && await this._authState.resolution, !this._authState.error) {
            if (this._authState.tokenCache && this.apiKey == null) {
              let t = await this._authState.tokenCache.getToken();
              return this._authFlags(e).usedTokenCache = true, l([{ Authorization: `Bearer ${t}` }]);
            }
            return l([await this.apiKeyAuth(e), await this.bearerAuth(e)]);
          }
        }
        async apiKeyAuth(e) {
          if (this.apiKey != null) return l([{ "X-Api-Key": this.apiKey }]);
        }
        async bearerAuth(e) {
          if (this.authToken != null) return l([{ Authorization: `Bearer ${this.authToken}` }]);
        }
        stringifyQuery(e) {
          return oo(e);
        }
        getUserAgent() {
          return `Anthropic/JS ${ae}`;
        }
        makeStatusError(e, t, n, i) {
          return D.generate(e, t, n, i);
        }
        buildURL(e, t, n) {
          let i = !a(this, Li, "m", Ca).call(this) && n || this.baseURL, o = Bi(e) ? new URL(e) : new URL(i + (i.endsWith("/") && e.startsWith("/") ? e.slice(1) : e)), c = this.defaultQuery(), d = Object.fromEntries(o.searchParams);
          return (!Rs(c) || !Rs(d)) && (t = { ...d, ...c, ...t }), typeof t == "object" && t && !Array.isArray(t) && (o.search = this.stringifyQuery(t)), o.toString();
        }
        _calculateNonstreamingTimeout(e) {
          if (3600 * e / 128e3 > 600) throw new y("Streaming is required for operations that may take longer than 10 minutes. See https://github.com/anthropics/anthropic-sdk-typescript#streaming-responses for more details");
          return 600 * 1e3;
        }
        async prepareOptions(e) {
        }
        async prepareRequest(e, { url: t, options: n }) {
          if (this._authState.tokenCache && this.apiKey == null) {
            let i = e.headers instanceof Headers ? e.headers : new Headers(e.headers);
            for (let [c, d] of Object.entries(this._authState.extraHeaders)) i.has(c) || i.set(c, d);
            let o = i.get("anthropic-beta")?.split(",").map((c) => c.trim());
            o?.includes(Be) || i.set("anthropic-beta", [...o ?? [], Be].join(",")), e.headers = i;
          }
        }
        backendMiddleware() {
          return [];
        }
        get(e, t) {
          return this.methodRequest("get", e, t);
        }
        post(e, t) {
          return this.methodRequest("post", e, t);
        }
        patch(e, t) {
          return this.methodRequest("patch", e, t);
        }
        put(e, t) {
          return this.methodRequest("put", e, t);
        }
        delete(e, t) {
          return this.methodRequest("delete", e, t);
        }
        methodRequest(e, t, n) {
          return this.request(Promise.resolve(n).then((i) => ({ method: e, path: t, ...i })));
        }
        request(e, t = null) {
          return new mn(this, this.makeRequest(e, t, void 0));
        }
        async makeRequest(e, t, n) {
          let i = await e, o = Xr("maxRetries", i.maxRetries ?? this.maxRetries);
          this.isStreamBody(i.body) && (o = 0), t == null && (t = o, this._requestAuthFlags.delete(i)), await this.prepareOptions(i);
          let { req: c, url: d, timeout: u } = await this.buildRequest(i, { retryCount: o - t }), p = "log_" + (Math.random() * (1 << 24) | 0).toString(16).padStart(6, "0"), f = n === void 0 ? "" : `, retryOf: ${n}`, m = Date.now();
          if (i.signal?.aborted) throw new J();
          let b = new AbortController(), g = await this.fetchWithTimeout(d, c, u, b, i, { requestLogID: p, retryOfRequestLogID: n }).catch(Fe), x = Date.now();
          if (g instanceof globalThis.Error) {
            _e(b);
            let k = `retrying, ${t} attempts remaining`;
            if (i.signal?.aborted) throw new J();
            let I = he(g) || /timed? ?out/i.test(String(g) + ("cause" in g ? String(g.cause) : "")), v = this.middleware.length > 0 || !!i.middleware?.length || this.backendMiddleware().length > 0;
            if (v && !I && !Co(g)) throw T(this).info(`[${p}] middleware error (not retryable)`), ye(T(this), `[${p}] middleware error (not retryable)`, { retryOfRequestLogID: n, url: d, durationMs: x - m, message: g.message }), g;
            if (t) return T(this).info(`[${p}] connection ${I ? "timed out" : "failed"} - ${k}`), ye(T(this), `[${p}] connection ${I ? "timed out" : "failed"} (${k})`, { retryOfRequestLogID: n, url: d, durationMs: x - m, message: g.message }), this.retryRequest(i, t, n ?? p);
            throw T(this).info(`[${p}] connection ${I ? "timed out" : "failed"} - error; no more retries left`), ye(T(this), `[${p}] connection ${I ? "timed out" : "failed"} (error; no more retries left)`, { retryOfRequestLogID: n, url: d, durationMs: x - m, message: g.message }), I ? new Zt() : v && !Us(g) ? g : new Ae({ cause: g });
          }
          let A = [...g.headers.entries()].filter(([k]) => k === "request-id" || k === "anthropic-workspace-id").map(([k, I]) => ", " + k + ": " + JSON.stringify(I)).join(""), E = `[${p}${f}${A}] ${c.method} ${d} ${g.ok ? "succeeded" : "failed"} with status ${g.status} in ${x - m}ms`;
          if (!g.ok) {
            let k = await this.shouldRetry(g, i);
            if (t && k) {
              let N = `retrying, ${t} attempts remaining`;
              return await Gi(g.body), _e(b), T(this).info(`${E} - ${N}`), ye(T(this), `[${p}] response error (${N})`, { retryOfRequestLogID: n, url: g.url, status: g.status, headers: g.headers, durationMs: x - m }), this.retryRequest(i, t, n ?? p, g.headers);
            }
            let I = k ? "error; no more retries left" : "error; not retryable";
            T(this).info(`${E} - ${I}`);
            let v = await g.text().catch((N) => Fe(N).message), R = Qr(v), $ = R ? void 0 : v;
            throw ye(T(this), `[${p}] response error (${I})`, { retryOfRequestLogID: n, url: g.url, status: g.status, headers: g.headers, message: $, durationMs: Date.now() - m }), _e(b), this.makeStatusError(g.status, R, $, g.headers);
          }
          return T(this).info(E), ye(T(this), `[${p}] response start`, { retryOfRequestLogID: n, url: g.url, status: g.status, headers: g.headers, durationMs: x - m }), Ji(g.body ?? g, b), { response: g, options: i, controller: b, requestLogID: p, retryOfRequestLogID: n, startTime: m };
        }
        getAPIList(e, t, n) {
          return this.requestAPIList(t, n && "then" in n ? n.then((i) => ({ method: "get", path: e, ...i })) : { method: "get", path: e, ...n });
        }
        requestAPIList(e, t) {
          let n = this.makeRequest(t, null, void 0);
          return new $o(this, n, e);
        }
        async fetchWithTimeout(e, t, n, i, o, c) {
          let { signal: d, method: u, ...p } = t || {}, f = this._makeAbort(i);
          d && (d.addEventListener("abort", f, { once: true }), Vi(i, d, f));
          let m = globalThis.ReadableStream && p.body instanceof globalThis.ReadableStream || typeof p.body == "object" && p.body !== null && Symbol.asyncIterator in p.body, b = { signal: i.signal, ...m ? { duplex: "half" } : {}, method: "GET", ...p };
          u && (b.method = u.toUpperCase());
          let g = this.fetch, x = async (v, R) => {
            let $ = setTimeout(f, n);
            try {
              return await g.call(void 0, v, R);
            } finally {
              clearTimeout($);
            }
          }, A = o === void 0 ? x : (async (v, R = {}) => {
            let $ = typeof v == "string" ? v : v instanceof URL ? v.href : v.url;
            return R.headers = R.headers instanceof Headers ? R.headers : new Headers(R.headers), await this.prepareRequest(R, { url: $, options: o }), c && ye(T(this), `[${c.requestLogID}] sending request`, { retryOfRequestLogID: c.retryOfRequestLogID, method: R.method, url: $, options: o, headers: R.headers }), x(v, R);
          }), E = o?.middleware, k = this.backendMiddleware(), I = E?.length || k.length ? [...this.middleware, ...E ?? [], ...k] : this.middleware;
          return await qs(A, I, o, this)(e, b);
        }
        async shouldRetry(e, t) {
          let n = this._authFlags(t);
          if (e.status === 401 && this._authState.tokenCache && n.usedTokenCache && !n.didRefreshFor401) return n.didRefreshFor401 = true, this._authState.tokenCache.invalidate(), true;
          let i = e.headers.get("x-should-retry");
          return i === "true" ? true : i === "false" ? false : e.status === 408 || e.status === 409 || e.status === 429 || e.status >= 500;
        }
        async retryRequest(e, t, n, i) {
          let o, c = i?.get("retry-after-ms");
          if (c) {
            let u = parseFloat(c);
            Number.isNaN(u) || (o = u);
          }
          let d = i?.get("retry-after");
          if (d && !o) {
            let u = parseFloat(d);
            Number.isNaN(u) ? o = Date.parse(d) - Date.now() : o = u * 1e3;
          }
          if (o === void 0 || !(o > 0 && o <= 2 ** 31 - 1)) {
            let u = e.maxRetries ?? this.maxRetries;
            o = this.calculateDefaultRetryTimeoutMillis(t, u);
          }
          return await fe(o, e.signal ?? void 0), this.makeRequest(e, t - 1, n);
        }
        calculateDefaultRetryTimeoutMillis(e, t) {
          let o = t - e, c = Math.min(0.5 * Math.pow(2, o), 8), d = 1 - Math.random() * 0.25;
          return c * d * 1e3;
        }
        calculateNonstreamingTimeout(e, t) {
          if (36e5 * e / 128e3 > 6e5 || t != null && e > t) throw new y("Streaming is required for operations that may take longer than 10 minutes. See https://github.com/anthropics/anthropic-sdk-typescript#long-requests for more details");
          return 6e5;
        }
        async buildRequest(e, { retryCount: t = 0 } = {}) {
          let n = { ...e }, { method: i, path: o, query: c, defaultBaseURL: d } = n;
          this._authState.resolution && await this._authState.resolution, !this._baseURLIsExplicit && this._authState.baseURL && this.baseURL !== this._authState.baseURL && (this.baseURL = this._authState.baseURL);
          let u = this.buildURL(o, c, d);
          "timeout" in n && Xr("timeout", n.timeout), n.timeout = n.timeout ?? this.timeout;
          let { bodyHeaders: p, body: f } = this.buildBody({ options: n }), m = await this.buildHeaders({ options: e, method: i, bodyHeaders: p, retryCount: t });
          return { req: { method: i, headers: m, ...n.signal && { signal: n.signal }, ...globalThis.ReadableStream && f instanceof globalThis.ReadableStream && { duplex: "half" }, ...f && { body: f }, ...this.fetchOptions ?? {}, ...n.fetchOptions ?? {} }, url: u, timeout: n.timeout };
        }
        async buildHeaders({ options: e, method: t, bodyHeaders: n, retryCount: i }) {
          let o = l([{ Accept: "application/json", "User-Agent": this.getUserAgent(), "X-Stainless-Retry-Count": String(i), ...e.timeout ? { "X-Stainless-Timeout": String(Math.trunc(e.timeout / 1e3)) } : {}, ...lr(), ...this._options.dangerouslyAllowBrowser ? { "anthropic-dangerous-direct-browser-access": "true" } : void 0, "anthropic-version": "2023-06-01" }, await this.authHeaders(e), this._options.defaultHeaders, n, e.headers]);
          return this.validateHeaders(o), o.values;
        }
        _makeAbort(e) {
          return () => e.abort();
        }
        buildBody({ options: { body: e, headers: t } }) {
          if (!e) return { bodyHeaders: void 0, body: void 0 };
          let n = l([t]);
          return ArrayBuffer.isView(e) || e instanceof ArrayBuffer || e instanceof DataView || typeof e == "string" && n.values.has("content-type") || globalThis.Blob && e instanceof globalThis.Blob || e instanceof FormData || e instanceof URLSearchParams || globalThis.ReadableStream && e instanceof globalThis.ReadableStream ? { bodyHeaders: void 0, body: e } : this.isStreamBody(e) ? { bodyHeaders: void 0, body: en(e) } : typeof e == "object" && n.values.get("content-type") === "application/x-www-form-urlencoded" ? { bodyHeaders: { "content-type": "application/x-www-form-urlencoded" }, body: this.stringifyQuery(e) } : a(this, Ss, "f").call(this, { body: e, headers: n });
        }
        isStreamBody(e) {
          return globalThis.ReadableStream && e instanceof globalThis.ReadableStream ? true : typeof e == "object" && e !== null && (Symbol.asyncIterator in e || Symbol.iterator in e && "next" in e && typeof e.next == "function");
        }
      }
      return Fi = r, Ss = /* @__PURE__ */ new WeakMap(), Li = /* @__PURE__ */ new WeakSet(), Ca = function() {
        return this.baseURL !== "https://api.anthropic.com";
      }, r.Anthropic = Fi, r.HUMAN_PROMPT = Ou, r.AI_PROMPT = Cu, r.DEFAULT_TIMEOUT = 6e5, r.AnthropicError = y, r.APIError = D, r.APIConnectionError = Ae, r.APIConnectionTimeoutError = Zt, r.APIUserAbortError = J, r.NotFoundError = nr, r.ConflictError = sr, r.RateLimitError = or, r.BadRequestError = er, r.AuthenticationError = tr, r.InternalServerError = ar, r.PermissionDeniedError = rr, r.UnprocessableEntityError = ir, r.toFile = Ys, r;
    })();
    $a = (() => {
      class r extends $u {
        constructor() {
          super(...arguments), this.completions = new Ge(this), this.messages = new Vr(this), this.models = new Ze(this), this.files = new Xe(this), this.skills = new Jr(this), this.beta = new Br(this);
        }
      }
      return r.Completions = Ge, r.Messages = Vr, r.Models = Ze, r.Files = Xe, r.Skills = Jr, r.Beta = Br, r;
    })();
    L();
    Nu = /* @__PURE__ */ new Set(["date-time", "time", "date", "duration", "email", "hostname", "uri", "ipv4", "ipv6", "uuid"]);
  }
});

// prueba/js/vendedor.js
var VENTAS_BASE = {
  activo: true,
  tasaAnual: 15.9,
  // referencial, sin IVA ni seguro: siempre se aclara al cliente
  engancheMinimo: 20,
  // % del precio
  plazos: [24, 36, 48, 60],
  horasConAsesor: 0,
  // al volver a escribir el cliente, Sofía retoma; la pausa breve cubre respuestas manuales de Mario
  presentacion: "",
  // cómo saluda en el primer mensaje; vacío = "¡Hola {nombre}! 👋"
  ia: false,
  // con IA (opcional, de pago): contesta lo que el menú no entiende, con los mismos datos y reglas
  seguimiento: true,
  // al día siguiente y a los 3 días le escribe a quien se quedó callado (máx. 2 veces)
  resumenDiario: true
  // a las 9 am le manda a Mario, a su chat «Tú», sus citas y pendientes del día
};
var MAX_POR_HORA = 15;
var HORA = 3600 * 1e3;
var MAX_LISTA = 10;
var sinAcentos = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
var escaparRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var compacto = (s) => sinAcentos(s).replace(/[-_]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
function contienePalabra(texto, palabra) {
  const p = sinAcentos(palabra).trim();
  if (!p) return false;
  const re2 = new RegExp(`(^|[^\\p{L}\\p{N}])${escaparRegex(p).replace(/\s+/g, "\\s+")}(?=$|[^\\p{L}\\p{N}])`, "u");
  return re2.test(sinAcentos(texto));
}
var tieneAlguna = (t, lista) => lista.some((p) => contienePalabra(t, p));
function primerNombre(nombre) {
  const t = String(nombre ?? "").normalize("NFC").split(/\s+/).map((x) => x.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "")).find(Boolean) ?? "";
  if (t.length > 30 || !/^\p{L}[\p{L}\p{M}'’.-]*$/u.test(t)) return "";
  return t === t.toUpperCase() || t === t.toLowerCase() ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : t;
}
function rellenar(plantilla, vars) {
  const t = plantilla.replace(/\{(nombre|asesor|agencia)\}/gi, (_2, k) => vars[k.toLowerCase()] ?? "").replace(/[ \t]+([,.!?;:])/g, "$1").replace(/([¡¿])[ \t]+/g, "$1").replace(/[ \t]{2,}/g, " ").trim();
  const sinInicio = t.replace(/^[,.;:]+\s*/, "");
  return sinInicio === t ? t : sinInicio.charAt(0).toUpperCase() + sinInicio.slice(1);
}
function asesorCon(nombre, prep = "") {
  const n = String(nombre ?? "").trim();
  const la2 = /^(licenciada|lic\.?da|ingeniera|ing\.?a|sra|señora|dra|doctora|contadora|arquitecta)\.?(\s|$)/i.test(n);
  const el2 = !la2 && /^(lic|licenciado|ing|ingeniero|sr|señor|dr|doctor|arq|arquitecto|c\.\s?p|contador)\.?(\s|$)/i.test(n);
  const art = la2 ? "la" : el2 ? "el" : "";
  if (!art) return prep ? `${prep} ${n}` : n;
  if (art === "el" && prep === "a") return `al ${n}`;
  if (art === "el" && prep === "de") return `del ${n}`;
  return prep ? `${prep} ${art} ${n}` : `${art} ${n}`;
}
var mayus = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var FORMATO = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 });
var pesos = (n) => `$${FORMATO.format(Math.round(n))}`;
var DIAS_CORTOS = ["dom", "lun", "mar", "mi\xE9", "jue", "vie", "s\xE1b"];
function textoHorario(horario) {
  const dias = [...new Set(horario?.dias ?? [])].sort((a2, b) => a2 - b);
  if (!dias.length) return "";
  const hora = (x) => String(x ?? "").replace(/^0(\d)/, "$1");
  const seguidos = dias.every((d2, i) => i === 0 || d2 === dias[i - 1] + 1);
  const d = dias.length === 7 ? "todos los d\xEDas" : dias.length > 2 && seguidos ? `${DIAS_CORTOS[dias[0]]} a ${DIAS_CORTOS[dias.at(-1)]}` : dias.map((x) => DIAS_CORTOS[x]).join(", ");
  return horario.inicio === horario.fin ? `${d}, todo el d\xEDa` : `${d} de ${hora(horario.inicio)} a ${hora(horario.fin)}`;
}
function mensualidad(monto, tasaAnual, meses) {
  if (!(monto > 0) || !(meses > 0)) return 0;
  const r = (Number(tasaAnual) || 0) / 100 / 12;
  return r ? monto * r / (1 - (1 + r) ** -meses) : monto / meses;
}
var sinAnios = (texto) => String(texto ?? "").replace(/(^|[^\d$,.])(?:19[89]\d|20[0-4]\d)(?![\d,.]|\s*(?:mil\b|k\b|pesos|mxn))/gi, "$1 ");
function leerEnganche(texto, precio) {
  const t = sinAnios(sinAcentos(texto)).replace(/\$/g, " ");
  if (/\b(nada|sin enganche|cero)\b/.test(t)) return 0;
  const pct = /(\d{1,2}(?:[.,]\d+)?)\s*(%|por\s*ciento)/.exec(t);
  if (pct) return precio * Number(pct[1].replace(",", ".")) / 100;
  const mill = /(\d+(?:[.,]\d+)?)\s*(millon(es)?|mdp)\b/.exec(t);
  if (mill) return Number(mill[1].replace(",", ".")) * 1e6;
  const mil = /(\d+(?:[.,]\d+)?)\s*(mil|k)\b/.exec(t);
  if (mil) return Number(mil[1].replace(",", ".")) * 1e3;
  const n = /(\d{1,3}(?:[,. ]\d{3})+|\d+)/.exec(t);
  if (!n) return null;
  const v = Number(n[1].replace(/[,. ]/g, ""));
  if (v < 100) return precio * v / 100;
  if (/[,. ]/.test(n[1])) return v;
  return v < 1e4 ? v * 1e3 : v;
}
var nombreAuto = (a2) => [a2.marca, a2.modelo, a2.version, a2.anio].filter(Boolean).join(" ");
var disponibles = (inv) => (inv ?? []).filter((a2) => a2 && a2.disponible !== false && (a2.modelo || a2.marca));
function buscarAutos(texto, inventario) {
  const t = compacto(texto);
  const autos = disponibles(inventario);
  const clave = (s) => compacto(s);
  let hits = autos.filter((a2) => [a2.modelo, `${a2.marca} ${a2.modelo}`, ...a2.palabras ?? []].map(clave).some((k) => k.length >= 2 && !/^\d+$/.test(k) && contienePalabra(t, k)));
  if (!hits.length) hits = autos.filter((a2) => clave(a2.marca).length >= 3 && contienePalabra(t, clave(a2.marca)));
  const anio = /\b(19|20)\d{2}\b/.exec(t)?.[0];
  if (anio && hits.length > 1) {
    const mismos = hits.filter((a2) => String(a2.anio) === anio);
    if (mismos.length) hits = mismos;
  }
  return hits;
}
var DIAS_EN = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
var DIAS_LARGOS = ["domingo", "lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado"];
var aMin = (hhmm) => {
  const [h2, m] = String(hhmm).split(":").map(Number);
  return h2 * 60 + (m || 0);
};
function local(fecha, zona) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zona, weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(fecha).map((x) => [x.type, x.value]));
  return { dia: DIAS_EN[p.weekday], fecha: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute), diaMes: Number(p.day) };
}
function textoCita(iso2, zona = "America/Monterrey", ahora = /* @__PURE__ */ new Date()) {
  const t = new Date(iso2);
  const l2 = local(t, zona);
  const hoy = local(ahora, zona).fecha;
  const manana = local(new Date(ahora.getTime() + 24 * HORA), zona).fecha;
  const h24 = Math.floor(l2.min / 60);
  const h12 = h24 % 12 || 12;
  const min = l2.min % 60;
  const hora = `${h12}${min ? `:${String(min).padStart(2, "0")}` : ""} ${h24 < 12 ? "am" : "pm"}`;
  const dia = l2.fecha === hoy ? "hoy" : l2.fecha === manana ? `ma\xF1ana ${DIAS_LARGOS[l2.dia]}` : `el ${DIAS_LARGOS[l2.dia]} ${l2.diaMes}`;
  return `${dia} ${h12 === 1 ? "a la" : "a las"} ${hora}`;
}
function horariosLibres({ horario, zonaHoraria = "America/Monterrey", ocupadas = [], ahora = /* @__PURE__ */ new Date(), dias = 7, duracionMin = 60, anticipacionMin = 90, cuantos = 60 } = {}) {
  const h2 = horario?.dias?.length ? horario : { dias: [1, 2, 3, 4, 5, 6], inicio: "09:00", fin: "19:00" };
  const ini = aMin(h2.inicio);
  const fin = h2.inicio === h2.fin ? 24 * 60 : aMin(h2.fin);
  const tomadas = new Set(ocupadas.map((x) => new Date(x).toISOString()));
  const salida = [];
  let t = Math.ceil((ahora.getTime() + anticipacionMin * 6e4) / HORA) * HORA;
  const hasta = ahora.getTime() + dias * 24 * HORA;
  for (; t <= hasta && salida.length < cuantos; t += HORA) {
    const fecha = new Date(t);
    const l2 = local(fecha, zonaHoraria);
    if (!h2.dias.includes(l2.dia) || l2.min < ini || l2.min + duracionMin > fin) continue;
    const id = fecha.toISOString();
    if (!tomadas.has(id)) salida.push({ id, texto: textoCita(id, zonaHoraria, ahora), fecha: l2.fecha, min: l2.min });
  }
  return salida;
}
function tresOpciones(libres) {
  const elegidas = [];
  const agregar = (x) => {
    if (x && !elegidas.includes(x) && elegidas.length < 3) elegidas.push(x);
  };
  agregar(libres[0]);
  agregar(libres.find((x) => x.min >= 15 * 60 && !elegidas.includes(x)));
  agregar(libres.find((x) => !elegidas.some((e) => e.fecha === x.fecha)));
  for (const x of libres) agregar(x);
  return elegidas.sort((a2, b) => a2.id.localeCompare(b.id));
}
var DICE = {
  asesor: ["asesor", "asesora", "vendedor", "vendedora", "una persona", "humano", "hablar con alguien", "llamenme", "llamame", "marcame", "me pueden llamar", "me puedes llamar", "una llamada"],
  cita: ["prueba de manejo", "manejar", "manejarlo", "manejarla", "probarlo", "probarla", "cita", "agendar", "agenda", "visitarlos", "ir a verlo", "ir a verla", "conocerlo", "conocerla", "puedo ir", "pasar a verlo", "pasar a verla", "visita", "ir a la agencia", "pasar a la agencia"],
  credito: ["credito", "financiamiento", "financiar", "financiado", "mensualidad", "mensualidades", "a meses", "plazos", "enganche", "cotizacion", "cotizar", "cotiza", "cotizame"],
  contado: ["contado", "de contado", "efectivo", "cash"],
  lista: ["catalogo", "inventario", "autos", "carros", "coches", "camionetas", "disponibles", "que tienen", "que tienes", "modelos", "unidades", "seminuevos", "nuevos"],
  precio: ["precio", "precios", "cuanto cuesta", "cuanto sale", "cuanto vale", "costo", "en cuanto", "cuanto es"],
  saludo: ["hola", "buenas", "buen dia", "buenos dias", "buenas tardes", "buenas noches", "que tal", "informacion", "info"],
  gracias: ["gracias", "muchas gracias", "mil gracias"]
};
var MENU = ["menu", "inicio", "opciones", "regresar", "volver"];
var POSTVENTA = [
  "devolucion",
  "devoluciones",
  "devolver",
  "devuelvan",
  "devuelven",
  "reembolso",
  "rembolso",
  "reembolsar",
  "mi garantia",
  "por garantia",
  "valida la garantia",
  "valer la garantia",
  "refaccion",
  "refacciones",
  "taller",
  "mantenimiento",
  "cita de servicio",
  "servicio de mi",
  "servicio a mi",
  "mi factura",
  "refacturar",
  "refacturacion",
  "falla",
  "fallas",
  "queja",
  "reclamo",
  "reclamacion",
  "cancelar mi",
  "cancelacion",
  "mi apartado",
  "mi deposito",
  "ya lo compre",
  "ya la compre",
  "ya compre",
  "me lo entregaron",
  "me la entregaron",
  "entrega de mi",
  "mis placas",
  "tarjeta de circulacion",
  "endoso",
  "pagare",
  "estado de cuenta",
  "domiciliacion"
];
var MODELOS_HONDA = [["city", "City"], ["civic", "Civic"], ["accord", "Accord"], ["hrv", "HR-V"], ["brv", "BR-V"], ["crv", "CR-V"], ["pilot", "Pilot"], ["odyssey", "Odyssey"]];
var modeloMencionado = (texto) => {
  const t = compacto(texto);
  return MODELOS_HONDA.find(([k]) => contienePalabra(t, k))?.[1] ?? null;
};
var femenino = (m) => ["HR-V", "BR-V", "CR-V", "Pilot", "Odyssey"].includes(m);
var delModelo = (m) => femenino(m) ? `de la ${m}` : `del ${m}`;
var NO_SABE = ["no se", "no lo se", "no tengo", "ninguno", "nada", "sin enganche", "lo minimo", "el minimo", "lo que sea", "no estoy seguro", "no estoy segura", "depende"];
function engancheDicho(texto) {
  const t = sinAcentos(texto);
  const pct = /(\d{1,2}(?:[.,]\d+)?)\s*(%|por\s*ciento)/.exec(t);
  if (pct) {
    const n2 = Number(pct[1].replace(",", "."));
    return n2 > 0 && n2 < 100 ? { texto: `${n2}%`, pct: n2 } : null;
  }
  if (!montoExplicito(texto)) return null;
  const n = leerEnganche(texto, 0);
  if (!(n >= 1e3) || n > 15e5) return null;
  const monto = Math.round(n);
  return { texto: monto % 1e3 === 0 && monto < 1e6 ? `${monto / 1e3} mil` : pesos(monto), monto };
}
var NUMEROS = { uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10 };
function numeroElegido(texto) {
  const t = sinAcentos(texto).replace(/[^\p{L}\p{N}#\s]/gu, " ").replace(/\s+/g, " ").trim();
  const ord = /^(?:(?:va|si|ok|sale|me queda|me late|mejor)\s+)?(?:(?:la|el|en la|en el|opcion)\s+)?(primer[oa]?|segund[oa]|tercer[oa]?|ultim[oa])(?:\s+(?:opcion|horario|hora|porfa|por favor))?$/.exec(t);
  if (ord) return /^ultim/.test(ord[1]) ? -1 : { primer: 1, primero: 1, primera: 1, segundo: 2, segunda: 2, tercer: 3, tercero: 3, tercera: 3 }[ord[1]] ?? null;
  const m = /^(?:(?:opcion|la|el|numero|num|no|#)\s*)?(\d{1,2}|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)$/.exec(t);
  if (!m) return null;
  return NUMEROS[m[1]] ?? Number(m[1]);
}
var montoExplicito = (texto) => /(\d\s*(%|por\s*ciento|mil\b|k\b|millon|mdp))|\$\s*\d|\d{1,3}([,.]\d{3})+|\d{4,}/.test(sinAnios(sinAcentos(texto)));
var pareceFecha = (t) => /\b(lunes|martes|miercoles|jueves|viernes|sabado|domingo|hoy|manana|pasado|fin de semana|finde|semana|tarde|noche|mediodia|\d{1,2}\s*(:\d{2})?\s*(am|pm|hrs?|h)\b|\d{1,2}[/-]\d{1,2}|\d{1,2} de \w+)/.test(sinAcentos(t));
function horaDicha(s) {
  const m = /\b(?:a|de|como a|tipo|para)?\s*las?\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/.exec(s) || /\b(\d{1,2})(?::(\d{2}))?\s*(am|pm|hrs?)\b/.exec(s);
  if (!m) return null;
  let h2 = Number(m[1]);
  const min = Number(m[2] ?? 0);
  if (h2 > 23 || min > 59) return null;
  if (m[3] === "pm" && h2 < 12) h2 += 12;
  else if (!m[3] && h2 >= 1 && h2 <= 7) h2 += 12;
  return h2 * 60 + min;
}
var diaDe = (x) => x.texto.replace(/\s+a las?\s+.*$/, "");
var minDe = (x) => x.min ?? horaDicha(sinAcentos(x.texto.slice(diaDe(x).length))) ?? 0;
var repartir = (xs) => xs.length <= 3 ? xs : [xs[0], xs[Math.floor(xs.length / 2)], xs.at(-1)];
var capacidad = (a2) => Number(/(\d)\s*pasajeros/.exec(sinAcentos(`${a2.descripcion ?? ""} ${(a2.palabras ?? []).join(" ")}`))?.[1] ?? 5);
function personasDichas(t) {
  const m = /\b(\d{1,2}|cinco|seis|siete|ocho|nueve)\s*(personas|pasajeros|plazas|asientos|lugares|integrantes)\b/.exec(t) || /\bsomos\s+(\d{1,2}|cinco|seis|siete|ocho|nueve)\b/.exec(t);
  if (m) return NUMEROS[m[1]] ?? Number(m[1]);
  return /\b(familia grande|tercera fila|3 filas|tres filas)\b/.test(t) ? 7 : 0;
}
function plazoDicho(t, suelto = false) {
  const m = /\b(\d{1,2})\s*(meses|mensualidades)\b/.exec(t) || (suelto ? /^\s*(?:a|en|y a|y en)?\s*(\d{2})\s*\??\s*$/.exec(t) : null);
  const p = m ? Number(m[1]) : 0;
  return p >= 6 && p <= 84 ? p : 0;
}
var OPCIONES_MENU = ["lista", "credito", "cita", "asesor"];
var emojiNum = (i) => ["1\uFE0F\u20E3", "2\uFE0F\u20E3", "3\uFE0F\u20E3", "4\uFE0F\u20E3", "5\uFE0F\u20E3", "6\uFE0F\u20E3", "7\uFE0F\u20E3", "8\uFE0F\u20E3", "9\uFE0F\u20E3", "\u{1F51F}"][i] ?? `${i + 1}.`;
var yO = (xs) => xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} o ${xs.at(-1)}`;
var enumerar = (lineas) => lineas.map((l2, i) => `${emojiNum(i)} ${l2}`).join("\n");
function decidir({ cfg = {}, inventario = [], conv = {}, msg = {}, ahora = /* @__PURE__ */ new Date(), libres = [] }) {
  const v = { ...VENTAS_BASE, ...cfg.ventas ?? {} };
  const now = ahora instanceof Date ? ahora : new Date(ahora);
  const c = { ...conv, autos: (conv.autos ?? []).filter((x) => now - new Date(x) < HORA), fallos: conv.fallos ?? 0 };
  const lead = {};
  const bruto = String(msg.texto ?? "");
  const comandoPrueba = msg.pruebaLocal === true ? /^\/sofia(?:\s+([\s\S]*))?$/i.exec(bruto.trim()) : null;
  const texto = comandoPrueba ? comandoPrueba[1]?.trim() || "men\xFA" : bruto;
  const t = sinAcentos(texto);
  const vars = { nombre: primerNombre(msg.nombre), asesor: cfg.asesor || "tu asesor", agencia: cfg.agencia || "la agencia" };
  const asesor = cfg.asesor ? asesorCon(cfg.asesor) : "un asesor";
  const Asesor = mayus(asesor);
  const aAsesor = cfg.asesor ? asesorCon(cfg.asesor, "a") : "a un asesor";
  const horario = textoHorario(cfg.horario);
  const autos = disponibles(inventario);
  const porId = (id) => autos.find((a2) => a2.id === id);
  const quedar = (motivo2) => ({ respuestas: [], conv: c, lead, motivo: motivo2 });
  if (msg.pruebaLocal && !comandoPrueba) return quedar("comando-prueba-requerido");
  if (comandoPrueba && c.paso === "asesor") {
    Object.assign(c, { paso: "menu", desde: now.toISOString(), opciones: null, fallos: 0 });
  }
  if (c.autos.length >= MAX_POR_HORA) return quedar("freno");
  const pideMenu = t.trim() === "0" || texto.trim().split(/\s+/).length <= 3 && tieneAlguna(t, MENU);
  const limpio = sinAcentos(texto).replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
  if (/\b(borra|borrar|borren|elimina|eliminar|eliminen) (todos )?mis datos\b/.test(limpio)) {
    Object.assign(lead, { pideBorrar: true, quiereAsesor: true });
    Object.assign(c, { paso: "asesor", desde: now.toISOString(), opciones: null, autos: [...c.autos, now.toISOString()], ultimo: now.toISOString() });
    return { respuestas: [{ texto: "Recib\xED tu solicitud para borrar tus datos. Te confirmo por este medio cuando quede hecho (m\xE1ximo 15 d\xEDas h\xE1biles)." }], conv: c, lead, motivo: "borrar-datos" };
  }
  if (/\b(no|sin) (mas )?promociones\b|\bya no (me )?(manden|envien|mandes|envies) promociones\b/.test(limpio)) {
    lead.noPromociones = true;
    Object.assign(c, { autos: [...c.autos, now.toISOString()], ultimo: now.toISOString() });
    return { respuestas: [{ texto: "Listo, ya no te mando promociones. Cualquier cosa que necesites, aqu\xED estoy \u{1F642}" }], conv: c, lead, motivo: "sin-promociones" };
  }
  if (comandoPrueba) delete c.silencioHasta;
  if (c.silencioHasta && now < new Date(c.silencioHasta) && !pideMenu) return quedar("postventa-silencio");
  if (!comandoPrueba && /\b(bot|robot|contestadora|maquina)\b|\b(respuestas?|mensajes?|contestas|contesta|eres|es una|es un)\s+(automatic[oa]s?)\b/.test(limpio)) {
    Object.assign(lead, { quiereAsesor: true });
    Object.assign(c, { paso: "asesor", desde: now.toISOString(), opciones: null, silencioHasta: new Date(now.getTime() + 12 * HORA).toISOString() });
    return quedar("dice-bot");
  }
  if (!comandoPrueba && /\b(ya no (me )?interesa|ya no estoy interesad[oa]|ya compre (en|con) otr\w*|ya compre otr\w*|ya adquiri otr\w*)\b/.test(limpio)) {
    Object.assign(lead, { calor: "perdido", noPromociones: true });
    Object.assign(c, { paso: "asesor", desde: now.toISOString(), opciones: null, autos: [...c.autos, now.toISOString()], ultimo: now.toISOString() });
    const nom = primerNombre(msg.nombre);
    return { respuestas: [{ texto: `Va${nom ? `, ${nom}` : ""}, gracias por avisarme. Si m\xE1s adelante buscas auto, aqu\xED estoy \u{1F642}` }], conv: c, lead, motivo: "no-interesa" };
  }
  if (tieneAlguna(limpio, POSTVENTA)) {
    Object.assign(lead, { quiereAsesor: true, postventa: true });
    Object.assign(c, { paso: "asesor", desde: now.toISOString(), opciones: null, silencioHasta: new Date(now.getTime() + 12 * HORA).toISOString(), autos: [...c.autos, now.toISOString()], ultimo: now.toISOString() });
    const nom = primerNombre(msg.nombre);
    return { respuestas: [{ texto: `Claro${nom ? `, ${nom}` : ""}, d\xE9jame revisarlo y te confirmo en un momento.` }], conv: c, lead, motivo: "postventa" };
  }
  if (v.horasConAsesor > 0 && c.paso === "asesor" && now - new Date(c.desde ?? 0) < v.horasConAsesor * HORA && !pideMenu) return quedar("con-asesor");
  if (!texto.trim()) return quedar("vacio");
  const resp = [];
  let motivo = "";
  let reserva = null;
  const decir = (txt, foto) => resp.push(foto ? { texto: txt, foto } : { texto: txt });
  const ir2 = (paso, opciones = null) => {
    c.paso = paso;
    c.desde = now.toISOString();
    c.opciones = opciones;
  };
  const variar = (clave, opciones) => {
    c.dichos = { ...c.dichos ?? {} };
    const i = ((c.dichos[clave] ?? -1) + 1) % opciones.length;
    c.dichos[clave] = i;
    return opciones[i];
  };
  const seCalla = () => {
    lead.quiereAsesor = true;
    c.silencioHasta = new Date(now.getTime() + 2 * HORA).toISOString();
    ir2("asesor");
    return variar("me-pierdo", ["D\xE9jame revisarlo bien y te escribo en un ratito.", "Dame chance de revisarlo y ahorita te escribo."]);
  };
  const calentar = (nivel) => {
    const orden = { frio: 0, tibio: 1, caliente: 2 };
    if ((orden[nivel] ?? 0) > (orden[c.calor] ?? -1)) {
      c.calor = nivel;
      lead.calor = nivel;
    }
  };
  const elegirAuto = (a2) => {
    c.autoId = a2.id;
    lead.autoId = a2.id;
    lead.interes = nombreAuto(a2);
    if (a2.precio > 0) lead.precio = a2.precio;
  };
  const desde = (a2) => {
    if (!(a2.precio > 0)) return "";
    const plazo = Math.max(...v.plazos);
    return mensualidad(a2.precio * (1 - v.engancheMinimo / 100), v.tasaAnual, plazo);
  };
  const saludo = () => {
    let intro = rellenar(v.presentacion?.trim() || "\xA1Hola {nombre}! \u{1F44B}", vars);
    return intro;
  };
  const menu = (encabezado = "\xBFEn qu\xE9 te ayudo?") => {
    if (!autos.length) {
      ir2("menu", ["cita", "asesor"]);
      return `${encabezado === "\xBFEn qu\xE9 te ayudo?" ? "" : `${encabezado} `}${variar("menu", ["\xBFQu\xE9 modelo traes en mente? Te paso info o, si prefieres, te marco.", "Dime qu\xE9 auto te interesa y te ayudo con precio, corrida o una cita para que lo manejes."])}`;
    }
    ir2("menu", OPCIONES_MENU);
    return `${encabezado === "\xBFEn qu\xE9 te ayudo?" ? "" : `${encabezado} `}${variar("menu", ["\xBFQu\xE9 auto andas buscando? Te paso los que tengo, te cotizo a cr\xE9dito o te agendo para que lo manejes.", "Cu\xE9ntame qu\xE9 modelo te interesa y te paso fotos, precio o la corrida."])}`;
  };
  const lista = (cuales = autos, pendiente = null, encabezado = null) => {
    if (!cuales.length) return pasarAsesor("D\xE9jame confirmarte lo que tengo disponible hoy y te paso opciones.");
    const muestra2 = cuales.slice(0, MAX_LISTA);
    ir2("lista", muestra2.map((a2) => `auto:${a2.id}`));
    c.pendiente = pendiente;
    calentar("tibio");
    const lineas = muestra2.map((a2) => `*${nombreAuto(a2)}*${a2.precio > 0 ? ` \u2014 ${pesos(a2.precio)}` : ""}${a2.tipo === "seminuevo" && a2.km ? ` \xB7 ${FORMATO.format(a2.km)} km` : ""}`);
    const mas = cuales.length > MAX_LISTA ? `
\u2026y ${cuales.length - MAX_LISTA} m\xE1s: escribe el modelo que buscas.` : "";
    return `${encabezado ?? (pendiente === "credito" ? "\xBFPara qu\xE9 auto quieres la cotizaci\xF3n?" : "Estos son los autos disponibles:")}
${enumerar(lineas)}${mas}

Escribe el n\xFAmero para ver detalles${pendiente === "credito" ? " y tu cotizaci\xF3n" : " y fotos"}.`;
  };
  const ficha = (a2) => {
    elegirAuto(a2);
    calentar("tibio");
    ir2("auto", ["cotizar", "cita", "lista", "asesor"]);
    const detalles = [a2.tipo === "seminuevo" ? `Seminuevo${a2.km ? ` \xB7 ${FORMATO.format(a2.km)} km` : ""}` : a2.tipo === "nuevo" ? "Nuevo" : "", a2.transmision, a2.color].filter(Boolean).join(" \xB7 ");
    const m = desde(a2);
    const datos = [
      `\u{1F697} *${nombreAuto(a2)}*`,
      a2.precio > 0 ? `\u{1F4B5} *${pesos(a2.precio)}* de contado` : "\u{1F4B5} Precio: te lo confirmo en un momento",
      detalles && `\u{1F539} ${detalles}`,
      a2.descripcion?.trim(),
      a2.promo?.trim() && `\u{1F381} ${a2.promo.trim()}`,
      m && `\u{1F4B3} A cr\xE9dito desde ~${pesos(m)} al mes (${v.engancheMinimo}% de enganche, ${Math.max(...v.plazos)} meses)*`
    ].filter(Boolean);
    return `${datos.join("\n")}

${variar("ficha", ["\xBFTe la cotizo a cr\xE9dito o prefieres venir a manejarla?", "\xBFC\xF3mo la quieres, a cr\xE9dito o de contado? Si gustas tambi\xE9n te agendo una prueba de manejo."])}${m ? `

_*Estimado con tasa referencial de ${v.tasaAnual}% anual; sujeto a aprobaci\xF3n._` : ""}`;
  };
  const pedirEnganche = (a2) => {
    elegirAuto(a2);
    calentar("caliente");
    lead.formaPago = "credito";
    ir2("enganche");
    if (!(a2.precio > 0)) return pasarAsesor(`D\xE9jame armarte la cotizaci\xF3n de la *${nombreAuto(a2)}* con el precio vigente.`);
    return `Para cotizar la *${nombreAuto(a2)}* (${pesos(a2.precio)}) a cr\xE9dito: \xBFcu\xE1nto te gustar\xEDa dar de enganche? \u{1F4B0}
Puede ser en pesos o porcentaje (m\xEDnimo ${v.engancheMinimo}%), por ejemplo \xAB${v.engancheMinimo}%\xBB o \xAB${FORMATO.format(Math.round(a2.precio * v.engancheMinimo / 100 / 1e3))} mil\xBB.`;
  };
  const cotizar = (a2, enganche) => {
    elegirAuto(a2);
    calentar("caliente");
    lead.formaPago = "credito";
    const minimo2 = a2.precio * v.engancheMinimo / 100;
    if (enganche >= a2.precio) {
      lead.formaPago = "contado";
      ir2("cotizado", ["cita", "lista", "asesor"]);
      return `\xA1Con eso la pagas de contado! \u{1F389} La *${nombreAuto(a2)}* queda en *${pesos(a2.precio)}*. \xBFCu\xE1ndo vienes a verla?`;
    }
    const ajustado = enganche < minimo2;
    const eng = Math.max(enganche, minimo2);
    lead.enganche = Math.round(eng);
    c.enganche = Math.round(eng);
    const filas = v.plazos.map((p) => `\u2022 ${p} meses: *${pesos(mensualidad(a2.precio - eng, v.tasaAnual, p))}*`);
    lead.plazo = Math.max(...v.plazos);
    lead.mensualidad = Math.round(mensualidad(a2.precio - eng, v.tasaAnual, lead.plazo));
    ir2("cotizado", ["cita", "lista", "asesor"]);
    return [
      ajustado ? `El enganche m\xEDnimo es de ${v.engancheMinimo}% (${pesos(minimo2)}). Con eso te queda as\xED:` : `Con ${pesos(eng)} de enganche para la *${nombreAuto(a2)}*:`,
      filas.join("\n"),
      `_Estimado con tasa referencial de ${v.tasaAnual}% anual; no incluye seguro ni comisi\xF3n. Sujeto a aprobaci\xF3n._`,
      "",
      variar("cotizado", ["\xBFTe late venir a verla y te armo la cotizaci\xF3n formal?", "\xBFCu\xE1ndo te queda venir para manejarla y cerrar n\xFAmeros?"])
    ].join("\n");
  };
  const contado = (a2) => {
    lead.formaPago = "contado";
    calentar("tibio");
    if (!a2) return lista(autos, null, "\xA1Perfecto, de contado! \xBFQu\xE9 auto te interesa?");
    elegirAuto(a2);
    ir2("cotizado", ["cita", "lista", "asesor"]);
    return `\xA1Excelente! De contado la *${nombreAuto(a2)}* queda en *${a2.precio > 0 ? pesos(a2.precio) : "el precio que te confirmo en un momento"}*. \xBFCu\xE1ndo te queda venir a verla?`;
  };
  const pedirCita = (intro = "") => {
    calentar("caliente");
    const auto = porId(c.autoId);
    const que = auto ? `la ${nombreAuto(auto)}` : c.modelo ? `${femenino(c.modelo) ? "la" : "el"} ${c.modelo}` : "";
    const ops = tresOpciones(libres);
    if (ops.length) {
      ir2("cita", [...ops.map((x) => `slot:${x.id}`), "otra-hora"]);
      return `${intro ? `${intro} ` : ""}\xBFCu\xE1ndo puedes venir${que ? ` a ver ${que}` : ""}? Tengo espacio ${yO(ops.map((x) => x.texto))}, o dime qu\xE9 d\xEDa te acomoda.`;
    }
    ir2("cita");
    return `${intro ? `${intro} ` : ""}\xBFQu\xE9 d\xEDa y a qu\xE9 hora te gustar\xEDa venir${que ? ` a ver ${que}` : ""}?${horario ? ` Puedo recibirte ${horario}.` : ""}`;
  };
  const apartar = (id) => {
    const x = libres.find((l2) => l2.id === id);
    if (!x) return pedirCita();
    reserva = { id: x.id, texto: x.texto };
    Object.assign(lead, { cita: x.texto, citaId: x.id, citaConfirmada: true });
    calentar("caliente");
    ir2("nombre");
    return `Listo, qued\xF3 ${x.texto}. \xBFA nombre de qui\xE9n?`;
  };
  const anotarCita = (cuando) => {
    const a2 = porId(c.autoId);
    lead.cita = cuando.trim().slice(0, 120);
    lead.quiereAsesor = true;
    calentar("caliente");
    ir2("asesor");
    return variar("cita-ok", [`Perfecto, ah\xED te espero${a2 ? ` para que veas la ${nombreAuto(a2)}` : ""}. Te confirmo el horario en un ratito.`, "Va, lo aparto y te confirmo en un momento."]);
  };
  function pasarAsesor(intro = "") {
    lead.quiereAsesor = true;
    calentar("caliente");
    ir2("asesor");
    const llamar = /\b(llam|marc|marqu|telefono|tel\b)/.test(t);
    return `${intro ? `${intro}
` : ""}${msg.enHorario === false ? `Va, en cuanto me desocupe te ${llamar ? "marco" : "escribo"}${horario ? ` (${horario})` : ""}.` : `Claro, dame unos minutos y te ${llamar ? "marco \u{1F4DE}" : "escribo"}.`}`;
  }
  const preguntarModelo = () => {
    ir2("menu", ["cita", "asesor"]);
    return variar("modelo", ["\xBFQu\xE9 modelo traes en mente?", "\xBFAndas buscando sed\xE1n o camioneta? Tengo City, Civic, HR-V, BR-V, CR-V y m\xE1s.", "\xBFCu\xE1l te late m\xE1s? As\xED te paso precio y te armo la corrida."]);
  };
  const pedirCorrida = () => {
    calentar("tibio");
    ir2("corrida");
    const del = c.modelo ? ` ${delModelo(c.modelo)}` : "";
    return variar("corrida", [`Claro, te hago una corrida${del}. \xBFComo cu\xE1nto tienes pensado dar de enganche?`, `Va, te la armo${del}. \xBFCon cu\xE1nto de enganche te gustar\xEDa arrancar, m\xE1s o menos?`, `Con gusto te cotizo${del}. \xBFTraes algo pensado para el enganche o lo vemos con lo m\xEDnimo?`]);
  };
  const conEnganche = (e) => {
    lead.formaPago = "credito";
    if (e?.monto) lead.enganche = e.monto;
    if (e?.pct) lead.enganchePct = e.pct;
    return pedirCita(e ? `Va, con ${e.texto} te armo la corrida.` : "Va, te la armo con 20, 30, 40 y 50% de enganche para que veas cu\xE1l te acomoda.");
  };
  const citaPara = (txt) => {
    const s = sinAcentos(txt);
    const hora = horaDicha(s);
    const dia = /\bhoy\b/.test(s) ? "hoy" : /\bmanana\b/.test(s) && !/\b(en|por|de) la manana\b/.test(s) ? "manana" : ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"].find((d) => new RegExp(`\\b${d}\\b`).test(s));
    const franja = /\btarde\b/.test(s) ? "tarde" : /\b(en|por) la manana\b|\btemprano\b|\bmatutin/.test(s) ? "manana" : null;
    let candidatos = [];
    if (!dia && franja) {
      const ofrecidos = (c.opciones ?? []).filter((o) => o.startsWith("slot:")).map((o) => libres.find((l2) => l2.id === o.slice(5))).filter(Boolean);
      const dias = new Set(ofrecidos.map(diaDe));
      candidatos = libres.filter((x) => dias.has(diaDe(x)));
    } else if (dia) {
      candidatos = libres.filter((x) => {
        const tx = sinAcentos(x.texto);
        return dia === "hoy" ? tx.startsWith("hoy") : dia === "manana" ? tx.startsWith("manana") : tx.includes(dia);
      });
      const primerDia = candidatos[0] && diaDe(candidatos[0]);
      candidatos = candidatos.filter((x) => diaDe(x) === primerDia);
    } else if (hora !== null) {
      candidatos = (c.opciones ?? []).filter((o) => o.startsWith("slot:")).map((o) => libres.find((l2) => l2.id === o.slice(5))).filter(Boolean);
    }
    if (franja) {
      const enFranja = candidatos.filter((x) => franja === "tarde" ? minDe(x) >= 14 * 60 : minDe(x) < 12 * 60);
      if (enFranja.length) candidatos = enFranja;
      else if (candidatos.length) return pedirCita(franja === "tarde" ? "En la tarde ya no me queda espacio ese d\xEDa." : "En la ma\xF1ana ya no me queda espacio ese d\xEDa.");
    }
    if (!libres.length || !dia && !candidatos.length) return anotarCita(txt);
    if (dia && !candidatos.length) return pedirCita(dia === "hoy" ? "Hoy ya no me queda espacio." : "Ese d\xEDa ya lo tengo lleno.");
    const exacta = hora !== null ? candidatos.find((x) => minDe(x) === hora) : null;
    if (exacta) return apartar(exacta.id);
    const ops = (hora !== null ? [...candidatos].sort((a2, b) => Math.abs(minDe(a2) - hora) - Math.abs(minDe(b) - hora)) : repartir(candidatos)).slice(0, 3).sort((a2, b) => a2.id.localeCompare(b.id));
    calentar("caliente");
    ir2("cita", [...ops.map((x) => `slot:${x.id}`), "otra-hora"]);
    const diaTxt = diaDe(ops[0]);
    const horas = ops.map((x) => x.texto.slice(diaTxt.length).trim());
    if (ops.length === 1) return `${hora !== null ? `A esa hora ya lo tengo ocupado, pero ${diaTxt}` : mayus(diaTxt)} tengo ${horas[0]}. \xBFTe lo aparto?`;
    return `${hora !== null ? `A esa hora ya lo tengo ocupado, pero ${diaTxt}` : mayus(diaTxt)} tengo espacio ${yO(horas)}. \xBFCu\xE1l te acomoda?`;
  };
  const accion = (a2) => {
    if (a2.startsWith("slot:")) return apartar(a2.slice(5));
    if (a2 === "otra-hora") {
      ir2("cita");
      return "Sale, \xBFqu\xE9 d\xEDa y a qu\xE9 hora te acomoda? (por ejemplo \xABs\xE1bado 11 am\xBB)";
    }
    if (a2.startsWith("auto:")) {
      const auto = porId(a2.slice(5));
      if (!auto) return lista(autos, null, "Ese auto ya no est\xE1 disponible \u{1F615}. Estos s\xED:");
      const pendiente = c.pendiente;
      c.pendiente = null;
      return pendiente === "credito" ? pedirEnganche(auto) : { texto: ficha(auto), foto: auto.foto };
    }
    switch (a2) {
      case "lista":
        return lista();
      case "credito": {
        const auto = porId(c.autoId);
        return auto ? pedirEnganche(auto) : lista(autos, "credito");
      }
      case "cotizar": {
        const auto = porId(c.autoId);
        return auto ? pedirEnganche(auto) : lista(autos, "credito");
      }
      case "cita":
        return pedirCita();
      case "asesor":
        return pasarAsesor();
      default:
        return menu();
    }
  };
  const la2 = (a2) => a2 ? `${femenino(a2.modelo) ? "la" : "el"} ${a2.modelo || nombreAuto(a2)}` : "";
  const dela = (a2) => la2(a2).replace(/^el /, "del ").replace(/^la /, "de la ");
  const minimo = (a2) => Math.round(a2.precio * v.engancheMinimo / 100);
  const plazoMax = Math.max(...v.plazos);
  const confirmo = (tema) => {
    lead.duda = texto.trim().slice(0, 160);
    return tema;
  };
  const siguePaso = (a2) => {
    if (!a2) {
      ir2("menu", OPCIONES_MENU);
      return autos.length ? "\xBFQu\xE9 modelo te interesa? Te paso precio, fotos y la corrida." : "\xBFQu\xE9 modelo traes en mente?";
    }
    ir2("auto", ["cotizar", "cita", "lista", "asesor"]);
    return variar("sigue", ["\xBFLa quieres a cr\xE9dito o de contado?", "\xBFTe armo la corrida o prefieres venir a manejarla?"]);
  };
  function siguePlatica({ actual: a2, dice: d }) {
    const afirma = /^(si+|simon|sale|va|vale|claro|ok|okey|okay|dale|andale|perfecto|me parece( bien)?|de acuerdo|esta bien|por favor|porfa|si por favor|si porfa|si claro|claro que si|si me interesa|me interesa|orale|si va|va que va)$/.test(limpio);
    if (c.paso === "toma" && !d.asesor && (/\b(19|20)\d{2}\b|\bkm\b|kilometr|\bmillas\b/.test(t) || texto.trim().split(/\s+/).length >= 2 && !d.precio && !d.credito && !d.cita && !d.contado)) {
      lead.autoAToma = texto.trim().slice(0, 120);
      lead.duda = `Valuar auto a cuenta: ${lead.autoAToma}`;
      calentar("caliente");
      const sig = siguePaso(a2);
      return { motivo: "toma", texto: `Perfecto, con eso te lo val\xFAo y hoy mismo te digo en cu\xE1nto te lo tomo \u{1F44C} ${a2 ? `Mientras, ${dela(a2)}: ${sig.charAt(0).toLowerCase()}${sig.slice(1)}` : sig}` };
    }
    if (c.paso === "enganche" && a2?.precio > 0 && (tieneAlguna(t, NO_SABE) || afirma)) return { motivo: "cotizacion", texto: `Te la armo con el m\xEDnimo y de ah\xED vemos \u{1F44C}
${cotizar(a2, minimo(a2))}` };
    const p = plazoDicho(t, c.paso === "cotizado");
    if (p && a2?.precio > 0 && !(c.paso === "cotizado" && c.enganche > 0)) {
      const eng = c.enganche > 0 ? c.enganche : minimo(a2);
      const m = mensualidad(a2.precio - eng, v.tasaAnual, p);
      Object.assign(lead, { formaPago: "credito", plazo: p, mensualidad: Math.round(m) });
      calentar("caliente");
      ir2("enganche");
      return { motivo: "plazo", texto: `A ${p} meses, con el ${v.engancheMinimo}% de enganche (${pesos(eng)}), ${la2(a2)} te queda en *~${pesos(m)}* al mes.* \xBFCon cu\xE1nto de enganche te gustar\xEDa arrancar? Si das m\xE1s, baja la mensualidad.

_*Estimado con tasa referencial de ${v.tasaAnual}% anual; sujeto a aprobaci\xF3n._` };
    }
    const mens = /(\d[\d,.]*)\s*(mil|k)?\s*(pesos\s*)?(al mes|mensual\w*|de mensualidad|por mes|cada mes)/.exec(t) || (c.paso === "presupuesto" && montoExplicito(texto) ? /(\d[\d,.]*)\s*(mil|k)?/.exec(t) : null);
    if (mens && autos.length && !/enganche/.test(t)) {
      const objetivo = Number(mens[1].replace(/[,.]/g, "")) * (mens[2] ? 1e3 : 1);
      if (objetivo >= 1500 && objetivo <= 2e5) {
        calentar("caliente");
        lead.formaPago = "credito";
        lead.mensualidadDeseada = objetivo;
        if (a2?.precio > 0) {
          const necesita = Math.max(minimo(a2), Math.round(a2.precio - financiable(objetivo, v.tasaAnual, plazoMax)));
          if (necesita <= a2.precio * 0.5) {
            ir2("enganche");
            return { motivo: "presupuesto", texto: `Para que ${la2(a2)} te quede en ~${pesos(objetivo)} al mes a ${plazoMax} meses, ocupar\xEDas unos *${pesos(Math.ceil(necesita / 1e3) * 1e3)}* de enganche.* \xBFC\xF3mo lo ves? Si quieres te la cotizo con otro enganche.

_*Estimado con tasa referencial de ${v.tasaAnual}% anual; sujeto a aprobaci\xF3n._` };
          }
        }
        const alcanzan = autos.filter((x) => x.precio > 0 && mensualidad(x.precio - minimo(x), v.tasaAnual, plazoMax) <= objetivo * 1.03).sort((x, y2) => y2.precio - x.precio);
        if (alcanzan.length) return { motivo: "presupuesto", texto: lista(alcanzan, null, `${a2?.precio > 0 ? `Para ${la2(a2)} con esa mensualidad ocupar\xEDas mucho enganche. ` : ""}Con ~${pesos(objetivo)} al mes (${v.engancheMinimo}% de enganche a ${plazoMax} meses) te alcanza para:`) };
        const barato = autos.filter((x) => x.precio > 0).sort((x, y2) => x.precio - y2.precio)[0];
        if (barato) {
          elegirAuto(barato);
          ir2("enganche");
          return { motivo: "presupuesto", texto: `Con ${pesos(objetivo)} al mes lo m\xE1s cercano es ${la2(barato)}: con m\xE1s enganche llegamos. \xBFCu\xE1nto podr\xEDas dar de enganche?` };
        }
      }
    }
    if (afirma) {
      if (c.paso === "auto" && a2) return { motivo: "credito", texto: pedirEnganche(a2) };
      if (c.paso === "cotizado") return { motivo: "cita", texto: pedirCita() };
      if (c.paso === "corrida") return { motivo: "corrida", texto: conEnganche(null) };
      if (c.paso === "cita") {
        const unico = (c.opciones ?? []).filter((o) => o.startsWith("slot:"));
        if (unico.length === 1 && libres.some((l2) => l2.id === unico[0].slice(5))) return { motivo: "cita-anotada", texto: apartar(unico[0].slice(5)) };
        return { motivo: "cita", texto: pedirCita("\xA1Va!") };
      }
      if ((c.paso === "menu" || c.paso === "lista") && autos.length) return { motivo: "lista", texto: lista() };
      if (c.paso === "asesor") return { motivo: "acuse", texto: variar("acuse", ["\u{1F44D}", "Va, aqu\xED ando."]) };
    }
    return null;
  }
  function experto({ actual: a2, mencionados: ms2, modelo: mod }) {
    const r = (motivo2, texto2, foto) => ({ motivo: motivo2, texto: texto2, foto });
    if (/\b(quien (eres|habla|me escribe|es)|con quien (hablo|tengo el gusto)|de parte de quien|de donde (me escribes|eres|hablas)|como tienes mi numero)\b/.test(t)) {
      const sigue = c.paso === "cita" ? pedirCita() : siguePaso(a2);
      return r("quien", `Soy tu asesor comercial de ${cfg.agencia || cfg.marca || "Honda"}. ${a2 ? `Platicamos de ${la2(a2)} hace unos d\xEDas. ` : "Con gusto te ayudo con tu b\xFAsqueda. "}${sigue}`);
    }
    if (/^(no,? gracias|no gracias,? \w+|no me interesa por ahora|ya no gracias|no por el momento|no por ahora gracias)$/.test(limpio)) {
      lead.calor = "frio";
      ir2("asesor");
      return r("no-gracias", variar("no-gracias", ["Va, sin problema \u{1F642} Si m\xE1s adelante quieres verla o manejarla, aqu\xED estoy.", "Sale, gracias por avisarme. Cuando gustes, aqu\xED ando \u{1F64C}"]));
    }
    if (/\b(te marco|te llamo|puedo (llamarte|marcarte)|te puedo (llamar|marcar)|me (das|pasas) (tu )?(numero|telefono|cel\w*))\b/.test(t)) {
      lead.duda = "Quiere hablar por tel\xE9fono";
      return r("llamada", "\xA1Claro! M\xE1rcame a este mismo n\xFAmero cuando gustes \u{1F4DE} Si no te contesto es que estoy con un cliente y te regreso la llamada.");
    }
    if (/\b(a cuenta|toma de (mi )?(auto|carro|coche)|me (lo|la) (reciben|toman|aceptan|recibes|tomas)|(recibe[ns]?|toman?|aceptan?) (mi |un |tu )?(autos?|carros?|coches?|camionetas?|seminuevos?)|(dar|dejar) (mi|el) (auto|carro|coche|camioneta)|cambiar mi (auto|carro|coche|camioneta)|tengo (un|mi) (auto|carro|coche|camioneta) para|con adeudo)\b/.test(t)) {
      calentar("tibio");
      ir2("toma");
      const adeudo = /\b(adeudo|debo|deuda|lo estoy pagando|la estoy pagando|financiad[oa]|todavia (lo|la) pago)\b/.test(t);
      return r("toma", `\xA1Claro que s\xED! Recibo tu auto a cuenta \u{1F64C} ${adeudo ? "Aunque tenga adeudo: lo liquidamos con la financiera y lo que sobre se va a tu enganche. " : ""}P\xE1same marca, modelo, a\xF1o y kilometraje (y si puedes unas fotos) y te digo en cu\xE1nto te lo tomo.`);
    }
    if (/\b(requisitos|que (necesito|piden|ocupo|me piden|documentos)|papeles|documentacion|documentos)\b/.test(t)) {
      lead.formaPago = "credito";
      calentar("tibio");
      const base = "Para el cr\xE9dito normalmente te pido: INE vigente, comprobante de domicilio reciente y comprobantes de ingresos (recibos de n\xF3mina o estados de cuenta de los \xFAltimos 3 meses). Con eso lo metemos a revisi\xF3n y en 1 o 2 d\xEDas te tengo respuesta.";
      if (a2?.precio > 0) {
        elegirAuto(a2);
        ir2("enganche");
        return r("requisitos", `${base}

\xBFTe armo la corrida ${dela(a2)}? \xBFCon cu\xE1nto de enganche te gustar\xEDa arrancar?`);
      }
      return r("requisitos", `${base}

${siguePaso(null)}`);
    }
    if (/\b(buro|mal historial|historial (crediticio )?malo|me rechazaron|sin historial|no tengo historial|no tengo como comprobar|no compruebo|sin comprobar ingresos)\b/.test(t)) {
      lead.formaPago = "credito";
      lead.duda = texto.trim().slice(0, 160);
      calentar("tibio");
      if (a2) {
        elegirAuto(a2);
        ir2("enganche");
      } else ir2("corrida");
      return r("buro", `S\xED se puede revisar \u{1F642} Cada caso lo ve la financiera y con un buen enganche hay m\xE1s chance de que salga. ${a2 ? `Para ${la2(a2)}, \xBFcomo cu\xE1nto podr\xEDas dar de enganche?` : "\xBFQu\xE9 auto te interesa y como cu\xE1nto podr\xEDas dar de enganche?"}`);
    }
    if (/\b(sin enganche|enganche minimo|minimo de enganche|lo minimo|cuanto (es|seria|piden|necesito) (de|del|el|para el) enganche|de cuanto es el enganche|cuanto de enganche)\b/.test(t)) {
      lead.formaPago = "credito";
      calentar("tibio");
      const sin = /sin enganche/.test(t) ? "Sin enganche no se puede, pero el" : "El";
      if (a2?.precio > 0) {
        elegirAuto(a2);
        ir2("enganche");
        return r("enganche", `${sin} enganche m\xEDnimo es de ${v.engancheMinimo}%: para ${la2(a2)} son *${pesos(minimo(a2))}*. \xBFCon cu\xE1nto te gustar\xEDa arrancar? Si quieres te la armo con el m\xEDnimo.`);
      }
      ir2("menu", OPCIONES_MENU);
      return r("enganche", `${sin} enganche m\xEDnimo es de ${v.engancheMinimo}% del precio. \xBFQu\xE9 auto te interesa? Te digo cu\xE1nto ser\xEDa.`);
    }
    if (/\b(tarjeta( de credito)?|meses sin intereses|msi)\b/.test(t)) return r("pago", confirmo(`S\xED manejo varias formas de pago \u{1F642} Con tarjeta te confirmo si aplica comisi\xF3n o meses, depende del banco. ${siguePaso(a2)}`));
    if (/\b(incluye|con|el|del|cuanto (es|sale|cuesta) el|y el) seguro\b|\bseguro (de auto|incluido|va incluido|esta incluido)\b/.test(t)) return r("seguro", `El seguro se cotiza aparte seg\xFAn tu perfil y c\xF3digo postal; en la cotizaci\xF3n formal te lo incluyo para que veas el total. ${siguePaso(a2)}`);
    if (/\b(donde (estan|se ubican|queda|quedan|los encuentro|te encuentro|es)|ubicacion|direccion|como llego|en que parte|mandame la ubicacion|pasame la ubicacion)\b/.test(t)) {
      if (cfg.direccion) return r("ubicacion", `Estoy en ${cfg.direccion}${cfg.mapa ? `
\u{1F4CD} ${cfg.mapa}` : ""}

${pedirCita()}`);
      lead.duda = "Pidi\xF3 la ubicaci\xF3n (ponla en Sof\xEDa Web \u2192 \u2699 para que la mande sola)";
      return r("ubicacion", `Te mando la ubicaci\xF3n en un momento \u{1F4CD} ${pedirCita()}`);
    }
    if (/\b(a que hora (abren|cierran|estan|trabajan)|horarios?|que dias (abren|trabajan|estan)|abren (el|los|hoy|manana|en)|estan abiertos|trabajan (el|los|en) (domingo|sabado|fin)|cierran)\b/.test(t)) {
      const nombresDia = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
      const pide = nombresDia.findIndex((dd) => new RegExp(`\\b${dd}s?\\b`).test(t));
      const cerrado = pide >= 0 && cfg.horario?.dias && !cfg.horario.dias.includes(pide);
      const hor = horario ? `Te atiendo ${horario}.` : "";
      return r("horario", `${cerrado ? `El ${DIAS_LARGOS[pide]} no abrimos \u{1F64F} ` : ""}${hor} ${pedirCita()}`.trim());
    }
    if (/\bgarantia\b/.test(t)) return r("garantia", confirmo(`Todos mis Honda nuevos traen la garant\xEDa de f\xE1brica de Honda \u{1F44C} El detalle exacto de a\xF1os y kil\xF3metros${a2 ? ` ${dela(a2)}` : ""} te lo confirmo ahorita. ${siguePaso(a2)}`));
    if (/\b(entrega inmediata|cuanto tard\w*|tiempo de entrega|cuando me (lo|la) entreg\w*|en cuanto tiempo|la tienen en piso|lo tienen en piso|hay existencia|tienen existencia)\b/.test(t)) {
      return r("entrega", confirmo(`Si la unidad est\xE1 en piso, en cuanto queda aprobado el cr\xE9dito (o el pago de contado) te la entrego en pocos d\xEDas; si hay que pedirla te confirmo la fecha exacta. ${a2 ? `${mayus(dela(a2))} te confirmo existencia en un momento. ` : ""}${siguePaso(a2)}`));
    }
    if (/\b(promo\w*|descuentos?|ofertas?|bonos?|rebajas?)\b/.test(t)) {
      const con = autos.filter((x) => x.promo || /\b(promo|bono|descuento|tasa)\w*/i.test(sinAcentos(x.descripcion ?? "")));
      if (con.length) {
        ir2("lista", con.slice(0, MAX_LISTA).map((x) => `auto:${x.id}`));
        return r("promo", `Esto es lo que tengo en promoci\xF3n:
${enumerar(con.slice(0, MAX_LISTA).map((x) => `*${nombreAuto(x)}*: ${x.promo || x.descripcion}`))}

\xBFCu\xE1l te late? Te paso los n\xFAmeros.`);
      }
      return r("promo", confirmo(`Las promos cambian seg\xFAn el modelo y la forma de pago. ${a2 ? `${mayus(dela(a2))} te confirmo la vigente ahorita. ${siguePaso(a2)}` : "Dime cu\xE1l te interesa y te digo qu\xE9 te aplica hoy \u{1F64C}"}`));
    }
    if (ms2.length >= 2 && /\b(diferencia|diferencias|compar\w*|cual es mejor|cual me conviene|cual recomiendas|vs|versus)\b/.test(t)) {
      const dos = ms2.slice(0, 3);
      ir2("lista", dos.map((x) => `auto:${x.id}`));
      calentar("tibio");
      return r("comparar", `${dos.map((x) => `\u2022 *${nombreAuto(x)}*: ${x.precio > 0 ? pesos(x.precio) : "precio por confirmar"}${capacidad(x) > 5 ? ` \xB7 ${capacidad(x)} pasajeros` : ""}${x.descripcion ? ` \u2014 ${x.descripcion.split(/(?<=\.)\s/)[0]}` : ""}`).join("\n")}

\xBFPara qu\xE9 la usar\xEDas m\xE1s, ciudad, carretera o familia? As\xED te digo cu\xE1l te conviene.`);
    }
    if (autos.length && !ms2.length && /\b(uber|didi|plataforma|taxi|indriver|cabify|para trabajar)\b/.test(t)) {
      const barato = autos.filter((x) => x.precio > 0).sort((x, y2) => x.precio - y2.precio)[0];
      if (barato) {
        const f = ficha(barato);
        return r("recomienda", `Para plataforma la que m\xE1s me piden es ${la2(barato)}: rendidora, c\xF3moda y la m\xE1s accesible.

${f}`, barato.foto);
      }
    }
    const TEMAS = [
      [/\b(colou?res?|blanc[oa]|negr[oa]|gris|roj[oa]|azul|plata|arena)\b/, "los colores que tengo en piso"],
      [/\b(hibrid\w*|electric\w*|e ?hev)\b/, "si la tengo en versi\xF3n h\xEDbrida y su precio"],
      [/\b(rendimiento|rinde|consumo|gasolina|litro|km por litro)\b/, "el rendimiento exacto"],
      [/\b(version\w*|equipad\w*|equipamiento|touring|prime|sport|i-?style|uniq|tope de gama|la mas completa)\b/, "las versiones y su equipamiento"],
      [/\b(motor|caballos|hp|turbo|potencia|traccion|awd|4x4)\b/, "los datos del motor"],
      [/\b(cajuela|maletero|medidas|tamano|espacio)\b/, "las medidas exactas"],
      [/\b(piel|pantalla|carplay|android auto|quemacocos|camara|sensores|sensing|bolsas de aire)\b/, "ese equipamiento"],
      [/\b(automatic[oa]|estandar|manual|cvt|transmision)\b/, "la transmisi\xF3n"]
    ];
    const tema = TEMAS.find(([re2]) => re2.test(t));
    if (tema && (a2 || mod)) {
      const objetivo = a2 ?? null;
      if (objetivo) {
        const desc = sinAcentos(`${objetivo.descripcion ?? ""} ${objetivo.transmision ?? ""} ${(objetivo.palabras ?? []).join(" ")}`);
        const sabe = tema[0].test(desc);
        const primeraVez = c.autoId !== objetivo.id || !c.paso || !["auto", "cotizado", "enganche"].includes(c.paso);
        const enchufe = /\b(enchufable|enchufar|se enchufa|cargador|plug)\b/.test(t) ? " Y no se enchufa: los h\xEDbridos Honda se cargan solos mientras manejas \u{1F50B}" : "";
        const precio = tieneAlguna(t, DICE.precio) && objetivo.precio > 0 ? ` ${mayus(la2(objetivo))} est\xE1 en *${pesos(objetivo.precio)}* de contado.` : "";
        const respuesta = (sabe ? `S\xED \u{1F44C} ${objetivo.transmision && /transmision|automatic|estandar|manual|cvt/.test(t) ? `${la2(objetivo)} es ${objetivo.transmision}.` : objetivo.descripcion}` : confirmo(`Buena pregunta \u{1F44C} ${mayus(dela(objetivo))} te confirmo ${tema[1]} en un momento.`)) + precio + enchufe;
        if (primeraVez) {
          const f = ficha(objetivo);
          return r("dato", `${respuesta} Mientras, te paso la info:

${f}`, objetivo.foto);
        }
        return r("dato", `${respuesta} ${siguePaso(objetivo)}`);
      }
    }
    if (mod && autos.length && !ms2.length) {
      const sedan = ["City", "Civic", "Accord"].includes(mod);
      const parecidos = autos.filter((x) => ["City", "Civic", "Accord"].includes(x.modelo) === sedan).sort((x, y2) => x.precio - y2.precio);
      lead.duda = `Pregunta por ${mod} (no est\xE1 en inventario)`;
      return r("sin-modelo", parecidos.length ? lista(parecidos, null, `${femenino(mod) ? "La" : "El"} ${mod} ahorita no ${femenino(mod) ? "la" : "lo"} tengo en piso; te checo disponibilidad. Lo m\xE1s parecido que tengo:`) : `${femenino(mod) ? "La" : "El"} ${mod} ahorita no ${femenino(mod) ? "la" : "lo"} tengo en piso; te checo disponibilidad y te aviso. ${siguePaso(null)}`);
    }
    if (/\b(llevar\w* a (mi )?(casa|trabajo|oficina)|a domicilio|me (la|lo) (traen|llevan|puedes traer|pueden traer))\b/.test(t)) return r("domicilio", confirmo(`D\xE9jame checar si te la puedo llevar \u{1F64C} Si no, te recibo aqu\xED en la agencia a la hora que te acomode. ${pedirCita()}`));
    if (/\b(muy car[oa]|esta car[oa]|caris\w*|se me hace (mucho|car[oa])|no me alcanza|fuera de mi presupuesto|esta pesad\w*|muy alto|mucho dinero)\b/.test(t)) {
      calentar("tibio");
      ir2("presupuesto");
      const m = a2?.precio > 0 ? mensualidad(a2.precio - minimo(a2), v.tasaAnual, plazoMax) : 0;
      const alt = a2 ? autos.filter((x) => x.precio > 0 && x.precio < a2.precio).sort((x, y2) => y2.precio - x.precio).slice(0, 2) : [];
      return r("objecion-precio", `Te entiendo. Se puede acomodar: a m\xE1s plazo baja la mensualidad${m ? ` (a ${plazoMax} meses queda desde ~${pesos(m)})` : ""}${alt.length ? `, o te ense\xF1o ${yO(alt.map((x) => `${la2(x)} (${pesos(x.precio)})`))}` : ""}. \xBFQu\xE9 mensualidad te quedar\xEDa c\xF3moda?`);
    }
    if (/\b(lo voy a pensar|lo pienso|dejame (pensarlo|verlo|checarlo|platicarlo)|lo platico|lo consulto|lo voy a platicar|luego te (escribo|aviso|digo|marco)|despues te (escribo|aviso)|te aviso|ahorita no|por ahora no|todavia no)\b/.test(t)) {
      calentar("tibio");
      ir2("corrida");
      return r("objecion-pensar", variar("pensar", ["Claro, sin presi\xF3n \u{1F642} Si quieres te mando la corrida por escrito para que lo platiques con calma. \xBFTe la armo?", "Va, t\xF3mate tu tiempo \u{1F642} \xBFTe ayudo con algo para decidir? Si quieres te armo la corrida para que la tengas a la mano."]));
    }
    if (/\b(rav ?4?|toyota|mazda|cx ?5|cx ?30|cx ?50|cx ?90|nissan|kia|hyundai|chevrolet|chevy|volkswagen|vw|tiguan|taos|tucson|sportage|x ?trail|kicks|chirey|tiggo|byd|jetta|sentra|versa|corolla|camry|yaris|mg|seltos|creta|sienna|highlander|prius|forester|subaru|jeep|compass|ford|escape|bronco|territory|jac|geely|omoda|jaecoo)\b/.test(t)) {
      calentar("tibio");
      const tipo = /\b(sienna|odyssey|minivan|van)\b/.test(t) ? "van" : /\b(jetta|sentra|versa|corolla|camry|yaris|mazda ?3|mazda ?2|prius|sedan|aveo|virtus|elantra|accent|rio|k3|forte)\b/.test(t) ? "sedan" : "suv";
      const DE = { van: ["Odyssey"], sedan: ["City", "Civic", "Accord"], suv: ["CR-V", "HR-V", "BR-V", "Pilot"] };
      const quiereHibrida = /\b(hibrid\w*|hev|enchufable|electric\w*)\b/.test(t);
      const igual = autos.filter((x) => DE[tipo].some((m) => compacto(x.modelo) === compacto(m))).sort((x, y2) => Number(quiereHibrida && /hibrid|hev/i.test(sinAcentos(`${y2.version} ${y2.descripcion}`))) - Number(quiereHibrida && /hibrid|hev/i.test(sinAcentos(`${x.version} ${x.descripcion}`))) || DE[tipo].indexOf(x.modelo) - DE[tipo].indexOf(y2.modelo));
      if (!a2 && igual[0]) {
        const h2 = igual[0];
        elegirAuto(h2);
        ir2("auto");
        if (quiereHibrida) lead.duda = `Busca h\xEDbrida (compara con otra marca): ${texto.trim().slice(0, 120)}`;
        const intro = quiereHibrida ? `Si buscas h\xEDbrida, te recomiendo ${la2(h2)}: ${/hibrid|hev/i.test(sinAcentos(`${h2.version} ${h2.descripcion}`)) ? "la tengo en h\xEDbrida \u{1F50B}" : "te confirmo ahorita la versi\xF3n h\xEDbrida \u{1F50B}"}, y no tienes que enchufarla, se carga sola.` : `Est\xE1 bien comparar \u{1F44C} En Honda lo equivalente es ${la2(h2)}, y te va a gustar.`;
        return r("competencia", `${intro}

${ficha(h2)}`, h2.foto);
      }
      return r("competencia", `Est\xE1 bien comparar \u{1F44C} ${a2 ? `Si quieres te armo la corrida ${dela(a2)} para que compares n\xFAmeros lado a lado, y la manejas sin compromiso. ${siguePaso(a2)}` : "\xBFQu\xE9 Honda te gustar\xEDa comparar? Te paso precio, fotos y corrida."}`);
    }
    return null;
  }
  function reglaDeMario() {
    const regla = (cfg.reglas ?? []).find((rg) => (rg.palabras ?? []).some((p) => contienePalabra(texto, p)));
    return regla ? { motivo: "regla", texto: rellenar(regla.respuesta, vars) } : null;
  }
  function financiable(pago, tasaAnual, meses) {
    const i = tasaAnual / 100 / 12;
    return i === 0 ? pago * meses : pago * (1 - (1 + i) ** -meses) / i;
  }
  try {
    const primero = Boolean(msg.primero) && !c.paso;
    const mencionados = buscarAutos(texto, autos);
    const n = numeroElegido(texto);
    const dice = Object.fromEntries(Object.entries(DICE).map(([k, ps2]) => [k, tieneAlguna(t, ps2)]));
    if (mencionados.length === 1) elegirAuto(mencionados[0]);
    const modelo = !mencionados.length ? modeloMencionado(texto) : null;
    if (modelo) {
      c.modelo = modelo;
      lead.interes = `${cfg.marca || "Honda"} ${modelo}`;
    }
    const eng = !autos.length ? engancheDicho(texto) : null;
    const actual = mencionados.length === 1 ? mencionados[0] : porId(c.autoId);
    let x = null;
    const usar = (r) => {
      motivo = r.motivo;
      decir(r.texto, r.foto || void 0);
    };
    if (!limpio && !/\d/.test(texto) && c.paso && !primero) return quedar("emoji");
    const deVenta = mencionados.length || modelo || dice.cita || dice.credito || dice.contado || dice.lista || dice.precio || dice.asesor || /\b(autos?|carros?|coches?|camionetas?|vehiculos?|honda|seminuev\w*|promo\w*|cotiz\w*|disponib\w*|versi\w*|hibrid\w*|modelos?|interesa\w*|informes|busco|buscando|quiero|necesito|me gustaria|ofertas?|bonos?|precio\w*|a cuenta|ubicacion|direccion|donde (estan|quedan|se ubican)|horarios?|abren|cierran|financ\w*|enganche|mensualidad\w*|prueba)\b/.test(t);
    const deConfianza = /\b(novedad(es)?|me comentaste|me dijiste|quedaste|lo que te|lo del|lo de mi|como va|como vamos|ya me (lo|la)|te pido|sin falta|al pendiente|pendiente|vendiste|ya quedo|el tramite|la entrada|mi credito|valuador|valuacion|placas|gestor|te amo|mijo|mija|carnal|compadre|compa|bro|amor|mama|papa|tio|tia|primo|prima)\b/.test(t);
    const suelto = limpio.split(" ").length <= 2 && !/\?/.test(texto) && !dice.saludo;
    if (primero && !deVenta && limpio && (deConfianza || dice.gracias || suelto)) return quedar("personal");
    const nombreDicho = /\b(?:me llamo|mi nombre es)\s+([A-Za-zÁÉÍÓÚÑáéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)?)/i.exec(texto)?.[1] ?? (texto.trim().split(/\s+/).length <= 4 ? /^\s*(?:hola[,!]?\s+)?soy\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)\b/.exec(texto)?.[1] : void 0);
    if (nombreDicho && !/^(de|del|el|la|cliente|nuevo|nueva|yo|una|un)$/i.test(nombreDicho)) {
      lead.nombreCliente = nombreDicho.replace(/\b\w/g, (l2) => l2.toUpperCase()).slice(0, 60);
      c.nombre = lead.nombreCliente;
    }
    const soloNombre = nombreDicho && texto.replace(/\b(?:me llamo|mi nombre es|soy|hola|buen[oa]s?( dias| tardes| noches)?)\b/gi, "").replace(new RegExp(nombreDicho, "i"), "").replace(/[^\p{L}\d]/gu, "").length === 0;
    if (soloNombre && lead.nombreCliente && c.paso !== "nombre") {
      motivo = "nombre-dicho";
      decir(`Mucho gusto, ${primerNombre(lead.nombreCliente)} \u{1F64C} ${actual ? siguePaso(actual) : autos.length ? "\xBFQu\xE9 auto andas buscando? Te paso precio, fotos y la corrida." : "\xBFQu\xE9 modelo traes en mente?"}`);
      c.fallos = 0;
      c.autos = [...c.autos, now.toISOString()];
      c.ultimo = now.toISOString();
      return { respuestas: resp, conv: c, lead, motivo };
    }
    if (pideMenu) {
      motivo = "menu";
      decir(menu());
    } else if (x = siguePlatica({ actual, dice, mencionados, modelo })) usar(x);
    else if (c.paso === "nombre" && texto.trim().split(/\s+/).length <= 5 && !dice.asesor) {
      motivo = "nombre";
      lead.nombreCliente = texto.trim().replace(/^(soy|me llamo|a nombre de)\s+/i, "").slice(0, 60);
      lead.quiereAsesor = true;
      ir2("asesor");
      decir(`Gracias, ${primerNombre(lead.nombreCliente) || lead.nombreCliente}. Al llegar a la agencia pregunta por tu asesor y con gusto te recibimos.`);
    } else if (c.paso === "corrida" && !dice.asesor && !dice.cita && !dice.contado && !(modelo && !eng) && (eng || tieneAlguna(t, NO_SABE) || c.fallos >= 1)) {
      motivo = "corrida";
      decir(conEnganche(eng));
    } else if (n !== null && (n === -1 ? c.opciones?.some((o) => o.startsWith("slot:")) : c.opciones?.[n - 1]) && c.paso !== "enganche") {
      const elegida = n === -1 ? c.opciones.filter((o) => o.startsWith("slot:")).at(-1) : c.opciones[n - 1];
      motivo = elegida.split(":")[0];
      const r = accion(elegida);
      if (typeof r === "string") decir(r);
      else decir(r.texto, r.foto || void 0);
    } else if (c.paso === "cotizado" && c.enganche > 0 && porId(c.autoId)?.precio > 0 && plazoDicho(t, true)) {
      motivo = "plazo";
      const a2 = porId(c.autoId);
      const p = plazoDicho(t, true);
      const m = mensualidad(a2.precio - c.enganche, v.tasaAnual, p);
      Object.assign(lead, { formaPago: "credito", plazo: p, mensualidad: Math.round(m), enganche: c.enganche });
      calentar("caliente");
      ir2("cotizado", ["cita", "lista", "asesor"]);
      decir(`A ${p} meses te queda en *${pesos(m)}* al mes, con ${pesos(c.enganche)} de enganche. ${variar("plazo", ["\xBFCu\xE1ndo vienes a manejarla y lo dejamos amarrado?", "Si te late, te aparto una cita para cerrar n\xFAmeros. \xBFQu\xE9 d\xEDa puedes?"])}`);
    } else if ((c.paso === "enganche" || ["auto", "cotizado"].includes(c.paso) && montoExplicito(texto)) && !dice.asesor && porId(c.autoId)?.precio > 0 && leerEnganche(texto, porId(c.autoId).precio) !== null) {
      motivo = "cotizacion";
      decir(cotizar(porId(c.autoId), leerEnganche(texto, porId(c.autoId).precio)));
    } else if (["cita", "cotizado", "auto"].includes(c.paso) && !dice.asesor && !/\b(abren|cierran|horarios?|estan abiertos)\b/.test(t) && (pareceFecha(texto) || c.paso === "cita" && horaDicha(t) !== null)) {
      motivo = "cita-anotada";
      decir(citaPara(texto));
    } else if (dice.asesor) {
      motivo = "asesor";
      decir(pasarAsesor());
    } else if (x = reglaDeMario()) usar(x);
    else if (x = experto({ actual, dice, mencionados, modelo })) usar(x);
    else if (/\b(fotos?|fotitos?|imagen|imagenes)\b/.test(t)) {
      motivo = "fotos";
      const a2 = mencionados.length === 1 ? mencionados[0] : porId(c.autoId);
      if (a2?.foto) {
        elegirAuto(a2);
        calentar("tibio");
        decir(variar("fotos", [`Claro, mira \u{1F4F8} as\xED est\xE1 la ${nombreAuto(a2)}. \xBFTe gustar\xEDa verla en persona?`, `Va, aqu\xED te va la ${nombreAuto(a2)} \u{1F4F8} \xBFCu\xE1ndo te late venir a manejarla?`]), a2.foto);
      } else if (a2) decir(pasarAsesor("D\xE9jame tomarle unas fotos y te las mando."));
      else if (autos.length) decir(lista(mencionados.length > 1 ? mencionados : autos, null, "\xA1Claro! \xBFDe cu\xE1l te mando fotos?"));
      else decir(preguntarModelo());
    } else if (dice.cita) {
      motivo = "cita";
      decir(pareceFecha(texto) ? citaPara(texto) : pedirCita());
    } else if (dice.credito && autos.length) {
      motivo = "credito";
      const a2 = mencionados.length === 1 ? mencionados[0] : porId(c.autoId);
      if (a2?.precio > 0 && montoExplicito(texto) && leerEnganche(texto, a2.precio) !== null) {
        motivo = "cotizacion";
        decir(cotizar(a2, leerEnganche(texto, a2.precio)));
      } else decir(a2 ? pedirEnganche(a2) : lista(mencionados.length > 1 ? mencionados : autos, "credito"));
    } else if (dice.contado && autos.length) {
      motivo = "contado";
      decir(contado(mencionados.length === 1 ? mencionados[0] : porId(c.autoId)));
    } else if (personasDichas(t) >= 6 && autos.length && mencionados.length !== 1) {
      motivo = "lista";
      const p = personasDichas(t);
      const caben = autos.filter((a2) => capacidad(a2) >= p).sort((a2, b) => (a2.precio || 9e9) - (b.precio || 9e9));
      decir(caben.length ? lista(caben, null, `Para ${p} personas te recomiendo:`) : pasarAsesor(`Para ${p} personas d\xE9jame checar qu\xE9 opci\xF3n te queda mejor.`));
    } else if (autos.length && (/\b(mas barat\w*|mas economic\w*|menos car\w*|mas accesible|algo barato|economic\w*)\b/.test(t) || /\b(hasta|maximo|no mas de|presupuesto)\b/.test(t) && montoExplicito(texto))) {
      motivo = "lista";
      const tope = /\b(hasta|maximo|no mas de|presupuesto)\b/.test(t) && montoExplicito(texto) ? leerEnganche(texto, 0) : 0;
      const ref = tope >= 1e5 ? tope + 1 : porId(c.autoId)?.precio || Infinity;
      const porPrecio = autos.filter((a2) => a2.precio > 0).sort((a2, b) => a2.precio - b.precio);
      const bajo = porPrecio.filter((a2) => a2.precio < ref);
      decir(bajo.length ? lista(ref === Infinity ? bajo.slice(0, 3) : bajo, null, tope >= 1e5 ? "Con ese presupuesto te alcanza para:" : "Claro, lo m\xE1s accesible que tengo:") : lista(porPrecio.slice(0, 3), null, "Lo m\xE1s accesible que tengo es esto:"));
    } else if (c.paso === "lista" && dice.precio && !mencionados.length && !modelo) {
      motivo = "lista-precio";
      decir(variar("lista-precio", ["El precio viene junto a cada uno \u{1F446} \xBFCu\xE1l te late? Te mando fotos y te armo la corrida.", "Ah\xED arriba te puse los precios. \xBFCu\xE1l te interesa m\xE1s?"]));
    } else if (mencionados.length === 1) {
      motivo = "auto";
      const a2 = mencionados[0];
      const falta = MODELOS_HONDA.map(([k, m]) => m).find((m) => contienePalabra(compacto(texto), compacto(m)) && compacto(m) !== compacto(a2.modelo) && !autos.some((x2) => compacto(x2.modelo) === compacto(m)));
      const nota = falta ? `${femenino(falta) ? "La" : "El"} ${falta} ahorita no ${femenino(falta) ? "la" : "lo"} tengo en piso, te checo y te aviso. ` : "";
      if (falta) lead.duda = `Pregunta por ${falta} (no est\xE1 en inventario)`;
      const yaVista = conv.autoId === a2.id && ["auto", "cotizado", "enganche", "cita"].includes(conv.paso);
      if (yaVista) decir(`${nota}${mayus(siguePaso(a2))}`);
      else decir(`${nota}${ficha(a2)}`, a2.foto || void 0);
    } else if (mencionados.length > 1) {
      motivo = "lista";
      decir(lista(mencionados, null, "Tengo estas opciones:"));
    } else {
      const regla = (cfg.reglas ?? []).find((r) => (r.palabras ?? []).some((p) => contienePalabra(texto, p)));
      if (regla) {
        motivo = "regla";
        decir(rellenar(regla.respuesta, vars));
      } else if ((dice.lista || dice.precio) && autos.length) {
        motivo = "lista";
        const semi = tieneAlguna(t, ["seminuevo", "seminuevos", "usado", "usados"]);
        const nuevos = !semi && tieneAlguna(t, ["nuevo", "nuevos", "0 km"]);
        const filtro = semi ? autos.filter((a2) => a2.tipo === "seminuevo") : nuevos ? autos.filter((a2) => a2.tipo === "nuevo") : autos;
        if (semi && !filtro.length) {
          lead.duda = "Busca seminuevo";
          decir("Ahorita lo que tengo son puros nuevos \u{1F642} pero si buscas seminuevo dime qu\xE9 modelo y presupuesto traes y te consigo opciones.");
        } else decir(lista(filtro.length ? filtro : autos, null, filtro.length && (semi || nuevos) ? `Estos son los ${semi ? "seminuevos" : "nuevos"} disponibles:` : null));
      } else if (dice.lista || dice.precio || dice.credito || dice.contado || modelo) {
        if (dice.contado) {
          motivo = "cita";
          lead.formaPago = "contado";
          decir(pedirCita("Va, de contado tambi\xE9n te armo la corrida."));
        } else if (eng) {
          motivo = "corrida";
          decir(conEnganche(eng));
        } else if (dice.precio || dice.credito || modelo) {
          motivo = "corrida";
          decir(pedirCorrida());
        } else {
          motivo = "menu";
          decir(preguntarModelo());
        }
      } else if (primero || dice.saludo) {
        motivo = "menu";
        decir(autos.length ? menu() : preguntarModelo());
      } else if (dice.gracias) {
        motivo = "gracias";
        decir(variar("gracias", ["\xA1Con gusto! Aqu\xED ando para lo que ocupes \u{1F60A}", "A ti. Cualquier duda me escribes."]));
        c.opciones = OPCIONES_MENU;
        c.paso = "menu";
      } else if (c.paso === "enganche") {
        motivo = "no-entendi";
        c.fallos += 1;
        decir(c.fallos >= 2 ? pasarAsesor("No logr\xE9 entender el enganche \u{1F648}.") : "\xBFCu\xE1nto dar\xEDas de enganche? Escr\xEDbelo en pesos o porcentaje, por ejemplo \xAB20%\xBB o \xAB100 mil\xBB.");
      } else if (c.paso === "cita") {
        motivo = "no-entendi";
        c.fallos += 1;
        decir(c.fallos >= 2 ? seCalla() : variar("cita-otra", ["\xBFQu\xE9 d\xEDa y a qu\xE9 hora te queda mejor para venir?", "\xBFTe acomoda m\xE1s entre semana o el s\xE1bado? Dime el d\xEDa y la hora."]));
      } else if (c.paso === "corrida") {
        motivo = "no-entendi";
        c.fallos += 1;
        decir(variar("corrida-otra", ["\xBFM\xE1s o menos cu\xE1nto podr\xEDas dar de enganche? Aunque sea aproximado.", "Si no lo tienes claro, te la armo con lo m\xEDnimo y vemos opciones. \xBFVa?"]));
      } else if (!autos.length) {
        motivo = "no-entendi";
        c.fallos += 1;
        decir(c.fallos >= 2 ? seCalla() : variar("no-entendi", ["Perdona, \xBFme lo explicas tantito m\xE1s? \u{1F64F}", "Te leo, pero no me qued\xF3 claro. \xBFQu\xE9 andas buscando?"]));
      } else {
        motivo = "no-entendi";
        c.fallos += 1;
        decir(c.fallos >= 2 ? seCalla() : variar("no-entendi", ["Perdona, \xBFme lo explicas tantito m\xE1s? \u{1F64F} \xBFQu\xE9 auto andas buscando?", "Te leo, pero no me qued\xF3 claro. \xBFBuscas alg\xFAn modelo en especial o te paso lo que tengo?"]));
      }
    }
    if (motivo !== "no-entendi") c.fallos = 0;
    if (resp.length && /\b(de parte de|me recomend\w+|me paso tu (numero|contacto|cel))\b/.test(t) && !c.referido) {
      c.referido = true;
      lead.referido = texto.trim().slice(0, 120);
      resp[0] = { ...resp[0], texto: `\xA1Qu\xE9 gusto! Gracias por la confianza \u{1F64C}
${resp[0].texto}` };
    }
    if (primero && resp.length) resp[0] = { ...resp[0], texto: `${saludo()}
${resp[0].texto}` };
  } catch {
    resp.length = 0;
    motivo = "asesor";
    decir(pasarAsesor());
  }
  if (resp.length) c.autos = [...c.autos, now.toISOString()];
  c.ultimo = now.toISOString();
  return { respuestas: resp, conv: c, lead, motivo, ...reserva ? { reserva } : {} };
}
function cifras(texto) {
  const salida = [];
  const re2 = /(\$\s*)?(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:[.,]\d+)?)\s*(%|por\s*ciento|mil\b|k\b|millon(?:es)?\b|mdp\b)?/g;
  for (const m of sinAcentos(texto).matchAll(re2)) {
    const crudo = m[2];
    const conComas = /^\d{1,3}(,\d{3})+/.test(crudo);
    const n = Number(conComas ? crudo.replace(/,/g, "") : crudo.replace(",", "."));
    if (!Number.isFinite(n)) continue;
    const unidad = m[3] ?? "";
    if (/^(%|por)/.test(unidad)) salida.push(`${n}%`);
    else if (/^(millon|mdp)/.test(unidad)) salida.push(Math.round(n * 1e6));
    else if (/^(mil|k)/.test(unidad)) salida.push(Math.round(n * 1e3));
    else if (m[1] || conComas) salida.push(Math.round(n));
    else if (n >= 1e3 && !(Number.isInteger(n) && n >= 1990 && n <= 2040)) salida.push(Math.round(n));
  }
  return salida;
}
var ESQUEMA_IA = {
  type: "object",
  properties: {
    respuesta: { type: "string", description: "El mensaje de WhatsApp para el cliente" },
    pasar_a_asesor: { type: "boolean", description: "true cuando ya toca que el asesor lo atienda" },
    auto_id: { type: "string", description: "id del auto del inventario del que se habla, o vac\xEDo" },
    resumen: { type: "string", description: "Para el asesor: qui\xE9n es, qu\xE9 busca, c\xF3mo paga, qu\xE9 falta y qu\xE9 sigue (2-4 renglones)" },
    forma_pago: { type: "string", description: "contado, credito o vac\xEDo si no se sabe" },
    cita: { type: "string", description: "d\xEDa y hora que propuso el cliente para venir, o vac\xEDo" },
    reservar: { type: "string", description: "id EXACTO de la lista de horarios libres que el cliente ACEPT\xD3 en este mensaje, o vac\xEDo" },
    nombre: { type: "string", description: "nombre del cliente si ya lo dijo, o vac\xEDo" },
    modelo: { type: "string", description: "modelo que le interesa (ej. CR-V, Civic), o vac\xEDo" }
  },
  required: ["respuesta", "pasar_a_asesor", "auto_id", "resumen", "forma_pago", "cita", "reservar", "nombre", "modelo"],
  additionalProperties: false
};
function promptIA({ cfg = {}, inventario = [], historial = [], libres = [] }) {
  const marca = cfg.marca || "Honda";
  const agencia = cfg.agencia || marca;
  const autos = disponibles(inventario).map((a2) => ({
    id: a2.id,
    auto: nombreAuto(a2),
    precio_contado: a2.precio > 0 ? pesos(a2.precio) : "te lo confirmo en un momento",
    tipo: a2.tipo,
    km: a2.km || void 0,
    color: a2.color || void 0,
    transmision: a2.transmision || void 0,
    descripcion: a2.descripcion || void 0
  }));
  const corridas = String(cfg.corridas ?? "").trim().slice(0, 12e3);
  const reglas = (cfg.reglas ?? []).map((r) => `- Si preguntan por ${(r.palabras ?? []).join(", ")}: ${r.respuesta}`).join("\n");
  const ejemplos = [...cfg.estilo?.ejemplos ?? [], ...cfg.estilo?.deChats ?? []].slice(0, 40);
  const opciones = libres.slice(0, 30);
  const system = [
    `Eres asesor comercial de ${marca}${agencia !== marca ? ` (${agencia})` : ""} en Monterrey. Responde en primera persona con un tono profesional, atento y natural. No menciones nombres propios del asesor en tus respuestas. No uses el nombre Sof\xEDa ni te presentes espont\xE1neamente como secretaria o bot. No afirmes que hiciste algo que no hayas hecho. Si preguntan directamente si eres una IA, responde con honestidad que eres un asistente digital de ventas.`,
    `Tu meta: ayudar al cliente a elegir un auto, resolver sus dudas y facilitar una visita con cita. La cita no termina la conversaci\xF3n: despu\xE9s de confirmarla, sigue contestando con naturalidad, ofrece ayuda con preparaci\xF3n, documentos o dudas del veh\xEDculo y no repitas la invitaci\xF3n a cada mensaje.`,
    "",
    "C\xF3mo escribes:",
    "- Como una persona normal por WhatsApp: c\xE1lido, muy servicial, atento y con humor ligero cuando encaje. Corto (1 o 2 renglones), sencillo y amable. Sin listas ni men\xFAs.",
    "- Mant\xE9n siempre un trato respetuoso y profesional. No sexualices al cliente, no hagas insinuaciones ni comentarios sobre su cuerpo o atractivo. No confundas amabilidad con coqueteo.",
    "- Nada de frases de vendedor ni de call center: \xABcon gusto te ayudo\xBB, \xABexcelente elecci\xF3n\xBB, \xABpromoci\xF3n del mes\xBB, \xABlo siento\xBB, \xABno puedo\xBB, \xAB\xBFen qu\xE9 m\xE1s te ayudo?\xBB.",
    "- Una pregunta a la vez. No repitas lo que ya dijiste. Si te saludan, saluda.",
    "- Horas como se dicen: \xABma\xF1ana a las 10\xBB, \xABhoy a las 4\xBB.",
    ejemplos.length ? `- Usa estos mensajes como referencia de estilo, nunca repitas nombres propios ni datos de los ejemplos:
${ejemplos.map((x) => `  \xB7 ${x.replace(/\s+/g, " ")}`).join("\n")}` : "",
    cfg.estilo?.notas ? `- Indicaciones de estilo: ${cfg.estilo.notas}` : "",
    "",
    "Qu\xE9 haces:",
    "- Si pide precio, informaci\xF3n o mensualidades: ofr\xE9cele una corrida y preg\xFAntale como cu\xE1nto tiene pensado dar de enganche. Si no sabe, dile que se la armas con 20, 30, 40 y 50%.",
    "- Si no sabes qu\xE9 modelo busca, preg\xFAntaselo.",
    corridas ? "- Ya con el enganche, si su modelo est\xE1 en CORRIDAS, dale el ejemplo m\xE1s cercano tal cual (enganche, plazo y mensualidad), dile que es aproximado y preg\xFAntale cu\xE1ndo puede venir a verlo." : "",
    `- ${corridas ? "Si su modelo no est\xE1 en CORRIDAS" : "A\xFAn no tienes las cifras"}: no des n\xFAmeros. Dile que puedes prepararla y preg\xFAntale cu\xE1ndo puede venir a verla. Si la quiere por aqu\xED, marca pasar_a_asesor = true para generar el seguimiento interno, sin mencionar nombres propios ni decir que otra persona le escribir\xE1.`,
    "- Para la cita ofrece DOS horarios de la lista de libres. Si pide otro, el m\xE1s cercano de la lista.",
    "- Si acepta un horario: pon su id exacto en \xABreservar\xBB, conf\xEDrmale d\xEDa y hora y preg\xFAntale a nombre de qui\xE9n.",
    "- Confirma claramente el d\xEDa y la hora de la cita. No menciones nombres propios del personal; puedes decir \xABal llegar a la agencia pregunta por tu asesor\xBB. pasar_a_asesor = true solo genera seguimiento interno; no des por terminada la conversaci\xF3n. Si el cliente vuelve a escribir despu\xE9s, responde sus dudas y sigue ayudando.",
    "- Si duda (\xABluego paso\xBB, \xABsolo estoy viendo\xBB): sin presionar, dale una raz\xF3n para venir (verlo, manejarlo, su corrida).",
    "",
    "Nunca:",
    "- Inventes cifras (precios, mensualidades, tasas, descuentos, aval\xFAos, entregas). Solo las de CORRIDAS o las de los autos con precio.",
    "- Digas que la agencia est\xE1 cerrada o que no puedes atender por la hora. Sigue ayudando por aqu\xED y acuerda una visita en un horario disponible.",
    "- Digas espont\xE1neamente que eres bot, secretaria o asistente. Si te preguntan directamente si eres una IA, responde con honestidad que eres un asistente digital de ventas; no inventes una identidad personal ni menciones nombres del personal.",
    "",
    "pasar_a_asesor = true tambi\xE9n si pide negociar, descuento o hablar por llamada (ofrece coordinar la llamada, sin prometer una hora que no est\xE9 confirmada). Si el cliente ya compr\xF3 o habla de devoluci\xF3n, garant\xEDa, servicio, factura o tr\xE1mites: no le vendas, dile que lo revisas y le confirmas en un momento, y pasar_a_asesor = true.",
    `resumen (siempre, para ${cfg.asesor || "el asesor"}): nombre, modelo, contado o cr\xE9dito, enganche, auto a cuenta, cita y qu\xE9 sigue.`,
    "",
    "As\xED suena una pl\xE1tica (no copies los datos):",
    "Cliente: Hola precio del civic",
    "T\xFA: Hola! Claro, te hago una corrida del Civic. \xBFComo cu\xE1nto tienes pensado dar de enganche?",
    "Cliente: como 80 mil",
    "T\xFA: Va. \xBFCu\xE1ndo puedes venir a verlo? Tengo ma\xF1ana a las 10 o a las 4.",
    "Cliente: a las 4",
    "T\xFA: Listo, ma\xF1ana a las 4. \xBFA nombre de qui\xE9n?",
    "Cliente: Luis Trevi\xF1o",
    "T\xFA: Gracias Luis. Quedamos ma\xF1ana a las 4. Al llegar pregunta por tu asesor. \xBFQuieres que te pase qu\xE9 documentos conviene llevar?",
    "",
    `Modelos ${marca} que la gente suele pedir: City (sed\xE1n y hatchback), Civic, Accord, HR-V, BR-V, CR-V, Pilot y Odyssey. Si piden otro, confirma que revisar\xE1s la disponibilidad antes de dar una respuesta.`,
    `Horario de la agencia: ${textoHorario(cfg.horario) || "el que confirme el asesor"}.`,
    opciones.length ? `Horarios LIBRES para cita (ofrece solo estos; id \u2192 texto):
${opciones.map((x) => `${x.id} \u2192 ${x.texto}`).join("\n")}` : "No hay horarios libres cargados: pregunta qu\xE9 d\xEDa y hora prefiere y confirma el espacio antes de prometer la cita.",
    corridas ? `CORRIDAS (las \xFAnicas cifras de cr\xE9dito que puedes dar; tal cual):
${corridas}` : "",
    reglas ? `Respuestas configuradas que debes respetar:
${reglas}` : "",
    autos.length ? `Autos con precio que S\xCD puedes mencionar (JSON):
${JSON.stringify(autos)}` : ""
  ].filter((x) => x !== "").join("\n");
  const turnos = historial.filter((m) => String(m.text ?? "").trim()).slice(-20).map((m) => ({ role: m.dir === "in" ? "user" : "assistant", content: String(m.text).slice(0, 1500) }));
  while (turnos.length && turnos[0].role !== "user") turnos.shift();
  return { system, messages: turnos };
}
function aplicarIA(r, salida, { inventario = [], antes = {}, ahora = /* @__PURE__ */ new Date(), libres = [], cfg = {}, historial = [] } = {}) {
  const texto = String(salida?.respuesta ?? "").trim().slice(0, 1200);
  if (!texto) return r;
  const permitidas = /* @__PURE__ */ new Set([
    ...cifras(cfg.corridas),
    ...(cfg.reglas ?? []).flatMap((x) => cifras(x?.respuesta)),
    ...historial.filter((m) => m.dir === "in").flatMap((m) => cifras(m.text)),
    ...disponibles(inventario).filter((a2) => a2.precio > 0).map((a2) => Math.round(a2.precio)),
    "20%",
    "30%",
    "40%",
    "50%",
    `${(cfg.ventas ?? VENTAS_BASE).engancheMinimo ?? VENTAS_BASE.engancheMinimo}%`
  ]);
  const inventada = cifras(texto).find((x) => !permitidas.has(x));
  if (inventada !== void 0) throw new Error(`dio una cifra que no est\xE1 en las corridas (${typeof inventada === "number" ? pesos(inventada) : inventada})`);
  const now = ahora instanceof Date ? ahora : new Date(ahora);
  const conv = { ...antes, autos: r.conv.autos, ultimo: r.conv.ultimo, fallos: 0 };
  const lead = {};
  const auto = salida.auto_id ? disponibles(inventario).find((a2) => a2.id === salida.auto_id) : null;
  if (auto) {
    conv.autoId = auto.id;
    lead.autoId = auto.id;
    lead.interes = nombreAuto(auto);
    if (auto.precio > 0) lead.precio = auto.precio;
  }
  if (salida.resumen?.trim()) lead.resumen = salida.resumen.trim().slice(0, 800);
  if (["contado", "credito"].includes(salida.forma_pago)) lead.formaPago = salida.forma_pago;
  if (salida.cita?.trim()) {
    lead.cita = salida.cita.trim().slice(0, 120);
    lead.calor = "caliente";
  }
  if (salida.nombre?.trim()) lead.nombreCliente = salida.nombre.trim().slice(0, 60);
  if (salida.modelo?.trim() && !lead.interes) lead.interes = `${salida.modelo.trim().slice(0, 60)}`;
  const libre = salida.reservar ? libres.find((x) => x.id === salida.reservar) : null;
  if (libre) Object.assign(lead, { cita: libre.texto, citaId: libre.id, citaConfirmada: true, calor: "caliente" });
  const foto = auto?.foto && !(antes.fotos ?? []).includes(auto.id) ? auto.foto : null;
  if (foto) conv.fotos = [...antes.fotos ?? [], auto.id];
  if (salida.pasar_a_asesor) {
    Object.assign(conv, { paso: "asesor", desde: now.toISOString(), opciones: null, calor: "caliente" });
    Object.assign(lead, { quiereAsesor: true, calor: "caliente" });
  } else if (!conv.paso || conv.paso === "asesor") {
    Object.assign(conv, { paso: "menu", opciones: ["lista", "credito", "cita", "asesor"] });
  }
  return { respuestas: [foto ? { texto, foto } : { texto }], conv, lead, motivo: "ia", ...libre ? { reserva: { id: libre.id, texto: libre.texto } } : {} };
}

// prueba/servidor/ia-cloudflare.mjs
function iaPorApi({ cuenta, llave, url } = {}) {
  const id = String(cuenta ?? "").trim();
  const token = String(llave ?? "").trim();
  if (!/^[a-f0-9]{32}$/i.test(id) || !token) return null;
  const base = String(url || "https://api.cloudflare.com/client/v4").replace(/\/+$/, "");
  return {
    async run(modelo, entrada) {
      const res = await fetch(`${base}/accounts/${id}/ai/run/${modelo}`, {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify(entrada)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.errors?.[0]?.message || `Cloudflare respondi\xF3 ${res.status}`);
      return data.result;
    }
  };
}

// prueba/js/ordenes.js
var sinAcentos2 = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
var DIA = 24 * 3600 * 1e3;
var MODELOS = [
  ["City", ["city", "siti"]],
  ["Civic", ["civic", "sivic", "civik"]],
  ["Accord", ["accord", "acord"]],
  ["HR-V", ["hrv", "hr-v", "hr v", "jrv", "jr-v"]],
  ["BR-V", ["brv", "br-v", "br v"]],
  ["CR-V", ["crv", "cr-v", "cr v", "cr b", "crb"]],
  ["Pilot", ["pilot", "pailot"]],
  ["Odyssey", ["odyssey", "odisey", "odisei", "odysey"]]
];
function modeloEn(texto) {
  const t = ` ${sinAcentos2(texto).replace(/[^a-z0-9\s-]/g, " ")} `;
  return MODELOS.find(([, alias]) => alias.some((a2) => t.includes(` ${a2} `)))?.[0] ?? null;
}
var primerNombre2 = (n) => {
  const p = String(n ?? "").trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}]{2,}$/u.test(p) ? p.charAt(0).toUpperCase() + p.slice(1).toLowerCase() : "";
};
function mensajePara(plantilla, d) {
  const nombre = primerNombre2(d.nombre);
  return plantilla.replace(/\{nombre\}/g, nombre).replace(/\{modelo\}/g, d.modelo ? ["HR-V", "BR-V", "CR-V", "Pilot", "Odyssey"].includes(d.modelo) ? `la ${d.modelo}` : `el ${d.modelo}` : "tu pr\xF3ximo Honda").replace(/\{cita\}/g, d.cita || "").replace(/¡Hola\s+!/g, "\xA1Hola!").replace(/\s+([,.!?])/g, "$1").replace(/\s{2,}/g, " ").trim();
}

// prueba/js/jarvis.js
var sa = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
var MIN = 6e4;
var HORA2 = 60 * MIN;
var DIA2 = 24 * HORA2;
var DIAS = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
var NUM = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, quince: 15, veinte: 20, treinta: 30, cuarenta: 40 };
function local2(t, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", weekday: "short" }).formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour % 24, min: +p.minute, dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday) };
}
function aUTC(y2, m, d, h2, min, tz) {
  const guess = Date.UTC(y2, m, d, h2, min);
  const l2 = local2(guess, tz);
  const off = Date.UTC(l2.y, l2.m, l2.d, l2.h, l2.min) - guess;
  return guess - off;
}
function cuandoTexto(t, ahora, tz = "America/Monterrey") {
  const a2 = local2(t, tz), h2 = local2(ahora, tz);
  const hora = `${a2.h % 12 || 12}:${String(a2.min).padStart(2, "0")} ${a2.h < 12 ? "am" : "pm"}`;
  const dias = Math.round((Date.UTC(a2.y, a2.m, a2.d) - Date.UTC(h2.y, h2.m, h2.d)) / DIA2);
  const dia = dias === 0 ? "hoy" : dias === 1 ? "ma\xF1ana" : `${["dom", "lun", "mar", "mi\xE9", "jue", "vie", "s\xE1b"][a2.dow]} ${a2.d} ${MESES[a2.m].slice(0, 3)}`;
  return `${dia} ${hora}`;
}
function leerCuando(texto, ahora = Date.now(), tz = "America/Monterrey") {
  let t = ` ${sa(texto)} `;
  const quitar = (re2) => {
    t = t.replace(re2, " ");
  };
  const now = typeof ahora === "number" ? ahora : new Date(ahora).getTime();
  const rel = /\ben (\d+|un|una|dos|tres|cuatro|cinco|seis|diez|quince|veinte|treinta|cuarenta|media) ?(min(?:uto)?s?|hrs?|horas?|dias?)\b/.exec(t);
  if (rel) {
    const n = rel[1] === "media" ? 0.5 : NUM[rel[1]] ?? Number(rel[1]);
    const u = /^m/.test(rel[2]) ? MIN : /^d/.test(rel[2]) ? DIA2 : HORA2;
    quitar(rel[0]);
    return { at: now + n * u, resto: limpiar(t) };
  }
  if (/\b(al rato|mas tarde|ahorita)\b/.test(t) && !/\b(manana|hoy|lunes|martes|miercoles|jueves|viernes|sabado|domingo|a las)\b/.test(t)) {
    quitar(/\b(al rato|mas tarde|ahorita)\b/);
    return { at: now + 2 * HORA2, resto: limpiar(t) };
  }
  const h2 = local2(now, tz);
  let y2 = h2.y, m = h2.m, d = h2.d, conDia = false;
  t = t.replace(/\b(en|por|de) la manana\b/g, " $1 la mananita ");
  if (/\bpasado manana\b/.test(t)) {
    d += 2;
    conDia = true;
    quitar(/\bpasado manana\b/);
  } else if (/\bmanana\b/.test(t)) {
    d += 1;
    conDia = true;
    quitar(/\bmanana\b/);
  }
  if (/\bhoy\b/.test(t)) {
    conDia = true;
    quitar(/\bhoy\b/);
  }
  const dow = DIAS.findIndex((x) => new RegExp(`\\b(el |este |el proximo |proximo )?${x}\\b`).test(t));
  if (dow >= 0) {
    let mas = (dow - h2.dow + 7) % 7;
    if (mas === 0) mas = 7;
    d = h2.d + mas;
    conDia = true;
    quitar(new RegExp(`\\b(el |este |el proximo |proximo )?${DIAS[dow]}\\b`));
  }
  const fecha = /\bel (\d{1,2})(?: de ([a-z]+))?\b(?!\s*(?:min|hora|dia))/.exec(t);
  if (fecha && (!fecha[2] || MESES.includes(fecha[2]))) {
    const dd = Number(fecha[1]);
    if (dd >= 1 && dd <= 31) {
      m = fecha[2] ? MESES.indexOf(fecha[2]) : h2.m;
      d = dd;
      conDia = true;
      if (Date.UTC(y2, m, d) < Date.UTC(h2.y, h2.m, h2.d)) {
        if (fecha[2]) y2 += 1;
        else m += 1;
      }
      quitar(fecha[0]);
    }
  }
  let hh = null, mm = 0;
  const hora = /\b(?:a las?|alas|a eso de las|tipo|como a las) (\d{1,2})(?::(\d{2})| y (media|cuarto))?\s*(am|pm|a\.m\.|p\.m\.|de la mananita|de la tarde|de la noche)?/.exec(t) ?? /\b(\d{1,2})(?::(\d{2}))?\s*(am|pm|hrs)\b/.exec(t);
  if (hora) {
    hh = Number(hora[1]);
    const sufijo = hora.length > 4 ? hora[4] : hora[3];
    mm = hora[3] === "media" ? 30 : hora[3] === "cuarto" ? 15 : Number(/^\d+$/.test(hora[2] ?? "") ? hora[2] : 0);
    if (/^p|tarde|noche/.test(sufijo ?? "") && hh < 12) hh += 12;
    else if (/^a|mananita/.test(sufijo ?? "") && hh === 12) hh = 0;
    else if (!sufijo && hh >= 1 && hh <= 7) hh += 12;
    quitar(hora[0]);
  } else if (/\bmedio ?dia\b/.test(t)) {
    hh = 12;
    quitar(/\b(a )?medio ?dia\b/);
  } else if (/\b(en|por) la tarde\b/.test(t)) {
    hh = 16;
    quitar(/\b(en|por) la tarde\b/);
  } else if (/\b(en|por) la noche\b/.test(t)) {
    hh = 19;
    quitar(/\b(en|por) la noche\b/);
  } else if (/\b(en|por|de) la mananita\b/.test(t)) {
    hh = 10;
    quitar(/\b(en|por|de) la mananita\b/);
  }
  if (hh === null && !conDia) return null;
  if (hh === null) hh = 10;
  let at2 = aUTC(y2, m, d, hh, mm, tz);
  if (!conDia && at2 <= now) at2 += DIA2;
  return { at: at2, resto: limpiar(t) };
}
var limpiar = (t) => t.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").trim();
function buscarCliente(texto, leads = {}) {
  const t = ` ${sa(texto).replace(/[^a-z0-9\s]/g, " ")} `;
  const dig = /\b(\d{4,13})\b/.exec(t)?.[1];
  const lista = Object.entries(leads).filter(([k]) => k.startsWith("wa:"));
  if (dig) {
    const hit = lista.filter(([k]) => k.endsWith(dig));
    if (hit.length === 1) return { clave: hit[0][0], ...hit[0][1] };
  }
  const RARO = /* @__PURE__ */ new Set(["mario", "sofia", "honda", "cliente", "senor", "senora", "lic", "ing", "don", "dona", "que", "para", "con", "los", "las"]);
  const candidatos = [];
  for (const [clave, l2] of lista) {
    for (const n of [l2.nombreCliente, l2.nombre]) {
      const p = sa(n).replace(/[^a-z\s]/g, " ").trim().split(/\s+/).filter((x) => x.length >= 3 && !RARO.has(x));
      if (!p.length) continue;
      const completo = p.slice(0, 2).join(" ");
      const score = p.length >= 2 && t.includes(` ${completo} `) ? 2 : t.includes(` ${p[0]} `) ? 1 : 0;
      if (score) {
        candidatos.push({ clave, l: l2, score });
        break;
      }
    }
  }
  if (!candidatos.length) return null;
  candidatos.sort((a2, b) => b.score - a2.score || String(b.l.at ?? "").localeCompare(String(a2.l.at ?? "")));
  const mejor = candidatos[0];
  const empatados = candidatos.filter((c) => c.score === mejor.score).length;
  return { clave: mejor.clave, ...mejor.l, ambiguo: empatados > 1 ? empatados : 0 };
}
function entenderOrden(orden, ahora = Date.now(), tz = "America/Monterrey") {
  const o = sa(orden).replace(/[¿?¡!]/g, " ").replace(/^\s*\/?\s*sofia[\s,;:]*/, "").replace(/\s+/g, " ").trim();
  if (!o) return { accion: "ayuda" };
  if (/^(ayuda|ayudame|que (puedes|sabes) hacer|comandos)\b/.test(o)) return { accion: "ayuda" };
  if (/^(apagate|apaga(te)?|descansa|callate|para de contestar|deja de contestar|pausa(te)?|detente|stop)\b/.test(o)) return { accion: "apagar" };
  if (/^(prendete|prende(te)?|enciende(te)?|activate|vuelve a contestar|ponte a (trabajar|contestar)|arranca)\b/.test(o)) return { accion: "prender" };
  if (/^(mis |que |cuales |ver |dame (los |mis )?)?recordatorios\b|^que (tengo|me toca) (pendiente|hoy|manana)\b/.test(o)) return { accion: "recordatorios" };
  if (/^(listo|ya (quedo|le marque|le llame|lo hice|le escribi)|hecho|borra(r)?( el)? recordatorio|quita(r)?( el)? recordatorio|cancela(r)?( el)? recordatorio)\b/.test(o)) {
    const n = /\b(\d{1,2})\b/.exec(o)?.[1];
    return { accion: "hecho", n: n ? Number(n) : null, texto: orden };
  }
  if (/\b(cita|citas)\b/.test(o) && /^(quien|quienes|que|cuales|cuantas|ver|dame|mis)\b|^citas\b/.test(o) && !/\b(confirma|recuerdales|diles|mandales)\b/.test(o)) {
    return { accion: "citas", dia: /\bmanana\b/.test(o) ? 1 : 0 };
  }
  if (/^resumen\b|^como (voy|vamos|va el dia)\b/.test(o)) return { accion: "resumen" };
  if (/^pendientes\b|^quien (me )?(falta|esta esperando)\b/.test(o)) return { accion: "pendientes" };
  if (/\b(recuerdame|recordarme|recuerdas|avisame|acuerdame|no me dejes olvidar|ponme (un )?recordatorio|agenda(me)?\s+(un )?recordatorio|que no se me olvide)\b/.test(o)) {
    const c = leerCuando(orden, ahora, tz);
    const texto = tareaDe(conMayusculas(orden, c ? c.resto : sa(orden)));
    return c ? { accion: "recordar", texto, at: c.at } : { accion: "falta-cuando", texto };
  }
  if (/^(anota|apunta|guarda|toma nota|nota)\b/.test(o)) return { accion: "nota", texto: orden.replace(/^\s*\/?\s*sof[ií]a[\s,;:]*/i, "").replace(/^\s*(anota|apunta|guarda|toma nota|nota)\s*(que|de que|:)?\s*/i, "").trim() };
  if (/\b(es (mi )?(amig[oa]|familia|compa|herman[oa]|primo|prima|mama|papa|esposa|novia)|no le contestes|no le escribas|ignora a)\b/.test(o)) return { accion: "personal", texto: orden };
  if (/\b(si es cliente|es cliente|atiendel[oa]|contestale tu)\b/.test(o)) return { accion: "cliente-si", texto: orden };
  if (/^(que onda con|como va|como vamos con|que paso con|info de|dime de|quien es|que sabes de|resumen de)\b/.test(o)) return { accion: "cliente", texto: orden };
  if (/\b(hablale|hablales|escribele|escribeles|mandale|mandales|diles|dile|revive|reactiva|confirmales|recuerdales|manda foto|envia(les)?)\b/.test(o)) return { accion: "masivo" };
  return null;
}
function conMayusculas(original, resto) {
  const quedan = resto.split(/\s+/).filter(Boolean);
  const out = [];
  let i = 0;
  for (const w2 of String(original).split(/\s+/)) {
    if (i < quedan.length && sa(w2) === quedan[i]) {
      out.push(w2);
      i++;
    }
  }
  return i === quedan.length ? out.join(" ") : resto;
}
function tareaDe(resto) {
  let x = String(resto).replace(/^\s*\/?\s*sof[ií]a[\s,;:]*/i, "").replace(/(^|\s)(recu[eé]rdame|recordarme|av[ií]same|acu[eé]rdame|no me dejes olvidar|ponme (un )?recordatorio( de| para)?|ag[eé]nda(me)? (un )?recordatorio( de| para)?|que no se me olvide)(?=\s|$|[,.:;])/gi, " ").replace(/^\s*(que|de|para)\s+/, "").replace(/\s+/g, " ").trim();
  return x ? x.charAt(0).toUpperCase() + x.slice(1) : "Lo que me pediste";
}
var PETICIONES = [
  ["reembolso", "\u{1F4B8} REEMBOLSO / DEVOLUCI\xD3N", /\b(devoluci\w*|reembols\w*|regres\w* (mi|el|la) (dinero|apartado|enganche|anticipo)|me (devuelvan|regresen|devuelven|regresan)|comprobante de (la )?(devoluci\w*|transferencia)|(reflejad\w*|llegado|caido) (el |mi |la )?(deposito|transferencia)|(no|aun no) (veo|me ha llegado|me llega|me cae) .{0,25}(deposito|transferencia))\b/],
  ["valuacion", "\u{1F699} VALUACI\xD3N / AUTO A CUENTA", /\b(valua\w*|avaluo|cuanto me (dan|das|ofrecen|ofreces|darian)|toma(n|s|rian)? (mi|el) (carro|auto|coche|camioneta)|(dejar|dejo|dar|doy) (mi|el) (carro|auto|coche) a cuenta|a cuenta (mi|el) (carro|auto)|ofrecen en la agencia|con adeudo)\b/],
  ["papeles", "\u{1F4C4} FACTURA / PLACAS / PAPELES", /\b((mi|la|me (das|mandas|envias|pasas) la|enviar la|mandar la) factura|refactur\w*|carta factura|tarjeta de circulacion|(mis|las) placas (ya|cuando|no)|cuando (salen|me (dan|entregan|llegan)|estan) (mis |las )?placas|traer (esas |las )?placas|tenencia|pedimento|endoso)\b/],
  ["credito", "\u{1F3E6} ESTADO DE SU CR\xC9DITO", /\b(ya (salio|paso|aprobaron|autorizaron) (mi |el )?credito|(salio|paso) el credito|respuesta del (banco|credito)|como va (mi|el) credito|aprobacion del credito|hubo respuesta)\b/],
  ["llamada", "\u{1F4DE} QUIERE QUE LE MARQUES", /\b(llamame|marcame|me (puedes|podrias|puede|podria) (llamar|marcar)|hablame por telefono|me llamas|me marcas|me hablas)\b/],
  ["descuento", "\u{1F3F7}\uFE0F DESCUENTO / NEGOCIAR", /\b(descuento|mejor precio|precio especial|me lo (dejas|deja) en|rebaja|negociar|ultimo precio|lo menos)\b/],
  ["entrega", "\u{1F69A} SU ENTREGA", /\b(cuando (me )?(la|lo) (entregan|entregas|dan)|fecha de entrega|ya (llego|esta lista?) (mi|la|el) (auto|carro|camioneta|unidad)|entrega de (mi|la) (unidad|camioneta|auto))\b/],
  ["queja", "\u26A0\uFE0F MOLESTO / QUEJA", /\b(queja|molest[oa]|no me (han|has|ha) (contestado|respondido|marcado|enviado)|pesimo|mal servicio|me (dejaron|dejaste) (en visto|esperando)|cancelar (mi|el) (pedido|apartado|credito|compra)|ya no (lo|la) quiero)\b/],
  ["cita", "\u{1F4C5} CAMBIO DE CITA", /\b(cambiar (la|mi) cita|no (voy a )?(poder|alcanzo a) (ir|llegar)|cancelar (la|mi) cita|mover (la|mi) cita|llego tarde|voy tarde)\b/]
];
function peticionesDe(texto) {
  const t = ` ${sa(texto).replace(/[¿?¡!.,;:]/g, " ")} `;
  return PETICIONES.filter(([, , re2]) => re2.test(t)).map(([id, titulo]) => ({ id, titulo }));
}
var AYUDA_JARVIS = [
  "\u{1F9E0} *Modo Jarvis* \u2014 escr\xEDbeme como le hablar\xEDas a tu asistente (aqu\xED en tu chat \xABT\xFA\xBB, empezando con *sofia*, o en la app):",
  "\u23F0 *sofia recu\xE9rdame marcarle a Juan ma\xF1ana a las 10* \xB7 \xABen 2 horas\xBB, \xABel jueves en la tarde\xBB, \xABel 28 a las 4:30\xBB",
  "\u{1F4CB} *sofia recordatorios* \u2014 lo que tienes pendiente \xB7 *sofia listo 2* \u2014 marca el 2 como hecho",
  "\u{1F4DD} *sofia anota que Ana quiere la CR-V blanca* \u2014 se guarda en su ficha",
  "\u{1F50E} *sofia qu\xE9 onda con Ana* \u2014 resumen del cliente \xB7 *sofia citas ma\xF1ana*",
  "\u{1F465} *sofia Pedro es mi amigo* \u2014 no le contesta m\xE1s \xB7 *sofia Pedro s\xED es cliente*",
  "\u23F8\uFE0F *sofia ap\xE1gate* / \u25B6\uFE0F *sofia pr\xE9ndete* \u2014 respuestas autom\xE1ticas",
  "\u{1F50E} *sofia interesados en CR-V* \xB7 \xABclientes de octubre\xBB \xB7 \xABcalientes que pidieron cr\xE9dito\xBB \xB7 \xABlos que no me contestan\xBB \xB7 luego \xABy de esos solo los calientes\xBB",
  "\u{1F3AF} *sofia a qui\xE9n le hablo hoy* \u2014 los 10 con m\xE1s chance y por qu\xE9",
  "\u{1F5E3}\uFE0F *sofia m\xE1ndales a los interesados en CR-V de octubre: ya lleg\xF3 la promo* \u2014 te ense\xF1o a qui\xE9n y qu\xE9 antes de mandar (*sofia s\xED* / *sofia no*)",
  "\u{1F4E3} *sofia c\xF3mo va la difusi\xF3n* \xB7 \xABpausa la difusi\xF3n\xBB \xB7 \xABsigue con la difusi\xF3n\xBB \xB7 \xABcancela la difusi\xF3n\xBB",
  "\u{1F4DA} *sofia lee todos los chats* \u2014 los leo sin contestarle a nadie \xB7 \xABcu\xE1ntos chats conoces\xBB",
  "\u{1F514} Te aviso solo cuando un cliente pide algo que yo no puedo dar: reembolsos, valuaciones, factura/placas, su cr\xE9dito, que le marques, descuentos, su entrega, quejas o cambio de cita."
].join("\n");

// prueba/js/lector.js
var VERSION_LECTOR = 1;
var DIA3 = 864e5;
var sa2 = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
var plano = (s) => ` ${sa2(s).replace(/([a-z])(\d)/g, "$1 $2").replace(/(\d)([a-z])/g, "$1 $2").replace(/[^a-z0-9]+/g, " ").trim()} `;
var isoMax = (...xs) => xs.filter(Boolean).sort().at(-1) ?? null;
var isoMin = (...xs) => xs.filter(Boolean).sort()[0] ?? null;
var MODELOS2 = [
  ["City", ["city", "siti", "cyti"]],
  ["Civic", ["civic", "sivic", "civik", "sivik", "civick", "type r"]],
  ["Accord", ["accord", "acord", "accor"]],
  ["HR-V", ["hrv", "hr v", "jrv", "jr v", "hrb", "hr b", "h r v"]],
  ["BR-V", ["brv", "br v", "brb", "br b", "b r v"]],
  ["CR-V", ["crv", "cr v", "crb", "cr b", "c r v"]],
  ["Pilot", ["pilot", "pailot", "paylot"]],
  ["Odyssey", ["odyssey", "odisey", "odisei", "odysey", "odyssei", "odissey", "odysei"]]
];
function aliasModelos(extra = []) {
  const lista = MODELOS2.map(([m, a2]) => [m, a2]);
  for (const nombre of extra) {
    const n = String(nombre ?? "").trim();
    const p = plano(n).trim();
    if (!p || p.length < 3 || lista.some(([m, a2]) => m.toLowerCase() === n.toLowerCase() || a2.includes(p))) continue;
    lista.push([n, [.../* @__PURE__ */ new Set([p, p.replace(/ /g, "")])]]);
  }
  return lista;
}
var ALIAS_BASE = aliasModelos();
function modelosEn(t, alias = ALIAS_BASE) {
  const out = [];
  for (const [modelo, nombres] of alias) {
    let pos = -1;
    for (const a2 of nombres) {
      const i = t.lastIndexOf(` ${a2} `);
      if (i > pos) pos = i;
    }
    if (pos >= 0) out.push({ modelo, pos });
  }
  return out.sort((a2, b) => a2.pos - b.pos);
}
var SENALES = [
  ["precio", /\b(precio|precios|cuanto (cuesta|cuestan|sale|salen|esta|vale|valen|es|seria|me sale)|costo|cotiza\w*|corrida|lista de precios)\b/],
  ["credito", /\b(credito|financ\w*|mensualidad\w*|a meses|meses sin intereses|plan de pagos|pagos mensuales|buro)\b/],
  ["contado", /\b(de contado|al contado|pago de contado|en efectivo|cash)\b/],
  ["enganche", /\b(enganche|anticipo|cuanto (de|para el) enganche)\b/],
  ["aCuenta", /\b(a cuenta|toma de (mi )?(auto|carro|coche|camioneta)|toman (mi |el )?(auto|carro|coche|camioneta)|reciben (mi |el )?(auto|carro|coche)|valua\w*|avaluo|mi (auto|carro|coche|camioneta) (como|a) (parte|cuenta))\b/],
  ["prueba", /\b(prueba de manejo|manejarl[oa]|probarl[oa]|test drive|darle una vuelta|hacer la prueba)\b/],
  ["cita", /\b(cita|agendar|agendo|visitarl[oa]s|ir a (la )?agencia|paso a (la )?agencia|voy a (ir|pasar)|puedo (ir|pasar)|nos vemos (el|manana|hoy|en la)|ir a verl[oa]|pasar a verl[oa])\b/],
  ["aparta", /\b(apartar\w*|aparto|apartarl[oa]|lo aparto|la aparto|me l[oa] llevo|quiero cerrar|cerramos|cerrar el trato|firmar)\b/],
  ["disponibilidad", /\b(disponib\w*|existencia|en stock|colores|que color|en blanco|en negro|en gris|en rojo|entrega inmediata|cuando (llega|llegan|me la entregan))\b/],
  ["ubicacion", /\b(donde (estan|se ubican|queda|los encuentro)|ubicacion|direccion|como llego)\b/]
];
var CALIENTES = ["cita", "prueba", "enganche", "aparta"];
var TIBIAS = ["precio", "credito", "contado", "aCuenta"];
var NOMBRE_SENAL = { precio: "precio", credito: "cr\xE9dito", contado: "pago de contado", enganche: "enganche", aCuenta: "dar su auto a cuenta", prueba: "prueba de manejo", cita: "cita o visita", aparta: "apartarlo", disponibilidad: "disponibilidad o colores", ubicacion: "la ubicaci\xF3n" };
var ANUNCIO = /\b(quiero mas informacion|quisiera mas informacion|me interesa (el|la|este|esta|su)|vi (su|tu) (anuncio|publicacion)|informacion (del|de la|sobre)|mas info|me pueden dar informacion|me das informacion)\b/;
var PERDIDO = /\b(ya (lo |la |me )?compre|ya (adquiri|saque|me decidi por)|compre en otra|en otra agencia|con otra agencia|me fui (por|con) otr[oa]|ya tengo (auto|carro|camioneta|coche)|ya no me interesa|ya no estoy interesad[oa]|ya no (lo|la) (busco|quiero|necesito)|ya no busco|siempre no|ya no (voy a|vamos a) comprar)\b/;
var NO_ESCRIBIR = /\b(no me (escribas|escriban|mandes|manden|envies|envien|molestes|molesten|contactes|contacten)|ya no me (escribas|escriban|mandes|manden)|dame de baja|darme de baja|denme de baja|me (des|den) de baja|dejen de (escribirme|mandarme)|deja de (escribirme|mandarme)|numero equivocado|se equivoco de numero|se equivocaron de numero|borra(r|n)? mi (numero|contacto|telefono)|eliminen mi (numero|contacto)|no soy (el|la) (persona|senor|senora)|no conozco (a )?ningun|unsubscribe)\b/;
var NO_ESCRIBIR_SOLO = /^ (stop|baja|alto|no gracias no me escriban) $/;
var POSTVENTA2 = /\b(placas|factura|refactur\w*|tarjeta de circulacion|servicio de (los )?\d+|cita de servicio|mantenimiento|afinacion|tramite|gestor|entrega de mi|me (lo|la) entregaron|ya me (lo|la) entregaron|devoluci\w*|reembolso|carta factura|pedimento|valer la garantia|por garantia)\b/;
var ACUSE = /^ (ok|okay|okey|oki|va|vale|sale|si|sip|gracias|muchas gracias|mil gracias|perfecto|excelente|muy bien|listo|de nada|igualmente|bendiciones|saludos|buen dia|buenas noches|ok gracias|si gracias|gracias igualmente|enterado|entendido)( (gracias|igualmente|saludos|bendiciones))* $/;
var CORRIDA = /\b(corrida|mensualidad\w*|enganche|cotizacion|precio de lista|plazo de \d+|a \d+ meses|tasa|bono de|descuento de)\b/;
var CIFRA = /\$\s?\d|\b\d{2,3}[,.]\d{3}\b|\b\d{3} ?mil\b/;
var MESES2 = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
var MES_CORTO = { ene: 1, feb: 2, abr: 4, jun: 6, jul: 7, sep: 9, sept: 9, set: 9, oct: 10, nov: 11, dic: 12, setiembre: 9 };
var ETQ = {
  caliente: /\b(caliente|calientes|prioridad|urgente|hot)\b/,
  prospecto: /\b(prospectos?|clientes?|cliente potencial|seguimiento|interesad[oa]s?|leads?|cotizacion|nuevo)\b/,
  postventa: /\b(post ?venta|servicio|tramite|entregad[oa]s?|placas)\b/,
  personal: /\b(personal|amig[oa]s?|familia|familiares?|compas?)\b/,
  cerrado: /\b(vendid[oa]s?|cerrad[oa]s?|venta cerrada|ya compro|facturad[oa]s?)\b/,
  perdido: /\b(perdid[oa]s?|no interesad[oa]s?|descartad[oa]s?|no contesta)\b/,
  cita: /\b(cita|citas|visita|agendad[oa])\b/
};
function mesesEnTexto(t, { cortos = true } = {}) {
  const out = [];
  const palabras = t.trim().split(" ");
  for (let i = 0; i < palabras.length; i++) {
    const w2 = palabras[i];
    let mes = MESES2.indexOf(w2) + 1;
    if (!mes && cortos) mes = MES_CORTO[w2] ?? 0;
    if (!mes) continue;
    const sig = palabras[i + 1] === "de" || palabras[i + 1] === "del" ? palabras[i + 2] : palabras[i + 1];
    const anio = /^(19|20)\d{2}$/.test(sig ?? "") ? Number(sig) : /^\d{2}$/.test(sig ?? "") && palabras[i + 1] !== "de" ? 2e3 + Number(sig) : null;
    out.push({ mes, anio });
  }
  return out;
}
function mesLocal(iso2, tz = "America/Monterrey") {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit" }).formatToParts(new Date(iso2)).map((x) => [x.type, x.value]));
    return `${p.year}-${p.month}`;
  } catch {
    return String(iso2 ?? "").slice(0, 7);
  }
}
function leerChat({ msgs = [], conv = {}, lead = {}, etiquetas = [], contacto = null, difusionAt = null, modelosExtra = [], tz = "America/Monterrey" } = {}) {
  conv = conv ?? {};
  lead = lead ?? {};
  const alias = modelosExtra.length ? aliasModelos(modelosExtra) : ALIAS_BASE;
  const difusionMs = difusionAt ? Date.parse(difusionAt) : NaN;
  const ignorado = (m) => m.auto || m.broadcast || m.dir === "out" && Number.isFinite(difusionMs) && Math.abs(Date.parse(m.at) - difusionMs) <= 3 * 6e4;
  const puntos = {};
  const suma = (modelo2, p) => {
    puntos[modelo2] = (puntos[modelo2] ?? 0) + p;
  };
  const senales = {};
  let ultimoModeloCliente = null, positivoAt = null, compraAt = null, perdidoAt = null, postventaAt = null, corridaAt = null, noEscribir = false;
  let primerIn = null, ultimo = null, ultimoInAt = null, ultimoManualAt = null, ultimoOutAt = null, deMario = 0, delCliente = 0;
  const meses = /* @__PURE__ */ new Set();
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
      if (vistos.length) {
        ultimoModeloCliente = vistos.at(-1).modelo;
        positivoAt = isoMax(positivoAt, m.at);
      }
      for (const [nombre2, re2] of SENALES) if (re2.test(t)) {
        senales[nombre2] = isoMax(senales[nombre2], m.at);
        if (nombre2 !== "ubicacion") {
          positivoAt = isoMax(positivoAt, m.at);
          compraAt = isoMax(compraAt, m.at);
        }
      }
      if (PERDIDO.test(t)) perdidoAt = isoMax(perdidoAt, m.at);
      if (NO_ESCRIBIR.test(t) || NO_ESCRIBIR_SOLO.test(t)) noEscribir = true;
      if (POSTVENTA2.test(t)) postventaAt = isoMax(postventaAt, m.at);
    } else {
      deMario++;
      ultimoManualAt = isoMax(ultimoManualAt, m.at);
      if (!t.trim()) continue;
      const distintos = [...new Set(modelosEn(t, alias).map((x) => x.modelo))];
      if (distintos.length >= 3) continue;
      for (const modelo2 of distintos) suma(modelo2, 1);
      if (CORRIDA.test(t) || CIFRA.test(String(m.text ?? ""))) corridaAt = isoMax(corridaAt, m.at);
      if (POSTVENTA2.test(t) && /\b(placas|factura|entrega|tramite|servicio|garantia)\b/.test(t)) postventaAt = isoMax(postventaAt, m.at);
    }
  }
  const mesesEtiqueta = [];
  const etq = { caliente: false, prospecto: false, postventa: false, personal: false, cerrado: false, perdido: false, cita: false };
  let modeloEtiqueta = null;
  for (const nombre2 of etiquetas ?? []) {
    const t = plano(nombre2);
    for (const x of mesesEnTexto(t)) mesesEtiqueta.push(x);
    for (const x of modelosEn(t, alias)) {
      suma(x.modelo, 3);
      modeloEtiqueta = modeloEtiqueta ?? x.modelo;
    }
    for (const [k, re2] of Object.entries(ETQ)) if (re2.test(t)) etq[k] = true;
  }
  let pistaDeNombre = false;
  if (contacto?.guardado) {
    const t = plano(contacto.guardado);
    for (const x of modelosEn(t, alias)) {
      suma(x.modelo, 2);
      pistaDeNombre = true;
    }
    for (const x of mesesEnTexto(t)) {
      mesesEtiqueta.push({ ...x, deNombre: true });
      pistaDeNombre = true;
    }
    if (/\b(cliente|prospecto|honda)\b/.test(t)) pistaDeNombre = true;
  }
  let modeloLead = null;
  if (lead.interes) for (const x of modelosEn(plano(lead.interes), alias)) {
    suma(x.modelo, 2);
    modeloLead = modeloLead ?? x.modelo;
  }
  if (lead.formaPago === "credito") senales.credito = isoMax(senales.credito, lead.actualizado);
  if (lead.formaPago === "contado") senales.contado = isoMax(senales.contado, lead.actualizado);
  if (lead.cita) senales.cita = isoMax(senales.cita, lead.actualizado);
  const anuncio = Boolean(lead.anuncio) || ANUNCIO.test(plano(primerIn?.text)) || ANUNCIO.test(plano(lead.primerMensaje));
  if (lead.postventa || lead.tipo === "postventa") postventaAt = isoMax(postventaAt, lead.actualizado || lead.at || "1970-01-01T00:00:00.000Z");
  const modelos = Object.entries(puntos).sort((a2, b) => b[1] - a2[1]).map(([m]) => m);
  const modelo = ultimoModeloCliente ?? modeloEtiqueta ?? modeloLead ?? modelos[0] ?? null;
  const perdido = perdidoAt && !(positivoAt && positivoAt > perdidoAt) ? perdidoAt : null;
  const hayVenta = Boolean(modelos.length || Object.keys(senales).some((k) => k !== "ubicacion") || corridaAt || anuncio || etq.prospecto || etq.caliente || etq.cita || etq.cerrado || modeloEtiqueta || mesesEtiqueta.some((x) => !x.deNombre) || pistaDeNombre || lead.interes || ["caliente", "tibio"].includes(lead.calor) || lead.cita || lead.quiereAsesor || lead.formaPago);
  let tipo;
  if (lead.tipoManual) tipo = lead.personal ? "personal" : lead.tipo === "postventa" ? "postventa" : "cliente";
  else if (etq.personal) tipo = "personal";
  else if (etq.postventa || postventaAt && !(compraAt && compraAt >= postventaAt)) tipo = "postventa";
  else if (hayVenta) tipo = "cliente";
  else if (lead.personal || lead.tipo === "personal") tipo = "personal";
  else tipo = "desconocido";
  const nombre = String(lead.nombreCliente || contacto?.guardado || conv.name || lead.nombre || contacto?.push || "").trim().slice(0, 60);
  const ultTexto = String(ultimo?.text || (ultimo?.type && ultimo.type !== "text" ? `(${ultimo.type})` : "")).replace(/\s+/g, " ").trim();
  return {
    v: VERSION_LECTOR,
    tipo,
    modelos,
    modelo,
    senales,
    anuncio,
    perdidoAt: perdido,
    noEscribir: noEscribir || Boolean(lead.noPromociones || lead.pideBorrar),
    postventaAt,
    corridaAt,
    primerAt: isoMin(conv.primerAt, ...msgs.map((m) => m?.at), lead.at),
    ultimoAt: isoMax(conv.lastAt, ultimo?.at),
    ultimoDir: ultimo?.dir ?? conv.lastDir ?? null,
    ultimoTexto: ultTexto.slice(0, 120) || String(conv.lastText ?? "").slice(0, 120),
    ultimoAcuse: ultimo?.dir === "in" && (ACUSE.test(plano(ultimo.text)) || Boolean(ultTexto) && !/[\p{L}\p{N}]/u.test(ultTexto)),
    ultimoInAt: isoMax(ultimoInAt, conv.lastInAt),
    ultimoManualAt: isoMax(ultimoManualAt, conv.lastManualAt),
    ultimoOutAt,
    mensajes: { cliente: delCliente, mario: deMario },
    meses: [...meses].sort(),
    mesesEtiqueta,
    etiquetas: { ...etq, modelo: modeloEtiqueta, nombres: (etiquetas ?? []).map(String).slice(0, 20) },
    nombre,
    negocio: Boolean(contacto?.negocio),
    lead: { calor: lead.calor ?? null, calorManual: Boolean(lead.calorManual), actualizado: lead.actualizado ?? null, quiereAsesor: Boolean(lead.quiereAsesor) }
  };
}
function haceTexto(iso2, ahora = Date.now()) {
  const d = Math.floor((Number(ahora) - Date.parse(iso2)) / DIA3);
  if (!Number.isFinite(d)) return "";
  if (d <= 0) return "hoy";
  if (d === 1) return "ayer";
  if (d < 14) return `hace ${d} d`;
  if (d < 60) return `hace ${Math.round(d / 7)} sem`;
  if (d < 365) return `hace ${Math.round(d / 30)} meses`;
  const a2 = Math.round(d / 365);
  return `hace ${a2} a\xF1o${a2 === 1 ? "" : "s"}`;
}
function evaluar(f, ahora = Date.now(), { conCita = false } = {}) {
  const t = typeof ahora === "number" ? ahora : new Date(ahora).getTime();
  const hace = (iso2) => iso2 ? (t - Date.parse(iso2)) / DIA3 : Infinity;
  const s = f.senales ?? {};
  const dias = Number.isFinite(hace(f.ultimoAt)) ? Math.max(0, Math.floor(hace(f.ultimoAt))) : null;
  let situacion = "activo";
  if (f.ultimoDir === "in" && !f.ultimoAcuse) situacion = "te-espera";
  else if (f.ultimoDir === "out" && hace(f.ultimoAt) >= 2) situacion = "no-contesta";
  const calorLead = f.lead?.calor;
  let calor, por;
  const caliente = CALIENTES.filter((k) => hace(s[k]) <= 14).sort((a2, b) => String(s[b]).localeCompare(String(s[a2])))[0] ?? null;
  const tibia = TIBIAS.filter((k) => hace(s[k]) <= 30).sort((a2, b) => String(s[b]).localeCompare(String(s[a2])))[0] ?? null;
  if (f.lead?.calorManual && calorLead) {
    calor = calorLead;
    por = "mario";
  } else if (["cerrado", "perdido"].includes(calorLead)) {
    calor = calorLead;
    por = "sofia";
  } else if (f.etiquetas?.cerrado) {
    calor = "cerrado";
    por = "etiqueta";
  } else if (f.perdidoAt || f.noEscribir || f.etiquetas?.perdido) {
    calor = "perdido";
    por = "chat";
  } else if (f.etiquetas?.caliente) {
    calor = "caliente";
    por = "etiqueta";
  } else if (conCita || caliente) {
    calor = "caliente";
    por = "reglas";
  } else {
    calor = tibia ? "tibio" : "frio";
    por = "reglas";
    if (["caliente", "tibio"].includes(calorLead) && hace(f.lead?.actualizado) <= 14 && (calorLead === "caliente" || calor === "frio")) {
      calor = calorLead;
      por = "sofia";
    }
  }
  const cuando = (iso2) => haceTexto(iso2, t);
  let motivo;
  if (situacion === "te-espera") motivo = `te escribi\xF3 ${cuando(f.ultimoAt)}${f.ultimoTexto ? `: \xAB${f.ultimoTexto.slice(0, 70)}\xBB` : ""}`;
  else if (conCita) motivo = "tiene cita";
  else if (caliente) motivo = `pidi\xF3 ${NOMBRE_SENAL[caliente]} ${cuando(s[caliente])}`;
  else if (f.corridaAt && hace(f.corridaAt) <= 30 && situacion === "no-contesta") motivo = `le mandaste precio o corrida ${cuando(f.corridaAt)} y no contest\xF3`;
  else if (tibia) motivo = `pregunt\xF3 ${NOMBRE_SENAL[tibia]} ${cuando(s[tibia])}`;
  else if (calor === "perdido") motivo = f.noEscribir ? "pidi\xF3 que no le escribas" : "dijo que ya compr\xF3 o ya no le interesa";
  else if (situacion === "no-contesta") motivo = `no contesta desde ${cuando(f.ultimoAt)}`;
  else motivo = f.ultimoAt ? `\xFAltima pl\xE1tica ${cuando(f.ultimoAt)}` : "";
  return { calor, por, situacion, dias, motivo, senalCaliente: caliente, senalTibia: tibia };
}
var ICONO_CALOR = { caliente: "\u{1F525}", tibio: "\u{1F324}\uFE0F", frio: "\u2744\uFE0F", cerrado: "\u2705", perdido: "\u2716\uFE0F" };

// prueba/js/consulta.js
var DIA4 = 864e5;
var MESES3 = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
var MES_CORTO2 = { ene: 1, feb: 2, abr: 4, jun: 6, jul: 7, sep: 9, sept: 9, set: 9, oct: 10, nov: 11, dic: 12, setiembre: 9, setiempre: 9 };
var MESES_ADIVINABLES = ["septiembre", "octubre", "noviembre", "diciembre", "febrero"];
var NUM2 = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, quince: 15, veinte: 20, treinta: 30 };
function distancia(a2, b) {
  if (Math.abs(a2.length - b.length) > 2) return 9;
  let prev = Array.from({ length: b.length + 1 }, (_2, j) => j);
  for (let i = 1; i <= a2.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a2[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
function mesDe(w2) {
  const i = MESES3.indexOf(w2);
  if (i >= 0) return i + 1;
  if (MES_CORTO2[w2]) return MES_CORTO2[w2];
  if (w2.length >= 5) {
    for (const m of MESES_ADIVINABLES) if (distancia(w2, m) <= (m.length >= 8 ? 2 : 1)) return MESES3.indexOf(m) + 1;
  }
  return 0;
}
function local3(ms2, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", weekday: "short" }).formatToParts(new Date(ms2)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute, dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday) };
}
function medianoche(y2, m, d, tz) {
  const guess = Date.UTC(y2, m - 1, d, 0, 0);
  const l2 = local3(guess, tz);
  return guess - (Date.UTC(l2.y, l2.m - 1, l2.d, l2.h, l2.min) - guess);
}
var iso = (ms2) => new Date(ms2).toISOString();
var rangoMes = (anio, mes, tz) => ({ desde: iso(medianoche(anio, mes, 1, tz)), hasta: iso(medianoche(anio, mes + 1, 1, tz)), meses: [{ mes, anio }] });
function separarMensaje(texto) {
  let orden = String(texto ?? "").trim();
  let mensaje = "";
  const comillas = /[«"“]([^»"”]{3,})[»"”]/.exec(orden);
  if (comillas) {
    mensaje = comillas[1];
    orden = (orden.slice(0, comillas.index) + " " + orden.slice(comillas.index + comillas[0].length)).trim();
  }
  if (!mensaje) {
    const verbo = /\b(diles|dile|decirles|d[ií]ganles|m[aá]ndales|m[aá]ndale|escr[ií]beles|escr[ií]bele|av[ií]sales|av[ií]sale|env[ií]ales|env[ií]ale|com[eé]ntales|recu[eé]rdales|inf[oó]rmales)\s+que\s+([\s\S]{3,})$/i.exec(orden);
    const dicho = /\b(?:con el mensaje|que diga|el mensaje|este mensaje|mensaje)\s*:?\s+(?:de\s+)?(?=\S)([\s\S]{3,})$/i.exec(orden);
    if (verbo) {
      mensaje = verbo[2];
      orden = orden.slice(0, verbo.index + verbo[1].length).trim();
    } else if (dicho && !/^(a|para|de)\s/i.test(dicho[1])) {
      mensaje = dicho[1];
      orden = orden.slice(0, dicho.index).trim();
    }
  }
  if (!mensaje) {
    const i = [...orden].findIndex((c, k, a2) => c === ":" && !(/\d/.test(a2[k - 1] ?? "") && /\d/.test(a2[k + 1] ?? "")));
    if (i >= 0 && orden.slice(i + 1).trim().length >= 3) {
      mensaje = orden.slice(i + 1).trim();
      orden = orden.slice(0, i).trim();
    }
  }
  mensaje = mensaje.trim().replace(/^["«“']+|["»”']+$/g, "").trim();
  if (mensaje) mensaje = mensaje.charAt(0).toUpperCase() + mensaje.slice(1);
  return { orden, mensaje };
}
var RE = {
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
  confirmarCita: / (confirma|confirmales|recuerdales|recordatorio)\w* .*\bcita/
};
function filtrosDe(t, { ahora, tz, alias }) {
  const f = {};
  for (const { modelo, pos } of modelosEn(t, alias)) {
    const antes = t.slice(Math.max(0, pos - 26), pos + 1);
    if (/ (que no sean?|no sean|sin|menos|excepto|salvo|ni|no)( (de|del|la|el|los|las|en))? $/.test(antes)) (f.sinModelos ??= []).push(modelo);
    else (f.modelos ??= []).push(modelo);
  }
  const ahoraL = local3(ahora, tz);
  const palabras = t.trim().split(" ");
  const meses = [];
  palabras.forEach((w2, i) => {
    const m = mesDe(w2);
    if (m) meses.push({ mes: m, i });
  });
  const anioDe = (i) => {
    const sig = palabras[i + 1] === "de" || palabras[i + 1] === "del" ? palabras[i + 2] : palabras[i + 1];
    if (/^(19|20)\d{2}$/.test(sig ?? "")) return Number(sig);
    const resto = ` ${palabras.slice(i + 1, i + 5).join(" ")} `;
    if (/^ (del |de )?(ano|anio) pasado /.test(resto)) return ahoraL.y - 1;
    if (/^ (de |del )?(este|esta) (ano|anio) /.test(resto)) return ahoraL.y;
    return null;
  };
  const anioPorDefecto = (mes) => mes <= ahoraL.m ? ahoraL.y : ahoraL.y - 1;
  let fechaTexto = "";
  if (meses.length) {
    const a2 = meses[0], b = meses.at(-1);
    const entre = meses.length >= 2 && new RegExp(` (de|desde|entre) ${palabras[a2.i]} (a|al|hasta|y) (el mes de )?${palabras[b.i]} `).test(t);
    if (entre) {
      const anioB = anioDe(b.i) ?? anioDe(a2.i) ?? anioPorDefecto(b.mes);
      const anioA = b.mes >= a2.mes ? anioB : anioB - 1;
      const lista = [];
      for (let y2 = anioA, m = a2.mes; y2 < anioB || y2 === anioB && m <= b.mes; m === 12 ? (m = 1, y2++) : m++) lista.push({ mes: m, anio: y2 });
      f.fechas = [{ desde: iso(medianoche(anioA, a2.mes, 1, tz)), hasta: iso(medianoche(anioB, b.mes + 1, 1, tz)), meses: lista, anioDicho: Boolean(anioDe(b.i) ?? anioDe(a2.i)) }];
      fechaTexto = `de ${MESES3[a2.mes - 1]} a ${MESES3[b.mes - 1]} ${anioB}`;
    } else if (/ desde /.test(t) && new RegExp(` desde ${palabras[a2.i]} `).test(t)) {
      const anio = anioDe(a2.i) ?? anioPorDefecto(a2.mes);
      f.fechas = [{ desde: iso(medianoche(anio, a2.mes, 1, tz)), hasta: iso(ahora + DIA4) }];
      fechaTexto = `desde ${MESES3[a2.mes - 1]} ${anio}`;
    } else {
      f.fechas = meses.map(({ mes, i }) => {
        const dicho = anioDe(i);
        return { ...rangoMes(dicho ?? anioPorDefecto(mes), mes, tz), mes, anio: dicho ?? anioPorDefecto(mes), anioDicho: Boolean(dicho) };
      });
      fechaTexto = `en ${f.fechas.map((r) => `${MESES3[r.mes - 1]} ${r.anio}`).join(" o ")}`;
    }
  } else {
    const anio = / (de|del|en|desde) (19|20)(\d{2}) /.exec(t);
    const inicioHoy = medianoche(ahoraL.y, ahoraL.m, ahoraL.d, tz);
    const ultimos = / (ultimos|ultimas|los ultimos|las ultimas|en los ultimos|en las ultimas) (\d{1,3}|un|una|dos|tres|cuatro|cinco|seis|siete|ocho|diez|quince|veinte|treinta) (dias|semanas|meses) /.exec(t);
    if (anio) {
      const y2 = Number(`${anio[2]}${anio[3]}`);
      f.fechas = [{ desde: iso(medianoche(y2, 1, 1, tz)), hasta: iso(medianoche(y2 + 1, 1, 1, tz)), meses: Array.from({ length: 12 }, (_2, i) => ({ mes: i + 1, anio: y2 })), anioDicho: true }];
      fechaTexto = `en ${y2}`;
    } else if (/ (del|el|de este) (ano|anio) pasado /.test(t) && !/ hace /.test(t)) {
      const y2 = ahoraL.y - 1;
      f.fechas = [{ desde: iso(medianoche(y2, 1, 1, tz)), hasta: iso(medianoche(y2 + 1, 1, 1, tz)), meses: Array.from({ length: 12 }, (_2, i) => ({ mes: i + 1, anio: y2 })), anioDicho: true }];
      fechaTexto = `en ${y2}`;
    } else if (ultimos) {
      const n = NUM2[ultimos[2]] ?? Number(ultimos[2]);
      const u = ultimos[3] === "dias" ? 1 : ultimos[3] === "semanas" ? 7 : 30;
      f.fechas = [{ desde: iso(ahora - n * u * DIA4), hasta: iso(ahora + 6e4) }];
      fechaTexto = `en los \xFAltimos ${n} ${ultimos[3] === "dias" ? "d\xEDas" : ultimos[3]}`;
    } else if (/ (ultima semana|ultimo mes) /.test(t)) {
      const n = / ultima semana /.test(t) ? 7 : 30;
      f.fechas = [{ desde: iso(ahora - n * DIA4), hasta: iso(ahora + 6e4) }];
      fechaTexto = n === 7 ? "en la \xFAltima semana" : "en el \xFAltimo mes";
    } else if (/ (de|del|desde|en|que llegaron|que escribieron|que me escribieron|escribieron) hoy | hoy $/.test(t) && !RE.oportunidades.test(t)) {
      f.fechas = [{ desde: iso(inicioHoy), hasta: iso(inicioHoy + DIA4 + 36e5) }];
      fechaTexto = "hoy";
    } else if (/ ayer /.test(t)) {
      f.fechas = [{ desde: iso(medianoche(ahoraL.y, ahoraL.m, ahoraL.d - 1, tz)), hasta: iso(inicioHoy) }];
      fechaTexto = "ayer";
    } else if (/ esta semana /.test(t)) {
      f.fechas = [{ desde: iso(medianoche(ahoraL.y, ahoraL.m, ahoraL.d - (ahoraL.dow + 6) % 7, tz)), hasta: iso(ahora + 6e4) }];
      fechaTexto = "esta semana";
    } else if (/ (semana pasada|la otra semana) /.test(t)) {
      const lunes = ahoraL.d - (ahoraL.dow + 6) % 7;
      f.fechas = [{ desde: iso(medianoche(ahoraL.y, ahoraL.m, lunes - 7, tz)), hasta: iso(medianoche(ahoraL.y, ahoraL.m, lunes, tz)) }];
      fechaTexto = "la semana pasada";
    } else if (/ (este mes|del mes) /.test(t)) {
      f.fechas = [{ ...rangoMes(ahoraL.y, ahoraL.m, tz), mes: ahoraL.m, anio: ahoraL.y }];
      fechaTexto = "este mes";
    } else if (/ (mes pasado|el otro mes) /.test(t)) {
      const y2 = ahoraL.m === 1 ? ahoraL.y - 1 : ahoraL.y, m = ahoraL.m === 1 ? 12 : ahoraL.m - 1;
      f.fechas = [{ ...rangoMes(y2, m, tz), mes: m, anio: y2 }];
      fechaTexto = `el mes pasado (${MESES3[m - 1]})`;
    }
  }
  if (f.fechas) {
    f.fechaTexto = fechaTexto;
    f.fechaDe = / (escribieron|escribio|me escribieron|hablaron|hablamos|platicaron|platicamos|platique|contestaron|activos|activas|movimiento|mensajes|escribe|hablo|platico) /.test(t) ? "actividad" : "llegada";
  }
  const calor = [];
  if (/ (caliente|calientes|hot) /.test(t)) calor.push("caliente");
  if (/ (tibio|tibios|tibia|tibias) /.test(t)) calor.push("tibio");
  if (/ (frio|frios|fria|frias) /.test(t)) calor.push("frio");
  if (/ (perdido|perdidos|perdida|perdidas|descartados) /.test(t)) calor.push("perdido");
  if (/ (vendido|vendidos|vendidas|cerrados|cerradas|ya compraron|compraron conmigo|ventas cerradas) /.test(t)) calor.push("cerrado");
  if (calor.length) f.calor = calor;
  if (/ (no (me )?(contestan|contestaron|responden|respondieron|contesta|responde|han contestado|han respondido)|dejaron de contestar|ya no contestan|me dejaron en visto|en visto|se enfriaron|sin contestarme|no me pelan|ghostearon) /.test(t)) f.situacion = "no-contesta";
  else if (/ (me esperan|esperan respuesta|estan esperando|esperando respuesta|no les he contestado|no he contestado|pendientes|les debo respuesta|debo respuesta|sin respuesta|me escribieron y no) /.test(t)) f.situacion = "te-espera";
  const hace = / (desde hace|hace mas de|mas de|hace|en) (\d{1,3}|un|una|dos|tres|cuatro|cinco|seis|siete|ocho|diez|quince|veinte|treinta) (dia|dias|semana|semanas|mes|meses) /.exec(t);
  if (hace && (f.situacion || / (sin hablar|no he hablado|no hablamos|no platicamos|no les he escrito|no le he escrito|sin escribir|olvidados) /.test(t) || / desde hace | hace mas de /.test(t))) {
    const n = NUM2[hace[2]] ?? Number(hace[2]);
    f.diasSinHablar = n * (/^d/.test(hace[3]) ? 1 : /^s/.test(hace[3]) ? 7 : 30);
    if (f.fechas && !meses.length && f.fechaTexto?.startsWith("en los \xFAltimos")) {
      delete f.fechas;
      delete f.fechaTexto;
      delete f.fechaDe;
    }
  }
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
  if (/ (les |le )?(mande|mandaste|envie|enviaste|pase|pasaste|di|diste) (la |el |su |una )?(corrida|precio|cotizacion|cotizaciones|corridas) /.test(t)) f.corrida = true;
  if (/ (del|por el|por|de los|por los) (anuncio|anuncios|publicidad|face|facebook|instagram|insta|meta) | de (facebook|face|instagram|insta|meta) /.test(t)) f.anuncio = true;
  const etq = / (con (la )?etiqueta|etiquetados como|etiquetadas como|etiquetados|etiquetadas|etiqueta) ([a-z0-9]+( [a-z0-9]+)?) /.exec(t);
  if (etq) {
    const palabrasEtq = etq[3].split(" ").filter((w2) => !["de", "del", "que", "y", "o", "en", "los", "las", "a", "con"].includes(w2));
    if (palabrasEtq.length) f.etiqueta = palabrasEtq.join(" ");
  }
  if (/ (postventa|post venta|ya compraron conmigo|de servicio) /.test(t)) f.tipos = / (incluye|incluyendo|tambien|y los de) (los de )?(postventa|post venta) /.test(t) ? ["cliente", "postventa"] : ["postventa"];
  if (RE.desconocidos.test(t)) f.desconocidos = true;
  const lim = / (los|las|top|primeros|primeras) (\d{1,3}) (?!dias|semanas|meses|anos)/.exec(t) ?? / (\d{1,3}) (mas|clientes|prospectos|interesados) /.exec(t);
  if (lim && !/^(19|20)\d{2}$/.test(lim[2] ?? lim[1])) {
    const n = Number(/^\d+$/.test(lim[2] ?? "") ? lim[2] : lim[1]);
    if (n > 0 && n <= 500) f.limite = n;
  }
  return f;
}
var NOMBRE_CALOR = { caliente: "calientes", tibio: "tibios", frio: "fr\xEDos", perdido: "perdidos", cerrado: "vendidos" };
function describir(f = {}) {
  const p = [];
  if (f.claves?.length) p.push(`los ${f.claves.length} de tu lista`);
  if (f.modelos?.length) p.push(`interesados en ${f.modelos.join(" o ")}`);
  if (f.sinModelos?.length) p.push(`que no sean de ${f.sinModelos.join(" ni ")}`);
  if (f.fechas?.length) p.push(`${f.fechaDe === "actividad" ? "escribieron" : "llegaron"} ${f.fechaTexto || ""}`.trim());
  if (f.calor?.length) p.push(f.calor.map((c) => NOMBRE_CALOR[c] ?? c).join(" o "));
  if (f.situacion) p.push(f.situacion === "te-espera" ? "te esperan respuesta" : "ya no contestan");
  if (f.diasSinHablar) p.push(`sin hablar hace ${f.diasSinHablar}+ d\xEDas`);
  if (f.senales?.length) p.push(`pidieron ${f.senales.map((s) => NOMBRE_SENAL[s] ?? s).join(" o ")}`);
  if (f.corrida) p.push("les mandaste precio o corrida");
  if (f.anuncio) p.push("llegaron por el anuncio");
  if (f.etiqueta) p.push(`con etiqueta \xAB${f.etiqueta}\xBB`);
  if (f.tipos?.includes("postventa")) p.push(f.tipos.includes("cliente") ? "incluye postventa" : "postventa");
  if (f.desconocidos) p.push("incluye chats sin datos de venta");
  if (f.limite) p.push(`los ${f.limite} primeros`);
  return p.join(" \xB7 ") || (f.todos ? "todos tus clientes" : "tus clientes");
}
var CATEGORIAS = ["claves", "modelos", "sinModelos", "fechas", "fechaTexto", "fechaDe", "calor", "situacion", "diasSinHablar", "senales", "corrida", "anuncio", "etiqueta", "tipos", "desconocidos", "limite"];
var hayFiltros = (f) => CATEGORIAS.some((k) => f[k] !== void 0 && !["fechaTexto", "fechaDe"].includes(k));
function entenderConsulta(texto, { ahora = Date.now(), tz = "America/Monterrey", previo = null, modelosExtra = [] } = {}) {
  const ms2 = typeof ahora === "number" ? ahora : new Date(ahora).getTime();
  const limpio = String(texto ?? "").trim().replace(/^\s*\/?\s*sof[ií]a[\s,;:]*/i, "");
  if (!limpio) return null;
  const { orden, mensaje } = separarMensaje(limpio);
  const t = plano(orden.replace(/[¿?¡!]/g, " "));
  const alias = modelosExtra.length ? aliasModelos(modelosExtra) : void 0;
  const base = { mensaje };
  if (RE.difCancelar.test(t)) return { ...base, intencion: "difusion", control: "cancelar" };
  if (RE.difParar.test(t)) return { ...base, intencion: "difusion", control: "parar" };
  if (RE.difSeguir.test(t)) return { ...base, intencion: "difusion", control: "seguir" };
  if (RE.difEstado.test(t)) return { ...base, intencion: "difusion", control: "estado" };
  if (RE.olvidar.test(t)) return { ...base, intencion: "olvidar" };
  if (RE.lecturaEstado.test(t)) return { ...base, intencion: "lectura-estado" };
  if (RE.leer.test(t)) return { ...base, intencion: "leer" };
  const propios = filtrosDe(t, { ahora: ms2, tz, alias });
  if (RE.todos.test(t)) propios.todos = true;
  const vigente = previo?.filtros && ms2 - Number(previo.at ?? 0) < 30 * 6e4 ? previo : null;
  let filtros = propios, seguimiento = null;
  if (vigente && (RE.referencia.test(t) || RE.solo.test(t) || RE.siguiente.test(t) && hayFiltros(propios))) {
    filtros = { ...vigente.filtros, ...propios };
    seguimiento = RE.referencia.test(t) || RE.solo.test(t) ? "agrega" : "cambia";
    if (propios.fechas && !propios.fechaDe) filtros.fechaDe = vigente.filtros.fechaDe;
  }
  const filtrosLimpios = Object.fromEntries(Object.entries(filtros).filter(([, v]) => v !== void 0));
  const out = { ...base, filtros: filtrosLimpios, descripcion: describir(filtrosLimpios), seguimiento };
  if (RE.oportunidades.test(t) && !hayFiltros(propios)) return { ...out, intencion: "oportunidades" };
  if (RE.masivo.test(t) || mensaje && /^ (a|para) (los|las|todos|todas|esos|esas) /.test(t)) {
    const foto = RE.foto.test(t), cita = RE.confirmarCita.test(t) || / (confirmales|confirma) /.test(t) && / citas? /.test(t);
    return { ...out, intencion: "masivo", foto, cita, faltaQuien: !hayFiltros(filtrosLimpios) && !filtrosLimpios.todos };
  }
  if (hayFiltros(propios) || seguimiento || RE.pregunta.test(t)) {
    if (!hayFiltros(filtrosLimpios) && !/ (clientes|prospectos|interesados|interesadas|todos|todas|cartera) /.test(t)) return null;
    return { ...out, intencion: "consulta" };
  }
  return null;
}
function cumple(f, ev, q2 = {}) {
  const tipos = q2.tipos?.length ? q2.tipos : ["cliente", ...q2.desconocidos ? ["desconocido"] : []];
  if (!tipos.includes(f.tipo) || f.negocio && !q2.desconocidos) return false;
  if (q2.modelos?.length && !q2.modelos.some((m) => f.modelos?.includes(m))) return false;
  if (q2.sinModelos?.length && q2.sinModelos.includes(f.modelo)) return false;
  if (q2.fechas?.length && !q2.fechas.some((r) => enRango(f, r, q2.fechaDe))) return false;
  if (q2.calor?.length ? !q2.calor.includes(ev.calor) : ["perdido", "cerrado"].includes(ev.calor)) return false;
  if (q2.situacion && ev.situacion !== q2.situacion) return false;
  if (q2.diasSinHablar && !(ev.dias >= q2.diasSinHablar)) return false;
  if (q2.senales?.length && !q2.senales.some((k) => f.senales?.[k])) return false;
  if (q2.corrida && !f.corridaAt) return false;
  if (q2.anuncio && !f.anuncio) return false;
  if (q2.etiqueta) {
    const buscada = plano(q2.etiqueta).trim();
    if (!(f.etiquetas?.nombres ?? []).some((e) => plano(e).includes(` ${buscada} `) || plano(e).trim() === buscada)) return false;
  }
  return true;
}
function enRango(f, r, fechaDe = "llegada") {
  const dentro = (x) => Boolean(x) && x >= r.desde && x < r.hasta;
  const porEtiqueta = (r.meses ?? (r.mes ? [{ mes: r.mes, anio: r.anio }] : [])).some((m) => (f.mesesEtiqueta ?? []).some((e) => e.mes === m.mes && (e.anio ? e.anio === m.anio : !r.anioDicho)));
  if (fechaDe === "actividad") {
    const meses = r.meses ?? (r.mes ? [{ mes: r.mes, anio: r.anio }] : null);
    if (meses) return meses.some((m) => (f.meses ?? []).includes(`${m.anio}-${String(m.mes).padStart(2, "0")}`)) || porEtiqueta;
    return dentro(f.ultimoInAt) || dentro(f.ultimoAt);
  }
  return dentro(f.primerAt) || porEtiqueta;
}
function filtrosSeguros(x) {
  if (!x || typeof x !== "object" || Array.isArray(x)) return {};
  const txt = (v, n = 40) => String(v ?? "").slice(0, n);
  const lista = (v, ok) => Array.isArray(v) ? [...new Set(v.map((s) => txt(s)).filter(ok))].slice(0, 12) : void 0;
  const fecha = (v) => typeof v === "string" && !Number.isNaN(Date.parse(v)) ? new Date(v).toISOString() : null;
  const out = {
    // Una lista fija de chats («a esos», después de «¿a quién le hablo hoy?»).
    claves: Array.isArray(x.claves) ? [...new Set(x.claves.map(String).filter((s) => /^wa:\d{6,20}$/.test(s)))].slice(0, 500) : void 0,
    modelos: lista(x.modelos, (s) => s.length >= 2),
    sinModelos: lista(x.sinModelos, (s) => s.length >= 2),
    fechas: Array.isArray(x.fechas) ? x.fechas.slice(0, 12).map((r) => ({
      desde: fecha(r?.desde),
      hasta: fecha(r?.hasta),
      ...Number.isInteger(r?.mes) && r.mes >= 1 && r.mes <= 12 ? { mes: r.mes } : {},
      ...Number.isInteger(r?.anio) ? { anio: r.anio } : {},
      ...Array.isArray(r?.meses) ? { meses: r.meses.slice(0, 24).filter((m) => Number.isInteger(m?.mes) && Number.isInteger(m?.anio)).map((m) => ({ mes: m.mes, anio: m.anio })) } : {},
      anioDicho: Boolean(r?.anioDicho)
    })).filter((r) => r.desde && r.hasta) : void 0,
    fechaTexto: x.fechaTexto ? txt(x.fechaTexto, 60) : void 0,
    fechaDe: x.fechaDe === "actividad" ? "actividad" : x.fechas ? "llegada" : void 0,
    calor: lista(x.calor, (s) => ["caliente", "tibio", "frio", "perdido", "cerrado"].includes(s)),
    situacion: ["te-espera", "no-contesta"].includes(x.situacion) ? x.situacion : void 0,
    diasSinHablar: Number.isFinite(Number(x.diasSinHablar)) && Number(x.diasSinHablar) > 0 ? Math.min(3650, Math.round(Number(x.diasSinHablar))) : void 0,
    senales: lista(x.senales, (s) => Object.hasOwn(NOMBRE_SENAL, s)),
    corrida: x.corrida === true || void 0,
    anuncio: x.anuncio === true || void 0,
    etiqueta: x.etiqueta ? txt(x.etiqueta, 40) : void 0,
    tipos: lista(x.tipos, (s) => ["cliente", "postventa", "desconocido"].includes(s)),
    desconocidos: x.desconocidos === true || void 0,
    limite: Number.isInteger(x.limite) && x.limite > 0 ? Math.min(500, x.limite) : void 0,
    todos: x.todos === true || void 0
  };
  for (const k of Object.keys(out)) if (out[k] === void 0 || Array.isArray(out[k]) && !out[k].length) delete out[k];
  return out;
}

// prueba/servidor/lectura.mjs
var DIA5 = 864e5;
var TZ = "America/Monterrey";
var MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
var isoMax2 = (...xs) => xs.filter(Boolean).sort().at(-1) ?? null;
var isoMin2 = (...xs) => xs.filter(Boolean).sort()[0] ?? null;
var ceder = () => new Promise((r) => setTimeout(r, 0));
var RANGO_CALOR = { caliente: 0, tibio: 1, frio: 2, perdido: 3, cerrado: 4 };
var NOMBRE_CALOR2 = { caliente: "caliente", tibio: "tibio", frio: "fr\xEDo", perdido: "perdido", cerrado: "vendido" };
function variantes(numero2) {
  const n = String(numero2 ?? "").replace(/\D/g, "");
  if (n.length === 13 && n.startsWith("521")) return [n, `52${n.slice(3)}`];
  if (n.length === 12 && n.startsWith("52")) return [n, `521${n.slice(2)}`];
  return [n];
}
var deNumero = (mapa, id) => {
  for (const v of variantes(id)) if (mapa?.[v]) return mapa[v];
  return null;
};
var modelosDe = (inventario) => [...new Set((inventario ?? []).map((a2) => a2?.modelo).filter(Boolean))];
var memorias = /* @__PURE__ */ new WeakMap();
function memoriaDe(store) {
  let m = memorias.get(store);
  if (!m) memorias.set(store, m = { cache: /* @__PURE__ */ new Map(), guardadas: null, cola: Promise.resolve() });
  return m;
}
function firmaDe(c, l2, etq, contacto, difAt, extra) {
  const x = l2 ?? {};
  return [
    VERSION_LECTOR,
    c.lastAt,
    c.count,
    c.primerAt,
    x.calor,
    x.calorManual,
    x.tipo,
    x.tipoManual,
    x.personal,
    x.postventa,
    x.noPromociones,
    x.pideBorrar,
    x.interes,
    x.nombreCliente,
    x.nombre,
    x.formaPago,
    x.cita,
    x.actualizado,
    x.at,
    (etq ?? []).join(","),
    contacto ? `${contacto.guardado ?? ""}~${contacto.negocio ? 1 : 0}` : "",
    difAt ?? "",
    extra
  ].join("|");
}
async function insumos(store) {
  const [index, leads, etiquetas, contactos, recientes, inventario, citas] = await Promise.all(
    ["inbox:index", "leads:index", "wa:etiquetas", "wa:contactos", "difusion:recientes", "ventas:inventario", "agenda:citas"].map((k) => store.get(k))
  );
  return { index: index ?? {}, leads: leads ?? {}, etiquetas: etiquetas ?? {}, contactos: contactos ?? {}, recientes: recientes ?? {}, inventario: inventario ?? [], citas: citas ?? [] };
}
function fichas(store, cfg = {}, ins = null) {
  const m = memoriaDe(store);
  const r = m.cola.then(() => calcularFichas(store, cfg, ins, m));
  m.cola = r.catch(() => {
  });
  return r;
}
async function calcularFichas(store, cfg, ins, m) {
  const x = ins ?? await insumos(store);
  const tz = cfg.zonaHoraria || TZ;
  if (!m.guardadas) m.guardadas = await store.get("lectura:fichas") ?? {};
  const modelosExtra = modelosDe(x.inventario);
  const extra = modelosExtra.join(",");
  const out = /* @__PURE__ */ new Map();
  let leidas = 0;
  for (const [clave, c] of Object.entries(x.index)) {
    if (!clave.startsWith("wa:") || clave.endsWith(":0") || !c) continue;
    const id = clave.slice(3);
    const l2 = x.leads[clave];
    const etq = deNumero(x.etiquetas, id);
    const contacto = deNumero(x.contactos, id);
    const firma = firmaDe(c, l2, etq, contacto, x.recientes[clave], extra);
    let hit = m.cache.get(clave);
    if (!hit || hit.firma !== firma) {
      const g = m.guardadas[clave];
      if (g && g.f === firma) hit = { firma, ficha: g.x };
      else {
        const msgs = await store.get(`inbox:c:${clave}`) ?? [];
        hit = { firma, ficha: leerChat({ msgs, conv: c, lead: l2, etiquetas: etq ?? [], contacto, difusionAt: x.recientes[clave], modelosExtra, tz }) };
        m.guardadas[clave] = { f: firma, x: hit.ficha };
        leidas++;
        if (leidas % 50 === 0) await ceder();
      }
      m.cache.set(clave, hit);
    }
    out.set(clave, hit.ficha);
  }
  if (leidas) {
    for (const k of Object.keys(m.guardadas)) if (!out.has(k)) {
      delete m.guardadas[k];
      m.cache.delete(k);
    }
    await store.put("lectura:fichas", m.guardadas);
    const clientes = [...out.values()].filter((f) => f.tipo === "cliente").length;
    const est = await store.get("lectura:estado") ?? {};
    await store.put("lectura:estado", { ...est, chats: out.size, clientes, fichasAt: (/* @__PURE__ */ new Date()).toISOString() });
  }
  return out;
}
async function fichaDe(store, cfg, clave) {
  const x = await insumos(store);
  const c = x.index[clave];
  if (!c || !clave.startsWith("wa:")) return null;
  const id = clave.slice(3);
  const msgs = await store.get(`inbox:c:${clave}`) ?? [];
  return leerChat({ msgs, conv: c, lead: x.leads[clave], etiquetas: deNumero(x.etiquetas, id) ?? [], contacto: deNumero(x.contactos, id), difusionAt: x.recientes[clave], modelosExtra: modelosDe(x.inventario), tz: cfg.zonaHoraria || TZ });
}
function lineaFicha(f, ahora = Date.now(), { conCita = false, tz = TZ } = {}) {
  if (!f) return "";
  const ev = evaluar(f, ahora, { conCita });
  return `\u{1F4DA} ${[f.modelos?.length ? f.modelos.slice(0, 3).join(", ") : null, `${ICONO_CALOR[ev.calor] ?? ""} ${NOMBRE_CALOR2[ev.calor] ?? ev.calor}`, ev.motivo, f.primerAt && `lleg\xF3 ${mesTexto(f.primerAt, tz)}`].filter(Boolean).join(" \xB7 ")}`;
}
var conCitaDe = (citas, ahora) => new Set(citas.filter((c) => c.estado === "apartada" && Date.parse(c.id) > ahora - 7 * DIA5).map((c) => `${c.canal || "wa"}:${c.cliente}`));
function mesTexto(isoFecha, tz) {
  if (!isoFecha) return "";
  const [y2, m] = mesLocal(isoFecha, tz).split("-");
  return `${MESES_CORTOS[Number(m) - 1]} ${y2}`;
}
function filaDe(clave, f, ev, q2, tz) {
  const modelo = q2.modelos?.length ? q2.modelos.includes(f.modelo) ? f.modelo : q2.modelos.find((m) => f.modelos?.includes(m)) ?? f.modelo : f.modelo;
  return {
    clave,
    id: clave.slice(3),
    final: clave.slice(-4),
    nombre: f.nombre || "",
    modelo: modelo || null,
    modelos: f.modelos ?? [],
    calor: ev.calor,
    situacion: ev.situacion,
    motivo: ev.motivo,
    dias: ev.dias,
    ultimo: String(f.ultimoTexto ?? "").slice(0, 90),
    ultimoAt: f.ultimoAt,
    ultimoDir: f.ultimoDir,
    mes: mesTexto(f.primerAt, tz),
    primerAt: f.primerAt
  };
}
var ordenFilas = (a2, b) => (RANGO_CALOR[a2.calor] ?? 9) - (RANGO_CALOR[b.calor] ?? 9) || Number(b.situacion === "te-espera") - Number(a2.situacion === "te-espera") || String(b.ultimoAt ?? "").localeCompare(String(a2.ultimoAt ?? ""));
async function consultar(store, cfg, filtros = {}, ahora = /* @__PURE__ */ new Date(), { max = 50 } = {}) {
  const q2 = filtrosSeguros(filtros);
  const t = ahora.getTime();
  const tz = cfg.zonaHoraria || TZ;
  const x = await insumos(store);
  const todas = await fichas(store, cfg, x);
  const conCita = conCitaDe(x.citas, t);
  const soloEstos = q2.claves ? new Set(q2.claves) : null;
  let filas = [];
  let sinDatos = 0;
  for (const [clave, f] of todas) {
    if (soloEstos && !soloEstos.has(clave)) continue;
    const ev = evaluar(f, t, { conCita: conCita.has(clave) });
    if (!cumple(f, ev, q2)) {
      if (!q2.desconocidos && f.tipo === "desconocido" && !f.negocio && cumple(f, ev, { ...q2, desconocidos: true })) sinDatos++;
      continue;
    }
    filas.push(filaDe(clave, f, ev, q2, tz));
  }
  filas.sort(ordenFilas);
  if (q2.limite) filas = filas.slice(0, q2.limite);
  const cuentas = { caliente: 0, tibio: 0, frio: 0, teEspera: 0, noContesta: 0 };
  for (const r of filas) {
    if (cuentas[r.calor] !== void 0) cuentas[r.calor]++;
    if (r.situacion === "te-espera") cuentas.teEspera++;
    if (r.situacion === "no-contesta") cuentas.noContesta++;
  }
  return { total: filas.length, cuentas, filas: filas.slice(0, max), sinDatos, descripcion: describir(q2), conocidos: todas.size };
}
async function oportunidades(store, cfg, ahora = /* @__PURE__ */ new Date(), { max = 10 } = {}) {
  const t = ahora.getTime();
  const tz = cfg.zonaHoraria || TZ;
  const x = await insumos(store);
  const todas = await fichas(store, cfg, x);
  const conCita = conCitaDe(x.citas, t);
  const hoy = diaLocal(t, tz), manana = diaLocal(t + DIA5, tz);
  const citaPronto = new Set(x.citas.filter((c) => c.estado === "apartada" && [hoy, manana].includes(diaLocal(Date.parse(c.id), tz))).map((c) => `${c.canal || "wa"}:${c.cliente}`));
  const dias = (iso2) => iso2 ? (t - Date.parse(iso2)) / DIA5 : Infinity;
  const lista = [];
  for (const [clave, f] of todas) {
    if (f.tipo !== "cliente" || f.negocio || f.noEscribir || f.perdidoAt || citaPronto.has(clave)) continue;
    if (dias(x.recientes[clave]) < 3) continue;
    if (f.ultimoDir === "out" && dias(f.ultimoManualAt) < 1) continue;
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
  return lista.sort((a2, b) => b.puntos - a2.puntos || String(b.ultimoAt).localeCompare(String(a2.ultimoAt))).slice(0, max);
}
function diaLocal(ms2, tz) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms2));
  } catch {
    return new Date(ms2).toISOString().slice(0, 10);
  }
}
async function audienciaConsulta(store, cfg, filtros = {}, ahora = /* @__PURE__ */ new Date(), { propio = "" } = {}) {
  const q2 = filtrosSeguros(filtros);
  const t = ahora.getTime();
  const tz = cfg.zonaHoraria || TZ;
  const x = await insumos(store);
  const todas = await fichas(store, cfg, x);
  const conCita = conCitaDe(x.citas, t);
  const soloEstos = q2.claves ? new Set(q2.claves) : null;
  const viejoOk = (q2.fechas ?? []).some((r) => Date.parse(r.desde) < t - 365 * DIA5) || (q2.diasSinHablar ?? 0) >= 300;
  const propio10 = String(propio ?? "").replace(/\D/g, "").slice(-10);
  const lista = [];
  const excluidos = { personal: 0, noEscribir: 0, recientes: 0, viejos: 0 };
  for (const [clave, f] of todas) {
    if (propio10 && clave.endsWith(propio10) || soloEstos && !soloEstos.has(clave)) continue;
    const ev = evaluar(f, t, { conCita: conCita.has(clave) });
    if (!cumple(f, ev, q2)) continue;
    const l2 = x.leads[clave] ?? {};
    if (l2.personal || l2.tipo === "personal") {
      excluidos.personal++;
      continue;
    }
    if (f.noEscribir || l2.noPromociones || l2.pideBorrar) {
      excluidos.noEscribir++;
      continue;
    }
    if (x.recientes[clave] && t - Date.parse(x.recientes[clave]) < 3 * DIA5) {
      excluidos.recientes++;
      continue;
    }
    if (!viejoOk && f.ultimoAt && t - Date.parse(f.ultimoAt) > 365 * DIA5) {
      excluidos.viejos++;
      continue;
    }
    const r = filaDe(clave, f, ev, q2, tz);
    lista.push({ clave, id: r.id, final: r.final, nombre: r.nombre, modelo: r.modelo, calor: r.calor, situacion: r.situacion, mes: r.mes, dias: r.dias, ultimoAt: f.ultimoAt, primerAt: f.primerAt, motivo: r.motivo });
  }
  lista.sort(ordenFilas);
  return { lista: q2.limite ? lista.slice(0, q2.limite) : lista, excluidos, descripcion: describir(q2) };
}
var topeDifusion = (lista) => lista.length && lista.filter((d) => (d.dias ?? 0) > 60).length / lista.length > 0.3 ? 50 : 200;
async function importarHistorial(store, chats = [], { max = 500 } = {}) {
  const cambios = /* @__PURE__ */ new Map();
  let mensajes = 0;
  const index0 = await store.get("inbox:index") ?? {};
  for (const ch of chats) {
    const vs2 = variantes(ch?.id);
    if (!/^\d{6,20}$/.test(vs2[0])) continue;
    const peer = vs2.find((v) => index0[`wa:${v}`]) ?? vs2.find((v) => cambios.has(`wa:${v}`)) ?? vs2[0];
    const clave = `wa:${peer}`;
    const nombre = String(ch.nombre ?? "").trim().slice(0, 60);
    const nuevos = [];
    for (const m of ch.mensajes ?? []) {
      if (!m?.id || !m.at || Number.isNaN(Date.parse(m.at))) continue;
      const dir = m.dir === "out" ? "out" : "in";
      nuevos.push({ id: String(m.id), dir, type: m.type || "text", text: String(m.text ?? "").slice(0, 4e3), at: new Date(m.at).toISOString(), ...dir === "out" ? { desdeApp: true } : {}, ...m.broadcast ? { broadcast: true } : {} });
    }
    const lista = await store.get(`inbox:c:${clave}`) ?? [];
    const ids = new Set(lista.map((m) => m.id).filter(Boolean));
    let agregados = 0;
    for (const m of nuevos) if (!ids.has(m.id)) {
      ids.add(m.id);
      lista.push(m);
      agregados++;
    }
    const previo = cambios.get(clave);
    if (!agregados) {
      if (index0[clave] && !index0[clave].name && nombre && !previo) cambios.set(clave, { id: peer, name: nombre, count: 0 });
      continue;
    }
    const primero = isoMin2(...lista.map((m) => m.at));
    lista.sort((a2, b) => String(a2.at).localeCompare(String(b.at)));
    if (lista.length > max) lista.splice(0, lista.length - max);
    await store.put(`inbox:c:${clave}`, lista);
    mensajes += agregados;
    const ult = lista.at(-1);
    const salientes = lista.filter((m) => m.dir === "out" && !m.auto);
    cambios.set(clave, {
      id: peer,
      name: nombre || previo?.name || "",
      count: (previo?.count ?? 0) + agregados,
      lastAt: ult.at,
      lastText: String(ult.text || (ult.type && ult.type !== "text" ? `[${ult.type}]` : "")).slice(0, 200),
      lastDir: ult.dir,
      lastInAt: isoMax2(...lista.filter((m) => m.dir === "in").map((m) => m.at)),
      lastManualAt: isoMax2(...salientes.map((m) => m.at)),
      lastAppAt: isoMax2(...salientes.filter((m) => m.desdeApp).map((m) => m.at)),
      primerAt: isoMin2(primero, previo?.primerAt)
    });
  }
  if (cambios.size) {
    const index = await store.get("inbox:index") ?? {};
    for (const [clave, c] of cambios) {
      const b = index[clave];
      if (!b) {
        if (!c.lastAt) continue;
        index[clave] = {
          channel: "wa",
          id: c.id,
          name: c.name,
          lastAt: c.lastAt,
          lastText: c.lastText,
          lastDir: c.lastDir,
          lastInAt: c.lastInAt ?? null,
          count: c.count,
          primerAt: c.primerAt,
          ...c.lastManualAt ? { lastManualAt: c.lastManualAt } : {},
          ...c.lastAppAt ? { lastAppAt: c.lastAppAt } : {}
        };
        continue;
      }
      const masNuevo = c.lastAt && (!b.lastAt || c.lastAt > b.lastAt);
      const manual = isoMax2(b.lastManualAt, c.lastManualAt), app = isoMax2(b.lastAppAt, c.lastAppAt);
      index[clave] = {
        ...b,
        name: b.name || c.name || "",
        ...masNuevo ? { lastAt: c.lastAt, lastText: c.lastText, lastDir: c.lastDir } : {},
        lastInAt: isoMax2(b.lastInAt, c.lastInAt),
        count: (b.count ?? 0) + c.count,
        primerAt: isoMin2(b.primerAt, c.primerAt),
        ...manual ? { lastManualAt: manual } : {},
        ...app ? { lastAppAt: app } : {}
      };
    }
    await store.put("inbox:index", index);
  }
  return { chats: [...cambios.values()].filter((c) => c.count).length, mensajes };
}
function chatsDeEventos(body) {
  const porPeer = /* @__PURE__ */ new Map();
  const fecha = (ts2) => {
    const d = new Date(Number(ts2) * 1e3);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  };
  const texto = (m) => m.text?.body ?? m[m.type]?.caption ?? "";
  const chat = (peer) => {
    if (!porPeer.has(peer)) porPeer.set(peer, { id: peer, nombre: "", mensajes: [] });
    return porPeer.get(peer);
  };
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
var leyendo = false;
async function estadoLectura(store) {
  const e = await store.get("lectura:estado") ?? {};
  return { leyendo, chats: e.chats ?? 0, clientes: e.clientes ?? 0, hechos: e.hechos ?? 0, total: e.total ?? 0, mensajes: e.mensajes ?? 0, at: e.at ?? null, error: e.error ?? null, aviso: e.aviso ?? null, fichasAt: e.fichasAt ?? null, fase: e.fase ?? null };
}
async function leerWhatsApp(env, store, cfg = {}, { lote = 25, pausaMs = 1500 } = {}) {
  if (leyendo) return estadoLectura(store);
  if (!env.WA_WEB?.estado?.().ok) throw Object.assign(new Error("WhatsApp no est\xE1 vinculado en la computadora."), { status: 409 });
  if (env.SIN_ESPERA) pausaMs = 0;
  leyendo = true;
  const guardar = async (cambios) => {
    const e = await store.get("lectura:estado") ?? {};
    await store.put("lectura:estado", { ...e, ...cambios });
  };
  try {
    await guardar({ inicio: (/* @__PURE__ */ new Date()).toISOString(), error: null, aviso: null, hechos: 0, total: 0, mensajes: 0 });
    let hechos = 0, mensajes = 0;
    if (env.WA_WEB.leerHistorial) {
      let cursor = await store.get("lectura:cursor") ?? {};
      for (let vuelta = 0; vuelta < 1e3; vuelta++) {
        const r = await env.WA_WEB.leerHistorial({ cursor, lote });
        const imp = await importarHistorial(store, r.chats ?? []);
        cursor = r.cursor ?? cursor;
        await store.put("lectura:cursor", cursor);
        hechos = r.hechos ?? hechos + (r.revisados ?? (r.chats ?? []).length);
        mensajes += imp.mensajes;
        await guardar({ hechos, total: r.total ?? hechos, mensajes, fase: "historial" });
        if (!r.faltan) break;
        if (r.pesado) {
          await guardar({ aviso: `Le\xED ${numero(hechos)} de ${numero(r.total ?? hechos)} chats; sigo en la pr\xF3xima lectura para no llenar la memoria.` });
          break;
        }
        if (pausaMs) await new Promise((ok) => setTimeout(ok, pausaMs));
      }
      if (env.WA_WEB.etiquetasPorChat) {
        const e = await env.WA_WEB.etiquetasPorChat().catch(() => null);
        if (e) await store.put("wa:etiquetas", e);
      }
      if (env.WA_WEB.contactosGuardados) {
        const c = await env.WA_WEB.contactosGuardados().catch(() => null);
        if (c) await store.put("wa:contactos", c);
      }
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
    await guardar({ at: (/* @__PURE__ */ new Date()).toISOString(), chats: todas.size, clientes: [...todas.values()].filter((f) => f.tipo === "cliente").length, hechos, mensajes });
  } catch (e) {
    await guardar({ error: e.message ?? String(e), at: (/* @__PURE__ */ new Date()).toISOString() }).catch(() => {
    });
    throw e;
  } finally {
    leyendo = false;
  }
  return estadoLectura(store);
}
var MENSAJE_BASE = "\xA1Hola {nombre}! \xBFSigues buscando {modelo}? Esta semana te puedo armar una corrida a tu medida o apartarte una prueba de manejo. Si ya no te interesa, dime y no te escribo m\xE1s \u{1F642}";
function mensajeDifusion(dicho) {
  const m = String(dicho ?? "").trim();
  if (!m) return MENSAJE_BASE;
  const s = m.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  return /\{nombre\}/.test(m) || /^[¡!]?\s*(hola|buen|que tal|feliz|saludos)/.test(s) ? m : `\xA1Hola {nombre}! ${m}`;
}
var lineaFila = (r, i) => `${i + 1}. ${r.nombre || `\u2026${r.final}`}${r.modelo ? ` \u2014 ${r.modelo}` : ""} ${ICONO_CALOR[r.calor] ?? ""} ${r.motivo || ""}`.replace(/\s+/g, " ").trim();
var cuentasTexto = (c) => [c.caliente && `\u{1F525} ${c.caliente}`, c.tibio && `\u{1F324}\uFE0F ${c.tibio}`, c.frio && `\u2744\uFE0F ${c.frio}`, c.teEspera && `\u23F3 ${c.teEspera} te esperan`].filter(Boolean).join(" \xB7 ");
var numero = (n) => Number(n ?? 0).toLocaleString("es-MX");
function textoLectura(e) {
  if (e.leyendo) return `\u{1F4DA} Leyendo tu WhatsApp${e.total ? `: ${numero(e.hechos)} de ${numero(e.total)} chats` : "\u2026"} (sin contestarle a nadie).`;
  if (!e.chats) return "\u{1F4DA} Todav\xEDa no he le\xEDdo tus chats. Dime \xABlee todos los chats\xBB y lo hago sin contestarle a nadie.";
  return `\u{1F4DA} Conozco ${numero(e.chats)} chats \xB7 ${numero(e.clientes)} clientes${e.at ? ` (\xFAltima lectura ${haceTexto(e.at)})` : ""}.${e.error ? `
\u26A0\uFE0F La \xFAltima lectura fall\xF3: ${e.error}` : ""}${e.aviso ? `
\u23F8\uFE0F ${e.aviso}` : ""}`;
}
async function jarvisConsulta(env, store, cfg, texto, ahora = /* @__PURE__ */ new Date(), { leerEnFondo = true, soloConFiltros = false } = {}) {
  const tz = cfg.zonaHoraria || TZ;
  const ctx = await store.get("jarvis:contexto");
  const c = entenderConsulta(texto, { ahora: ahora.getTime(), tz, previo: ctx, modelosExtra: modelosDe(await store.get("ventas:inventario")) });
  if (!c || c.intencion === "difusion") return null;
  if (soloConFiltros && (c.intencion !== "consulta" || !Object.keys(c.filtros ?? {}).some((k) => !["situacion", "fechaTexto", "fechaDe", "todos"].includes(k)))) return null;
  const recordar = (filtros, descripcion) => store.put("jarvis:contexto", { filtros, descripcion, at: ahora.getTime() });
  switch (c.intencion) {
    case "olvidar":
      await store.put("jarvis:contexto", null);
      return { tipo: "consulta", consulta: null, respuesta: "\u{1F9F9} Listo, empiezo de cero. \xBFQu\xE9 buscas? (ej. \xABinteresados en CR-V\xBB, \xABclientes de octubre\xBB)" };
    case "lectura-estado": {
      const e = await estadoLectura(store);
      return { tipo: "lectura", lectura: e, respuesta: textoLectura(e) };
    }
    case "leer": {
      if (!env.WA_WEB?.estado?.().ok) return { tipo: "lectura", lectura: await estadoLectura(store), respuesta: "\u{1F4DA} Para leer tus chats, WhatsApp tiene que estar vinculado en la computadora." };
      if (leerEnFondo) leerWhatsApp(env, store, cfg).catch((e) => console.warn(`Lectura: ${e.message ?? e}`));
      return { tipo: "lectura", lectura: { ...await estadoLectura(store), leyendo: true }, respuesta: "\u{1F4DA} Va: leo todo tu WhatsApp sin contestarle a nadie. Tarda unos minutos; mientras tanto puedes seguir pregunt\xE1ndome." };
    }
    case "oportunidades": {
      const filas = await oportunidades(store, cfg, ahora);
      if (!filas.length) return { tipo: "oportunidades", resultado: { filas }, respuesta: `\u{1F3AF} Hoy no veo a nadie urgente. ${textoLectura(await estadoLectura(store))}` };
      await recordar({ claves: filas.map((r) => r.clave) }, `los ${filas.length} de \xAB\xBFa qui\xE9n le hablo hoy?\xBB`);
      return { tipo: "oportunidades", resultado: { filas }, respuesta: `\u{1F3AF} *A qui\xE9n hablarle hoy* (los ${filas.length} con m\xE1s chance):
${filas.map(lineaFila).join("\n")}` };
    }
    case "masivo": {
      if (c.foto || c.cita) return { tipo: "masivo", flujo: "orden" };
      if (c.faltaQuien) return { tipo: "pregunta", respuesta: "\u{1F4E3} \xBFA qui\xE9nes? Dime por ejemplo \xABm\xE1ndales a los interesados en CR-V de octubre: \u2026\xBB o \xABa los calientes diles que\u2026\xBB. A todos tus clientes solo si me dices \xABa todos\xBB." };
      const propio = String(env.WA_WEB?.estado?.()?.phone ?? "").replace(/\D/g, "");
      const aud = await audienciaConsulta(store, cfg, c.filtros, ahora, { propio });
      await recordar(c.filtros, c.descripcion);
      if (!aud.lista.length) return { tipo: "consulta", consulta: c.filtros, descripcion: c.descripcion, resultado: { total: 0, filas: [] }, respuesta: `\u{1F4E3} No hay a qui\xE9n mandarle con eso (${c.descripcion}).${aud.excluidos.recientes ? ` ${aud.excluidos.recientes} ya recibieron una difusi\xF3n hace menos de 3 d\xEDas.` : ""}` };
      return {
        tipo: "masivo",
        consulta: c.filtros,
        mensaje: mensajeDifusion(c.mensaje),
        descripcion: c.descripcion,
        total: aud.lista.length,
        respuesta: `\u{1F4E3} Para: ${c.descripcion} (${aud.lista.length}). Te ense\xF1o la lista y el mensaje para que lo revises antes de mandar.`
      };
    }
    case "consulta": {
      const r = await consultar(store, cfg, c.filtros, ahora);
      await recordar(c.filtros, c.descripcion);
      if (!r.total) {
        return {
          tipo: "consulta",
          consulta: c.filtros,
          descripcion: c.descripcion,
          resultado: r,
          respuesta: `\u{1F50E} No encontr\xE9 clientes con eso (${c.descripcion}).${r.sinDatos ? ` Hay ${r.sinDatos} chat(s) m\xE1s sin datos de venta: dime \xABincluye desconocidos\xBB.` : ""}
${textoLectura(await estadoLectura(store))}`
        };
      }
      const mas = r.total - Math.min(r.total, 8);
      return {
        tipo: "consulta",
        consulta: c.filtros,
        descripcion: c.descripcion,
        resultado: r,
        respuesta: [
          `\u{1F50E} *${c.descripcion.charAt(0).toUpperCase() + c.descripcion.slice(1)}*: ${r.total}`,
          cuentasTexto(r.cuentas),
          r.filas.slice(0, 8).map(lineaFila).join("\n"),
          mas > 0 ? `\u2026y ${mas} m\xE1s.` : "",
          r.sinDatos ? `(+${r.sinDatos} chats sin datos de venta)` : "",
          "Para escribirles: \xABm\xE1ndales: tu mensaje\xBB."
        ].filter(Boolean).join("\n")
      };
    }
  }
  return null;
}

// prueba/servidor/core.mjs
var VERSION = "conector-1.2";
var MAX_MSGS = 500;
var CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type" };
var json = (body, status2 = 200) => new Response(JSON.stringify(body), { status: status2, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...CORS } });
var fail = (error, status2 = 400) => json({ ok: false, error }, status2);
var invalido = (msg) => Object.assign(new Error(msg), { status: 400 });
var borrar = (store, key) => store.delete ? store.delete(key) : store.put(key, null);
function ahoraDe(opciones) {
  const v = typeof opciones?.ahora === "function" ? opciones.ahora() : opciones?.ahora;
  return v ? new Date(v) : /* @__PURE__ */ new Date();
}
var enc = new TextEncoder();
function sameSecret(a2, b) {
  const x = enc.encode(String(a2 ?? ""));
  const y2 = enc.encode(String(b ?? ""));
  if (!y2.length || x.length !== y2.length) return false;
  let d = 0;
  for (let i = 0; i < x.length; i++) d |= x[i] ^ y2[i];
  return d === 0;
}
async function hmacHex(secret, body) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, body));
  return [...sig].map((b) => b.toString(16).padStart(2, "0")).join("");
}
var DESDE_APP = {
  WA_TOKEN: /^\S{20,600}$/,
  WA_PHONE_NUMBER_ID: /^\d{1,25}$/,
  WA_WABA_ID: /^\d{1,25}$/,
  META_APP_SECRET: /^[a-f0-9]{16,64}$/i,
  META_VERIFY_TOKEN: /^[\w.-]{6,100}$/,
  FB_PAGE_ID: /^\d{1,25}$/,
  FB_PAGE_TOKEN: /^\S{20,600}$/,
  IG_USER_ID: /^\d{1,25}$/,
  ASESOR_WHATSAPP: /^\d{10,15}$/,
  ANTHROPIC_API_KEY: /^sk-ant-\S{10,300}$/,
  ANTHROPIC_MODEL: /^claude-[a-z0-9-]{2,60}$/,
  PUBLIC_URL: /^https:\/\/[^\s/?#]+(\/[^\s?#]*)?$/,
  META_APP_ID: /^\d{5,25}$/,
  META_ES_CONFIG_ID: /^\d{5,25}$/,
  // registro integrado de Meta (coexistencia)
  CF_ACCOUNT_ID: /^[a-f0-9]{32}$/i,
  CF_API_TOKEN: /^\S{20,600}$/,
  // Workers AI REST API; el secreto nunca se devuelve a la app
  LOCAL_AI_URL: /^https?:\/\/[^\s?#]+$/,
  LOCAL_AI_MODEL: /^[\w.:/-]{2,80}$/,
  LOCAL_AI_KEY: /^\S{4,300}$/
  // IA local (Ollama) en otro equipo
};
var SECRETOS = /* @__PURE__ */ new Set(["WA_TOKEN", "META_APP_SECRET", "FB_PAGE_TOKEN", "ANTHROPIC_API_KEY", "CF_API_TOKEN", "LOCAL_AI_KEY"]);
async function conConexion(env, store) {
  const d = await store.get("conexion:meta") ?? {};
  const extra = Object.fromEntries(Object.keys(DESDE_APP).filter((k) => typeof d[k] === "string" && d[k]).map((k) => [k, d[k]]));
  return Object.keys(extra).length ? { ...env, ...extra } : env;
}
async function guardarConexion(env, store, datos) {
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) throw invalido("Faltan los datos");
  const actual = await store.get("conexion:meta") ?? {};
  for (const [k, v] of Object.entries(datos)) {
    if (!Object.hasOwn(DESDE_APP, k)) throw invalido(`Dato desconocido: ${k}`);
    const t = String(v ?? "").trim().replace(/\/+$/, "");
    if (!t) {
      delete actual[k];
      continue;
    }
    if (!DESDE_APP[k].test(t)) throw invalido(`${k} no tiene el formato esperado`);
    actual[k] = t;
  }
  if (!actual.META_VERIFY_TOKEN && !env.META_VERIFY_TOKEN) actual.META_VERIFY_TOKEN = `sofia-${nuevoId().slice(0, 16)}`;
  await store.put("conexion:meta", actual);
}
async function vistaConexion(env, store, base) {
  const d = await store.get("conexion:meta") ?? {};
  const efectivo = await conConexion(env, store);
  const configurado = Object.fromEntries(Object.keys(DESDE_APP).map((k) => [k, d[k] ? "app" : env[k] ? "servidor" : null]));
  const visibles = Object.fromEntries(Object.keys(DESDE_APP).filter((k) => !SECRETOS.has(k) && efectivo[k]).map((k) => [k, efectivo[k]]));
  return { configurado, valores: visibles, webhook: { url: `${publicBase(efectivo, base)}/webhook/meta`, verifyToken: efectivo.META_VERIFY_TOKEN ?? null } };
}
var graphUrl = (env) => (env.META_GRAPH_URL || "https://graph.facebook.com/v23.0").replace(/\/+$/, "");
var waReady = (env) => Boolean(env.WA_TOKEN && env.WA_PHONE_NUMBER_ID);
var fbReady = (env) => Boolean(env.FB_PAGE_ID && env.FB_PAGE_TOKEN);
var igReady = (env) => Boolean(env.IG_USER_ID && env.FB_PAGE_TOKEN);
async function graph(env, path, { method = "GET", token, body, form } = {}) {
  const res = await fetch(`${graphUrl(env)}/${path}`, {
    method,
    headers: { ...token ? { authorization: `Bearer ${token}` } : {}, ...body ? { "content-type": "application/json" } : {} },
    body: form ?? (body ? JSON.stringify(body) : void 0)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    const e = data.error ?? {};
    const mensaje = e.error_user_msg || e.message || `Meta respondi\xF3 ${res.status}`;
    const referencia = [
      e.code != null ? `c\xF3digo ${e.code}` : "",
      e.error_subcode != null ? `subc\xF3digo ${e.error_subcode}` : "",
      e.fbtrace_id ? `referencia ${e.fbtrace_id}` : ""
    ].filter(Boolean).join(" \xB7 ");
    throw new Error(referencia ? `${mensaje} (${referencia})` : mensaje);
  }
  return data;
}
var DIA_MS = 24 * 3600 * 1e3;
var marcasRecientes = (marcas, hasta) => Object.fromEntries(Object.entries(marcas ?? {}).filter(([, at2]) => new Date(hasta) - new Date(at2) < 30 * DIA_MS));
var isoMax3 = (...xs) => xs.filter(Boolean).sort().at(-1) ?? null;
var isoMin3 = (...xs) => xs.filter(Boolean).sort()[0] ?? null;
async function addMessage(store, channel, peer, name, msg, autoKey, extra, { historial = false } = {}) {
  const key = `${channel}:${peer}`;
  const list = await store.get(`inbox:c:${key}`) ?? [];
  if (msg.id && list.some((m) => m.id === msg.id)) {
    if (name) {
      const index2 = await store.get("inbox:index") ?? {};
      if (index2[key] && !index2[key].name) {
        index2[key].name = name;
        await store.put("inbox:index", index2);
      }
      const leads = await store.get("leads:index") ?? {};
      if (leads[key] && !leads[key].nombre) {
        leads[key].nombre = name;
        await store.put("leads:index", leads);
      }
    }
    return null;
  }
  const primeroVisto = isoMin3(list[0]?.at, msg.at);
  if (historial) {
    let i = list.length;
    while (i > 0 && String(list[i - 1].at ?? "") > String(msg.at ?? "")) i--;
    list.splice(i, 0, msg);
  } else list.push(msg);
  if (list.length > MAX_MSGS) list.splice(0, list.length - MAX_MSGS);
  await store.put(`inbox:c:${key}`, list);
  const index = await store.get("inbox:index") ?? {};
  const prev = index[key] ?? null;
  const base = prev ?? { channel, id: peer, count: 0 };
  const texto = String(msg.text || (msg.media ? `[${msg.type}]` : "")).slice(0, 200);
  const primerAt = isoMin3(base.primerAt, primeroVisto);
  if (historial) {
    const masNuevo = !base.lastAt || String(msg.at) >= String(base.lastAt);
    index[key] = {
      ...base,
      name: base.name || name || "",
      ...masNuevo ? { lastAt: msg.at, lastText: texto, lastDir: msg.dir } : {},
      lastInAt: msg.dir === "in" ? isoMax3(base.lastInAt, msg.at) : base.lastInAt ?? null,
      count: (base.count ?? 0) + 1,
      primerAt,
      ...msg.dir === "out" && !msg.auto ? { lastManualAt: isoMax3(base.lastManualAt, msg.at) } : {},
      ...extra ?? {},
      ...extra?.lastAppAt ? { lastAppAt: isoMax3(base.lastAppAt, extra.lastAppAt) } : {}
    };
  } else {
    index[key] = {
      ...base,
      name: name || base.name || "",
      lastAt: msg.at,
      lastText: texto,
      lastDir: msg.dir,
      lastInAt: msg.dir === "in" ? msg.at : base.lastInAt ?? null,
      count: (base.count ?? 0) + 1,
      primerAt,
      ...msg.dir === "out" && !msg.auto ? { lastManualAt: msg.at } : {},
      ...autoKey ? { autoAt: marcasRecientes({ ...base.autoAt, [autoKey]: msg.at }, msg.at) } : {},
      ...extra ?? {}
    };
  }
  await store.put("inbox:index", index);
  return { prev };
}
var ORDEN_ESTADO = { sent: 1, delivered: 2, read: 3 };
async function setStatus(store, channel, peer, id, status2) {
  const k = `inbox:c:${channel}:${peer}`;
  const list = await store.get(k);
  const m = list?.find((x) => x.id === id);
  if (!m || m.status === status2 || ORDEN_ESTADO[status2] < ORDEN_ESTADO[m.status]) return;
  m.status = status2;
  await store.put(k, list);
}
function waText(m) {
  switch (m.type) {
    case "text":
      return m.text?.body ?? "";
    case "image":
    case "video":
    case "document":
    case "audio":
    case "sticker":
      return m[m.type]?.caption ?? "";
    case "button":
      return m.button?.text ?? "";
    case "interactive":
      return m.interactive?.button_reply?.title ?? m.interactive?.list_reply?.title ?? "";
    case "location":
      return `\u{1F4CD} ${m.location?.latitude},${m.location?.longitude}`;
    case "reaction":
      return m.reaction?.emoji ?? "";
    default:
      return `[${m.type}]`;
  }
}
var PERFIL = 6;
var AGENTE_BASE = {
  perfil: PERFIL,
  activo: true,
  zonaHoraria: "America/Monterrey",
  horario: { dias: [1, 2, 3, 4, 5, 6], inicio: "09:00", fin: "19:00" },
  // 0 = domingo, 1 = lunes … 6 = sábado
  bienvenida: "\xA1Hola {nombre}! Gracias por escribir. En un momento te atiendo.",
  fueraDeHorario: "\xA1Hola {nombre}! Gracias por escribir a Honda. Cu\xE9ntame, \xBFqu\xE9 modelo est\xE1s buscando? Te ayudo por aqu\xED.",
  reglas: [],
  // [ { palabras: ["precio", "cuánto cuesta"], respuesta: "…" } ]
  esperaHoras: 12,
  // no repetir la misma respuesta automática al mismo contacto antes de N horas
  pausaMinutos: 30,
  // si el asesor contestó a mano hace menos de N minutos, el agente no interrumpe
  asesor: "Mario Abarca",
  agencia: "Honda",
  marca: "Honda",
  direccion: "",
  // la manda Sofía cuando preguntan «¿dónde están?»
  mapa: "",
  // link de Google Maps (https://…)
  ventas: { ...VENTAS_BASE, ia: true },
  // vendedora (agenda citas); apagada = solo lo de arriba
  estilo: { ejemplos: [], deChats: [], notas: "" },
  // cómo escribe el asesor: con IA, Sofía habla como él
  corridas: ""
  // corridas del asesor (enganche 20/30/40/50 %), tal cual: con IA son las únicas cifras de crédito que da
};
var MAX_CORRIDAS = 12e3;
var MAX_REGLAS = 50;
var MAX_TEXTO_AUTO = 1e3;
var MIN_ESPERA_HORAS = 1;
var HORA3 = /^([01]\d|2[0-3]):[0-5]\d$/;
var SIN_RESPUESTA = /* @__PURE__ */ new Set(["reaction", "system", "unsupported", "errors", "ephemeral"]);
var DIAS2 = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
function zonaValida(zona) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: zona });
    return true;
  } catch {
    return false;
  }
}
function textoAuto(v, campo) {
  const t = String(v ?? "").trim();
  if (t.length > MAX_TEXTO_AUTO) throw invalido(`${campo}: m\xE1ximo ${MAX_TEXTO_AUTO} caracteres`);
  return t;
}
function numeroEntre(v, porDefecto, min, max) {
  const n = Number(v ?? porDefecto);
  return Number.isFinite(n) && n >= 0 ? Math.min(Math.max(n, min), max) : porDefecto;
}
function normalizarConfig(c) {
  const h2 = { ...AGENTE_BASE.horario, ...c.horario ?? {} };
  if (!HORA3.test(h2.inicio) || !HORA3.test(h2.fin)) throw invalido("El horario va como HH:MM, por ejemplo 09:00 y 19:00");
  if (!Array.isArray(h2.dias)) throw invalido("Los d\xEDas del horario deben ser una lista");
  const numeros = h2.dias.map((d) => /^\s*[0-7]\s*$/.test(String(d)) ? Number(d) % 7 : NaN);
  if (numeros.some(Number.isNaN)) throw invalido("Los d\xEDas del horario van del 0 (domingo) al 6 (s\xE1bado)");
  const dias = [...new Set(numeros)].sort((a2, b) => a2 - b);
  const zonaHoraria = String(c.zonaHoraria || AGENTE_BASE.zonaHoraria);
  if (!zonaValida(zonaHoraria)) throw invalido(`Zona horaria desconocida: ${zonaHoraria}`);
  if (!Array.isArray(c.reglas)) throw invalido("Las reglas deben ser una lista");
  if (c.reglas.length > MAX_REGLAS) throw invalido(`M\xE1ximo ${MAX_REGLAS} reglas`);
  const reglas = c.reglas.map((r, i) => {
    const palabras = (Array.isArray(r?.palabras) ? r.palabras : String(r?.palabras ?? "").split(",")).map((p) => String(p).trim()).filter(Boolean);
    const respuesta = textoAuto(r?.respuesta, `Regla ${i + 1}`);
    if (!palabras.length || !respuesta) throw invalido(`La regla ${i + 1} necesita palabras y respuesta`);
    return { palabras, respuesta };
  });
  return {
    activo: Boolean(c.activo),
    zonaHoraria,
    horario: { dias, inicio: h2.inicio, fin: h2.fin },
    bienvenida: textoAuto(c.bienvenida, "Bienvenida"),
    fueraDeHorario: textoAuto(c.fueraDeHorario, "Fuera de horario"),
    reglas,
    esperaHoras: numeroEntre(c.esperaHoras, AGENTE_BASE.esperaHoras, MIN_ESPERA_HORAS, 720),
    pausaMinutos: numeroEntre(c.pausaMinutos, AGENTE_BASE.pausaMinutos, 0, 1440),
    asesor: String(c.asesor ?? "").trim().slice(0, 80),
    agencia: String(c.agencia ?? "").trim().slice(0, 80),
    marca: String(c.marca ?? AGENTE_BASE.marca).trim().slice(0, 40) || AGENTE_BASE.marca,
    direccion: String(c.direccion ?? "").trim().slice(0, 200),
    mapa: /^https:\/\/\S+$/.test(String(c.mapa ?? "").trim()) ? String(c.mapa).trim().slice(0, 300) : "",
    ventas: normalizarVentas(c.ventas),
    estilo: normalizarEstilo(c.estilo),
    corridas: textoCorridas(c.corridas),
    perfil: PERFIL
  };
}
function textoCorridas(v) {
  const t = String(v ?? "").replace(/\r\n?/g, "\n").trim();
  if (t.length > MAX_CORRIDAS) throw invalido(`Corridas: m\xE1ximo ${MAX_CORRIDAS} caracteres`);
  return t;
}
function normalizarEstilo(e = {}) {
  const lista = (x) => (Array.isArray(x) ? x : []).map((t) => String(t ?? "").trim().slice(0, 300)).filter((t) => t.length >= 3).slice(0, 40);
  return { ejemplos: lista(e?.ejemplos), deChats: lista(e?.deChats), notas: String(e?.notas ?? "").trim().slice(0, 600) };
}
function normalizarVentas(v = {}) {
  const b = AGENTE_BASE.ventas;
  const entre = (x, porDefecto, min, max) => {
    const n = Number(x ?? porDefecto);
    return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : porDefecto;
  };
  const plazos = Array.isArray(v.plazos) ? [...new Set(v.plazos.map(Number).filter((n) => Number.isInteger(n) && n >= 6 && n <= 96))].sort((x, y2) => x - y2).slice(0, 6) : b.plazos;
  return {
    activo: v.activo === void 0 ? b.activo : Boolean(v.activo),
    tasaAnual: Math.round(entre(v.tasaAnual, b.tasaAnual, 0, 80) * 100) / 100,
    engancheMinimo: entre(v.engancheMinimo, b.engancheMinimo, 0, 90),
    plazos: plazos.length ? plazos : b.plazos,
    horasConAsesor: entre(v.horasConAsesor, b.horasConAsesor, 0, 168),
    presentacion: textoAuto(v.presentacion, "Presentaci\xF3n"),
    ia: v.ia === void 0 ? b.ia : Boolean(v.ia),
    seguimiento: v.seguimiento === void 0 ? b.seguimiento : Boolean(v.seguimiento),
    resumenDiario: v.resumenDiario === void 0 ? b.resumenDiario : Boolean(v.resumenDiario),
    soloNuevos: v.soloNuevos !== false,
    // modo seguro: solo prospectos nuevos que Mario no ha tocado
    modoRespuesta: v.modoRespuesta === "prueba" ? "prueba" : "clientes",
    telefonoPrueba: String(v.telefonoPrueba ?? "").replace(/\D/g, "").slice(0, 15)
  };
}
async function leerConfig(store) {
  let c = await store.get("agente:config");
  if (c && !c.marca) c = { ...c, activo: true, asesor: c.asesor || AGENTE_BASE.asesor, agencia: c.agencia || AGENTE_BASE.agencia, marca: AGENTE_BASE.marca, ventas: { ...c.ventas ?? {}, activo: true, ia: true } };
  if (c && (c.perfil ?? 1) < PERFIL) {
    const perfilAnterior = c.perfil ?? 1;
    c = { ...c, perfil: PERFIL, asesor: ["", "Mario", "Lic. Mario Abarca"].includes(c.asesor ?? "") ? AGENTE_BASE.asesor : c.asesor };
    if (perfilAnterior < 5 && Number(c.ventas?.horasConAsesor ?? 12) === 12) c.ventas = { ...c.ventas, horasConAsesor: 0 };
    if (/Soy Sofía/i.test(c.ventas?.presentacion ?? "")) c.ventas = { ...c.ventas, presentacion: "" };
    if (/Mario Abarca/i.test(c.ventas?.presentacion ?? "")) c.ventas = { ...c.ventas, presentacion: "" };
    if (/en este momento estoy fuera de horario/i.test(c.fueraDeHorario ?? "")) c.fueraDeHorario = AGENTE_BASE.fueraDeHorario;
    if (/Soy Mario Abarca, de Honda/i.test(c.fueraDeHorario ?? "")) c.fueraDeHorario = AGENTE_BASE.fueraDeHorario;
  }
  return { ...AGENTE_BASE, ...c ?? {}, horario: { ...AGENTE_BASE.horario, ...c?.horario ?? {} }, ventas: { ...AGENTE_BASE.ventas, ...c?.ventas ?? {} } };
}
function enHorario(cfg, ahora) {
  let partes;
  try {
    partes = new Intl.DateTimeFormat("en-US", { timeZone: cfg.zonaHoraria, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(ahora);
  } catch {
    return true;
  }
  const p = Object.fromEntries(partes.map((x) => [x.type, x.value]));
  const { dias, inicio, fin } = cfg.horario;
  if (!dias.includes(DIAS2[p.weekday])) return false;
  const hhmm = `${p.hour}:${p.minute}`;
  if (inicio === fin) return true;
  return inicio < fin ? hhmm >= inicio && hhmm < fin : hhmm >= inicio || hhmm < fin;
}
function huella(s) {
  let h2 = 2166136261;
  for (let i = 0; i < s.length; i++) h2 = Math.imul(h2 ^ s.charCodeAt(i), 16777619);
  return (h2 >>> 0).toString(36);
}
function elegirRespuesta(cfg, e, ahora) {
  const candidatas = [];
  if (e.primero && cfg.bienvenida) candidatas.push(cfg.bienvenida);
  if (cfg.fueraDeHorario && !enHorario(cfg, ahora)) candidatas.push(cfg.fueraDeHorario);
  for (const r of cfg.reglas) if (r.palabras.some((p) => contienePalabra(e.texto, p))) candidatas.push(r.respuesta);
  const espera = Math.max(Number(cfg.esperaHoras) || 0, MIN_ESPERA_HORAS) * 3600 * 1e3;
  return candidatas.find((t) => {
    const antes = e.prev?.autoAt?.[huella(t)];
    return !antes || ahora - new Date(antes) >= espera;
  });
}
async function responderSolo(env, store, cfg, e, ahora) {
  if (!cfg.activo) return false;
  if (ahora - new Date(e.at) > DIA_MS) return false;
  const pausa = cfg.pausaMinutos * 60 * 1e3;
  if (pausa && e.prev?.lastManualAt && ahora - new Date(e.prev.lastManualAt) < pausa) return false;
  if (contestaElAsesor(cfg, e, ahora)) return false;
  const plantilla = elegirRespuesta(cfg, e, ahora);
  if (!plantilla) return false;
  const text = rellenar(plantilla, { nombre: primerNombre(e.nombre), asesor: cfg.asesor, agencia: cfg.agencia || "la agencia" });
  if (!text) return false;
  try {
    await sendMessage(env, store, { channel: e.canal, to: e.id, text }, { ahora, autoKey: huella(plantilla) });
  } catch (err) {
    const errores = await store.get("agente:errores") ?? [];
    errores.unshift({ at: ahora.toISOString(), canal: e.canal, id: e.id, error: err.message ?? String(err) });
    await store.put("agente:errores", errores.slice(0, 20));
  }
  return true;
}
var MAX_AUTOS = 200;
var MAX_FOTO_AUTO = 5 * 1024 * 1024;
var CALLA_SOFIA = /* @__PURE__ */ new Set(["no-entendi", "menu"]);
var DIAS_NUEVO = 3;
var esSaludoDeMario = (m) => /soy mario abarca/i.test(m.text ?? "") && /asesor comercial|con qui[eé]n tengo el gusto|buen fin/i.test(m.text ?? "");
function esProspectoNuevo(platica, ficha, ahora) {
  if (ficha?.postventa || ficha?.personal || ficha?.tipo === "postventa" || ficha?.tipo === "personal") return false;
  const fechas = platica.map((m) => Date.parse(m.at)).filter(Number.isFinite);
  if (fechas.length && ahora - Math.min(...fechas) > DIAS_NUEVO * DIA_MS) return false;
  return !platica.some((m) => m.dir === "out" && !m.auto && !esSaludoDeMario(m));
}
async function responderVentas(env, store, cfg, e, ahora, base) {
  if (!cfg.activo) return false;
  if (ahora - new Date(e.at) > DIA_MS) return false;
  const pausa = cfg.pausaMinutos * 60 * 1e3;
  if (!e.pruebaLocal && pausa && e.prev?.lastManualAt && ahora - new Date(e.prev.lastManualAt) < pausa) return false;
  if (!e.pruebaLocal && contestaElAsesor(cfg, e, ahora)) return false;
  const ficha = (await store.get("leads:index") ?? {})[`${e.canal}:${e.id}`];
  if (!e.pruebaLocal && ficha?.personal && ficha.fondoMotor) return false;
  const pl\u00E1tica = await store.get(`inbox:c:${e.canal}:${e.id}`) ?? [];
  if (!e.pruebaLocal && cfg.ventas.soloNuevos !== false && !esProspectoNuevo(pl\u00E1tica, ficha, ahora)) return false;
  const inventario = await inventarioVendedora(store, publicBase(env, base), true);
  const historial = async () => pl\u00E1tica.map((m) => ({ dir: m.dir, text: m.text }));
  const libres = await libresDe(store, cfg, ahora);
  const r = await pensarVenta(env, cfg, inventario, e.prev?.venta ?? {}, { texto: e.texto, nombre: e.nombre, primero: e.primero, pruebaLocal: e.pruebaLocal === true }, historial, ahora, libres);
  if (r.errorIA) await anotarError(store, e, `IA: ${r.errorIA}`, ahora);
  if (r.motivo === "personal") r.lead = { ...r.lead, personal: true, tipo: "personal" };
  if (!e.pruebaLocal && cfg.ventas.soloNuevos !== false && CALLA_SOFIA.has(r.motivo)) r.respuestas = [];
  if (!e.pruebaLocal && ficha?.personal && !ficha.fondoMotor && r.motivo !== "personal") {
    if (["no-entendi", "menu", "gracias", "emoji", "nombre-dicho", "acuse", ""].includes(r.motivo)) {
      r.respuestas = [];
      r.lead = {};
    } else r.lead = { ...r.lead, personal: false, tipo: "cliente" };
  }
  if (!e.pruebaLocal) {
    if (Object.keys(r.lead).length) await actualizarLead(store, e, r.lead, ahora);
    if (r.reserva) await apartarCita(env, store, cfg, e, r, ahora);
    await avisarSiToca(env, store, cfg, e, r, ahora);
    if (env.WA_WEB?.etiquetar && Object.keys(r.lead).length) {
      const etiquetas = [
        r.lead.quiereAsesor && "Asesor",
        (r.lead.cita || r.reserva) && "Cita",
        (r.lead.calor === "caliente" || r.lead.quiereAsesor && !r.lead.postventa || r.reserva) && "Caliente",
        r.lead.interes && !r.lead.quiereAsesor && !r.lead.cita && !r.reserva && "Prospecto"
      ].filter(Boolean);
      if (etiquetas.length) await env.WA_WEB.etiquetar({ to: e.id, etiquetas }).catch(() => {
      });
    }
  }
  for (const [i, m] of r.respuestas.entries()) {
    try {
      await sendMessage(
        env,
        store,
        { channel: e.canal, to: e.id, text: m.texto, ...m.foto ? { image: m.foto } : {} },
        { ahora, autoKey: `venta:${r.motivo}`, indice: i === r.respuestas.length - 1 ? { venta: r.conv } : void 0 }
      );
    } catch (err) {
      await anotarError(store, e, err.message ?? String(err), ahora);
      break;
    }
  }
  return r.respuestas.length > 0;
}
async function inventarioVendedora(store, pub, soloHttps) {
  const ok = !soloHttps || pub.startsWith("https://");
  return (await store.get("ventas:inventario") ?? []).map((a2) => ({ ...a2, foto: a2.fotoId && ok ? `${pub}/media/${a2.fotoId}` : null }));
}
async function citasActivas(store, ahora) {
  return (await store.get("agenda:citas") ?? []).filter((x) => x.estado !== "cancelada" && new Date(x.id) > ahora - 2 * 3600 * 1e3);
}
async function libresDe(store, cfg, ahora) {
  const ocupadas = (await citasActivas(store, ahora)).map((x) => x.id);
  return horariosLibres({ horario: cfg.horario, zonaHoraria: cfg.zonaHoraria, ocupadas, ahora });
}
async function apartarCita(env, store, cfg, e, r, ahora) {
  const citas = await store.get("agenda:citas") ?? [];
  if (citas.some((x) => x.id === r.reserva.id && x.estado !== "cancelada")) return false;
  const lead = (await store.get("leads:index") ?? {})[`${e.canal}:${e.id}`] ?? {};
  const cita = { id: r.reserva.id, texto: r.reserva.texto, canal: e.canal, cliente: e.id, nombre: lead.nombreCliente || e.nombre || "", interes: lead.interes ?? "", resumen: lead.resumen ?? "", creada: ahora.toISOString(), estado: "apartada" };
  for (const x of citas) if (x.canal === e.canal && x.cliente === e.id && x.estado === "apartada") x.estado = "cancelada";
  citas.push(cita);
  await store.put("agenda:citas", citas.filter((x) => new Date(x.id) > ahora - 30 * DIA_MS).slice(-500));
  return true;
}
async function avisarSiToca(env, store, cfg, e, r, ahora) {
  const citas = await store.get("agenda:citas") ?? [];
  const cita = citas.find((x) => x.canal === e.canal && x.cliente === e.id && x.estado === "apartada" && !x.avisada);
  const lead = (await store.get("leads:index") ?? {})[`${e.canal}:${e.id}`] ?? {};
  if (!cita) {
    if (!r.lead.quiereAsesor && !r.lead.duda) return;
    const vigilado = await store.get(`aviso:pide:ultimo:${e.canal}:${e.id}`);
    if (vigilado && ahora - new Date(vigilado) < 30 * 6e4) return;
    const clave = `aviso:${r.lead.quiereAsesor ? "" : "duda:"}${e.canal}:${e.id}`;
    const antes = await store.get(clave);
    if (antes && ahora - new Date(antes) < (r.lead.quiereAsesor ? 12 : 1) * 3600 * 1e3) return;
    await store.put(clave, ahora.toISOString());
    await avisarAsesor(env, store, cfg, e, null, ahora, r.lead.quiereAsesor ? lead : { ...lead, quiereAsesor: false, duda: r.lead.duda });
    return;
  }
  if (!lead.nombreCliente && !r.lead.quiereAsesor) return;
  Object.assign(cita, { nombre: lead.nombreCliente || cita.nombre, interes: lead.interes || cita.interes, resumen: lead.resumen || cita.resumen, avisada: true });
  await store.put("agenda:citas", citas);
  await avisarAsesor(env, store, cfg, e, cita, ahora, lead);
}
async function avisarAMario(env, store, texto, ahora) {
  const vinculado = env.WA_WEB?.estado?.();
  const numero2 = String(env.ASESOR_WHATSAPP || (vinculado?.ok ? vinculado.phone : "") || "").replace(/\D/g, "");
  if (!numero2 || !(vinculado?.ok || waReady(env))) return false;
  try {
    await sendMessage(env, store, { channel: "wa", to: numero2.length === 10 ? `52${numero2}` : numero2, text: texto }, { ahora });
    return true;
  } catch (err) {
    console.warn(`Aviso a Mario: ${err.message ?? err}`);
    return false;
  }
}
var fichaCorta = (clave, l2 = {}) => [
  `${l2.nombreCliente || l2.nombre || "Cliente"} \xB7 \u2026${String(clave).slice(-4)}`,
  l2.interes && `\u{1F697} ${l2.interes}${l2.calor ? ` \xB7 ${l2.calor}` : ""}${l2.formaPago ? ` \xB7 ${l2.formaPago}` : ""}`,
  l2.resumen && `\u{1F9E0} ${l2.resumen}`,
  l2.siguiente && `\u27A1\uFE0F ${l2.siguiente}`,
  l2.notas?.length && `\u{1F4DD} ${l2.notas.slice(-3).map((n) => n.texto).join(" \xB7 ")}`,
  clave.startsWith("wa:") && `Abrir chat: https://wa.me/${clave.slice(3)}`
].filter(Boolean).join("\n");
async function recordatoriosPendientes(store) {
  return (await store.get("jarvis:recordatorios") ?? []).filter((r) => !r.hecho).sort((a2, b) => a2.at - b.at);
}
async function ordenJarvis(env, store, texto, ahora = /* @__PURE__ */ new Date(), { conIA = true } = {}) {
  const cfg = await leerConfig(store);
  const tz = cfg.zonaHoraria || "America/Monterrey";
  const t0 = ahora.getTime();
  const control = entenderConsulta(texto, { ahora: t0, tz });
  if (control?.intencion === "difusion") return difusionPorJarvis(store, control.control, ahora);
  let o = entenderOrden(texto, t0, tz);
  const pend = await store.get("jarvis:pendiente");
  if (pend && pend.vence > t0 && (!o || o.accion === "falta-cuando" || o.accion === "citas")) {
    const c = leerCuando(texto, t0, tz);
    if (c) {
      o = { accion: "recordar", texto: pend.texto, at: c.at };
      await borrar(store, "jarvis:pendiente");
    }
  }
  if (!o || o.accion === "masivo" || o.accion === "pendientes") {
    const r = await jarvisConsulta(env, store, cfg, texto, ahora, { soloConFiltros: o?.accion === "pendientes" });
    if (r) return r;
  }
  if (!o && conIA && motoresIA(env, "chat").length) {
    const r = await preguntarIA(env, {
      system: `Traduce la orden de ${cfg.asesor || "Mario"} (asesor de ventas de autos) a una acci\xF3n. Acciones: recordar (quiere que le recuerdes algo; en \xABcuando\xBB copia la fecha/hora tal cual la dijo, ej. \xABma\xF1ana a las 10\xBB), nota (anotar un dato de un cliente), cliente (pregunta por un cliente), citas (pregunta por citas; dia 0 hoy, 1 ma\xF1ana), personal (un contacto no es cliente), apagar, prender, recordatorios, masivo (mandar mensajes a varios clientes), ninguna (no es una orden). En \xABtexto\xBB va la tarea o la nota sin la fecha.`,
      messages: [{ role: "user", content: String(texto).slice(0, 500) }]
    }, { tarea: "chat", max: 150, esquema: { type: "object", properties: { accion: { type: "string" }, texto: { type: "string" }, cuando: { type: "string" }, dia: { type: "number" } }, required: ["accion", "texto", "cuando"], additionalProperties: false } }).catch(() => null);
    if (r?.accion === "recordar") {
      const c = leerCuando(r.cuando || texto, t0, tz);
      o = c ? { accion: "recordar", texto: r.texto || texto, at: c.at } : { accion: "falta-cuando", texto: r.texto || texto };
    } else if (["nota", "cliente", "personal"].includes(r?.accion)) o = { accion: r.accion, texto: r.accion === "nota" ? r.texto || texto : texto };
    else if (r?.accion === "citas") o = { accion: "citas", dia: r.dia === 1 ? 1 : 0 };
    else if (["apagar", "prender", "recordatorios", "masivo"].includes(r?.accion)) o = { accion: r.accion };
  }
  if (!o) return { tipo: "no-entendi", respuesta: `No te entend\xED \u{1F648}. Esto es lo que puedo hacer:

${AYUDA_JARVIS}` };
  const leads = await store.get("leads:index") ?? {};
  const index = await store.get("inbox:index") ?? {};
  const quien = (x) => buscarCliente(x, { ...Object.fromEntries(Object.entries(index).filter(([k, c]) => k.startsWith("wa:") && !leads[k] && c?.name).map(([k, c]) => [k, { nombre: c.name, at: c.lastAt }])), ...leads });
  const fichaParaMario = (clave) => leads[clave] ??= leadMinimo(clave, index[clave], ahora);
  switch (o.accion) {
    case "ayuda":
      return { tipo: "ayuda", respuesta: AYUDA_JARVIS };
    case "masivo":
      return { tipo: "masivo" };
    case "falta-cuando":
      await store.put("jarvis:pendiente", { texto: o.texto, vence: t0 + 15 * 6e4 });
      return { tipo: "pregunta", respuesta: `\xBFPara cu\xE1ndo te recuerdo \xAB${o.texto}\xBB? (ej. \xABma\xF1ana a las 10\xBB, \xABen 2 horas\xBB, \xABel jueves en la tarde\xBB)` };
    case "recordar": {
      const c = quien(o.texto);
      const lista = await store.get("jarvis:recordatorios") ?? [];
      const nuevo = { id: `r${t0.toString(36)}${Math.random().toString(36).slice(2, 5)}`, texto: o.texto, at: o.at, hecho: false, avisado: false, creado: ahora.toISOString(), ...c ? { clave: c.clave, nombre: c.nombreCliente || c.nombre || "" } : {} };
      await store.put("jarvis:recordatorios", [...lista.filter((r) => !r.hecho || t0 - r.at < 30 * DIA_MS), nuevo].slice(-300));
      return { tipo: "recordatorio", recordatorio: nuevo, respuesta: `\u23F0 Listo, te lo recuerdo ${cuandoTexto(o.at, ahora, tz)}: \xAB${o.texto}\xBB.${c ? `
Cliente: ${c.nombreCliente || c.nombre || "\u2026" + c.clave.slice(-4)}${c.ambiguo ? ` (hay ${c.ambiguo} con ese nombre; tom\xE9 el m\xE1s reciente)` : ""}` : ""}` };
    }
    case "recordatorios": {
      const p = await recordatoriosPendientes(store);
      if (!p.length) return { tipo: "lista", respuesta: "No tienes recordatorios pendientes \u{1F44C}" };
      return { tipo: "lista", recordatorios: p, respuesta: `\u{1F4CB} Tus recordatorios:
${p.map((r, i) => `${i + 1}. ${cuandoTexto(r.at, ahora, tz)} \u2014 ${r.texto}${r.avisado ? " (ya te avis\xE9)" : ""}`).join("\n")}

Para quitar uno: *sofia listo 2*` };
    }
    case "hecho": {
      const lista = await store.get("jarvis:recordatorios") ?? [];
      const p = lista.filter((r) => !r.hecho).sort((a2, b) => a2.at - b.at);
      const c = o.n ? null : quien(o.texto);
      const elegidos = o.n ? [p[o.n - 1]].filter(Boolean) : c ? p.filter((r) => r.clave === c.clave) : p.filter((r) => r.avisado).slice(-1);
      if (!elegidos.length) return { tipo: "lista", respuesta: o.n ? `No hay recordatorio ${o.n}. Escribe *sofia recordatorios* para ver la lista.` : "\xBFCu\xE1l? Escribe *sofia recordatorios* y luego *sofia listo 2*." };
      for (const r of elegidos) r.hecho = true;
      await store.put("jarvis:recordatorios", lista);
      return { tipo: "hecho", respuesta: `\u2705 Hecho: ${elegidos.map((r) => `\xAB${r.texto}\xBB`).join(", ")}.` };
    }
    case "nota": {
      const c = quien(o.texto);
      if (!c) {
        const notas = await store.get("jarvis:notas") ?? [];
        await store.put("jarvis:notas", [...notas, { texto: o.texto, at: ahora.toISOString() }].slice(-200));
        return { tipo: "nota", respuesta: `\u{1F4DD} Anotado: \xAB${o.texto}\xBB. (No vi a qu\xE9 cliente va; qued\xF3 en tus notas generales.)` };
      }
      const l2 = fichaParaMario(c.clave);
      l2.notas = [...l2.notas ?? [], { texto: o.texto, at: ahora.toISOString() }].slice(-30);
      await store.put("leads:index", leads);
      return { tipo: "nota", respuesta: `\u{1F4DD} Anotado en la ficha de ${l2.nombreCliente || l2.nombre || "\u2026" + c.clave.slice(-4)}: \xAB${o.texto}\xBB.` };
    }
    case "cliente": {
      const c = quien(o.texto);
      if (!c) {
        const r = await jarvisConsulta(env, store, cfg, texto, ahora);
        if (r) return r;
        return { tipo: "cliente", respuesta: "No encontr\xE9 a ese cliente. Dime su nombre como est\xE1 en WhatsApp o los \xFAltimos 4 d\xEDgitos de su n\xFAmero." };
      }
      const chat = await store.get(`inbox:c:${c.clave}`) ?? [];
      const ult = chat.filter((m) => String(m.text ?? "").trim()).slice(-3).map((m) => `${m.dir === "in" ? "\xC9l/ella" : m.auto ? "Sof\xEDa" : "T\xFA"}: ${String(m.text).replace(/\s+/g, " ").slice(0, 120)}`).join("\n");
      const recs = (await recordatoriosPendientes(store)).filter((r) => r.clave === c.clave);
      const leido = lineaFicha(await fichaDe(store, cfg, c.clave), t0, { tz });
      return { tipo: "cliente", clave: c.clave, respuesta: `\u{1F50E} ${fichaCorta(c.clave, leads[c.clave] ?? { nombre: c.nombre })}${leido ? `
${leido}` : ""}${recs.length ? `
\u23F0 ${recs.map((r) => `${cuandoTexto(r.at, ahora, tz)}: ${r.texto}`).join(" \xB7 ")}` : ""}${ult ? `

\xDAltimo:
${ult}` : ""}${c.ambiguo ? `
(Hay ${c.ambiguo} con ese nombre; te ense\xF1o el m\xE1s reciente.)` : ""}` };
    }
    case "personal":
    case "cliente-si": {
      const c = quien(o.texto);
      if (!c) return { tipo: "cliente", respuesta: "\xBFQui\xE9n? Dime su nombre como est\xE1 en WhatsApp o los \xFAltimos 4 d\xEDgitos." };
      const personal = o.accion === "personal";
      Object.assign(fichaParaMario(c.clave), { personal, tipo: personal ? "personal" : "cliente", fondoMotor: "mario", tipoManual: true, ...personal ? {} : { postventa: false } });
      await store.put("leads:index", leads);
      const n = leads[c.clave].nombreCliente || leads[c.clave].nombre || "\u2026" + c.clave.slice(-4);
      return { tipo: "cliente", respuesta: personal ? `\u{1F465} Listo: ${n} es personal. Ya no le contesto ni le escribo.` : `\u{1F4BC} Listo: ${n} es cliente.` };
    }
    case "apagar":
    case "prender": {
      const activo = o.accion === "prender";
      await store.put("agente:config", normalizarConfig({ ...cfg, activo }));
      let pausada = false;
      if (!activo) {
        const ev = await store.get("revivir:estado") ?? {};
        if (ev.activa) await store.put("revivir:estado", { ...ev, activa: false });
        const d = await store.get("difusion:actual");
        if (d?.estado === "enviando") {
          d.estado = "parada";
          await store.put("difusion:actual", d);
          pausada = true;
        }
      }
      return { tipo: "estado", respuesta: activo ? "\u25B6\uFE0F Prendida: contesto solo a prospectos nuevos que t\xFA no has tocado (modo seguro)." : `\u23F8\uFE0F Apagada: no le contesto a nadie ni reviso clientes. Los avisos y recordatorios te siguen llegando.${pausada ? "\n\u{1F4E3} Tambi\xE9n paus\xE9 la difusi\xF3n; para seguir: \xABsigue la difusi\xF3n\xBB." : ""}` };
    }
    case "citas": {
      const l2 = relojLocal(cfg, new Date(t0 + o.dia * DIA_MS)).fecha;
      const citas = (await store.get("agenda:citas") ?? []).filter((x) => x.estado === "apartada" && relojLocal(cfg, new Date(x.id)).fecha === l2).sort((a2, b) => a2.id.localeCompare(b.id));
      return { tipo: "citas", respuesta: citas.length ? `\u{1F4C5} Citas ${o.dia ? "ma\xF1ana" : "hoy"}:
${citas.map((x) => `\u2022 ${cuandoTexto(Date.parse(x.id), ahora, tz).replace(/^(hoy|mañana) /, "")} \u2014 ${x.nombre || "Cliente"}${x.interes ? ` (${String(x.interes).replace(/^Honda /, "")})` : ""} \xB7 wa.me/${x.cliente}`).join("\n")}` : `No hay citas ${o.dia ? "ma\xF1ana" : "hoy"}.` };
    }
    case "resumen":
    case "pendientes": {
      const index2 = await store.get("inbox:index") ?? {};
      const esperando = Object.entries(index2).filter(([k, c]) => k.startsWith("wa:") && c.lastDir === "in" && t0 - Date.parse(c.lastAt) < 3 * DIA_MS && !leads[k]?.personal);
      const recs = (await recordatoriosPendientes(store)).filter((r) => relojLocal(cfg, new Date(r.at)).fecha === relojLocal(cfg, ahora).fecha);
      const calientes = Object.values(leads).filter((l2) => l2.calor === "caliente" && !l2.personal && !l2.postventa).length;
      return { tipo: "resumen", respuesta: `\u2600\uFE0F Tu d\xEDa:
\u2022 ${esperando.length} chat(s) esperando respuesta (\xFAltimos 3 d\xEDas)
\u2022 ${recs.length} recordatorio(s) hoy
\u2022 ${calientes} cliente(s) calientes
\u2022 Sof\xEDa: ${cfg.activo ? "prendida (modo seguro)" : "apagada"}${esperando.length ? `

Esperando:
${esperando.sort((a2, b) => String(b[1].lastAt).localeCompare(String(a2[1].lastAt))).slice(0, 8).map(([k, c]) => `\u2022 ${leads[k]?.nombreCliente || c.name || "\u2026" + k.slice(-4)}: ${String(c.lastText ?? "").slice(0, 70)}`).join("\n")}` : ""}` };
    }
  }
  return { tipo: "no-entendi", respuesta: AYUDA_JARVIS };
}
async function dispararRecordatorios(env, store, ahora) {
  const lista = await store.get("jarvis:recordatorios") ?? [];
  const tocan = lista.filter((r) => !r.hecho && !r.avisado && r.at <= ahora.getTime());
  if (!tocan.length || !env.WA_WEB?.estado?.().ok && !waReady(env)) return 0;
  const leads = await store.get("leads:index") ?? {};
  let n = 0;
  for (const r of tocan) {
    r.avisado = true;
    await store.put("jarvis:recordatorios", lista);
    const texto = `\u23F0 *Recordatorio:* ${r.texto}${r.clave ? `

${fichaCorta(r.clave, leads[r.clave] ?? { nombre: r.nombre })}` : ""}

Cuando lo hagas: *sofia listo*`;
    if (await avisarAMario(env, store, texto, ahora)) n++;
  }
  return n;
}
async function vigilarPeticion(env, store, e, ahora) {
  if (e.canal !== "wa" || !String(e.texto ?? "").trim() || ahora - new Date(e.at) > 30 * 6e4) return 0;
  const pide = peticionesDe(e.texto);
  if (!pide.length) return 0;
  const clave = `${e.canal}:${e.id}`;
  const l2 = (await store.get("leads:index") ?? {})[clave] ?? {};
  if (l2.personal && l2.tipoManual) return 0;
  if (e.prev?.lastManualAt && ahora - new Date(e.prev.lastManualAt) < 15 * 6e4) return 0;
  const nuevos = [];
  for (const p of pide) {
    const k = `aviso:pide:${p.id}:${clave}`;
    const antes = await store.get(k);
    if (antes && ahora - new Date(antes) < 6 * 36e5) continue;
    await store.put(k, ahora.toISOString());
    nuevos.push(p);
  }
  if (!nuevos.length) return 0;
  await store.put(`aviso:pide:ultimo:${clave}`, ahora.toISOString());
  const texto = `\u{1F514} *${nuevos.map((p) => p.titulo).join(" + ")}*
\xAB${String(e.texto).replace(/\s+/g, " ").slice(0, 300)}\xBB
Esto no lo puedo resolver yo: te toca a ti.

${fichaCorta(clave, { nombre: e.nombre, ...l2 })}

Para record\xE1rtelo: *sofia recu\xE9rdame marcarle a ${(l2.nombreCliente || e.nombre || "este cliente").split(" ")[0]} en 1 hora*`;
  return await avisarAMario(env, store, texto, ahora) ? nuevos.length : 0;
}
async function avisarAsesor(env, store, cfg, e, cita, ahora, lead = {}) {
  const vinculado = env.WA_WEB?.estado?.();
  const numero2 = String(env.ASESOR_WHATSAPP || (vinculado?.ok ? vinculado.phone : "") || "").replace(/\D/g, "");
  if (!numero2 || !(vinculado?.ok || waReady(env))) return;
  const nombre = cita?.nombre || lead.nombreCliente || e.nombre || "Cliente";
  const interes = cita?.interes || lead.interes;
  const resumen = cita?.resumen || lead.resumen;
  const pago = lead.formaPago === "contado" ? "De contado" : lead.formaPago === "credito" ? `Cr\xE9dito${lead.enganche ? ` \xB7 enganche ${pesos(lead.enganche)}` : lead.enganchePct ? ` \xB7 enganche ${lead.enganchePct}%` : ""}` : "";
  const ultima = (await store.get(`inbox:c:${e.canal}:${e.id}`) ?? []).slice(-8).map((m) => `${m.dir === "in" ? nombre : cfg.asesor || "Mario"}: ${String(m.text ?? "").trim()}`).filter((x) => !x.endsWith(": ")).join("\n").slice(-900);
  const corrida = lead.mensualidad ? `Mensualidad mencionada: ${pesos(lead.mensualidad)}${lead.plazo ? ` a ${lead.plazo} meses` : ""}` : "";
  const soloDuda = !cita && !lead.quiereAsesor && lead.duda;
  const siguiente = cita ? "Confirmar la visita y recibirlo en agencia" : soloDuda ? "Contestarle ese dato; Sof\xEDa sigue la pl\xE1tica mientras" : lead.quiereAsesor ? "Contactarlo y retomar la conversaci\xF3n" : "Dar seguimiento a la cotizaci\xF3n";
  const renglones = [
    cita ? `\u{1F4C5} CITA \xB7 ${nombre} \xB7 ${cita.texto}` : soloDuda ? `\u2753 ${/auto a cuenta/i.test(lead.duda) ? "AUTO A CUENTA" : "TE PREGUNTA ALGO QUE NO S\xC9"} \xB7 ${nombre}
\xAB${lead.duda}\xBB` : lead.postventa ? `\u{1F6E0}\uFE0F POSTVENTA (devoluci\xF3n, servicio o tr\xE1mite) \xB7 ${nombre} \xB7 Sof\xEDa le dijo que lo revisas y le confirmas; no le vende en este chat 12 h` : `\u{1F525} PIDE ASESOR \xB7 ${nombre}`,
    interes && `Veh\xEDculo: ${interes}${lead.precio ? ` \xB7 ${pesos(lead.precio)}` : ""}`,
    pago,
    corrida,
    lead.autoAToma && `Auto a cuenta: ${lead.autoAToma}`,
    `Siguiente paso: ${siguiente}`,
    resumen && `Resumen: ${resumen}`,
    ultima && `\xDAltimos mensajes:
${ultima}`,
    e.canal === "wa" ? `Abrir chat: https://wa.me/${e.id}` : "Cliente de Messenger"
  ];
  const texto = renglones.filter(Boolean).join("\n");
  try {
    await sendMessage(env, store, { channel: "wa", to: numero2.length === 10 ? `52${numero2}` : numero2, text: texto }, { ahora });
  } catch (err) {
    await anotarError(store, e, `Aviso a ${cfg.asesor || "el asesor"}: ${err.message ?? err} (Meta solo deja escribirle si \xE9l le mand\xF3 un mensaje al n\xFAmero de Sof\xEDa en las \xFAltimas 24 h)`, ahora);
  }
}
var SIN_IA = /* @__PURE__ */ new Set(["freno", "con-asesor", "vacio", "borrar-datos", "sin-promociones", "comando-prueba-requerido"]);
async function pensarVenta(env, cfg, inventario, antes, msg, historial, ahora, libres = []) {
  const r = decidir({ cfg, inventario, conv: antes, msg: { ...msg, enHorario: enHorario(cfg, ahora) }, ahora, libres });
  if (SIN_IA.has(r.motivo) || r.motivo !== "no-entendi" || !cfg.ventas.ia || !motorIA(env)) return r;
  try {
    const h2 = await historial();
    return aplicarIA(r, await preguntarIA(env, promptIA({ cfg, inventario, historial: h2, libres })), { inventario, antes, ahora, libres, cfg, historial: h2 });
  } catch (err) {
    return { ...r, errorIA: err.message ?? String(err) };
  }
}
async function anotarError(store, e, error, ahora) {
  const errores = await store.get("agente:errores") ?? [];
  errores.unshift({ at: ahora.toISOString(), canal: e.canal, id: e.id, error });
  await store.put("agente:errores", errores.slice(0, 20));
}
var MODELO_IA = "claude-opus-5-5";
var CON_RESPALDO = /* @__PURE__ */ new Set(["claude-opus-5-5", "claude-sonnet-5-5", "claude-opus-5", "claude-fable-5-1"]);
async function preguntarClaude(env, { system, messages }) {
  const sdk = await Promise.resolve().then(() => (init_anthropic_sdk(), anthropic_sdk_exports));
  const cliente = new sdk.default({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 0, timeout: 15e3, ...env.ANTHROPIC_BASE_URL ? { baseURL: env.ANTHROPIC_BASE_URL } : {} });
  const model = env.ANTHROPIC_MODEL || MODELO_IA;
  const params = { model, max_tokens: 16e3, system, messages, output_config: { effort: "low", format: sdk.jsonSchemaOutputFormat(ESQUEMA_IA) } };
  if (CON_RESPALDO.has(model)) Object.assign(params, { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });
  const res = await cliente.beta.messages.create(params);
  if (res.stop_reason === "refusal") throw new Error("Claude no quiso contestar ese mensaje");
  if (res.stop_reason === "max_tokens") throw new Error("respuesta incompleta");
  return JSON.parse(res.content.filter((b) => b.type === "text").map((b) => b.text).join(""));
}
var MODELO_GRATIS = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
function leerJson(texto) {
  const t = String(texto ?? "");
  try {
    return JSON.parse(t);
  } catch {
  }
  const a2 = t.indexOf("{");
  const b = t.lastIndexOf("}");
  if (a2 < 0 || b <= a2) throw new Error("la IA no contest\xF3 en el formato esperado");
  return JSON.parse(t.slice(a2, b + 1));
}
var formatoDe = (esquema) => `

Contesta SOLO con un objeto JSON con estas llaves: ${Object.entries(esquema.properties).map(([k, v]) => `${k} (${v.description})`).join("; ")}.`;
async function preguntarCloudflare(env, { system, messages }, { esquema = ESQUEMA_IA, max = 800, espera = 2e4 } = {}) {
  const ai2 = env.AI?.run ? env.AI : iaPorApi({ cuenta: env.CF_ACCOUNT_ID, llave: env.CF_API_TOKEN });
  if (!ai2) throw new Error("Conecta Workers AI en M\xE1s \u2192 Conexiones.");
  const llamada = ai2.run(env.CF_AI_MODEL || MODELO_GRATIS, {
    messages: [{ role: "system", content: system + formatoDe(esquema) }, ...messages],
    response_format: { type: "json_schema", json_schema: esquema },
    max_tokens: max,
    temperature: 0.7
  });
  const res = await Promise.race([llamada, new Promise((_2, no2) => setTimeout(() => no2(new Error("la IA de Cloudflare tard\xF3 demasiado")), espera))]);
  const r = res?.response ?? res;
  return r && typeof r === "object" ? r : leerJson(r);
}
var MODELO_LOCAL = "qwen2.5:3b";
async function preguntarLocal(env, { system, messages }, { esquema = ESQUEMA_IA, max = 600, espera = 45e3 } = {}) {
  const base = String(env.LOCAL_AI_URL ?? "").replace(/\/+$/, "").replace(/\/v1$/, "");
  const control = new AbortController();
  const limite = setTimeout(() => control.abort(), espera);
  try {
    const res = await fetch(`${base}/v1/chat/completions`, {
      method: "POST",
      signal: control.signal,
      headers: { "content-type": "application/json", ...env.LOCAL_AI_KEY ? { authorization: `Bearer ${env.LOCAL_AI_KEY}` } : {} },
      body: JSON.stringify({ model: env.LOCAL_AI_MODEL || MODELO_LOCAL, messages: [{ role: "system", content: system + formatoDe(esquema) }, ...messages], response_format: { type: "json_object" }, temperature: 0.5, max_tokens: max })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error?.message || data.error || `la IA local respondi\xF3 ${res.status}`);
    return leerJson(data.choices?.[0]?.message?.content);
  } catch (e) {
    throw new Error(e.name === "AbortError" ? "la IA local tard\xF3 demasiado" : `IA local: ${e.message ?? e}`);
  } finally {
    clearTimeout(limite);
  }
}
var motoresIA = (env, tarea = "chat") => {
  const cf = (env.AI?.run || iaPorApi({ cuenta: env.CF_ACCOUNT_ID, llave: env.CF_API_TOKEN })) && "cloudflare";
  const local4 = /^https?:\/\/\S+$/.test(String(env.LOCAL_AI_URL ?? "")) && "local";
  return (tarea === "fondo" ? local4 ? [local4] : [cf] : [cf, local4, env.ANTHROPIC_API_KEY && "claude"]).filter(Boolean);
};
var motorIA = (env) => motoresIA(env)[0] ?? null;
async function preguntarIA(env, prompt, { tarea = "chat", esquema, max } = {}) {
  if (!prompt.messages.length) throw new Error("sin mensajes del cliente");
  const motores = motoresIA(env, tarea);
  if (!motores.length) throw new Error("no hay IA conectada en el servidor");
  const errores = [];
  const opciones = { ...esquema ? { esquema } : {}, ...max ? { max } : {}, ...tarea === "fondo" ? { espera: 12e4 } : {} };
  for (const motor of motores) {
    try {
      if (motor === "cloudflare") return { ...await preguntarCloudflare(env, prompt, opciones), _motor: motor };
      if (motor === "local") return { ...await preguntarLocal(env, prompt, opciones), _motor: motor };
      if (motor === "claude" && !esquema) return await preguntarClaude(env, prompt);
    } catch (e) {
      errores.push(`${motor}: ${e.message ?? e}`);
    }
  }
  throw new Error(errores.join(" \xB7 "));
}
async function actualizarLead(store, e, cambios, ahora) {
  const leads = await store.get("leads:index") ?? {};
  const clave = `${e.canal}:${e.id}`;
  const l2 = Object.hasOwn(leads, clave) ? leads[clave] : { canal: e.canal, id: e.id, nombre: e.nombre || "", primerMensaje: String(e.texto ?? "").slice(0, 300), at: ahora.toISOString(), importado: false };
  if (l2.calorManual && cambios.calor) cambios = { ...cambios, calor: void 0 };
  Object.assign(l2, cambios, { actualizado: ahora.toISOString() });
  if (l2.calor === void 0) delete l2.calor;
  if (cambios.cita || cambios.quiereAsesor) {
    l2.importado = false;
    delete l2.importadoAt;
  }
  leads[clave] = l2;
  await store.put("leads:index", leads);
}
async function guardarInventario(store, autos) {
  if (!Array.isArray(autos)) throw invalido("Falta el inventario (autos)");
  if (autos.length > MAX_AUTOS) throw invalido(`M\xE1ximo ${MAX_AUTOS} autos`);
  const txt = (x, max = 80) => String(x ?? "").trim().slice(0, max);
  const num = (x) => {
    const n = Number(String(x ?? "").replace(/[^\d.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  const limpio = autos.map((a2) => {
    if (!a2 || typeof a2 !== "object") throw invalido("Auto inv\xE1lido");
    const id = txt(a2.id, 40);
    if (!/^[\w-]+$/.test(id)) throw invalido("Cada auto necesita un id");
    if (!txt(a2.modelo) && !txt(a2.marca)) throw invalido("Cada auto necesita marca o modelo");
    return {
      id,
      marca: txt(a2.marca),
      modelo: txt(a2.modelo),
      version: txt(a2.version),
      anio: num(a2.anio) || "",
      precio: num(a2.precio),
      tipo: a2.tipo === "seminuevo" ? "seminuevo" : "nuevo",
      km: num(a2.km),
      color: txt(a2.color),
      transmision: txt(a2.transmision),
      descripcion: txt(a2.descripcion, 400),
      promo: txt(a2.promo, 200),
      palabras: (Array.isArray(a2.palabras) ? a2.palabras : String(a2.palabras ?? "").split(",")).map((x) => txt(x, 40)).filter(Boolean).slice(0, 10),
      disponible: a2.disponible !== false,
      ...MEDIA_ID.test(a2.fotoId ?? "") ? { fotoId: a2.fotoId } : {}
    };
  });
  const antes = await store.get("ventas:inventario") ?? [];
  const usadas = new Set(limpio.map((a2) => a2.fotoId).filter(Boolean));
  for (const a2 of antes) if (a2.fotoId && !usadas.has(a2.fotoId)) await borrar(store, `media:${a2.fotoId}`);
  await store.put("ventas:inventario", limpio);
  return limpio;
}
var vistaAuto = (a2, base) => ({ ...a2, foto: a2.fotoId ? `${base}/media/${a2.fotoId}` : null });
var MAX_LEADS = 1e3;
async function addLead(store, canal, id, nombre, msg) {
  const leads = await store.get("leads:index") ?? {};
  const clave = `${canal}:${id}`;
  if (leads[clave]) return;
  leads[clave] = { canal, id, nombre: nombre || "", primerMensaje: (msg.text || (msg.media ? `[${msg.type}]` : "")).slice(0, 300), at: msg.at, importado: false };
  const claves = Object.keys(leads);
  if (claves.length > MAX_LEADS) {
    const sobran = claves.filter((k) => !conDatosDeMario(leads[k])).sort((a2, b) => Number(Boolean(leads[b].importado)) - Number(Boolean(leads[a2].importado)) || String(leads[a2].at ?? "").localeCompare(String(leads[b].at ?? "")));
    for (const k of sobran.slice(0, claves.length - MAX_LEADS)) delete leads[k];
  }
  await store.put("leads:index", leads);
}
var conDatosDeMario = (l2 = {}) => Boolean(l2.calorManual || l2.tipoManual || l2.notas?.length || l2.nota || l2.nombreCliente || l2.cita);
function leadMinimo(clave, c = {}, ahora = /* @__PURE__ */ new Date()) {
  const [canal, ...resto] = String(clave).split(":");
  return { canal, id: resto.join(":"), nombre: c?.name || "", primerMensaje: "", at: c?.primerAt || c?.lastAt || ahora.toISOString(), importado: true, importadoAt: ahora.toISOString(), deLectura: true };
}
async function asegurarLeads(store, claves, ahora) {
  const [leads, index] = await Promise.all([store.get("leads:index"), store.get("inbox:index")]);
  const ls2 = leads ?? {};
  let nuevos = 0;
  for (const clave of claves) if (!ls2[clave] && index?.[clave]) {
    ls2[clave] = leadMinimo(clave, index[clave], ahora);
    nuevos++;
  }
  if (nuevos) await store.put("leads:index", ls2);
  return nuevos;
}
async function nombreMessenger(env, store, psid) {
  if (!fbReady(env)) return "";
  const prev = (await store.get("inbox:index") ?? {})[`fb:${psid}`];
  if (prev) return prev.name ?? "";
  try {
    const p = await graph(env, `${encodeURIComponent(psid)}?fields=first_name,last_name`, { token: env.FB_PAGE_TOKEN });
    return [p.first_name, p.last_name].filter(Boolean).join(" ");
  } catch {
    return "";
  }
}
function fechaMeta(ms2, ahora) {
  const d = new Date(ms2);
  return Number.isNaN(d.getTime()) ? ahora.toISOString() : d.toISOString();
}
var AVISO_MS = 10 * 60 * 1e3;
async function handleWebhook(req, env, store, ahora) {
  const raw = new Uint8Array(await req.arrayBuffer());
  if (!env.META_APP_SECRET) return fail("Falta META_APP_SECRET en el servidor", 500);
  const sig = (req.headers.get("x-hub-signature-256") ?? "").replace(/^sha256=/, "");
  if (!sameSecret(sig, await hmacHex(env.META_APP_SECRET, raw))) return fail("Firma inv\xE1lida", 401);
  let body;
  try {
    body = JSON.parse(new TextDecoder().decode(raw));
  } catch {
    return fail("JSON inv\xE1lido");
  }
  const ultimo = await store.get("webhook:last");
  if (!ultimo || ultimo.object !== body.object || !(ahora - new Date(ultimo.at) < AVISO_MS)) await store.put("webhook:last", { at: ahora.toISOString(), object: body.object });
  return procesarEventos(body, env, store, ahora, baseDe(req));
}
async function procesarEventos(body, env, store, ahora, base, { autoResponder = true } = {}) {
  const cfg = await leerConfig(store);
  const contestados = /* @__PURE__ */ new Set();
  const recibido = async (canal, peer, nombre, msg, { contestable, propio = false, pruebaLocal = false }) => {
    const r = await addMessage(store, canal, peer, nombre, msg, void 0, void 0, { historial: !autoResponder });
    if (!r || propio) return;
    if (!r.prev && !pruebaLocal) await addLead(store, canal, peer, nombre, msg);
    const clave = `${canal}:${peer}`;
    if (autoResponder && !pruebaLocal) await vigilarPeticion(env, store, { canal, id: peer, nombre, texto: msg.text, at: msg.at, prev: r.prev }, ahora).catch((err) => console.warn("Vigilante:", err.message));
    const telefonoPrueba = String(cfg.ventas.telefonoPrueba ?? "").replace(/\D/g, "");
    const coincidePrueba = cfg.ventas.modoRespuesta !== "prueba" || canal === "wa" && telefonoPrueba.length >= 10 && String(peer).replace(/\D/g, "") === telefonoPrueba;
    if (!contestable || !autoResponder || !coincidePrueba || contestados.has(clave)) return;
    try {
      const e = { canal, id: peer, nombre, texto: msg.text, at: msg.at, primero: !r.prev, prev: r.prev, pruebaLocal };
      if (await (cfg.ventas.activo ? responderVentas(env, store, cfg, e, ahora, base) : responderSolo(env, store, cfg, e, ahora))) contestados.add(clave);
    } catch (e) {
      console.error("Agente de Sof\xEDa:", e);
    }
  };
  if (body.object === "whatsapp_business_account") {
    for (const entry of body.entry ?? []) for (const ch of entry.changes ?? []) {
      const v = ch.value ?? {};
      if (ch.field === "smb_message_echoes") {
        for (const m of v.message_echoes ?? []) await ecoDelAsesor(store, m, ahora, { historial: !autoResponder });
        continue;
      }
      if (ch.field === "history") {
        await historialCoexistencia(store, v, ahora);
        continue;
      }
      if (ch.field === "account_update") {
        await cambioCoexistencia(store, v, ahora);
        continue;
      }
      if (ch.field === "smb_app_state_sync") continue;
      const names = Object.fromEntries((v.contacts ?? []).map((c) => [c.wa_id, c.profile?.name ?? ""]));
      const propio = String(v.metadata?.display_phone_number ?? "").replace(/\D/g, "");
      for (const m of v.messages ?? []) {
        const media = ["image", "video", "document", "audio", "sticker"].includes(m.type) ? { id: m[m.type]?.id, mime: m[m.type]?.mime_type, filename: m[m.type]?.filename ?? "" } : void 0;
        const pruebaLocal = m.pruebaLocal === true && env.WA_WEB?.estado?.().modo === "solo-mi-whatsapp";
        await recibido(
          "wa",
          m.from,
          names[m.from],
          { id: m.id, dir: "in", type: m.type, text: waText(m), at: fechaMeta(Number(m.timestamp) * 1e3, ahora), ...media ? { media } : {} },
          { contestable: !SIN_RESPUESTA.has(m.type) && !m.errors, propio: !pruebaLocal && Boolean(propio) && m.from === propio, pruebaLocal }
        );
      }
      for (const st2 of v.statuses ?? []) await setStatus(store, "wa", st2.recipient_id, st2.id, st2.status);
    }
  } else if (body.object === "page") {
    for (const entry of body.entry ?? []) for (const ev of entry.messaging ?? []) {
      const message = ev.message ?? (ev.postback ? { mid: ev.postback.mid ?? `pb.${ev.sender?.id}.${ev.timestamp}`, text: ev.postback.title ?? "" } : null);
      if (!message || message.is_echo) continue;
      const psid = ev.sender?.id;
      if (!psid || psid === env.FB_PAGE_ID) continue;
      const att = message.attachments?.[0];
      await recibido("fb", psid, await nombreMessenger(env, store, psid), {
        id: message.mid,
        dir: "in",
        type: att ? att.type : "text",
        text: message.text ?? "",
        at: fechaMeta(ev.timestamp, ahora),
        ...att?.payload?.url ? { media: { url: att.payload.url, mime: att.type === "image" ? "image/jpeg" : "" } } : {}
      }, { contestable: true });
    }
  }
  return json({ ok: true });
}
var CAMPOS_WEBHOOK = "messages,smb_message_echoes,history,smb_app_state_sync,account_update";
var MAX_EJEMPLOS_CHATS = 300;
var MAX_HILOS = 5e3;
function contestaElAsesor(cfg, e, ahora) {
  const horas = cfg.ventas?.horasConAsesor ?? VENTAS_BASE.horasConAsesor;
  return Boolean(e.prev?.lastAppAt) && horas > 0 && ahora - new Date(e.prev.lastAppAt) < horas * 3600 * 1e3;
}
async function peerWa(store, numero2) {
  const n = String(numero2 ?? "").replace(/\D/g, "");
  const index = await store.get("inbox:index") ?? {};
  const otros = n.length === 13 && n.startsWith("521") ? [`52${n.slice(3)}`] : n.length === 12 && n.startsWith("52") ? [`521${n.slice(2)}`] : [];
  return [n, ...otros].find((x) => index[`wa:${x}`]) ?? n;
}
async function ecoDelAsesor(store, m, ahora, { historial = false } = {}) {
  if (!m?.to || ["edit", "revoke", "reaction"].includes(m.type)) return;
  const at2 = fechaMeta(Number(m.timestamp) * 1e3, ahora);
  await addMessage(store, "wa", await peerWa(store, m.to), "", { id: m.id, dir: "out", type: m.type, text: waText(m), at: at2, desdeApp: true }, void 0, { lastAppAt: at2 }, { historial });
}
function ejemploLimpio(texto) {
  const t = String(texto ?? "").replace(/\s+/g, " ").trim();
  if (t.length < 12 || t.length > 280) return null;
  if (/https?:\/\/|www\.|\S+@\S+\.\w|\d[\d\s-]{6,}\d|[A-Z]{4}\d{6}/i.test(t) || cifras(t).length) return null;
  return t;
}
var muestra = (lista, n) => lista.length <= n ? lista : Array.from({ length: n }, (_2, i) => lista[Math.floor(i * lista.length / n)]);
async function historialCoexistencia(store, v, ahora) {
  const h2 = await store.get("coex:historial") ?? { mensajes: 0, delAsesor: 0, hilos: [], ejemplos: [], progreso: 0 };
  for (const parte of v.history ?? []) {
    if (parte.errors?.length) {
      h2.error = parte.errors[0].message || parte.errors[0].title || "El historial no se comparti\xF3";
      continue;
    }
    h2.progreso = Math.max(h2.progreso, Number(parte.metadata?.progress) || 0);
    for (const hilo of parte.threads ?? []) {
      if (hilo.id && h2.hilos.length < MAX_HILOS && !h2.hilos.includes(hilo.id)) h2.hilos.push(hilo.id);
      for (const m of hilo.messages ?? []) {
        h2.mensajes += 1;
        if (!m.from || m.from === hilo.id) continue;
        h2.delAsesor += 1;
        const t = m.type === "text" ? ejemploLimpio(m.text?.body) : null;
        if (t && h2.ejemplos.length < MAX_EJEMPLOS_CHATS && !h2.ejemplos.includes(t)) h2.ejemplos.push(t);
      }
    }
  }
  h2.at = ahora.toISOString();
  await store.put("coex:historial", h2);
  if (!h2.ejemplos.length) return;
  const cfg = await leerConfig(store);
  await store.put("agente:config", normalizarConfig({ ...cfg, estilo: { ...cfg.estilo, deChats: muestra(h2.ejemplos, 40) } }));
}
async function cambioCoexistencia(store, v, ahora) {
  if (!["PARTNER_REMOVED", "ACCOUNT_OFFBOARDED", "ACCOUNT_RECONNECTED"].includes(v.event)) return;
  const c = await store.get("coex:estado") ?? {};
  await store.put("coex:estado", { ...c, estado: v.event === "ACCOUNT_RECONNECTED" ? "conectado" : "desconectado", evento: v.event, motivo: v.disconnection_info?.reason ?? "", eventoAt: ahora.toISOString() });
}
async function conectarCoexistencia(envBase, store, base, body, ahora) {
  const env = await conConexion(envBase, store);
  const appId = env.META_APP_ID;
  const secreto = env.META_APP_SECRET;
  if (!appId) throw invalido("Falta el ID de la app de Meta");
  if (!secreto) throw invalido("Falta la clave secreta de la app de Meta");
  const code = String(body.code ?? "").trim();
  if (!/^[\w.#-]{10,2000}$/.test(code)) throw invalido("Falta el c\xF3digo que da Meta al terminar");
  const pide = (x) => /^\d{1,25}$/.test(String(x ?? "")) ? String(x) : "";
  const llaveApp = `${appId}|${secreto}`;
  const pasos = [];
  const paso = async (nombre, fn2) => {
    try {
      const r = await fn2();
      pasos.push({ paso: nombre, ok: true });
      return r;
    } catch (e) {
      pasos.push({ paso: nombre, ok: false, error: e.message });
      return null;
    }
  };
  const params = new URLSearchParams({ client_id: appId, client_secret: secreto, code });
  const { access_token: token } = await graph(env, `oauth/access_token?${params}`);
  if (!token) throw new Error("Meta no dio la llave del negocio");
  let wabaId = pide(body.waba_id);
  if (!wabaId) {
    const d = await graph(env, `debug_token?input_token=${encodeURIComponent(token)}`, { token: llaveApp });
    const ids = new Set((d.data?.granular_scopes ?? []).filter((x) => x.scope === "whatsapp_business_management").flatMap((x) => x.target_ids ?? []));
    if (ids.size === 1) wabaId = pide([...ids][0]);
  }
  if (!wabaId) throw new Error("Meta no dijo qu\xE9 cuenta de WhatsApp se conect\xF3");
  const numeros = (await graph(env, `${wabaId}/phone_numbers?fields=id,display_phone_number,verified_name,is_on_biz_app,platform_type`, { token })).data ?? [];
  const candidatos = numeros.filter((x) => x.is_on_biz_app === true && x.platform_type === "CLOUD_API" && (!body.phone_number_id || x.id === pide(body.phone_number_id)));
  if (candidatos.length !== 1) throw new Error("Meta debe identificar un \xFAnico n\xFAmero que siga conectado a WhatsApp Business. Vuelve a seleccionar el n\xFAmero de Mario en el registro insertado.");
  const [tel] = candidatos;
  await guardarConexion(envBase, store, { WA_TOKEN: token, WA_PHONE_NUMBER_ID: tel.id, WA_WABA_ID: wabaId });
  const listo = await conConexion(envBase, store);
  await paso("Recibir los mensajes de esa cuenta", () => graph(env, `${wabaId}/subscribed_apps`, { method: "POST", token }));
  const callback = `${publicBase(listo, base)}/webhook/meta`;
  await paso("Avisos del webhook (mensajes, lo que escribe el asesor, historial)", () => {
    if (!callback.startsWith("https://")) throw new Error("El servidor no tiene direcci\xF3n HTTPS");
    return graph(env, `${appId}/subscriptions`, { method: "POST", token: llaveApp, body: { object: "whatsapp_business_account", callback_url: callback, verify_token: listo.META_VERIFY_TOKEN, fields: CAMPOS_WEBHOOK } });
  });
  if (tel.is_on_biz_app) {
    await paso("Contactos del celular", () => graph(env, `${tel.id}/smb_app_data`, { method: "POST", token, body: { messaging_product: "whatsapp", sync_type: "smb_app_state_sync" } }));
    await paso("Historial de chats", () => graph(env, `${tel.id}/smb_app_data`, { method: "POST", token, body: { messaging_product: "whatsapp", sync_type: "history" } }));
  }
  const estado = { estado: "conectado", numero: tel.display_phone_number ?? "", nombre: tel.verified_name ?? "", wabaId, phoneId: tel.id, coexistencia: Boolean(tel.is_on_biz_app), at: ahora.toISOString(), pasos };
  await store.put("coex:estado", estado);
  return estado;
}
async function sendMessage(env, store, b, { ahora = /* @__PURE__ */ new Date(), autoKey, indice } = {}) {
  const at2 = ahora.toISOString();
  const auto = autoKey ? { auto: true } : {};
  if (b.channel === "fb") {
    if (!fbReady(env)) throw new Error("Facebook no est\xE1 configurado en el servidor");
    const enviar = (message) => graph(env, `${env.FB_PAGE_ID}/messages`, { method: "POST", token: env.FB_PAGE_TOKEN, body: { recipient: { id: b.to }, messaging_type: "RESPONSE", message } });
    if (b.image) {
      const ri2 = await enviar({ attachment: { type: "image", payload: { url: b.image, is_reusable: true } } });
      await addMessage(store, "fb", b.to, "", { id: ri2.message_id, dir: "out", type: "image", text: "", at: at2, status: "sent", media: { url: b.image }, ...auto }, autoKey);
    }
    const r2 = await enviar({ text: b.text });
    await addMessage(store, "fb", b.to, "", { id: r2.message_id, dir: "out", type: "text", text: b.text, at: at2, status: "sent", ...auto }, autoKey, indice);
    return { id: r2.message_id };
  }
  if (env.WA_WEB?.enviar) {
    if (b.template) throw new Error("Las plantillas de Meta requieren la API oficial.");
    let media;
    const imageId = b.imageId || String(b.image ?? "").match(/\/media\/([\w-]+)$/)?.[1];
    if (imageId) {
      const foto = MEDIA_ID.test(String(imageId)) ? await store.get(`media:${imageId}`) : null;
      if (!foto?.datos || !FOTOS.includes(foto.mime) || foto.datos.length > 7e6) {
        if (b.imageId) throw new Error("No encontr\xE9 una foto v\xE1lida del inventario.");
      } else media = { mime: foto.mime, datos: foto.datos };
    }
    const id2 = await env.WA_WEB.enviar({ ...b, ...media || imageId ? { image: void 0 } : {}, media });
    await addMessage(store, "wa", String(b.to), "", { id: id2, dir: "out", type: media ? "image" : "text", text: b.text || "", at: at2, status: "sent", ...media ? { media: { mime: media.mime } } : {}, ...auto }, autoKey, indice);
    return { id: id2 };
  }
  if (!waReady(env)) throw new Error("WhatsApp no est\xE1 configurado en el servidor");
  const to2 = String(b.to ?? "").replace(/\D/g, "");
  if (!to2) throw new Error("Falta el n\xFAmero");
  let payload;
  let text = b.text ?? "";
  if (b.template) {
    const params = (b.template.params ?? []).map((t) => ({ type: "text", text: String(t) }));
    payload = { type: "template", template: { name: b.template.name, language: { code: b.template.lang || "es_MX" }, ...params.length ? { components: [{ type: "body", parameters: params }] } : {} } };
    text = b.template.preview || `[Plantilla ${b.template.name}]`;
  } else if (b.image && text.length <= MAX_PIE_WA) {
    payload = { type: "image", image: { link: b.image, ...text ? { caption: text } : {} } };
  } else {
    if (!text.trim()) throw new Error("Mensaje vac\xEDo");
    payload = { type: "text", text: { body: text, preview_url: true } };
  }
  const r = await graph(env, `${env.WA_PHONE_NUMBER_ID}/messages`, { method: "POST", token: env.WA_TOKEN, body: { messaging_product: "whatsapp", to: to2, ...payload } });
  const id = r.messages?.[0]?.id;
  const peer = String(r.contacts?.[0]?.wa_id ?? "").replace(/\D/g, "") || to2;
  await addMessage(store, "wa", peer, "", { id, dir: "out", type: payload.type, text, at: at2, status: "sent", ...payload.image ? { media: { url: b.image } } : {}, ...auto }, autoKey, indice);
  return { id };
}
var MAX_PIE_WA = 1024;
function deBase64(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
function dataUrlToBlob(dataUrl) {
  const m = /^data:([^;]+);base64,(.*)$/s.exec(dataUrl ?? "");
  return m ? new Blob([deBase64(m[2])], { type: m[1] }) : null;
}
async function publishPost(env, store, b) {
  if (!fbReady(env)) throw new Error("Facebook no est\xE1 configurado en el servidor");
  if (!b.message?.trim() && !b.image) throw new Error("La publicaci\xF3n est\xE1 vac\xEDa");
  let r;
  const img = b.image ? dataUrlToBlob(b.image) : null;
  if (img) {
    const form = new FormData();
    form.append("caption", b.message ?? "");
    form.append("source", img, "foto.jpg");
    r = await graph(env, `${env.FB_PAGE_ID}/photos`, { method: "POST", token: env.FB_PAGE_TOKEN, form });
  } else {
    r = await graph(env, `${env.FB_PAGE_ID}/feed`, { method: "POST", token: env.FB_PAGE_TOKEN, body: { message: b.message, ...b.link ? { link: b.link } : {} } });
  }
  const postId = r.post_id ?? r.id;
  const posts = await store.get("fb:posts") ?? [];
  posts.unshift({ id: postId, at: (/* @__PURE__ */ new Date()).toISOString(), message: (b.message ?? "").slice(0, 300), photo: Boolean(img) });
  await store.put("fb:posts", posts.slice(0, 200));
  return { id: postId, url: `https://www.facebook.com/${postId}` };
}
async function publishInstagram(env, { caption, imageUrl }) {
  if (!igReady(env)) throw new Error("Instagram no est\xE1 configurado en el servidor (falta IG_USER_ID)");
  const contenedor = await graph(env, `${env.IG_USER_ID}/media`, { method: "POST", token: env.FB_PAGE_TOKEN, body: { image_url: imageUrl, caption } });
  const r = await graph(env, `${env.IG_USER_ID}/media_publish`, { method: "POST", token: env.FB_PAGE_TOKEN, body: { creation_id: contenedor.id } });
  let url;
  try {
    url = (await graph(env, `${r.id}?fields=permalink`, { token: env.FB_PAGE_TOKEN })).permalink;
  } catch {
  }
  return { id: r.id, ...url ? { url } : {} };
}
var CANALES = ["facebook", "instagram"];
var FOTOS = ["image/jpeg", "image/png", "image/gif"];
var MAX_INTENTOS = 3;
var MAX_COLA = 100;
var MAX_FOTO = 8 * 1024 * 1024;
var MAX_CAPTION_IG = 2200;
var REINTENTO_MS = 5 * 60 * 1e3;
var BLOQUEO_MS = 15 * 60 * 1e3;
var nuevoId = () => crypto.randomUUID().replace(/-/g, "");
var hecho = (id, canal) => `social:hecho:${id}:${canal}`;
var MEDIA_ID = /^[a-f0-9]{32}$/;
var MEDIA_SEGURA = /^(image\/(jpeg|png|gif|webp)|application\/pdf|audio\/(ogg|mpeg|mp4|aac|amr)|video\/(mp4|3gpp))$/;
function baseDe(req) {
  const u = new URL(req.url);
  const proto = (req.headers.get("x-forwarded-proto") ?? "").split(",")[0].trim();
  return `${proto ? `${proto}:` : u.protocol}//${u.host}`;
}
var publicBase = (env, base) => String(env.PUBLIC_URL || base || "").replace(/\/+$/, "");
async function programar(env, store, p, base, ahora) {
  if (!p || typeof p !== "object") throw invalido("Falta la publicaci\xF3n");
  const canales = [...new Set(Array.isArray(p.canales) ? p.canales : [])];
  if (!canales.length || canales.some((c) => !CANALES.includes(c))) throw invalido("Elige Facebook, Instagram o ambos");
  const texto = String(p.texto ?? "").trim();
  const cuando = new Date(p.cuando ?? ahora);
  if (Number.isNaN(cuando.getTime())) throw invalido("Fecha y hora inv\xE1lidas");
  let foto = null;
  if (p.imagen) {
    const m = /^data:([\w/+.-]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(String(p.imagen));
    if (!m || !FOTOS.includes(m[1])) throw invalido("La foto debe ser JPG, PNG o GIF");
    foto = { mime: m[1], datos: m[2].replace(/\s+/g, "") };
    if (foto.datos.length * 0.75 > MAX_FOTO) throw invalido("La foto pesa m\xE1s de 8 MB");
  }
  if (!texto && !foto) throw invalido("La publicaci\xF3n est\xE1 vac\xEDa");
  if (canales.includes("facebook") && !fbReady(env)) throw invalido("Facebook no est\xE1 configurado en el servidor");
  if (canales.includes("instagram")) {
    if (!igReady(env)) throw invalido("Instagram no est\xE1 configurado en el servidor (falta IG_USER_ID)");
    if (!foto) throw invalido("Instagram solo publica con foto");
    if (foto.mime !== "image/jpeg") throw invalido("Instagram solo acepta fotos JPG");
    if (texto.length > MAX_CAPTION_IG) throw invalido(`Instagram acepta m\xE1ximo ${MAX_CAPTION_IG} caracteres`);
    if (!publicBase(env, base).startsWith("https://")) throw invalido("Instagram descarga la foto de una direcci\xF3n p\xFAblica HTTPS: define PUBLIC_URL en el servidor (o usa el t\xFAnel/Cloudflare)");
  }
  const cola = await store.get("social:cola") ?? [];
  const terminadas = cola.filter((x) => x.estado === "publicado" || x.estado === "error");
  if (cola.length - terminadas.length >= MAX_COLA) throw invalido(`Ya hay ${MAX_COLA} publicaciones en espera`);
  const item = { id: nuevoId(), texto, cuando: cuando.toISOString(), canales, base, creado: ahora.toISOString(), estado: "pendiente", intentos: 0, resultados: {} };
  if (foto) {
    item.mediaId = nuevoId();
    item.mime = foto.mime;
    await store.put(`media:${item.mediaId}`, foto);
  }
  cola.push(item);
  const sobran = terminadas.sort((a2, b) => a2.cuando.localeCompare(b.cuando)).slice(0, Math.max(0, cola.length - MAX_COLA));
  for (const x of sobran) {
    if (x.mediaId) await borrar(store, `media:${x.mediaId}`);
    for (const c of x.canales) if (x.resultados?.[c]?.ok) await borrar(store, hecho(x.id, c));
  }
  await store.put("social:cola", cola.filter((x) => !sobran.includes(x)));
  return item;
}
function vistaCola(env, x, base) {
  const v = { ...x, imagen: x.mediaId ? `${publicBase(env, base || x.base)}/media/${x.mediaId}` : null };
  delete v.base;
  delete v.bloqueo;
  return v;
}
async function publicarProgramada(env, store, x, base, ahora) {
  const foto = x.mediaId ? await store.get(`media:${x.mediaId}`) : null;
  for (const canal of x.canales) {
    if (x.resultados[canal]?.ok) continue;
    const previo = await store.get(hecho(x.id, canal));
    if (previo?.ok) {
      x.resultados[canal] = previo;
      continue;
    }
    let r;
    try {
      if (x.mediaId && !foto) throw new Error("La foto ya no est\xE1 en el servidor");
      if (canal === "facebook") {
        r = await publishPost(env, store, { message: x.texto, ...foto ? { image: `data:${foto.mime};base64,${foto.datos}` } : {} });
      } else {
        if (!foto) throw new Error("Instagram solo publica con foto");
        if (!base) throw new Error("Falta PUBLIC_URL: Instagram necesita una direcci\xF3n p\xFAblica para descargar la foto");
        r = await publishInstagram(env, { caption: x.texto, imageUrl: `${base}/media/${x.mediaId}` });
      }
    } catch (e) {
      x.resultados[canal] = { ok: false, error: e.message ?? String(e), at: ahora.toISOString() };
      continue;
    }
    x.resultados[canal] = { ok: true, id: r.id, ...r.url ? { url: r.url } : {}, at: ahora.toISOString() };
    await store.put(hecho(x.id, canal), x.resultados[canal]);
  }
  delete x.bloqueo;
  if (x.canales.every((c) => x.resultados[c]?.ok)) {
    x.estado = "publicado";
    delete x.siguiente;
  } else if (x.intentos >= MAX_INTENTOS) {
    x.estado = "error";
  } else {
    x.estado = "pendiente";
    x.siguiente = new Date(ahora.getTime() + x.intentos * REINTENTO_MS).toISOString();
  }
}
async function recordarCitas(env, store, ahora) {
  if (!(env.WA_WEB?.estado?.().ok || waReady(env))) return 0;
  if (env.WA_WEB?.estado?.().ok) await confirmarCitasDeManana(env, store, ahora);
  const citas = await store.get("agenda:citas") ?? [];
  const dentroDe = ahora.getTime() + 60 * 60 * 1e3;
  const listas = citas.filter((c) => c.estado === "apartada" && c.canal === "wa" && !c.recordatorioEnviadoAt && !c.recordatorioBloqueado && (c.recordatorioIntentos ?? 0) < 3 && (!c.recordatorioIntentoAt || ahora - new Date(c.recordatorioIntentoAt) >= 5 * 60 * 1e3) && new Date(c.id) > ahora && new Date(c.id) <= dentroDe);
  let enviadas = 0;
  for (const cita of listas) {
    cita.recordatorioIntentoAt = ahora.toISOString();
    cita.recordatorioIntentos = (cita.recordatorioIntentos ?? 0) + 1;
    await store.put("agenda:citas", citas);
    const cfg = await leerConfig(store);
    const peer = (await store.get("inbox:index"))?.[`wa:${cita.cliente}`];
    if (!env.WA_WEB && (!peer?.lastInAt || ahora - new Date(peer.lastInAt) >= 24 * 60 * 60 * 1e3)) {
      cita.recordatorioError = "Requiere una plantilla aprobada: la ventana de WhatsApp ya venci\xF3.";
      cita.recordatorioBloqueado = true;
      await store.put("agenda:citas", citas);
      continue;
    }
    const nombre = primerNombre(cita.nombre);
    const texto = `Hola${nombre ? ` ${nombre}` : ""}, te esperamos hoy ${horaDeCita(cfg, cita.id)} en ${cfg.agencia || cfg.marca || "Honda"}. Al llegar, pregunta en recepci\xF3n por tu cita \u{1F44B}`;
    try {
      await sendMessage(env, store, { channel: "wa", to: cita.cliente, text: texto }, { ahora, autoKey: "cita:recordatorio" });
      cita.recordatorioEnviadoAt = ahora.toISOString();
      delete cita.recordatorioError;
      enviadas += 1;
    } catch (e) {
      cita.recordatorioError = e.message ?? String(e);
    }
    await store.put("agenda:citas", citas);
  }
  return enviadas;
}
function relojLocal(cfg, fecha) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: cfg.zonaHoraria, weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(fecha).map((x) => [x.type, x.value]));
  return { dia: DIAS2[p.weekday], fecha: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute) };
}
function horaDeCita(cfg, iso2) {
  const { min } = relojLocal(cfg, new Date(iso2));
  const h24 = Math.floor(min / 60), h12 = h24 % 12 || 12, m = min % 60;
  return `${h12 === 1 ? "a la" : "a las"} ${h12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h24 < 12 ? "am" : "pm"}`;
}
function numeroDeMario(env) {
  const n = String(env.ASESOR_WHATSAPP || env.WA_WEB?.estado?.().phone || "").replace(/\D/g, "");
  return n.length === 10 ? `52${n}` : n;
}
function horaDeEscribir(cfg, ahora) {
  const l2 = relojLocal(cfg, ahora);
  return cfg.horario.dias.includes(l2.dia) && l2.min >= 10 * 60 && l2.min < 19 * 60;
}
var conArticulo = (interes) => {
  const m = String(interes ?? "").replace(/^honda\s+/i, "").replace(/\s+(19|20)\d{2}$/, "").trim();
  if (!m) return { de: "tu pr\xF3ximo Honda", lo: "lo" };
  const fem = /^(hr-?v|br-?v|cr-?v|pilot|odyssey)\b/i.test(m);
  return { de: `${fem ? "la" : "el"} ${m}`, lo: fem ? "la" : "lo" };
};
async function confirmarCitasDeManana(env, store, ahora) {
  const cfg = await leerConfig(store);
  const l2 = relojLocal(cfg, ahora);
  if (l2.min < 10 * 60 || l2.min >= 20 * 60) return 0;
  const manana = relojLocal(cfg, new Date(ahora.getTime() + 24 * 36e5)).fecha;
  const citas = await store.get("agenda:citas") ?? [];
  const cita = citas.find((c) => c.estado === "apartada" && c.canal === "wa" && !c.confirmacionAt && relojLocal(cfg, new Date(c.id)).fecha === manana && ahora - new Date(c.creada ?? 0) > 3 * 36e5);
  if (!cita) return 0;
  cita.confirmacionAt = ahora.toISOString();
  await store.put("agenda:citas", citas);
  const nombre = primerNombre(cita.nombre);
  const { de: de2 } = conArticulo(cita.interes);
  const texto = `\xA1Hola${nombre ? ` ${nombre}` : ""}! Te escribo para confirmar tu cita de ma\xF1ana ${horaDeCita(cfg, cita.id)}${cita.interes ? ` para que veas ${de2}` : ""}. \xBFSigue en pie? \u{1F64C}`;
  try {
    await sendMessage(env, store, { channel: "wa", to: cita.cliente, text: texto }, { ahora, autoKey: "cita:confirmar" });
    return 1;
  } catch (e) {
    await anotarError(store, { canal: "wa", id: cita.cliente }, `Confirmaci\xF3n de cita: ${e.message ?? e}`, ahora);
    return 0;
  }
}
async function darSeguimiento(env, store, cfg, ahora) {
  if (cfg.ventas.seguimiento === false || !cfg.activo || !cfg.ventas.activo || !horaDeEscribir(cfg, ahora)) return 0;
  const hoy = relojLocal(cfg, ahora).fecha;
  const conteo = await store.get("seguimiento:conteo") ?? {};
  if ((conteo[hoy] ?? 0) >= 25) return 0;
  const leads = await store.get("leads:index") ?? {};
  const index = await store.get("inbox:index") ?? {};
  const DIA6 = 24 * 36e5;
  const conCita = new Set((await store.get("agenda:citas") ?? []).filter((c) => c.estado !== "cancelada" && new Date(c.id) > ahora - 7 * DIA6).map((c) => `${c.canal || "wa"}:${c.cliente}`));
  const toca = Object.entries(leads).find(([clave2, l3]) => {
    const conv = index[clave2];
    const etapa2 = l3.seguimientos ?? 0;
    if (!clave2.startsWith("wa:") || !conv || etapa2 >= 2 || l3.postventa || l3.noPromociones || l3.pideBorrar || l3.quiereAsesor) return false;
    if (["cerrado", "perdido"].includes(l3.calor) || !(l3.interes || ["tibio", "caliente"].includes(l3.calor)) || conCita.has(clave2)) return false;
    if (conv.lastDir !== "out" || !conv.lastInAt || ahora - new Date(conv.lastInAt) > 14 * DIA6) return false;
    if (conv.lastManualAt && new Date(conv.lastManualAt) >= new Date(conv.lastInAt)) return false;
    if (conv.venta?.silencioHasta && new Date(conv.venta.silencioHasta) > ahora) return false;
    if (etapa2 === 0) return ahora - new Date(conv.lastAt) >= 20 * 36e5;
    return ahora - new Date(l3.seguimientoAt ?? 0) >= 3 * DIA6 && new Date(conv.lastAt) <= new Date(new Date(l3.seguimientoAt).getTime() + 6e4);
  });
  if (!toca) return 0;
  const [clave, l2] = toca;
  const etapa = (l2.seguimientos ?? 0) + 1;
  leads[clave] = { ...l2, seguimientos: etapa, seguimientoAt: ahora.toISOString() };
  await store.put("leads:index", leads);
  await store.put("seguimiento:conteo", Object.fromEntries([...Object.entries(conteo).filter(([f]) => f >= relojLocal(cfg, new Date(ahora.getTime() - 7 * DIA6)).fecha), [hoy, (conteo[hoy] ?? 0) + 1]]));
  const nombre = primerNombre(l2.nombreCliente || l2.nombre || index[clave]?.name);
  const hola = `Hola${nombre ? ` ${nombre}` : ""}`;
  const { de: de2, lo: lo2 } = conArticulo(l2.interes);
  const opciones = etapa === 1 ? [
    `\xA1${hola}! \xBFPudiste ver lo de ${de2}? Si quieres te armo la corrida o te aparto un horario para que ${lo2} manejes, sin compromiso.`,
    `${hola}, \xBFc\xF3mo vas? Me qued\xE9 pendiente de ${de2}. \xBFTe paso la corrida o prefieres venir a ver${lo2}?`
  ] : [`${hola}, no te quiero molestar \u{1F642} Sigo a tus \xF3rdenes con ${de2}; esta semana te puedo armar algo a tu medida. Si ya no te interesa, d\xEDmelo y no te escribo m\xE1s.`];
  const texto = opciones[huella(clave).charCodeAt(0) % opciones.length];
  try {
    await sendMessage(env, store, { channel: "wa", to: l2.id, text: texto }, { ahora, autoKey: `seguimiento:${etapa}` });
    return 1;
  } catch (e) {
    await anotarError(store, { canal: "wa", id: l2.id }, `Seguimiento: ${e.message ?? e}`, ahora);
    return 0;
  }
}
async function resumenDelDia(env, store, cfg, ahora, ahoraMismo = false) {
  const l2 = relojLocal(cfg, ahora);
  if (!ahoraMismo) {
    if (cfg.ventas.resumenDiario === false || !cfg.horario.dias.includes(l2.dia) || l2.min < 9 * 60 || l2.min >= 12 * 60) return false;
    if (await store.get("resumen:enviado") === l2.fecha) return false;
  }
  const mario = numeroDeMario(env);
  if (!mario) return false;
  if (!ahoraMismo) await store.put("resumen:enviado", l2.fecha);
  const DIA6 = 24 * 36e5;
  const leads = await store.get("leads:index") ?? {};
  const index = await store.get("inbox:index") ?? {};
  const nombreDe = (clave) => {
    const x = leads[clave] ?? {};
    return x.nombreCliente || x.nombre || index[clave]?.name || `\u2026${clave.slice(-4)}`;
  };
  const citas = (await store.get("agenda:citas") ?? []).filter((c) => c.estado === "apartada" && relojLocal(cfg, new Date(c.id)).fecha === l2.fecha).sort((a2, b) => a2.id.localeCompare(b.id));
  const esperan = Object.entries(index).filter(([k, c]) => leads[k] && !leads[k].postventa && c.lastDir === "in" && ahora - new Date(c.lastAt) < 7 * DIA6).map(([k]) => k);
  const calientes = Object.entries(leads).filter(([k, x]) => x.calor === "caliente" && ahora - new Date(x.actualizado ?? x.at ?? 0) < 14 * DIA6).map(([k]) => k);
  const postventa = Object.entries(leads).filter(([k, x]) => x.postventa && index[k]?.lastDir === "in" && ahora - new Date(index[k].lastAt) < 3 * DIA6).map(([k]) => k);
  const ayer = relojLocal(cfg, new Date(ahora.getTime() - DIA6)).fecha;
  const seguidos = (await store.get("seguimiento:conteo") ?? {})[ayer] ?? 0;
  const nombres = (claves) => claves.slice(0, 6).map(nombreDe).join(", ") + (claves.length > 6 ? ` y ${claves.length - 6} m\xE1s` : "");
  const texto = [
    `\u2600\uFE0F Buenos d\xEDas, ${primerNombre(cfg.asesor) || "Mario"}. As\xED va tu d\xEDa:`,
    citas.length ? `\u{1F4C5} Citas hoy (${citas.length}):
${citas.map((c) => `\u2022 ${horaDeCita(cfg, c.id).replace(/^a las? /, "")} \xB7 ${c.nombre || nombreDe(`wa:${c.cliente}`)}${c.interes ? ` (${c.interes.replace(/^Honda\s+/i, "")})` : ""}`).join("\n")}` : "\u{1F4C5} Hoy no hay citas agendadas.",
    esperan.length ? `\u{1F4AC} Esperan respuesta (${esperan.length}): ${nombres(esperan)}` : "",
    postventa.length ? `\u{1F6E0}\uFE0F Postventa por atender (${postventa.length}): ${nombres(postventa)}` : "",
    calientes.length ? `\u{1F525} Calientes (${calientes.length}): ${nombres(calientes)}` : "",
    seguidos ? `\u{1F501} Ayer le di seguimiento a ${seguidos} cliente${seguidos === 1 ? "" : "s"} que se hab\xEDan quedado callados.` : "",
    "Todo lo ves en Sof\xEDa Web."
  ].filter(Boolean).join("\n\n");
  try {
    await sendMessage(env, store, { channel: "wa", to: mario, text: texto }, { ahora });
    return true;
  } catch (e) {
    await anotarError(store, { canal: "wa", id: "resumen" }, `Resumen del d\xEDa: ${e.message ?? e}`, ahora);
    return false;
  }
}
var ESQUEMA_FONDO = {
  type: "object",
  properties: {
    tipo: { type: "string", description: "cliente (quiere comprar o cotizar un auto), postventa (ya compr\xF3: tr\xE1mite, entrega, placas, devoluci\xF3n, servicio), personal (amigo, familia, compa\xF1ero de trabajo) u otro (proveedor, publicidad, no se sabe)" },
    nombre: { type: "string", description: "nombre del contacto si lo dijo o se lo dijeron en el chat; vac\xEDo si no" },
    modelo: { type: "string", description: "auto que le interesa (ej. CR-V, City); vac\xEDo si no" },
    forma_pago: { type: "string", description: "contado, credito o vac\xEDo" },
    calor: { type: "string", description: "frio, tibio o caliente: qu\xE9 tan cerca est\xE1 de comprar" },
    resumen: { type: "string", description: "1 o 2 frases para Mario: qu\xE9 busca y en qu\xE9 qued\xF3 la pl\xE1tica" },
    siguiente: { type: "string", description: "lo que Mario debe hacer ahora, en una frase corta; vac\xEDo si nada" }
  },
  required: ["tipo", "nombre", "modelo", "forma_pago", "calor", "resumen", "siguiente"],
  additionalProperties: false
};
var FONDO_TOPE_CLOUDFLARE = 40;
var fondoOcupado = false;
function paresDeMario(msgs) {
  const pares = [];
  for (let i = 1; i < msgs.length; i++) {
    const m = msgs[i], antes = msgs[i - 1];
    if (m.dir === "out" && !m.auto && antes.dir === "in" && String(m.text ?? "").trim().length >= 8 && String(antes.text ?? "").trim()) {
      pares.push(`Cliente: ${String(antes.text).replace(/\s+/g, " ").slice(0, 140)} \u2192 Mario: ${String(m.text).replace(/\s+/g, " ").slice(0, 220)}`);
    }
  }
  return pares;
}
function tipoConReglas(tipo, msgs) {
  const sa4 = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const todo = sa4(msgs.map((m) => m.text).join(" "));
  const anuncio = msgs.some((m) => m.dir === "in" && /quiero mas informacion/.test(sa4(m.text)));
  if (tipo === "postventa" && !TRAMITE_EN_CHAT.test(todo)) return anuncio || VENTA_EN_CHAT.test(todo) ? "cliente" : "otro";
  if (anuncio && (tipo === "personal" || tipo === "otro")) return "cliente";
  return tipo;
}
async function corregirTiposViejos(store) {
  if (await store.get("fondo:tiposV1") === true) return 0;
  const todos = await store.get("leads:index") ?? {};
  let n = 0;
  for (const [clave, l2] of Object.entries(todos)) {
    if (l2.tipoManual || !l2.fondoMotor || l2.fondoMotor === "mario") continue;
    const msgs = (await store.get(`inbox:c:${clave}`) ?? []).filter((m) => String(m.text ?? "").trim());
    const nuevo = tipoConReglas(l2.tipo, msgs);
    if (nuevo === l2.tipo) continue;
    l2.tipo = nuevo;
    l2.personal = nuevo === "personal";
    l2.postventa = nuevo === "postventa";
    n++;
  }
  await store.put("leads:index", todos);
  await store.put("fondo:tiposV1", true);
  if (n) console.log(`Fondo: ${n} fichas corregidas con las reglas (la IA chica las hab\xEDa clasificado mal).`);
  return n;
}
async function revisarChat(env, store, cfg, clave, c) {
  const msgs = (await store.get(`inbox:c:${clave}`) ?? []).filter((m) => String(m.text ?? "").trim());
  const ultimos = msgs.slice(-24);
  const quien = (m) => m.dir === "in" ? "Contacto" : m.auto ? "Sof\xEDa (asistente de Mario)" : "Mario";
  const charla = ultimos.map((m) => `${quien(m)}: ${String(m.text).replace(/\s+/g, " ").slice(0, 300)}`).join("\n").slice(-5e3);
  let r = null;
  if (charla) {
    r = await preguntarIA(env, {
      system: `Eres el asistente de ${cfg.asesor || "Mario Abarca"}, asesor de ventas de ${cfg.marca || "Honda"} en Monterrey. Lees un chat de su WhatsApp y llenas la ficha del contacto. S\xE9 preciso: si no est\xE1 en el chat, d\xE9jalo vac\xEDo. No inventes nombres, modelos ni cifras.`,
      messages: [{ role: "user", content: `Contacto en la agenda: ${c.name || "(sin nombre)"}

Chat:
${charla}` }]
    }, { tarea: "fondo", esquema: ESQUEMA_FONDO, max: 400 }).catch((e) => {
      console.warn(`Fondo (${clave.slice(-4)}): ${e.message}`);
      return null;
    });
  }
  const todos = await store.get("leads:index") ?? {};
  const l2 = todos[clave] ?? { canal: "wa", id: clave.slice(3), nombre: c.name || "", primerMensaje: String(msgs.find((m) => m.dir === "in")?.text ?? "").slice(0, 300), at: c.lastAt, importado: false };
  l2.fondoAt = c.lastAt;
  if (r) {
    const tipo = l2.tipoManual ? l2.tipo : tipoConReglas(["cliente", "postventa", "personal", "otro"].includes(r.tipo) ? r.tipo : "otro", msgs);
    if (!l2.tipoManual) {
      l2.tipo = tipo;
      l2.personal = tipo === "personal";
      if (tipo === "postventa") l2.postventa = true;
      l2.fondoMotor = r._motor;
    }
    if (r.resumen?.trim()) l2.resumen = r.resumen.trim().slice(0, 400);
    if (r.siguiente?.trim()) l2.siguiente = r.siguiente.trim().slice(0, 160);
    else delete l2.siguiente;
    if (r.nombre?.trim() && !l2.nombreCliente && r.nombre.trim().length <= 40) l2.nombreCliente = r.nombre.trim();
    if (r.modelo?.trim() && !l2.interes) l2.interes = `${cfg.marca || "Honda"} ${r.modelo.trim().slice(0, 40)}`.replace(/^(\w+) \1 /i, "$1 ");
    if (["contado", "credito"].includes(r.forma_pago) && !l2.formaPago) l2.formaPago = r.forma_pago;
    if (["frio", "tibio", "caliente"].includes(r.calor) && !l2.calorManual && tipo === "cliente") l2.calor = r.calor;
  }
  todos[clave] = l2;
  await store.put("leads:index", todos);
  const pares = paresDeMario(msgs.slice(-60));
  if (pares.length && !l2.personal) {
    const cfgActual = await leerConfig(store);
    const deChats = [.../* @__PURE__ */ new Set([...pares.reverse(), ...cfgActual.estilo?.deChats ?? []])].slice(0, 40);
    await store.put("agente:config", normalizarConfig({ ...cfgActual, estilo: { ...cfgActual.estilo, deChats } }));
  }
  return { l: l2, r, msgs };
}
async function trabajoDeFondo(env, store, ahora = /* @__PURE__ */ new Date(), { max = 1 } = {}) {
  if (fondoOcupado) return { revisados: 0 };
  await corregirTiposViejos(store);
  const cfg = await leerConfig(store);
  const motores = motoresIA(env, "fondo");
  if (!cfg.ventas.ia || !motores.length) return { revisados: 0 };
  const dia = ahora.toISOString().slice(0, 10);
  const conteo = await store.get("fondo:conteo") ?? {};
  const usados = conteo.dia === dia ? conteo.n : 0;
  if (motores[0] === "cloudflare" && usados >= FONDO_TOPE_CLOUDFLARE) return { revisados: 0 };
  const index = await store.get("inbox:index") ?? {};
  const leads = await store.get("leads:index") ?? {};
  const limite = ahora.getTime() - 30 * 864e5;
  const tocan = Object.entries(index).filter(([k, c]) => k.startsWith("wa:") && Date.parse(c.lastAt) >= limite && (!leads[k]?.fondoAt || leads[k].fondoAt < c.lastAt)).sort((a2, b) => String(b[1].lastAt).localeCompare(String(a2[1].lastAt))).slice(0, motores[0] === "local" ? Math.max(max, 3) : max);
  if (!tocan.length) return { revisados: 0 };
  fondoOcupado = true;
  let revisados = 0;
  try {
    for (const [clave, c] of tocan) {
      const { r } = await revisarChat(env, store, cfg, clave, c);
      if (r) revisados++;
    }
  } finally {
    fondoOcupado = false;
  }
  if (revisados) await store.put("fondo:conteo", { dia, n: usados + revisados });
  return { revisados };
}
var MESES_ES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
var ALIAS_ETIQUETAS = {
  "no leido": ["no leidos", "sin leer", "nuevo mensaje", "mensajes nuevos"],
  "cr v": ["crv"],
  "hr v": ["hrv"],
  "br v": ["brv"],
  "postventa": ["post venta", "servicio", "tramite"],
  "caliente": ["interes caliente", "prioridad"],
  "cita": ["cita agendada", "visita"],
  ...Object.fromEntries(MESES_ES.map((m) => [m.toLowerCase(), [m.slice(0, 3).toLowerCase(), `${m.toLowerCase()} 2026`, `leads ${m.toLowerCase()}`, `clientes ${m.toLowerCase()}`]]))
};
async function planDeEtiquetas(store, cfg, ahora = /* @__PURE__ */ new Date()) {
  const [leads, citas, todas] = await Promise.all([store.get("leads:index"), store.get("agenda:citas"), fichas(store, cfg)]);
  const conCita = new Set((citas ?? []).filter((x) => x.estado !== "cancelada" && Date.parse(x.id) > ahora.getTime() - 864e5).map((x) => `${x.canal || "wa"}:${x.cliente}`));
  const mesDe2 = (iso2) => {
    const n = Number(new Intl.DateTimeFormat("en-US", { timeZone: cfg.zonaHoraria || "America/Monterrey", month: "numeric" }).format(new Date(iso2)));
    return MESES_ES[n - 1];
  };
  const plan = [];
  for (const [clave, f] of todas) {
    const l2 = leads?.[clave] ?? {};
    if (l2.personal || l2.tipo === "personal" || l2.tipo === "otro") continue;
    const enVivo = Boolean(leads?.[clave]) && !l2.importado;
    if (!enVivo && (!["cliente", "postventa"].includes(f.tipo) || f.negocio)) continue;
    const postventa = f.tipo === "postventa" || l2.postventa || l2.tipo === "postventa";
    const etiquetas = [
      f.primerAt && mesDe2(f.primerAt),
      f.modelo || modeloEn(l2.interes || ""),
      postventa && "Postventa",
      !postventa && l2.calor === "caliente" && "Caliente",
      conCita.has(clave) && "Cita"
    ].filter(Boolean);
    if (etiquetas.length) plan.push({ to: clave.slice(3), etiquetas });
  }
  return plan;
}
var DIFUSION_TOPE_DIA = 200;
var DIFUSION_POR_MINUTO = 3;
var DIFUSION_MAX = 500;
var difundiendo = false;
async function audienciaDifusion(store, cfg, filtros = {}, ahora = /* @__PURE__ */ new Date(), { propio = "" } = {}) {
  const [leads, index, recientes] = await Promise.all([store.get("leads:index"), store.get("inbox:index"), store.get("difusion:recientes")]);
  const tz = cfg.zonaHoraria || "America/Monterrey";
  const mesDe2 = (iso2) => Number(new Intl.DateTimeFormat("en-US", { timeZone: tz, month: "numeric" }).format(new Date(iso2)));
  const dias = (iso2) => (ahora - new Date(iso2)) / DIA_MS;
  const out = [];
  for (const [clave, c] of Object.entries(index ?? {})) {
    if (!clave.startsWith("wa:") || clave.endsWith(":0") || propio && clave.endsWith(propio.slice(-10))) continue;
    const l2 = leads?.[clave] ?? {};
    if (l2.personal || l2.tipo === "personal" || l2.tipo === "otro" || l2.noPromociones || l2.pideBorrar || ["cerrado", "perdido"].includes(l2.calor)) continue;
    if (!filtros.postventa && (l2.postventa || l2.tipo === "postventa")) continue;
    if (recientes?.[clave] && dias(recientes[clave]) < 3) continue;
    const msgs = filtros.mes || filtros.modelo ? await store.get(`inbox:c:${clave}`) ?? [] : [];
    const primero = [l2.at, msgs[0]?.at, c.lastAt].filter(Boolean).sort()[0];
    if (filtros.mes && (!primero || mesDe2(primero) !== Number(filtros.mes))) continue;
    const modelo = modeloEn(l2.interes || "") || (msgs.length ? modeloEn(msgs.filter((m) => m.dir === "in").map((m) => m.text).join(" ")) : null);
    if (filtros.modelo && modelo !== filtros.modelo) continue;
    const calor = l2.calor || "frio";
    if (filtros.calor && calor !== filtros.calor) continue;
    if (filtros.situacion === "no-contestaron" && !(c.lastDir === "out" && dias(c.lastAt) > 2)) continue;
    if (filtros.situacion === "esperan" && c.lastDir !== "in") continue;
    if (Number(filtros.diasSinHablar) > 0 && dias(c.lastAt) < Number(filtros.diasSinHablar)) continue;
    out.push({ clave, id: clave.slice(3), nombre: l2.nombreCliente || c.name || l2.nombre || "", modelo, calor, mes: primero ? mesDe2(primero) : null, ultimo: c.lastAt });
  }
  return out.sort((a2, b) => String(b.ultimo).localeCompare(String(a2.ultimo)));
}
var resumenDifusion = (d) => d && { id: d.id, mensaje: d.mensaje, estado: d.estado, total: d.pendientes.length + d.enviados.length + d.fallidos.length + (d.saltados?.length ?? 0), enviados: d.enviados.length, fallidos: d.fallidos.length, saltados: d.saltados?.length ?? 0, creada: d.creada, hoy: d.hoy ?? 0, tope: d.tope ?? DIFUSION_TOPE_DIA, ...d.descripcion ? { descripcion: d.descripcion } : {} };
async function controlarDifusion(store, accion, ahora) {
  const d = await store.get("difusion:actual");
  if (!d || !["enviando", "parada"].includes(d.estado)) return { error: "No hay una difusi\xF3n en marcha." };
  if (accion === "cancelar") {
    Object.assign(d, { estado: "cancelada", terminada: ahora.toISOString() });
    const hist = await store.get("difusion:historial") ?? [];
    await store.put("difusion:historial", [{ id: d.id, mensaje: d.mensaje, descripcion: d.descripcion, total: d.enviados.length + d.fallidos.length, enviados: d.enviados.length, fallidos: d.fallidos.length, creada: d.creada, terminada: d.terminada, cancelada: true, faltaban: d.pendientes.length }, ...hist].slice(0, 50));
  } else d.estado = accion === "parar" ? "parada" : "enviando";
  await store.put("difusion:actual", d);
  return { actual: resumenDifusion(d) };
}
var ESTADO_DIFUSION = { enviando: "mandando", parada: "en pausa", terminada: "terminada", cancelada: "cancelada" };
var textoDifusion = (r) => `\u{1F4E3} Difusi\xF3n ${ESTADO_DIFUSION[r.estado] ?? r.estado}${r.descripcion ? ` (${r.descripcion})` : ""}: ${r.enviados} de ${r.total} enviados${r.fallidos ? `, ${r.fallidos} no se pudieron` : ""}${r.estado === "enviando" ? ` \xB7 hoy ${r.hoy} de ${r.tope} m\xE1x. \xB7 3 por minuto, en horario` : ""}.`;
async function difusionPorJarvis(store, control, ahora) {
  if (control === "estado") {
    const d = resumenDifusion(await store.get("difusion:actual"));
    return { tipo: "difusion", difusion: d ?? null, respuesta: d ? textoDifusion(d) : "\u{1F4E3} No hay ninguna difusi\xF3n. Para armar una: \xABm\xE1ndales a los interesados en CR-V: tu mensaje\xBB." };
  }
  const r = await controlarDifusion(store, control, ahora);
  if (r.error) return { tipo: "difusion", difusion: null, respuesta: `\u{1F4E3} ${r.error}` };
  const que = { parar: "\u23F8\uFE0F Paus\xE9 la difusi\xF3n. Para seguir: \xABsigue con la difusi\xF3n\xBB.", seguir: "\u25B6\uFE0F Sigo con la difusi\xF3n.", cancelar: "\u2716\uFE0F Cancel\xE9 la difusi\xF3n: ya no le llega a nadie m\xE1s." }[control];
  return { tipo: "difusion", difusion: r.actual, respuesta: `${que}
${textoDifusion(r.actual)}` };
}
async function difundirUnos(env, store, ahora = /* @__PURE__ */ new Date()) {
  if (difundiendo) return 0;
  let d = await store.get("difusion:actual");
  if (!d || d.estado !== "enviando" || !env.WA_WEB?.estado?.().ok) return 0;
  const cfg = await leerConfig(store);
  if (!horaDeEscribir(cfg, ahora)) return 0;
  const hoy = relojLocal(cfg, ahora).fecha;
  difundiendo = true;
  let n = 0;
  try {
    for (let i = 0; i < DIFUSION_POR_MINUTO; i++) {
      d = await store.get("difusion:actual");
      if (!d || d.estado !== "enviando") break;
      if (d.dia !== hoy) Object.assign(d, { dia: hoy, hoy: 0 });
      if (d.hoy >= (d.tope ?? DIFUSION_TOPE_DIA)) break;
      const sig = d.pendientes.shift();
      if (!sig) {
        d.estado = "terminada";
        d.terminada = ahora.toISOString();
        const hist = await store.get("difusion:historial") ?? [];
        await store.put("difusion:historial", [{ id: d.id, mensaje: d.mensaje, ...d.descripcion ? { descripcion: d.descripcion } : {}, total: d.enviados.length + d.fallidos.length, enviados: d.enviados.length, fallidos: d.fallidos.length, saltados: d.saltados?.length ?? 0, creada: d.creada, terminada: d.terminada }, ...hist].slice(0, 50));
        await store.put("difusion:actual", d);
        await avisarAMario(env, store, `\u{1F4E3} Difusi\xF3n terminada: le lleg\xF3 a ${d.enviados.length}${d.fallidos.length ? ` (${d.fallidos.length} no se pudieron)` : ""}${d.saltados?.length ? `; me salt\xE9 ${d.saltados.length} que te escribieron o pidieron no recibir` : ""}.`, ahora);
        break;
      }
      const l2 = (await store.get("leads:index") ?? {})[sig.clave] ?? {};
      const f = await fichaDe(store, cfg, sig.clave);
      const teEscribio = f?.ultimoDir === "in" && !f.ultimoAcuse && (ahora - new Date(f.ultimoAt) < DIA_MS || String(f.ultimoAt) > String(d.creada));
      if (l2.noPromociones || l2.pideBorrar || l2.personal || f?.noEscribir || f?.tipo === "personal" || teEscribio) {
        d.saltados = [...d.saltados ?? [], sig.clave];
        await store.put("difusion:actual", d);
        continue;
      }
      d.hoy += 1;
      await store.put("difusion:actual", d);
      try {
        await sendMessage(env, store, { channel: "wa", to: sig.id, text: mensajePara(d.mensaje, sig) }, { ahora, autoKey: `difusion:${d.id}` });
        d.enviados.push(sig.clave);
        const rec = await store.get("difusion:recientes") ?? {};
        rec[sig.clave] = ahora.toISOString();
        await store.put("difusion:recientes", rec);
        n++;
      } catch (err) {
        d.fallidos.push(sig.clave);
        console.warn(`Difusi\xF3n (\u2026${sig.id.slice(-4)}): ${err.message ?? err}`);
      }
      await store.put("difusion:actual", d);
      if (i < DIFUSION_POR_MINUTO - 1 && !env.SIN_ESPERA) await new Promise((r) => setTimeout(r, 12e3 + Math.random() * 6e3));
    }
  } finally {
    difundiendo = false;
  }
  return n;
}
var VENTA_EN_CHAT = /\b(city|civic|accord|hr-?v|br-?v|cr-?v|pilot|odyssey|precio|cuanto|credito|financ\w*|enganche|mensualidad\w*|cotiz\w*|informacion|info|auto|carro|camioneta|prueba de manejo|a cuenta|contado|bono|promo\w*)\b/;
var TRAMITE_EN_CHAT = /\b(devoluci\w*|reembolso|placas|factura|ya lo compre|ya la compre|me lo entregaron|me la entregaron|entrega de mi|tramite|gestor)\b/;
var reviviendo = false;
async function candidatosRevivir(store, ahora = /* @__PURE__ */ new Date()) {
  const [leads, index, citas] = await Promise.all([store.get("leads:index"), store.get("inbox:index"), store.get("agenda:citas")]);
  const estado = await store.get("revivir:estado") ?? {};
  const hechos = /* @__PURE__ */ new Set([...estado.enviados ?? [], ...estado.saltados ?? []]);
  const conCita = new Set((citas ?? []).filter((x) => x.estado !== "cancelada" && Date.parse(x.id) > ahora.getTime() - 7 * 864e5).map((x) => `${x.canal || "wa"}:${x.cliente}`));
  const sa4 = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const leido = await fichas(store, await leerConfig(store));
  const lista = [];
  for (const [clave, c] of Object.entries(index ?? {})) {
    const l2 = leads?.[clave] ?? {};
    if (!clave.startsWith("wa:") || hechos.has(clave) || conCita.has(clave)) continue;
    if (l2.personal || ["personal", "postventa", "otro"].includes(l2.tipo) || l2.postventa || l2.noPromociones || l2.pideBorrar || ["cerrado", "perdido"].includes(l2.calor)) continue;
    if (l2.revividoAt && ahora - new Date(l2.revividoAt) < 14 * 864e5) continue;
    const f = leido.get(clave);
    if (f && (f.tipo !== "cliente" || f.negocio || f.noEscribir || f.perdidoAt)) continue;
    const dias = (ahora - new Date(c.lastAt)) / 864e5;
    if (dias < 2 || dias > 90) continue;
    const msgs = await store.get(`inbox:c:${clave}`) ?? [];
    const suyo = sa4(msgs.filter((m) => m.dir === "in").map((m) => m.text).join(" "));
    const deMario = sa4(msgs.filter((m) => m.dir === "out").map((m) => m.text).join(" "));
    if (TRAMITE_EN_CHAT.test(suyo)) continue;
    if (!(l2.tipo === "cliente" || VENTA_EN_CHAT.test(suyo) || /\b(honda|corrida|enganche|cotizacion|prueba de manejo|bono)\b/.test(deMario))) continue;
    const modelo = modeloEn(l2.interes || "") || modeloEn(suyo) || modeloEn(deMario) || "";
    lista.push({ clave, id: clave.slice(3), nombre: l2.nombreCliente || c.name || l2.nombre || "", modelo, dias: Math.round(dias), esperaba: c.lastDir === "in", clasificado: Boolean(l2.fondoMotor) });
  }
  return lista.sort((a2, b) => Number(b.esperaba) - Number(a2.esperaba) || a2.dias - b.dias);
}
function mensajeRevivir(d, s1, s2, auto, i) {
  const pila = primerNombre(d.nombre);
  const n = /\p{L}{2,}/u.test(pila ?? "") && !/\d/.test(pila) ? pila : "";
  const { de: de2, lo: lo2 } = conArticulo(d.modelo);
  const promo = auto?.promo ? ` Este mes ${de2} trae ${auto.promo.replace(/\.$/, "")}.` : "";
  if (d.esperaba) {
    return [
      `Hola${n ? ` ${n}` : ""}, gracias por tu paciencia. Te escribo de Honda para dar seguimiento a tu inter\xE9s en ${de2}.${promo} \xBFTe queda ${s1} o ${s2} para conocerlo y revisar una corrida?`,
      `Hola${n ? ` ${n}` : ""}, retomo nuestra conversaci\xF3n sobre ${de2}.${promo} Puedo recibirte ${s1} o ${s2} para que lo veas y revisemos opciones. \xBFQu\xE9 horario te acomoda?`
    ][i % 2];
  }
  const v = [
    `Hola${n ? ` ${n}` : ""}, \xBFsigues buscando ${de2}?${promo} Si te sirve, podemos agendar una prueba de manejo ${s1} o ${s2} y revisar una corrida a tu medida. \xBFCu\xE1l horario prefieres?`,
    `Hola${n ? ` ${n}` : ""}, doy seguimiento a tu inter\xE9s en ${de2}.${promo} \xBFTe gustar\xEDa verlo y manejarlo? Tengo disponibilidad ${s1} o ${s2}.`,
    `Hola${n ? ` ${n}` : ""}, \xBFc\xF3mo va tu b\xFAsqueda de ${de2}?${promo} Si a\xFAn te interesa, te puedo recibir ${s1} o ${s2} para revisar opciones y hacer una prueba de manejo.`
  ];
  return v[i % v.length];
}
function dosHorarios(libres, ahora, i) {
  const desde = libres.filter((x) => Date.parse(x.id) - ahora.getTime() > 12 * 36e5);
  if (desde.length < 2) return null;
  const a2 = desde[i * 3 % Math.min(desde.length, 12)];
  const b = desde.find((x) => x.fecha !== a2.fecha && Date.parse(x.id) > Date.parse(a2.id)) ?? desde.find((x) => x.id !== a2.id);
  return [a2, b].sort((x, y2) => x.id.localeCompare(y2.id));
}
async function revivirUno(env, store, ahora = /* @__PURE__ */ new Date()) {
  const estado = await store.get("revivir:estado") ?? {};
  if (!estado.activa || reviviendo) return 0;
  const cfg = await leerConfig(store);
  if (!cfg.activo || !cfg.ventas.activo || !horaDeEscribir(cfg, ahora)) return 0;
  const hoy = relojLocal(cfg, ahora).fecha;
  const hechosHoy = estado.dia === hoy ? estado.hoy ?? 0 : 0;
  if (hechosHoy >= (estado.tope ?? 60)) return 0;
  reviviendo = true;
  const actual = async () => await store.get("revivir:estado") ?? {};
  try {
    const [d] = await candidatosRevivir(store, ahora);
    if (!d) {
      await store.put("revivir:estado", { ...estado, activa: false, terminado: ahora.toISOString() });
      return 0;
    }
    const index = await store.get("inbox:index") ?? {};
    let modelo = d.modelo;
    if (!d.clasificado && motoresIA(env, "fondo").length) {
      const { l: l2, r } = await revisarChat(env, store, cfg, d.clave, index[d.clave] ?? {});
      if (r && (l2.personal || ["personal", "postventa", "otro"].includes(l2.tipo))) {
        const ya3 = await actual();
        await store.put("revivir:estado", { ...ya3, saltados: [...ya3.saltados ?? [], d.clave].slice(-2e3) });
        return 0;
      }
      modelo = modeloEn(l2.interes || "") || modelo;
      if (!d.nombre && l2.nombreCliente) d.nombre = l2.nombreCliente;
    }
    const libres = await libresDe(store, cfg, ahora);
    const i = (estado.enviados ?? []).length;
    const par = dosHorarios(libres, ahora, i);
    if (!par) return 0;
    const auto = modelo ? disponiblesInv(await store.get("ventas:inventario")).find((a2) => modeloEn(a2.modelo) === modelo) : null;
    const texto = mensajeRevivir({ ...d, modelo }, par[0].texto, par[1].texto, auto, i);
    const ya2 = await actual();
    if (!ya2.activa) return 0;
    await store.put("revivir:estado", { ...ya2, dia: hoy, hoy: hechosHoy + 1, enviados: [...ya2.enviados ?? [], d.clave].slice(-2e3), ultimo: { nombre: d.nombre, at: ahora.toISOString() } });
    await sendMessage(env, store, { channel: "wa", to: d.id, text: texto }, { ahora, autoKey: "revivir" });
    const idx = await store.get("inbox:index") ?? {};
    if (idx[d.clave]) {
      idx[d.clave].venta = { ...idx[d.clave].venta ?? {}, paso: "cita", desde: ahora.toISOString(), opciones: [`slot:${par[0].id}`, `slot:${par[1].id}`, "otra-hora"], fallos: 0, silencioHasta: void 0, ...auto ? { autoId: auto.id } : {} };
      await store.put("inbox:index", idx);
    }
    const leads = await store.get("leads:index") ?? {};
    if (leads[d.clave]) {
      leads[d.clave].revividoAt = ahora.toISOString();
      await store.put("leads:index", leads);
    }
    return 1;
  } catch (e) {
    await anotarError(store, { canal: "wa", id: "revivir" }, `Revivir: ${e.message ?? e}`, ahora);
    return 0;
  } finally {
    reviviendo = false;
  }
}
var disponiblesInv = (inv) => (inv ?? []).filter((a2) => a2 && a2.disponible !== false);
async function trabajarSola(env, store, ahora) {
  if (!env.WA_WEB?.estado?.().ok) return {};
  const cfg = await leerConfig(store);
  const resumen = await resumenDelDia(env, store, cfg, ahora);
  const seguimientos = await darSeguimiento(env, store, cfg, ahora);
  const revividos = await revivirUno(env, store, ahora);
  difundirUnos(env, store, ahora).catch((e) => console.error("Difusi\xF3n:", e.message));
  return { resumen, seguimientos, revividos };
}
async function runScheduled(envBase, store, ahoraISO = (/* @__PURE__ */ new Date()).toISOString(), baseUrl = "", soloId = null) {
  const env = await conConexion(envBase, store);
  const ahora = new Date(ahoraISO);
  const recordatorios = soloId ? 0 : await recordarCitas(env, store, ahora);
  if (!soloId) await dispararRecordatorios(env, store, ahora).catch((e) => console.error("Recordatorios de Mario:", e.message));
  if (!soloId) await trabajarSola(env, store, ahora).catch((e) => console.error("Trabajo solo:", e.message));
  if (!soloId && env.WA_WEB?.estado?.().ok) trabajoDeFondo(env, store, ahora).catch((e) => console.error("Fondo:", e.message));
  const cola = await store.get("social:cola") ?? [];
  const vencidas = cola.filter((x) => (!soloId || x.id === soloId) && (x.estado === "pendiente" && new Date(x.siguiente ?? x.cuando) <= ahora || x.estado === "publicando" && ahora - new Date(x.bloqueo) > BLOQUEO_MS));
  if (!vencidas.length) return { revisadas: cola.length, publicadas: 0, fallidas: 0, recordatorios };
  const intentar = [];
  for (const x of vencidas) {
    if ((x.intentos ?? 0) >= MAX_INTENTOS) {
      x.estado = "error";
      delete x.bloqueo;
      continue;
    }
    Object.assign(x, { estado: "publicando", bloqueo: ahora.toISOString(), intentos: (x.intentos ?? 0) + 1 });
    intentar.push(x);
  }
  await store.put("social:cola", cola);
  for (const x of intentar) await publicarProgramada(env, store, x, publicBase(env, baseUrl || x.base), ahora);
  const porId = new Map(vencidas.map((x) => [x.id, x]));
  const actual = await store.get("social:cola") ?? [];
  await store.put("social:cola", actual.map((x) => porId.get(x.id) ?? x));
  return { revisadas: cola.length, publicadas: vencidas.filter((x) => x.estado === "publicado").length, fallidas: vencidas.filter((x) => x.estado !== "publicado").length, recordatorios };
}
async function status(env, store, ahora) {
  const out = { ok: true, version: VERSION, whatsapp: { configured: waReady(env) }, facebook: { configured: fbReady(env) }, instagram: { configured: igReady(env) }, webhook: { secret: Boolean(env.META_APP_SECRET), verifyToken: Boolean(env.META_VERIFY_TOKEN), last: await store.get("webhook:last") }, publicUrl: env.PUBLIC_URL || null };
  const cfg = await leerConfig(store);
  const errores = await store.get("agente:errores") ?? [];
  const inventario = await store.get("ventas:inventario") ?? [];
  out.agente = { activo: cfg.activo, enHorario: enHorario(cfg, ahora), reglas: cfg.reglas.length, ultimoError: errores[0] ?? null, ventas: { activo: cfg.ventas.activo, autos: inventario.filter((a2) => a2.disponible !== false).length, ia: { activa: Boolean(cfg.ventas.ia), motor: motorIA(env), motores: motoresIA(env), llave: Boolean(motorIA(env)), modelo: motorIA(env) === "claude" ? env.ANTHROPIC_MODEL || MODELO_IA : motorIA(env) === "cloudflare" ? env.CF_AI_MODEL || MODELO_GRATIS : null } } };
  const nuevos = Object.values(await store.get("leads:index") ?? {}).filter((l2) => !l2.importado);
  out.prospectos = { nuevos: nuevos.length, calientes: nuevos.filter((l2) => l2.cita || l2.quiereAsesor).length };
  const cola = await store.get("social:cola") ?? [];
  out.programadas = { pendientes: cola.filter((x) => x.estado === "pendiente" || x.estado === "publicando").length, conError: cola.filter((x) => x.estado === "error").length };
  const coex = await store.get("coex:estado");
  if (coex) {
    const h2 = await store.get("coex:historial");
    out.coexistencia = { ...coex, historial: h2 ? { mensajes: h2.mensajes, chats: h2.hilos.length, delAsesor: h2.delAsesor, progreso: h2.progreso, error: h2.error ?? null } : null, aprendidos: cfg.estilo?.deChats?.length ?? 0 };
  }
  if (env.WA_WEB?.estado) Object.assign(out.whatsapp, env.WA_WEB.estado());
  else if (waReady(env)) {
    try {
      const p = await graph(env, `${env.WA_PHONE_NUMBER_ID}?fields=display_phone_number,verified_name,quality_rating`, { token: env.WA_TOKEN });
      Object.assign(out.whatsapp, { ok: true, phone: p.display_phone_number, name: p.verified_name, quality: p.quality_rating });
    } catch (e) {
      Object.assign(out.whatsapp, { ok: false, error: e.message });
    }
  }
  if (fbReady(env)) {
    try {
      const p = await graph(env, `${env.FB_PAGE_ID}?fields=name,link`, { token: env.FB_PAGE_TOKEN });
      Object.assign(out.facebook, { ok: true, name: p.name, link: p.link });
    } catch (e) {
      Object.assign(out.facebook, { ok: false, error: e.message });
    }
  }
  if (igReady(env)) {
    try {
      const p = await graph(env, `${env.IG_USER_ID}?fields=username`, { token: env.FB_PAGE_TOKEN });
      Object.assign(out.instagram, { ok: true, username: p.username });
    } catch (e) {
      Object.assign(out.instagram, { ok: false, error: e.message });
    }
  }
  return out;
}
async function handle(req, envBase, store, opciones = {}) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const env = path === "/webhook/meta" || path.startsWith("/api/") && path !== "/api/salud" ? await conConexion(envBase, store) : envBase;
  const ahora = ahoraDe(opciones);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (path === "/webhook/meta") {
    if (req.method === "GET") {
      const ok = url.searchParams.get("hub.mode") === "subscribe" && env.META_VERIFY_TOKEN && sameSecret(url.searchParams.get("hub.verify_token"), env.META_VERIFY_TOKEN);
      return ok ? new Response(url.searchParams.get("hub.challenge") ?? "", { status: 200 }) : new Response("Token de verificaci\xF3n incorrecto", { status: 403 });
    }
    if (req.method === "POST") return handleWebhook(req, env, store, ahora);
    return fail("M\xE9todo no permitido", 405);
  }
  if (path.startsWith("/media/")) {
    if (req.method !== "GET" && req.method !== "HEAD") return fail("M\xE9todo no permitido", 405);
    const id = path.slice("/media/".length);
    const foto = MEDIA_ID.test(id) ? await store.get(`media:${id}`) : null;
    if (!foto?.datos || !FOTOS.includes(foto.mime)) return new Response("No encontrado", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", ...CORS } });
    return new Response(deBase64(foto.datos), { headers: { "content-type": foto.mime, "cache-control": "public, max-age=3600", "x-content-type-options": "nosniff", ...CORS } });
  }
  if (path === "/api/salud") return json({ ok: true, version: VERSION });
  if (!path.startsWith("/api/")) return null;
  let body = {};
  if (req.method === "POST") {
    try {
      body = JSON.parse(await req.text());
    } catch {
      return fail("JSON inv\xE1lido");
    }
  }
  const token = req.method === "GET" ? url.searchParams.get("token") : body.token;
  if (!env.SOFIA_TOKEN) return fail("El servidor no tiene SOFIA_TOKEN configurado", 500);
  if (!sameSecret(token, env.SOFIA_TOKEN)) return fail("Clave incorrecta", 401);
  try {
    switch (`${req.method} ${path}`) {
      case "GET /api/estado":
        return json(await status(env, store, ahora));
      case "GET /api/datos": {
        const doc = await store.get("datos:main");
        if (!doc) return json({ ok: true, updatedAt: null, backup: null });
        return json(url.searchParams.get("meta") ? { ok: true, updatedAt: doc.updatedAt } : { ok: true, ...doc });
      }
      case "POST /api/datos": {
        if (body.backup?.app !== "sofia-prueba") return fail("No es un respaldo de Sof\xEDa");
        const prev = await store.get("datos:main");
        if (prev) await store.put("datos:prev", prev);
        const updatedAt = (/* @__PURE__ */ new Date()).toISOString();
        await store.put("datos:main", { updatedAt, backup: body.backup });
        return json({ ok: true, updatedAt });
      }
      case "GET /api/buzon": {
        const conv = await store.get("inbox:index") ?? {};
        const dias = Number(url.searchParams.get("dias"));
        if (!(dias > 0)) return json({ ok: true, conversations: conv });
        const desde = new Date(new Date(ahora).getTime() - dias * DIA_MS).toISOString();
        return json({ ok: true, conversations: Object.fromEntries(Object.entries(conv).filter(([, c]) => String(c?.lastAt ?? "") >= desde)) });
      }
      case "GET /api/buzon/conversacion": {
        const key = url.searchParams.get("c") ?? "";
        if (!/^(wa|fb):[\w.-]+$/.test(key)) return fail("Conversaci\xF3n inv\xE1lida");
        return json({ ok: true, messages: await store.get(`inbox:c:${key}`) ?? [] });
      }
      case "POST /api/buzon/sincronizar": {
        if (!env.WA_WEB?.sincronizarPendientes) return fail("La sincronizaci\xF3n de chats pendientes requiere WhatsApp Web vinculado.", 409);
        const sincronizado = await env.WA_WEB.sincronizarPendientes({ todos: body.todos === true });
        await procesarEventos(sincronizado.body, env, store, ahora, publicBase(env, baseDe(req)), { autoResponder: false });
        return json({ ok: true, chats: sincronizado.chats, mensajes: sincronizado.mensajes, fijados: sincronizado.fijados ?? [], respondidos: 0 });
      }
      case "GET /api/whatsapp/etiquetas": {
        if (!env.WA_WEB?.etiquetas) return fail("Requiere WhatsApp Web vinculado.", 409);
        return json({ ok: true, etiquetas: await env.WA_WEB.etiquetas() });
      }
      case "POST /api/whatsapp/etiquetar-todo": {
        if (!env.WA_WEB?.etiquetarTodo) return fail("Requiere WhatsApp Web vinculado.", 409);
        const plan = await planDeEtiquetas(store, await leerConfig(store), ahora);
        if (body.ver) {
          const cuenta = {};
          for (const p of plan) for (const n of p.etiquetas) cuenta[n] = (cuenta[n] ?? 0) + 1;
          return json({ ok: true, chats: plan.length, cuenta, existentes: (await env.WA_WEB.etiquetas()).map((l2) => l2.nombre) });
        }
        return json({ ok: true, ...await env.WA_WEB.etiquetarTodo({ plan, alias: ALIAS_ETIQUETAS, crear: body.crear !== false }) });
      }
      case "POST /api/difusion": {
        const accion = body.accion ?? "estado";
        const actual = await store.get("difusion:actual");
        if (accion === "estado") return json({ ok: true, actual: resumenDifusion(actual), historial: (await store.get("difusion:historial") ?? []).slice(0, 10) });
        if (["parar", "seguir", "cancelar"].includes(accion)) {
          const r = await controlarDifusion(store, accion, ahora);
          return r.error ? fail(r.error, 409) : json({ ok: true, actual: r.actual });
        }
        const cfg = await leerConfig(store);
        const propio = String(env.WA_WEB?.estado?.()?.phone ?? "").replace(/\D/g, "");
        const consulta = body.consulta && typeof body.consulta === "object" ? filtrosSeguros(body.consulta) : null;
        const aud = consulta ? await audienciaConsulta(store, cfg, consulta, ahora, { propio }) : null;
        const lista = aud ? aud.lista : await audienciaDifusion(store, cfg, body.filtros ?? {}, ahora, { propio });
        const mensaje = String(body.mensaje ?? "").trim().slice(0, 1500);
        if (accion === "ver") {
          return json({
            ok: true,
            total: lista.length,
            lista: lista.slice(0, DIFUSION_MAX).map(({ clave, nombre, modelo, calor, mes, dias, motivo, situacion }) => ({ clave, nombre, modelo, calor, mes, final: clave.slice(-4), ...aud ? { id: clave.slice(3), dias, motivo, situacion } : {} })),
            ejemplo: mensaje && lista[0] ? mensajePara(mensaje, lista[0]) : "",
            actual: resumenDifusion(actual),
            ...aud ? { descripcion: aud.descripcion, excluidos: aud.excluidos, tope: topeDifusion(lista), enHorario: horaDeEscribir(cfg, ahora) } : {}
          });
        }
        if (accion === "iniciar") {
          if (actual && ["enviando", "parada"].includes(actual.estado)) return fail("Ya hay una difusi\xF3n en marcha: p\xE1rala o espera a que termine.", 409);
          if (mensaje.length < 5) return fail("Escribe el mensaje.");
          if (!env.WA_WEB?.estado?.().ok) return fail("WhatsApp no est\xE1 vinculado en el servidor.", 409);
          const elegidos = Array.isArray(body.claves) ? new Set(body.claves) : null;
          const van = lista.filter((x) => !elegidos || elegidos.has(x.clave)).slice(0, DIFUSION_MAX);
          const pendientes = van.map(({ clave, id, nombre, modelo }) => ({ clave, id, nombre, modelo }));
          if (!pendientes.length) return fail("No hay a qui\xE9n mandarle con esos filtros.");
          const d = {
            id: `d${ahora.getTime().toString(36)}`,
            mensaje,
            filtros: body.filtros ?? {},
            ...aud ? { consulta, descripcion: aud.descripcion, tope: topeDifusion(van) } : {},
            pendientes,
            enviados: [],
            fallidos: [],
            estado: "enviando",
            creada: ahora.toISOString(),
            dia: relojLocal(cfg, ahora).fecha,
            hoy: 0
          };
          await store.put("difusion:actual", d);
          if (aud) await asegurarLeads(store, pendientes.map((x) => x.clave), ahora);
          return json({ ok: true, actual: resumenDifusion(d), enHorario: horaDeEscribir(cfg, ahora) });
        }
        return fail("Acci\xF3n desconocida.");
      }
      case "POST /api/jarvis": {
        const texto = String(body.texto ?? "").trim().slice(0, 1e3);
        if (!texto) return fail("Escribe qu\xE9 quieres que haga Sof\xEDa.");
        return json({ ok: true, ...await ordenJarvis(env, store, texto, ahora) });
      }
      case "POST /api/lectura": {
        const accion = String(body.accion ?? "estado");
        const cfg = await leerConfig(store);
        if (accion === "estado") return json({ ok: true, lectura: await estadoLectura(store) });
        if (accion === "leer") {
          if (!env.WA_WEB?.estado?.().ok) return fail("Para leer tus chats, WhatsApp tiene que estar vinculado en la computadora.", 409);
          if (body.esperar === true) return json({ ok: true, lectura: await leerWhatsApp(env, store, cfg) });
          leerWhatsApp(env, store, cfg).catch((e) => console.warn(`Lectura: ${e.message ?? e}`));
          return json({ ok: true, lectura: { ...await estadoLectura(store), leyendo: true } });
        }
        if (accion === "consultar") {
          const r = await consultar(store, cfg, body.consulta ?? {}, ahora, { max: Math.max(1, Math.min(500, Number(body.max) || 50)) });
          return json({ ok: true, consulta: filtrosSeguros(body.consulta ?? {}), resultado: r, lectura: await estadoLectura(store) });
        }
        if (accion === "oportunidades") return json({ ok: true, resultado: { filas: await oportunidades(store, cfg, ahora) } });
        return fail("Acci\xF3n desconocida.");
      }
      case "GET /api/jarvis/recordatorios":
        return json({ ok: true, recordatorios: await recordatoriosPendientes(store) });
      case "POST /api/jarvis/recordatorio": {
        const lista = await store.get("jarvis:recordatorios") ?? [];
        const r = lista.find((x) => x.id === body.id);
        if (!r) return fail("No encontr\xE9 ese recordatorio.", 404);
        if (body.hecho) r.hecho = true;
        await store.put("jarvis:recordatorios", lista);
        return json({ ok: true, recordatorio: r });
      }
      case "POST /api/revivir": {
        const estado = await store.get("revivir:estado") ?? {};
        const accion = String(body.accion ?? "ver");
        if (accion === "parar") {
          await store.put("revivir:estado", { ...estado, activa: false });
          return json({ ok: true, activa: false });
        }
        if (accion === "iniciar") {
          const tope = Math.max(1, Math.min(150, Number(body.tope) || 60));
          await store.put("revivir:estado", { ...estado, activa: true, tope, inicio: ahora.toISOString() });
          return json({ ok: true, activa: true, tope });
        }
        const cfg = await leerConfig(store);
        const lista = await candidatosRevivir(store, ahora);
        const par = dosHorarios(await libresDe(store, cfg, ahora), ahora, 0);
        const ejemplo = lista[0] && par ? mensajeRevivir(lista[0], par[0].texto, par[1].texto, null, 0) : "";
        const hoy = relojLocal(cfg, ahora).fecha;
        return json({
          ok: true,
          total: lista.length,
          muestra: lista.slice(0, 40).map((d) => ({ nombre: d.nombre, modelo: d.modelo, dias: d.dias, esperaba: d.esperaba, final: d.id.slice(-4) })),
          ejemplo,
          estado: { activa: Boolean(estado.activa), tope: estado.tope ?? 60, hoy: estado.dia === hoy ? estado.hoy ?? 0 : 0, enviados: (estado.enviados ?? []).length, saltados: (estado.saltados ?? []).length, ultimo: estado.ultimo ?? null, enHorario: horaDeEscribir(cfg, ahora) }
        });
      }
      case "POST /api/resumen/enviar": {
        if (!env.WA_WEB?.estado?.().ok) return fail("El resumen necesita el WhatsApp de Mario vinculado.", 409);
        const enviado = await resumenDelDia(env, store, await leerConfig(store), ahora, true);
        if (!enviado) return fail("No pude mandar el resumen.", 409);
        return json({ ok: true });
      }
      case "POST /api/buzon/responder": {
        const clave = String(body.clave ?? "");
        if (!/^wa:[\w.-]+$/.test(clave)) return fail("Conversaci\xF3n de WhatsApp inv\xE1lida");
        const mensajes = await store.get(`inbox:c:${clave}`) ?? [];
        const ultimo = mensajes.at(-1);
        if (!ultimo || ultimo.dir !== "in") return fail("No hay un mensaje pendiente del cliente.", 409);
        if (ahora - new Date(ultimo.at) > 30 * DIA_MS) return fail("Ese mensaje tiene m\xE1s de 30 d\xEDas; rev\xEDsalo y responde manualmente.", 409);
        const cfg = await leerConfig(store);
        if (!cfg.activo || !cfg.ventas.activo) return fail("Activa primero las respuestas autom\xE1ticas y Vender autos.", 409);
        const prev = (await store.get("inbox:index") ?? {})[clave] ?? null;
        if (!env.WA_WEB && ahora - new Date(prev?.lastInAt ?? 0) >= 24 * 60 * 60 * 1e3) return fail("La ventana de 24 horas de la API de WhatsApp venci\xF3. Usa una plantilla aprobada o espera a que el cliente vuelva a escribir.", 409);
        const peer = clave.slice(3);
        const enviado = await responderVentas(env, store, cfg, { canal: "wa", id: peer, nombre: prev?.name ?? "", texto: ultimo.text, at: ahora.toISOString(), primero: false, prev }, ahora, publicBase(env, baseDe(req)));
        if (!enviado) return fail("Sof\xEDa no envi\xF3 respuesta. Puede que Mario ya haya contestado, la conversaci\xF3n est\xE9 pausada o falte informaci\xF3n.", 409);
        return json({ ok: true, enviado: true });
      }
      case "POST /api/whatsapp/etiquetar": {
        if (!env.WA_WEB?.etiquetar) return fail("Las etiquetas de WhatsApp requieren el conector por dispositivo vinculado.", 409);
        const clave = String(body.clave ?? "");
        if (!/^wa:\d{6,15}$/.test(clave)) return fail("Conversaci\xF3n de WhatsApp inv\xE1lida");
        const permitidas = /* @__PURE__ */ new Set(["Prospecto", "Caliente", "Cita", "Asesor"]);
        const etiquetas = Array.isArray(body.etiquetas) ? body.etiquetas.filter((x) => permitidas.has(x)) : [];
        if (!etiquetas.length) return fail("Elige al menos una etiqueta conocida.");
        const aplicadas = await env.WA_WEB.etiquetar({ to: clave.slice(3), etiquetas });
        if (!aplicadas.length) return fail("No encontr\xE9 esas etiquetas en WhatsApp Business. Cr\xE9ala all\xED primero.", 409);
        return json({ ok: true, aplicadas });
      }
      case "POST /api/whatsapp/etiquetar-no-leidos": {
        if (!env.WA_WEB?.etiquetarNoLeidos) return fail("La acci\xF3n de etiquetar no le\xEDdos requiere WhatsApp Web vinculado.", 409);
        return json({ ok: true, ...await env.WA_WEB.etiquetarNoLeidos() });
      }
      case "POST /api/ia/cloudflare/probar": {
        const ai2 = env.AI?.run ? env.AI : iaPorApi({ cuenta: env.CF_ACCOUNT_ID, llave: env.CF_API_TOKEN });
        if (!ai2) return fail("Guarda primero el Account ID y el token de Workers AI.", 409);
        await ai2.run(MODELO_GRATIS, { messages: [{ role: "user", content: 'Responde \xFAnicamente con este JSON: {"conectada":true}' }], max_tokens: 32, temperature: 0 });
        return json({ ok: true, motor: "cloudflare", modelo: MODELO_GRATIS });
      }
      case "POST /api/ia/local/probar": {
        if (!/^https?:\/\/\S+$/.test(String(env.LOCAL_AI_URL ?? ""))) return fail("Guarda primero la direcci\xF3n de tu IA local.", 409);
        const inicio = Date.now();
        try {
          await preguntarLocal(env, { system: "Eres una prueba de conexi\xF3n.", messages: [{ role: "user", content: "di hola" }] });
        } catch (e) {
          if (!/formato|JSON/i.test(e.message ?? "")) return fail(e.message ?? String(e), 502);
        }
        return json({ ok: true, motor: "local", modelo: env.LOCAL_AI_MODEL || MODELO_LOCAL, segundos: Math.round((Date.now() - inicio) / 1e3) });
      }
      case "POST /api/enviar":
        return json({ ok: true, ...await sendMessage(env, store, body, { ahora }) });
      case "GET /api/wa/plantillas": {
        if (!env.WA_WABA_ID || !env.WA_TOKEN) return fail("Falta WA_WABA_ID para leer plantillas");
        const r = await graph(env, `${env.WA_WABA_ID}/message_templates?fields=name,language,status,category,components&limit=100`, { token: env.WA_TOKEN });
        return json({ ok: true, templates: (r.data ?? []).filter((t) => t.status === "APPROVED") });
      }
      case "GET /api/media": {
        const id = url.searchParams.get("id") ?? "";
        if (!/^\d+$/.test(id) || !waReady(env)) return fail("Archivo inv\xE1lido");
        const meta = await graph(env, id, { token: env.WA_TOKEN });
        const file = await fetch(meta.url, { headers: { authorization: `Bearer ${env.WA_TOKEN}` } });
        if (!file.ok) return fail("No se pudo descargar el archivo de WhatsApp", 502);
        const tipo = String(meta.mime_type ?? "").split(";")[0].trim().toLowerCase();
        return new Response(file.body, { headers: { "content-type": MEDIA_SEGURA.test(tipo) ? tipo : "application/octet-stream", "content-disposition": "attachment", "x-content-type-options": "nosniff", "cache-control": "no-store", ...CORS } });
      }
      case "POST /api/facebook/publicar":
        return json({ ok: true, ...await publishPost(env, store, body) });
      case "GET /api/facebook/publicaciones":
        return json({ ok: true, posts: await store.get("fb:posts") ?? [] });
      // Agente sin IA
      case "POST /api/meta/coexistencia":
        return json({ ok: true, ...await conectarCoexistencia(envBase, store, baseDe(req), body, ahora) });
      case "GET /api/agente/config":
        return json({ ok: true, config: await leerConfig(store) });
      case "POST /api/agente/config": {
        if (!body.config || typeof body.config !== "object") return fail("Falta la configuraci\xF3n");
        const prev = await leerConfig(store);
        const config = normalizarConfig({ ...prev, ...body.config, horario: { ...prev.horario, ...body.config.horario ?? {} }, ventas: { ...prev.ventas, ...body.config.ventas ?? {} }, estilo: { ...prev.estilo, ...body.config.estilo ?? {} } });
        await store.put("agente:config", config);
        return json({ ok: true, config });
      }
      // Datos de Meta y de la IA desde la app (Más → Conexiones)
      case "GET /api/conexion":
        return json({ ok: true, ...await vistaConexion(envBase, store, baseDe(req)) });
      case "POST /api/conexion": {
        await guardarConexion(envBase, store, body.datos);
        return json({ ok: true, ...await vistaConexion(envBase, store, baseDe(req)) });
      }
      // Inventario de la vendedora (lo administra la app)
      case "GET /api/inventario": {
        const base = publicBase(env, baseDe(req));
        return json({ ok: true, autos: (await store.get("ventas:inventario") ?? []).map((a2) => vistaAuto(a2, base)) });
      }
      case "POST /api/inventario": {
        const base = publicBase(env, baseDe(req));
        return json({ ok: true, autos: (await guardarInventario(store, body.autos)).map((a2) => vistaAuto(a2, base)) });
      }
      case "POST /api/inventario/foto": {
        const m = /^data:([\w/+.-]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(String(body.imagen ?? ""));
        if (!m || !["image/jpeg", "image/png"].includes(m[1])) return fail("La foto debe ser JPG o PNG");
        const datos = m[2].replace(/\s+/g, "");
        if (datos.length * 0.75 > MAX_FOTO_AUTO) return fail("La foto pesa m\xE1s de 5 MB (WhatsApp no la acepta)");
        const fotoId = nuevoId();
        await store.put(`media:${fotoId}`, { mime: m[1], datos });
        return json({ ok: true, fotoId, foto: `${publicBase(env, baseDe(req))}/media/${fotoId}` });
      }
      // Citas que agendó Sofía (la app las muestra en Hoy)
      case "GET /api/agenda":
        return json({ ok: true, citas: (await citasActivas(store, ahora)).sort((a2, b) => a2.id.localeCompare(b.id)) });
      case "POST /api/agenda/cancelar": {
        const citas = await store.get("agenda:citas") ?? [];
        const x = citas.find((c) => c.id === body.id && c.cliente === body.cliente && c.estado === "apartada");
        if (!x) return fail("Esa cita ya no est\xE1", 404);
        x.estado = "cancelada";
        await store.put("agenda:citas", citas);
        return json({ ok: true });
      }
      // "Probar a Sofía" desde la app: el mismo camino que un mensaje real (menú + IA del servidor), sin guardar ni enviar nada.
      case "POST /api/vendedora/probar": {
        const cfg = await leerConfig(store);
        const inventario = await inventarioVendedora(store, publicBase(env, baseDe(req)), false);
        const historial = (Array.isArray(body.historial) ? body.historial : []).slice(-30).map((m) => ({ dir: m?.dir === "out" ? "out" : "in", text: String(m?.text ?? "").slice(0, 1500) }));
        const conv = body.conv && typeof body.conv === "object" && !Array.isArray(body.conv) ? body.conv : {};
        const r = await pensarVenta(env, cfg, inventario, conv, { texto: String(body.texto ?? "").slice(0, 1500), nombre: String(body.nombre ?? "").slice(0, 60), primero: Boolean(body.primero) }, async () => historial, ahora, await libresDe(store, cfg, ahora));
        return json({ ok: true, ...r });
      }
      // Prospectos (contactos nuevos que escribieron por WhatsApp o Messenger)
      case "GET /api/prospectos": {
        const leads = await store.get("leads:index") ?? {};
        const prospectos = Object.entries(leads).map(([clave, l2]) => ({ clave, ...l2 })).sort((a2, b) => b.at.localeCompare(a2.at));
        return json({ ok: true, prospectos });
      }
      case "POST /api/prospectos/marcar": {
        if (!Array.isArray(body.ids)) return fail("Faltan los prospectos a marcar (ids)");
        const leads = await store.get("leads:index") ?? {};
        const importado = body.importado !== false;
        let marcados = 0;
        for (const clave of body.ids) {
          const l2 = typeof clave === "string" && Object.hasOwn(leads, clave) ? leads[clave] : null;
          if (!l2 || l2.importado === importado) continue;
          l2.importado = importado;
          if (importado) l2.importadoAt = ahora.toISOString();
          else delete l2.importadoAt;
          marcados++;
        }
        if (marcados) await store.put("leads:index", leads);
        return json({ ok: true, marcados });
      }
      case "POST /api/prospectos/actualizar": {
        const leads = await store.get("leads:index") ?? {};
        const clave = String(body.clave ?? "");
        let l2 = Object.hasOwn(leads, clave) ? leads[clave] : null;
        if (!l2 && /^wa:\d{6,20}$/.test(clave)) {
          const chat = (await store.get("inbox:index") ?? {})[clave];
          if (chat) l2 = leads[clave] = leadMinimo(clave, chat, ahora);
        }
        if (!l2) return fail("No encontr\xE9 ese cliente", 404);
        if (body.calor !== void 0) {
          if (!["caliente", "tibio", "frio", "cerrado", "perdido"].includes(body.calor)) return fail("Temperatura inv\xE1lida");
          Object.assign(l2, { calor: body.calor, calorManual: true });
        }
        if (body.nota !== void 0) l2.nota = String(body.nota).slice(0, 500);
        if (body.nombreCliente !== void 0) l2.nombreCliente = String(body.nombreCliente).trim().slice(0, 60);
        if (body.personal !== void 0) Object.assign(l2, { personal: Boolean(body.personal), tipo: body.personal ? "personal" : "cliente", fondoMotor: "mario", tipoManual: true });
        l2.actualizado = ahora.toISOString();
        await store.put("leads:index", leads);
        return json({ ok: true, prospecto: { clave, ...l2 } });
      }
      // Programador de publicaciones
      case "POST /api/social/programar": {
        const base = baseDe(req);
        const item = await programar(env, store, body.post, base, ahora);
        if (new Date(item.cuando) <= ahora) await runScheduled(env, store, ahora.toISOString(), base, item.id);
        const final = (await store.get("social:cola") ?? []).find((x) => x.id === item.id) ?? item;
        return json({ ok: true, item: vistaCola(env, final, base) });
      }
      case "GET /api/social/cola": {
        const base = baseDe(req);
        const cola = (await store.get("social:cola") ?? []).map((x) => vistaCola(env, x, base)).sort((a2, b) => a2.cuando.localeCompare(b.cuando));
        return json({ ok: true, cola });
      }
      case "POST /api/social/cancelar": {
        const cola = await store.get("social:cola") ?? [];
        const item = cola.find((x) => x.id === body.id);
        if (!item) return fail("Esa publicaci\xF3n ya no est\xE1 en la cola", 404);
        if (item.estado === "publicando") return fail("Se est\xE1 publicando en este momento; intenta en un minuto", 409);
        await store.put("social:cola", cola.filter((x) => x !== item));
        if (item.mediaId) await borrar(store, `media:${item.mediaId}`);
        return json({ ok: true });
      }
      default:
        return fail("Ruta no encontrada", 404);
    }
  } catch (e) {
    return fail(e.message ?? String(e), e.status ?? 502);
  }
}

// prueba/servidor/cloudflare/worker.mjs
var kvStore = (kv) => ({
  async get(key) {
    return kv.get(key, "json");
  },
  async put(key, value) {
    await kv.put(key, JSON.stringify(value));
  },
  async delete(key) {
    await kv.delete(key);
  }
});
var worker = {
  async fetch(request, env) {
    if (!env.SOFIA_KV) return new Response(JSON.stringify({ ok: false, error: "Falta vincular el KV 'SOFIA_KV' al Worker" }), { status: 500, headers: { "content-type": "application/json", "access-control-allow-origin": "*" } });
    const res = await handle(request, env, kvStore(env.SOFIA_KV));
    return res ?? new Response(`Conector de Sof\xEDa (${VERSION}) funcionando.`, { headers: { "content-type": "text/plain; charset=utf-8" } });
  },
  // Publica en Facebook/Instagram lo programado que ya venció, aunque nadie abra la app.
  async scheduled(event, env, ctx) {
    if (!env.SOFIA_KV) return;
    const ahora = new Date(event?.scheduledTime ?? Date.now()).toISOString();
    ctx.waitUntil(runScheduled(env, kvStore(env.SOFIA_KV), ahora));
  }
};
var worker_default = worker;
export {
  worker_default as default
};
