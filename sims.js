/* Interaktiva simuleringar. Varje simulering är en funktion SIM.namn(el) som bygger sitt gränssnitt i el. */
window.SIM = {};
{
/* ---------- hjälpfunktioner ---------- */
const fmt = (x, d = 0) => (isFinite(x) ? x.toLocaleString("sv-SE", { minimumFractionDigits: d, maximumFractionDigits: d }) : "–");
const pct = (x, d = 1) => fmt(100 * x, d) + " %";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const C = ["var(--red)", "var(--steel)", "#d49b00", "var(--ok)", "var(--mut)"];
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function normal(r) { let u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
function erf(x) { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const G = z => phi(z) - z * (1 - Phi(z));
const variance = a => { const m = a.reduce((s, x) => s + x, 0) / a.length; return a.reduce((s, x) => s + (x - m) ** 2, 0) / a.length; };

/* reglage: [id, etikett, min, max, steg, värde, formatfunktion] */
function controls(defs, uid) {
  return '<div class="ctl">' + defs.map(d => {
    if (d.type === "select") return `<label>${d.label}<select id="${uid}-${d.id}">${d.opts.map(o => `<option value="${o[0]}"${o[0] == d.v ? " selected" : ""}>${o[1]}</option>`).join("")}</select></label>`;
    if (d.type === "check") return `<label class="chk"><input type="checkbox" id="${uid}-${d.id}"${d.v ? " checked" : ""}> ${d.label}</label>`;
    if (d.type === "number") return `<label>${d.label}<input type="number" inputmode="decimal" id="${uid}-${d.id}" value="${d.v}" step="${d.step || "any"}" min="${d.min ?? ""}"></label>`;
    return `<label>${d.label}: <b id="${uid}-${d.id}-v"></b><input type="range" id="${uid}-${d.id}" min="${d.min}" max="${d.max}" step="${d.step}" value="${d.v}"></label>`;
  }).join("") + "</div>";
}
function reader(el, defs, uid, onchange) {
  const get = () => { const o = {}; defs.forEach(d => { const i = el.querySelector(`#${uid}-${d.id}`); o[d.id] = d.type === "check" ? i.checked : d.type === "select" ? i.value : parseFloat(i.value); if (d.type !== "check" && d.type !== "select" && d.type !== "number") { const lab = el.querySelector(`#${uid}-${d.id}-v`); lab.textContent = d.f ? d.f(o[d.id]) : fmt(o[d.id], (String(d.step).split(".")[1] || "").length); } }); return o; };
  el.addEventListener("input", () => onchange(get()));
  el.addEventListener("change", () => onchange(get()));
  return get;
}
const kpis = arr => '<div class="kpis">' + arr.map(k => `<div><b>${k[1]}</b><span>${k[0]}</span></div>`).join("") + "</div>";
const legend = s => '<div class="legend">' + s.map(x => `<span><i style="background:${x.c}"></i>${esc(x.n)}</span>`).join("") + "</div>";
let uidN = 0; const uid = () => "s" + (++uidN);

/* ---------- linjediagram i SVG ---------- */
const chartRO = new ResizeObserver(es => es.forEach(e => e.target._draw && e.target._draw()));
function niceTicks(lo, hi, n = 5) {
  if (hi <= lo) hi = lo + 1;
  const raw = (hi - lo) / n, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw);
  const t = []; for (let v = Math.floor(lo / step + 1e-9) * step; v < hi + step - 1e-9; v += step) t.push(+v.toFixed(10)); return t;
}
function chart(svg, cfg) {
  svg._cfg = cfg;
  svg._draw = () => {
    const c = svg._cfg, W = svg.clientWidth || 600, H = c.h || 260, m = { l: 52, r: 12, t: 12, b: 34 };
    const xs = c.x, all = c.series.flatMap(s => s.d.filter(v => v != null && isFinite(v)));
    let ylo = c.ymin ?? Math.min(0, ...all), yhi = c.ymax ?? Math.max(...all, ...(c.hlines || []).map(h => h.y));
    if (yhi === ylo) yhi = ylo + 1;
    const yt = niceTicks(ylo, yhi); ylo = Math.min(ylo, yt[0]); yhi = Math.max(yhi, yt[yt.length - 1]);
    const xlo = xs[0], xhi = xs[xs.length - 1];
    const X = v => m.l + (v - xlo) / ((xhi - xlo) || 1) * (W - m.l - m.r), Y = v => m.t + (1 - (v - ylo) / (yhi - ylo)) * (H - m.t - m.b);
    const xt = niceTicks(xlo, xhi, Math.max(2, Math.floor(W / 90))).filter(v => v >= xlo - 1e-9 && v <= xhi + 1e-9);
    let o = `<g>`;
    yt.forEach(v => { o += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v, Math.abs(v) < 10 && v % 1 ? 1 : 0)}</text>`; });
    xt.forEach(v => { o += `<text x="${X(v)}" y="${H - m.b + 18}" text-anchor="middle">${fmt(v, v % 1 ? 1 : 0)}</text>`; });
    if (c.xlab) o += `<text x="${W - m.r}" y="${H - 2}" text-anchor="end">${esc(c.xlab)}</text>`;
    if (c.ylab) o += `<text x="${m.l}" y="${m.t - 2}" text-anchor="start" style="font-weight:600">${esc(c.ylab)}</text>`;
    (c.hlines || []).forEach(h => { o += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(h.y)}" y2="${Y(h.y)}" style="stroke:${h.c};stroke-dasharray:5 4;stroke-width:1.5"/><text x="${W - m.r - 4}" y="${Y(h.y) - 5}" text-anchor="end" style="fill:${h.c}">${esc(h.label || "")}</text>`; });
    (c.marks || []).forEach(k => { o += `<line x1="${X(k.x)}" x2="${X(k.x)}" y1="${m.t}" y2="${H - m.b}" style="stroke:${k.c || "var(--ink)"};stroke-dasharray:3 3"/><text x="${X(k.x) + 4}" y="${m.t + 12}" style="fill:${k.c || "var(--ink)"};font-weight:600">${esc(k.label || "")}</text>`; });
    c.series.forEach(s => {
      if (s.bars) { const bw = Math.max(1, (W - m.l - m.r) / xs.length * 0.8); s.d.forEach((v, i) => { if (v == null) return; const y0 = Y(Math.max(0, ylo)), y1 = Y(v); o += `<rect x="${X(xs[i]) - bw / 2}" y="${Math.min(y0, y1)}" width="${bw}" height="${Math.abs(y0 - y1)}" style="fill:${s.colors ? s.colors[i] : s.c}"/>`; }); return; }
      let p = "", pen = false;
      s.d.forEach((v, i) => { if (v == null || !isFinite(v)) { pen = false; return; } p += (pen ? "L" : "M") + X(xs[i]).toFixed(1) + "," + Y(Math.max(ylo, Math.min(yhi, v))).toFixed(1); pen = true; });
      o += `<path d="${p}" style="fill:none;stroke:${s.c};stroke-width:${s.w || 2.2};${s.dash ? "stroke-dasharray:" + s.dash : ""};stroke-linejoin:round"/>`;
    });
    (c.dots || []).forEach(d => { o += `<circle cx="${X(d.x)}" cy="${Y(d.y)}" r="5" style="fill:${d.c};stroke:var(--card);stroke-width:2"/>`; });
    o += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(Math.max(ylo, 0))}" y2="${Y(Math.max(ylo, 0))}" style="stroke:var(--mut)"/></g>`;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("height", H); svg.innerHTML = o;
  };
  if (!svg._obs) { chartRO.observe(svg); svg._obs = true; }
  svg._draw();
}
const range = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));

/* ============ Modul 1: antal lager i nätet ============ */
SIM.natverk = el => {
  const u = uid(), defs = [
    { id: "n", label: "Antal lager", min: 1, max: 15, step: 1, v: 4 },
    { id: "a", label: "Lagerkostnad med ett lager (MSEK)", min: 1, max: 10, step: 0.5, v: 3 },
    { id: "b", label: "Utleveranskostnad med ett lager (MSEK)", min: 2, max: 30, step: 1, v: 14 },
    { id: "f", label: "Fast kostnad per lager (MSEK)", min: 0.2, max: 4, step: 0.1, v: 1.2 }];
  el.innerHTML = `<h3>Hur många lager ska vi ha?</h3><p class="note">Modell: lager och säkerhetslager växer som √n (kvadratrotslagen), avståndet till kund och därmed utleveranskostnaden minskar som 1/√n, och varje lager har en fast driftkostnad. Siffrorna är påhittade.</p>${controls(defs, u)}<div id="${u}-k"></div>${legend([{ n: "Lagerhållning", c: C[1] }, { n: "Utleveranser", c: C[2] }, { n: "Fasta lagerkostnader", c: C[4] }, { n: "Total", c: C[0] }])}<svg class="chart" id="${u}-c"></svg>`;
  const draw = p => {
    const ns = range(1, 15, 15), L = ns.map(n => p.a * Math.sqrt(n)), U = ns.map(n => p.b / Math.sqrt(n)), F = ns.map(n => p.f * n), T = ns.map((n, i) => L[i] + U[i] + F[i]);
    const best = ns[T.indexOf(Math.min(...T))], tn = T[p.n - 1];
    el.querySelector(`#${u}-k`).innerHTML = kpis([["Total med valt antal", fmt(tn, 1) + " MSEK"], ["Kostnadsoptimalt antal", fmt(best)], ["Lägsta totalkostnad", fmt(Math.min(...T), 1) + " MSEK"], ["Merkostnad för valet", pct(tn / Math.min(...T) - 1)]]);
    chart(el.querySelector(`#${u}-c`), { x: ns, xlab: "antal lager", ylab: "MSEK per år", series: [{ d: L, c: C[1] }, { d: U, c: C[2] }, { d: F, c: C[4], dash: "4 3" }, { d: T, c: C[0], w: 3.2 }], marks: [{ x: p.n, label: "valt", c: "var(--ink)" }], dots: [{ x: best, y: Math.min(...T), c: C[0] }] });
  };
  draw(reader(el, defs, u, draw)());
};

/* ============ Modul 2: prognoser ============ */
SIM.prognos = el => {
  const u = uid(); let seed = 7;
  const defs = [
    { id: "trend", label: "Trend per period", min: -3, max: 6, step: 0.5, v: 2 },
    { id: "saes", label: "Säsongsamplitud", min: 0, max: 60, step: 5, v: 25 },
    { id: "brus", label: "Slumpvariation (σ)", min: 0, max: 40, step: 2, v: 12 },
    { id: "met", label: "Metod", type: "select", v: "exp", opts: [["gm", "Glidande medelvärde"], ["exp", "Exponentiell utjämning"], ["holt", "Holts metod"]] },
    { id: "n", label: "n (glidande medel)", min: 2, max: 12, step: 1, v: 4 },
    { id: "a", label: "α", min: 0.05, max: 0.95, step: 0.05, v: 0.3 },
    { id: "b", label: "β (Holt)", min: 0.05, max: 0.9, step: 0.05, v: 0.2 }];
  el.innerHTML = `<h3>Prognoslabbet</h3><p class="note">En påhittad månadsserie på 48 perioder med nivå 200 och de komponenter du väljer. Prognosen är en period framåt. Felmått beräknas från period 13.</p>${controls(defs, u)}<div class="row"><button class="btn small ghost" id="${u}-new">Ny slumpserie</button></div><div id="${u}-k"></div>${legend([{ n: "Efterfrågan", c: C[4] }, { n: "Prognos", c: C[0] }])}<svg class="chart" id="${u}-c"></svg>`;
  let get;
  const draw = p => {
    const r = rng(seed), T = 48, D = [];
    for (let t = 0; t < T; t++) D.push(Math.max(0, 200 + p.trend * t + p.saes * Math.sin(2 * Math.PI * t / 12) + p.brus * normal(r)));
    const F = Array(T).fill(null);
    if (p.met === "gm") for (let t = p.n; t < T; t++) F[t] = D.slice(t - p.n, t).reduce((s, x) => s + x, 0) / p.n;
    else if (p.met === "exp") { F[1] = D[0]; for (let t = 2; t < T; t++) F[t] = p.a * D[t - 1] + (1 - p.a) * F[t - 1]; }
    else { let Lv = D[0], Tr = D[1] - D[0]; F[2] = Lv + 2 * Tr; Lv = D[1]; for (let t = 2; t < T; t++) { F[t] = Lv + Tr; const nl = p.a * D[t] + (1 - p.a) * (Lv + Tr); Tr = p.b * (nl - Lv) + (1 - p.b) * Tr; Lv = nl; } }
    const e = []; for (let t = 12; t < T; t++) if (F[t] != null) e.push([D[t] - F[t], D[t]]);
    const mad = e.reduce((s, x) => s + Math.abs(x[0]), 0) / e.length, bias = e.reduce((s, x) => s + x[0], 0) / e.length, mape = 100 * e.reduce((s, x) => s + Math.abs(x[0] / x[1]), 0) / e.length, ts = bias * e.length / mad;
    el.querySelector(`#${u}-k`).innerHTML = kpis([["MAD", fmt(mad, 1)], ["MAPE", fmt(mape, 1) + " %"], ["Bias", fmt(bias, 1)], ["Tracking signal", fmt(ts, 1) + (Math.abs(ts) > 4 ? " – varning" : "")]]);
    chart(el.querySelector(`#${u}-c`), { x: range(1, T, T), xlab: "period", ylab: "styck", series: [{ d: D, c: C[4], w: 1.6 }, { d: F, c: C[0] }] });
  };
  get = reader(el, defs, u, draw);
  el.querySelector(`#${u}-new`).onclick = () => { seed = Math.floor(Math.random() * 1e6); draw(get()); };
  draw(get());
};

/* ============ Modul 3: EOQ ============ */
SIM.eoq = el => {
  const u = uid(), defs = [
    { id: "D", label: "Årsbehov D (st)", min: 1000, max: 50000, step: 500, v: 12000 },
    { id: "S", label: "Ordersärkostnad S (kr)", min: 50, max: 3000, step: 50, v: 600 },
    { id: "v", label: "Styckvärde v (kr)", min: 10, max: 1000, step: 10, v: 150 },
    { id: "r", label: "Lagerhållningsränta r", min: 0.05, max: 0.4, step: 0.01, v: 0.2, f: x => pct(x, 0) },
    { id: "k", label: "Din orderkvantitet (× Q*)", min: 0.3, max: 3, step: 0.05, v: 1.5, f: x => fmt(x, 2) + " ×" }];
  el.innerHTML = `<h3>EOQ-verkstaden</h3>${controls(defs, u)}<div id="${u}-k"></div>${legend([{ n: "Ordersärkostnad", c: C[1] }, { n: "Lagerhållning", c: C[2] }, { n: "Total", c: C[0] }])}<svg class="chart" id="${u}-c"></svg><h4>Lagernivå under ett år med din kvantitet</h4><svg class="chart" id="${u}-s"></svg>`;
  const draw = p => {
    const H = p.r * p.v, Qs = Math.sqrt(2 * p.D * p.S / H), TKs = Math.sqrt(2 * p.D * p.S * H), Q = p.k * Qs, TK = p.D / Q * p.S + Q / 2 * H;
    el.querySelector(`#${u}-k`).innerHTML = kpis([["Q*", fmt(Qs) + " st"], ["TK*", fmt(TKs) + " kr/år"], ["Order per år vid Q*", fmt(p.D / Qs, 1)], ["Din kvantitet", fmt(Q) + " st"], ["Din merkostnad", "+" + pct(TK / TKs - 1)]]);
    const qx = range(0.15 * Qs, 3.2 * Qs, 80);
    chart(el.querySelector(`#${u}-c`), { x: qx, xlab: "orderkvantitet Q", ylab: "kr per år", ymax: 3 * TKs, series: [{ d: qx.map(q => p.D / q * p.S), c: C[1] }, { d: qx.map(q => q / 2 * H), c: C[2] }, { d: qx.map(q => p.D / q * p.S + q / 2 * H), c: C[0], w: 3.2 }], marks: [{ x: Qs, label: "Q*", c: C[0] }, { x: Q, label: "din Q", c: "var(--ink)" }], dots: [{ x: Q, y: TK, c: "var(--ink)" }] });
    const days = range(0, 365, 731), cyc = Q / p.D * 365;
    chart(el.querySelector(`#${u}-s`), { x: days, xlab: "dag", ylab: "lager (st)", h: 200, series: [{ d: days.map(t => Q * (1 - (t % cyc) / cyc)), c: C[1] }], hlines: [{ y: Q / 2, c: C[0], label: "medellager Q/2" }] });
  };
  draw(reader(el, defs, u, draw)());
};

/* ============ Modul 4: säkerhetslager och ABC ============ */
SIM.lager = el => {
  const u = uid(); let seed = 11;
  const defs = [
    { id: "d", label: "Medelefterfrågan per dag", min: 5, max: 100, step: 1, v: 40 },
    { id: "sd", label: "σ per dag", min: 0, max: 40, step: 1, v: 12 },
    { id: "L", label: "Ledtid (dagar)", min: 1, max: 30, step: 1, v: 9 },
    { id: "sL", label: "σ ledtid (dagar)", min: 0, max: 6, step: 0.5, v: 0 },
    { id: "Q", label: "Orderkvantitet Q", min: 50, max: 2000, step: 50, v: 400 },
    { id: "z", label: "Mål för SERV1", type: "select", v: "1.645", opts: [["0", "50 %"], ["0.84", "80 %"], ["1.28", "90 %"], ["1.645", "95 %"], ["2.33", "99 %"], ["3.09", "99,9 %"]] }];
  el.innerHTML = `<h3>Beställningspunktsystem (s, Q) under ett år</h3><p class="note">Normalfördelad efterfrågan dag för dag, restnoteringar levereras när varor kommer. Teoretiska värden beräknas med formlerna i modulen; uppnådda värden kommer från simuleringen.</p>${controls(defs, u)}<div class="row"><button class="btn small ghost" id="${u}-new">Simulera igen</button></div><div id="${u}-k"></div>${legend([{ n: "Lager i hand", c: C[1] }, { n: "Beställningspunkt s", c: C[0] }, { n: "Säkerhetslager", c: C[2] }])}<svg class="chart" id="${u}-c"></svg>
  <h3>ABC-analys av ett sortiment</h3><p class="note">40 påhittade artiklar med snedfördelat volymvärde.</p><div id="${u}-abc"></div>`;
  let get;
  const draw = p => {
    const z = parseFloat(p.z), sL = Math.sqrt(p.L * p.sd ** 2 + p.d ** 2 * p.sL ** 2), SS = z * sL, s = p.d * p.L + SS;
    const r = rng(seed), N = 365, inv = [], pipe = []; let I = s + p.Q / 2, back = 0, dem = 0, short = 0, cycles = 0, badCycles = 0, cycBad = false, sumI = 0;
    for (let t = 0; t < N; t++) {
      for (let k = pipe.length - 1; k >= 0; k--) if (pipe[k].t <= t) { I += pipe[k].q; pipe.splice(k, 1); }
      if (back > 0) { const f = Math.min(back, I); I -= f; back -= f; }
      const D = Math.max(0, Math.round(p.d + p.sd * normal(r))); dem += D;
      const f = Math.min(D, I); I -= f; back += D - f; short += D - f; if (D - f > 0) cycBad = true;
      const pos = I - back + pipe.reduce((a, x) => a + x.q, 0);
      if (pos <= s) { cycles++; if (cycBad) badCycles++; cycBad = false; const lt = Math.max(0, Math.round(p.L + p.sL * normal(r))); pipe.push({ t: t + lt, q: p.Q }); }
      inv.push(I); sumI += I;
    }
    el.querySelector(`#${u}-k`).innerHTML = kpis([["Säkerhetslager", fmt(SS) + " st"], ["Beställningspunkt s", fmt(s) + " st"], ["Teoretisk fyllnadsgrad", pct(Math.max(0, 1 - sL * G(z) / p.Q))], ["Uppnådd fyllnadsgrad", pct(1 - short / dem)], ["Cykler utan brist", cycles ? `${cycles - badCycles} av ${cycles}` : "–"], ["Medellager", fmt(sumI / N) + " st"]]);
    chart(el.querySelector(`#${u}-c`), { x: range(1, N, N), xlab: "dag", ylab: "styck", series: [{ d: inv, c: C[1], w: 1.6 }], hlines: [{ y: s, c: C[0], label: "s" }, { y: SS, c: C[2], label: "SS" }] });
  };
  get = reader(el, defs, u, draw);
  el.querySelector(`#${u}-new`).onclick = () => { seed = Math.floor(Math.random() * 1e6); draw(get()); };
  draw(get());
  // ABC
  const abcEl = el.querySelector(`#${u}-abc`), ad = [{ id: "A", label: "Gräns A (ackumulerat)", min: 0.5, max: 0.9, step: 0.05, v: 0.8, f: x => pct(x, 0) }, { id: "B", label: "Gräns B (ackumulerat)", min: 0.85, max: 0.99, step: 0.01, v: 0.95, f: x => pct(x, 0) }];
  abcEl.innerHTML = controls(ad, u + "a") + `<div id="${u}-ak"></div>${legend([{ n: "A", c: C[0] }, { n: "B", c: C[1] }, { n: "C", c: C[4] }, { n: "Ackumulerad andel", c: "var(--ink)" }])}<svg class="chart" id="${u}-ac"></svg>`;
  const r2 = rng(3), items = Array.from({ length: 40 }, () => Math.exp(2 + 1.4 * normal(r2))).sort((a, b) => b - a), tot = items.reduce((a, b) => a + b, 0);
  const drawAbc = q => {
    let acc = 0; const cum = items.map(v => (acc += v) / tot), cls = cum.map((c, i) => (i === 0 || cum[i - 1] < q.A) ? "A" : (cum[i - 1] < q.B ? "B" : "C"));
    const cnt = k => cls.filter(c => c === k).length, val = k => items.filter((_, i) => cls[i] === k).reduce((a, b) => a + b, 0) / tot;
    abcEl.querySelector(`#${u}-ak`).innerHTML = kpis(["A", "B", "C"].map(k => [`${k}: ${cnt(k)} artiklar (${pct(cnt(k) / 40, 0)})`, pct(val(k), 0) + " av värdet"]));
    const mx = items[0];
    chart(abcEl.querySelector(`#${u}-ac`), { x: range(1, 40, 40), xlab: "artikel (sorterad)", ylab: "andel av volymvärde", ymax: 1, series: [{ bars: true, d: items.map(v => v / mx), colors: cls.map(c => c === "A" ? C[0] : c === "B" ? C[1] : C[4]) }, { d: cum, c: "var(--ink)" }] });
  };
  drawAbc(reader(abcEl, ad, u + "a", drawAbc)());
};

/* ============ Modul 5: produktionslina, Littles lag ============ */
SIM.linje = el => {
  const u = uid(); let seed = 5;
  const defs = [
    { id: "c1", label: "Kapacitet station 1 (st/h)", min: 20, max: 100, step: 1, v: 60 },
    { id: "c2", label: "Kapacitet station 2 (st/h)", min: 20, max: 100, step: 1, v: 45 },
    { id: "c3", label: "Kapacitet station 3 (st/h)", min: 20, max: 100, step: 1, v: 55 },
    { id: "c4", label: "Kapacitet station 4 (st/h)", min: 20, max: 100, step: 1, v: 70 },
    { id: "lam", label: "Frisläppning (st/h)", min: 10, max: 60, step: 1, v: 40 },
    { id: "var", label: "Variation", type: "select", v: "1", opts: [["0", "Ingen (c = 0)"], ["0.5", "Måttlig (c = 0,5)"], ["1", "Hög (c = 1)"]] }];
  el.innerHTML = `<h3>Flödeslinan – flaskhals, köer och Littles lag</h3><p class="note">Fyra stationer i serie med obegränsade buffertar. 3 000 jobb simuleras; de första 300 räknas inte med.</p>${controls(defs, u)}<div class="row"><button class="btn small ghost" id="${u}-new">Simulera igen</button></div><div id="${u}-k"></div><h4>Utnyttjandegrad per station</h4><div id="${u}-u"></div><h4>Produkter i arbete över tid</h4><svg class="chart" id="${u}-c"></svg>`;
  let get;
  const draw = p => {
    const r = rng(seed), cv = parseFloat(p.var), caps = [p.c1, p.c2, p.c3, p.c4], N = 3000, W = 300;
    const draw1 = mean => { if (cv === 0) return mean; const k = 1 / (cv * cv); let s = 0; for (let i = 0; i < k; i++) s += -Math.log(1 - r()); return s * mean / k; };
    let a = 0; const arr = [], dep = []; let prev = [0, 0, 0, 0]; const busy = [0, 0, 0, 0];
    for (let j = 0; j < N; j++) {
      a += draw1(60 / p.lam); arr.push(a); let t = a;
      for (let k = 0; k < 4; k++) { const st = draw1(60 / caps[k]); t = Math.max(t, prev[k]) + st; prev[k] = t; if (j >= W) busy[k] += st; }
      dep.push(t);
    }
    const t0 = arr[W], t1 = dep[N - 1], span = t1 - t0, done = N - W;
    const TH = done / span * 60, CT = dep.slice(W).reduce((s, d, i) => s + d - arr[W + i], 0) / done / 60;
    const ev = []; arr.forEach((x, i) => ev.push([x, 1])); dep.forEach(x => ev.push([x, -1])); ev.sort((x, y) => x[0] - y[0]);
    let w = 0, last = 0, area = 0; const series = [], times = []; const step = (t1 - arr[0]) / 300; let nextT = arr[0];
    for (const [t, d] of ev) { while (nextT <= t) { times.push(nextT / 60); series.push(w); nextT += step; } if (t > t0) area += w * (t - Math.max(last, t0)); last = t; w += d; }
    const WIP = area / span, bott = Math.min(...caps), bi = caps.indexOf(bott);
    el.querySelector(`#${u}-k`).innerHTML = kpis([["Genomflöde TH", fmt(TH, 1) + " st/h"], ["Genomloppstid GLT", fmt(CT, 2) + " h"], ["PIA (tidsmedel)", fmt(WIP, 1) + " st"], ["TH × GLT (Little)", fmt(TH * CT, 1) + " st"], ["Flaskhals", `station ${bi + 1} (${bott} st/h)`]]) + (p.lam >= bott ? `<p class="note"><b>Frisläppningen är minst lika hög som flaskhalsens kapacitet.</b> Systemet är inte stabilt och kön växer så länge det körs.</p>` : "");
    el.querySelector(`#${u}-u`).innerHTML = caps.map((c, k) => { const ut = Math.min(1, busy[k] / span); return `<div style="display:grid;grid-template-columns:90px minmax(0,1fr) 64px;gap:8px;align-items:center;margin:4px 0"><span>Station ${k + 1}</span><div class="bar" style="margin:0;height:14px"><i style="width:${100 * ut}%;background:${k === bi ? C[0] : C[1]}"></i></div><b style="text-align:right">${pct(ut, 0)}</b></div>`; }).join("");
    chart(el.querySelector(`#${u}-c`), { x: times, xlab: "timmar", ylab: "PIA (st)", h: 220, series: [{ d: series, c: C[1], w: 1.5 }] });
  };
  get = reader(el, defs, u, draw);
  el.querySelector(`#${u}-new`).onclick = () => { seed = Math.floor(Math.random() * 1e6); draw(get()); };
  draw(get());
};

/* ============ Modul 6: ölspelet ============ */
SIM.olspel = el => {
  const u = uid(), defs = [
    { id: "a", label: "α – korrigering av lageravvikelse", min: 0.05, max: 1, step: 0.05, v: 0.3 },
    { id: "b", label: "β – hur mycket av pipelinen som räknas", min: 0, max: 1, step: 0.05, v: 0.3 },
    { id: "th", label: "θ – utjämning av förväntad efterfrågan", min: 0.05, max: 1, step: 0.05, v: 0.3 },
    { id: "S", label: "Önskat lager S*", min: 0, max: 40, step: 1, v: 12 },
    { id: "hopp", label: "Efterfrågan efter vecka 4", min: 4, max: 16, step: 1, v: 8 },
    { id: "info", label: "Alla led ser slutkundens efterfrågan", type: "check", v: false }];
  const names = ["Detaljist", "Grossist", "Distributör", "Bryggeri"];
  el.innerHTML = `<h3>Ölspelet</h3><p class="note">Fyra led, 36 veckor. Order tar 1 vecka till leverantören, leveranser tar 2 veckor och bryggeriets produktion tar 3 veckor. Startläge: lager 12, allt i balans vid 4 back per vecka. Kostnad 0,5 kr per back i lager och 1 kr per back i restorder och vecka.</p>${controls(defs, u)}<div id="${u}-k"></div><h4>Order per vecka</h4>${legend(names.map((n, i) => ({ n, c: C[i] })).concat([{ n: "Slutkund", c: C[4] }]))}<svg class="chart" id="${u}-c"></svg><h4>Nettolager (lager minus restorder)</h4><svg class="chart" id="${u}-i"></svg>`;
  const draw = p => {
    const T = 36, cust = Array.from({ length: T }, (_, t) => t < 4 ? 4 : p.hopp);
    const NI = [[], [], [], []], O = [[], [], [], []];
    const st = names.map((_, i) => ({ I: 12, B: 0, Dh: 4, ship: [4, 4], prod: [4, 4, 4], SL: 12, lastIn: 4, cost: 0, lead: i === 3 ? 3 : 3 }));
    for (let t = 0; t < T; t++) {
      const incoming = st.map((s, i) => i === 0 ? cust[t] : (t === 0 ? 4 : O[i - 1][t - 1]));
      const shipped = [];
      for (let i = 0; i < 4; i++) {
        const s = st[i], arr = i === 3 ? s.prod.shift() : s.ship.shift();
        s.I += arr; s.SL -= arr;
        const need = incoming[i] + s.B, out = Math.min(s.I, need); s.I -= out; s.B = need - out; shipped.push(out);
        s.cost += 0.5 * s.I + s.B;
      }
      for (let i = 1; i < 4; i++) st[i - 1].ship.push(shipped[i]);
      for (let i = 0; i < 4; i++) {
        const s = st[i], sig = p.info ? cust[t] : incoming[i];
        s.Dh = p.th * sig + (1 - p.th) * s.Dh;
        const net = s.I - s.B, SLd = s.Dh * s.lead;
        const o = Math.max(0, s.Dh + p.a * ((p.S - net) + p.b * (SLd - s.SL)));
        O[i].push(o); s.SL += o; if (i === 3) s.prod.push(o);
        NI[i].push(net);
      }
    }
    const vc = variance(cust.slice(2)), ratios = O.map(o => variance(o.slice(2)) / vc);
    el.querySelector(`#${u}-k`).innerHTML = kpis([["Bryggeriets största order", fmt(Math.max(...O[3]), 0) + " back"], ...names.map((n, i) => [`Bullwhip ${n.toLowerCase()}`, fmt(ratios[i], 1)]), ["Total kostnad, alla led", fmt(st.reduce((a, s) => a + s.cost, 0)) + " kr"]]);
    const x = range(1, T, T);
    chart(el.querySelector(`#${u}-c`), { x, xlab: "vecka", ylab: "back", series: [...O.map((d, i) => ({ d, c: C[i] })), { d: cust, c: C[4], dash: "5 4" }] });
    chart(el.querySelector(`#${u}-i`), { x, xlab: "vecka", ylab: "back", series: NI.map((d, i) => ({ d, c: C[i] })) });
  };
  draw(reader(el, defs, u, draw)());
};

/* ============ Modul 7: karta – tyngdpunkt och rutt ============ */
SIM.karta = el => {
  const u = uid(); let pts = [];
  const seedPts = s => { const r = rng(s); pts = Array.from({ length: 14 }, () => ({ x: 5 + 90 * r(), y: 5 + 56 * r(), w: Math.round(1 + 9 * r()) })); };
  seedPts(21);
  el.innerHTML = `<h3>Lokalisering och ruttplanering</h3><p class="note">Tryck på kartan för att lägga till en kund. Cirkelns storlek visar volymen. Depån placeras i den punkt som minimerar transportarbetet (Weiszfeld), och en tur genom alla kunder planeras med närmaste granne och förbättras med 2-opt.</p>
  <div class="ctl"><label class="chk"><input type="checkbox" id="${u}-nn" checked> Visa närmaste granne</label><label class="chk"><input type="checkbox" id="${u}-op" checked> Visa 2-opt</label></div>
  <div class="row"><button class="btn small ghost" id="${u}-new">Slumpa nya kunder</button><button class="btn small ghost" id="${u}-clr">Rensa</button></div>
  <div id="${u}-k"></div>${legend([{ n: "Tyngdpunkt", c: C[1] }, { n: "Weiszfeld-punkt (depå)", c: C[0] }, { n: "Närmaste granne", c: C[2] }, { n: "2-opt", c: C[3] }])}<canvas class="map" id="${u}-m" width="900" height="600" aria-label="Karta med kunder, depå och rutter"></canvas>`;
  const cv = el.querySelector(`#${u}-m`), ctx = cv.getContext("2d");
  const col = v => { const s = document.createElement("span"); s.style.color = v; el.appendChild(s); const c = getComputedStyle(s).color; s.remove(); return c; };
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const tourLen = t => t.reduce((s, p, i) => s + dist(p, t[(i + 1) % t.length]), 0);
  const draw = () => {
    const W = 100, H = 66, sx = cv.width / W, sy = cv.height / H; ctx.clearRect(0, 0, cv.width, cv.height);
    const k = el.querySelector(`#${u}-k`);
    if (!pts.length) { k.innerHTML = kpis([["Kunder", "0"]]); return; }
    const sw = pts.reduce((s, p) => s + p.w, 0), cg = { x: pts.reduce((s, p) => s + p.w * p.x, 0) / sw, y: pts.reduce((s, p) => s + p.w * p.y, 0) / sw };
    let wz = { ...cg }; for (let it = 0; it < 200; it++) { let nx = 0, ny = 0, dn = 0; for (const p of pts) { const d = Math.max(1e-6, dist(p, wz)); nx += p.w * p.x / d; ny += p.w * p.y / d; dn += p.w / d; } wz = { x: nx / dn, y: ny / dn }; }
    const work = c => pts.reduce((s, p) => s + p.w * dist(p, c), 0);
    const nodes = [wz, ...pts], left = nodes.slice(1); let nn = [wz], cur = wz;
    while (left.length) { let bi = 0; left.forEach((p, i) => { if (dist(cur, p) < dist(cur, left[bi])) bi = i; }); cur = left.splice(bi, 1)[0]; nn.push(cur); }
    let op = nn.slice(), imp = true;
    while (imp) { imp = false; for (let i = 1; i < op.length - 1; i++) for (let j = i + 1; j < op.length; j++) { const a = op[i - 1], b = op[i], c = op[j], d = op[(j + 1) % op.length]; if (dist(a, c) + dist(b, d) < dist(a, b) + dist(c, d) - 1e-9) { op = op.slice(0, i).concat(op.slice(i, j + 1).reverse(), op.slice(j + 1)); imp = true; } } }
    const Lnn = tourLen(nn), Lop = tourLen(op);
    k.innerHTML = kpis([["Kunder", fmt(pts.length)], ["Transportarbete från tyngdpunkt", fmt(work(cg))], ["… från Weiszfeld-punkten", fmt(work(wz))], ["Tur, närmaste granne", fmt(Lnn, 1) + " km"], ["Tur efter 2-opt", fmt(Lop, 1) + " km"], ["Förbättring", pct(1 - Lop / Lnn)]]);
    const path = (t, c, w, dash) => { ctx.beginPath(); t.forEach((p, i) => i ? ctx.lineTo(p.x * sx, p.y * sy) : ctx.moveTo(p.x * sx, p.y * sy)); ctx.closePath(); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]); };
    ctx.strokeStyle = col("var(--line)"); ctx.lineWidth = 1; for (let g = 10; g < W; g += 10) { ctx.beginPath(); ctx.moveTo(g * sx, 0); ctx.lineTo(g * sx, cv.height); ctx.stroke(); } for (let g = 10; g < H; g += 10) { ctx.beginPath(); ctx.moveTo(0, g * sy); ctx.lineTo(cv.width, g * sy); ctx.stroke(); }
    if (el.querySelector(`#${u}-nn`).checked) path(nn, col(C[2]), 3, [10, 7]);
    if (el.querySelector(`#${u}-op`).checked) path(op, col(C[3]), 4, []);
    const ink = col("var(--ink)");
    pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x * sx, p.y * sy, 6 + p.w * 1.6, 0, 7); ctx.fillStyle = col("var(--steel)"); ctx.globalAlpha = .35; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = ink; ctx.font = "600 20px Barlow, sans-serif"; ctx.textAlign = "center"; ctx.fillText(p.w, p.x * sx, p.y * sy + 7); });
    const mark = (c, color, sz) => { ctx.fillStyle = color; ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.rect(c.x * sx - sz, c.y * sy - sz, 2 * sz, 2 * sz); ctx.fill(); ctx.stroke(); };
    mark(cg, col(C[1]), 10); mark(wz, col(C[0]), 12);
  };
  cv.addEventListener("pointerdown", e => { const b = cv.getBoundingClientRect(); pts.push({ x: (e.clientX - b.left) / b.width * 100, y: (e.clientY - b.top) / b.height * 66, w: 1 + Math.floor(Math.random() * 10) }); draw(); });
  el.querySelector(`#${u}-new`).onclick = () => { seedPts(Math.floor(Math.random() * 1e6)); draw(); };
  el.querySelector(`#${u}-clr`).onclick = () => { pts = []; draw(); };
  el.querySelector(`#${u}-nn`).onchange = draw; el.querySelector(`#${u}-op`).onchange = draw;
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  draw();
};

/* ============ Modul 8: TCO ============ */
SIM.tco = el => {
  const u = uid();
  const rows = [["pris", "Pris (kr/st)", 100, 78], ["frakt", "Frakt (kr/st)", 3, 9], ["tull", "Tull (% av pris + frakt)", 0, 4], ["lt", "Ledtid (veckor)", 1, 8], ["ss", "Extra säkerhetslager (st)", 0, 600], ["fel", "Felandel (%)", 0.5, 3], ["adm", "Administration och resor (kr/st)", 0, 1.5]];
  const gl = [{ id: "D", label: "Årsbehov (st)", type: "number", v: 10000 }, { id: "r", label: "Lagerhållningsränta (%)", type: "number", v: 20 }, { id: "fk", label: "Kostnad per fel (kr)", type: "number", v: 100 }];
  el.innerHTML = `<h3>TCO-kalkylatorn</h3><p class="note">Standardvärdena följer räkneexemplet. Ändra fritt.</p>${controls(gl, u)}
  <div class="scroll"><table><thead><tr><th>Parameter</th><th>Leverantör A</th><th>Leverantör B</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[1]}</td><td><input type="number" inputmode="decimal" step="any" id="${u}-A-${r[0]}" value="${r[2]}" style="width:100%;min-height:44px;font-size:16px;padding:6px;border:1px solid var(--line);border-radius:6px;background:var(--bg)"></td><td><input type="number" inputmode="decimal" step="any" id="${u}-B-${r[0]}" value="${r[3]}" style="width:100%;min-height:44px;font-size:16px;padding:6px;border:1px solid var(--line);border-radius:6px;background:var(--bg)"></td></tr>`).join("")}</tbody></table></div><div id="${u}-o"></div>`;
  const calc = () => {
    const g = id => parseFloat(el.querySelector(`#${u}-${id}`).value) || 0, D = g("D"), r = g("r") / 100, fk = g("fk");
    const res = ["A", "B"].map(s => { const v = k => g(`${s}-${k}`); const base = v("pris") + v("frakt"), tull = base * v("tull") / 100, landed = base + tull; return [["Pris", v("pris")], ["Frakt", v("frakt")], ["Tull", tull], ["Transitlager", D * v("lt") / 52 * landed * r / D], ["Säkerhetslager", v("ss") * landed * r / D], ["Kvalitet", v("fel") / 100 * fk], ["Administration", v("adm")]]; });
    const tot = res.map(x => x.reduce((a, b) => a + b[1], 0)), mx = Math.max(...tot), cols = [C[1], C[2], C[4], C[0], "#8a5a9e", C[3], "#7a8b99"];
    el.querySelector(`#${u}-o`).innerHTML = kpis([["TCO A (kr/st)", fmt(tot[0], 2)], ["TCO B (kr/st)", fmt(tot[1], 2)], ["Prisskillnad", pct(1 - res[1][0][1] / res[0][0][1])], ["TCO-skillnad", pct(1 - tot[1] / tot[0])], ["Årlig skillnad", fmt((tot[0] - tot[1]) * D) + " kr"]]) +
      ["A", "B"].map((s, i) => `<div style="margin:10px 0"><b>Leverantör ${s}</b><div style="display:flex;height:30px;border-radius:6px;overflow:hidden;width:${100 * tot[i] / mx}%">${res[i].map((c, j) => c[1] > 0 ? `<i title="${c[0]}: ${fmt(c[1], 2)}" style="flex:${c[1]};background:${cols[j]}"></i>` : "").join("")}</div></div>`).join("") + legend(res[0].map((c, j) => ({ n: c[0], c: cols[j] })));
  };
  el.addEventListener("input", calc); calc();
};

/* ============ Modul 9: riskutjämning ============ */
SIM.pool = el => {
  const u = uid(), defs = [
    { id: "n", label: "Antal regionlager n", min: 1, max: 16, step: 1, v: 4 },
    { id: "s", label: "σ per region och vecka", min: 5, max: 200, step: 5, v: 50 },
    { id: "rho", label: "Korrelation ρ mellan regioner", min: 0, max: 1, step: 0.05, v: 0 },
    { id: "L", label: "Ledtid (veckor)", min: 1, max: 12, step: 1, v: 1 },
    { id: "z", label: "SERV1", type: "select", v: "1.645", opts: [["1.28", "90 %"], ["1.645", "95 %"], ["2.33", "99 %"]] }];
  el.innerHTML = `<h3>Centralisera eller inte?</h3>${controls(defs, u)}<div id="${u}-k"></div>${legend([{ n: "Decentralt (n lager)", c: C[2] }, { n: "Centralt (1 lager)", c: C[0] }])}<svg class="chart" id="${u}-c"></svg>`;
  const draw = p => {
    const z = parseFloat(p.z), sq = Math.sqrt(p.L), dec = n => n * z * p.s * sq, cen = n => z * p.s * Math.sqrt(n + n * (n - 1) * p.rho) * sq;
    el.querySelector(`#${u}-k`).innerHTML = kpis([["Säkerhetslager decentralt", fmt(dec(p.n)) + " st"], ["Säkerhetslager centralt", fmt(cen(p.n)) + " st"], ["Minskning", pct(1 - cen(p.n) / dec(p.n))], ["Teoretiskt utan korrelation", pct(1 - 1 / Math.sqrt(p.n))]]);
    const ns = range(1, 16, 16);
    chart(el.querySelector(`#${u}-c`), { x: ns, xlab: "antal regioner", ylab: "säkerhetslager (st)", series: [{ d: ns.map(dec), c: C[2] }, { d: ns.map(cen), c: C[0], w: 3 }], marks: [{ x: p.n, label: "valt" }] });
  };
  draw(reader(el, defs, u, draw)());
};

/* ============ Modul 10: CO2 ============ */
SIM.co2 = el => {
  const u = uid(), defs = [
    { id: "m", label: "Godsvikt (ton)", min: 1, max: 40, step: 1, v: 20 },
    { id: "d", label: "Huvudsträcka (km)", min: 50, max: 20000, step: 50, v: 470 },
    { id: "pre", label: "Anslutning med lastbil för tåg och sjö (km totalt)", min: 0, max: 200, step: 5, v: 40 },
    { id: "ev", label: "Lastbil (g/tonkm)", type: "number", v: 70 },
    { id: "et", label: "Eltåg (g/tonkm)", type: "number", v: 15 },
    { id: "es", label: "Containerfartyg (g/tonkm)", type: "number", v: 12 },
    { id: "ef", label: "Flygfrakt (g/tonkm)", type: "number", v: 600 }];
  el.innerHTML = `<h3>Utsläppskalkylatorn</h3><p class="note">Emissionsfaktorerna är ungefärliga typvärden för undervisning – byt mot aktuella värden för verkliga beräkningar. Samma huvudsträcka används för alla transportslag, vilket i verkligheten sällan stämmer (sjövägen är ofta längre).</p>${controls(defs, u)}<div id="${u}-o"></div>`;
  const draw = p => {
    const tkm = p.m * p.d, pre = p.m * p.pre * p.ev, modes = [["Lastbil", tkm * p.ev, C[2]], ["Eltåg + lastbil", tkm * p.et + pre, C[3]], ["Fartyg + lastbil", tkm * p.es + pre, C[1]], ["Flyg", tkm * p.ef, C[0]]].map(x => [x[0], x[1] / 1000, x[2]]), mx = Math.max(...modes.map(x => x[1]));
    el.querySelector(`#${u}-o`).innerHTML = kpis([["Transportarbete", fmt(tkm) + " tonkm"], ["Lastbil", fmt(modes[0][1]) + " kg"], ["Eltåg", fmt(modes[1][1]) + " kg"], ["Flyg / fartyg", fmt(modes[3][1] / Math.max(1e-9, modes[2][1]), 0) + " ×"]]) +
      modes.map(x => `<div style="display:grid;grid-template-columns:130px minmax(0,1fr) 100px;gap:8px;align-items:center;margin:6px 0"><span>${x[0]}</span><div style="height:22px;border-radius:4px;background:${x[2]};width:${Math.max(0.5, 100 * x[1] / mx)}%"></div><b style="text-align:right">${fmt(x[1])} kg</b></div>`).join("");
  };
  draw(reader(el, defs, u, draw)());
};
}
