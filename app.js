/* Navigering, sidor, quiz och framsteg. */
{
const $ = (s, r = document) => r.querySelector(s);
const main = $("#main");
const M = KURS.moduler;
const store = {
  get(k, d) { try { const v = localStorage.getItem("scm-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("scm-" + k, JSON.stringify(v)); } catch (e) { } }
};
const math = el => { try { renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\(", right: "\\)", display: false }], throwOnError: false }); } catch (e) { } };
const tex = (s, display) => { try { return katex.renderToString(s, { throwOnError: false, displayMode: !!display }); } catch (e) { return s; } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const best = id => store.get("quiz-" + id, null);

/* ---------- illustration till startsidan ---------- */
const heroSVG = `<svg viewBox="0 0 620 360" role="img" aria-label="En försörjningskedja: leverantör, fabrik, lager, containerfartyg, lastbil och butik med material-, informations- och pengaflöden">
<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f2c230"/></marker>
<marker id="aw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffffff"/></marker></defs>
<rect x="0" y="250" width="620" height="110" fill="#173a52"/>
<path d="M0 262q30-8 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" stroke="#2f6d93" stroke-width="3" fill="none"/>
<path d="M0 290q30-8 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" stroke="#2a5f80" stroke-width="3" fill="none"/>
<g transform="translate(18 120)"><rect x="0" y="40" width="96" height="70" fill="#d9e3ea"/><path d="M0 40l24-22v22l24-22v22l24-22v22l24-22v22z" fill="#d9e3ea"/><rect x="70" y="-10" width="14" height="40" fill="#c8372d"/><rect x="12" y="62" width="18" height="22" fill="#1f4560"/><rect x="40" y="62" width="18" height="22" fill="#1f4560"/><rect x="66" y="74" width="22" height="36" fill="#f2c230"/>
<circle cx="80" cy="-22" r="8" fill="#ffffff" opacity=".35"/><circle cx="92" cy="-36" r="10" fill="#ffffff" opacity=".22"/><text x="48" y="130" fill="#fff" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="17" font-weight="700" text-anchor="middle">Fabrik</text></g>
<g transform="translate(160 138)"><path d="M0 30l60-30 60 30v62H0z" fill="#e8eef2"/><rect x="14" y="44" width="92" height="48" fill="#1f4560"/>
<g fill="#f2c230"><rect x="20" y="72" width="24" height="16"/><rect x="48" y="72" width="24" height="16"/><rect x="76" y="72" width="24" height="16"/><rect x="34" y="52" width="24" height="16"/><rect x="62" y="52" width="24" height="16"/></g>
<text x="60" y="112" fill="#fff" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="17" font-weight="700" text-anchor="middle">Lager</text></g>
<g transform="translate(300 196)"><path d="M0 40h200l-22 30H18z" fill="#c8372d"/><rect x="150" y="10" width="30" height="30" fill="#e8eef2"/><rect x="156" y="16" width="18" height="8" fill="#1f4560"/>
<g><rect x="12" y="24" width="32" height="16" fill="#f2c230"/><rect x="46" y="24" width="32" height="16" fill="#2f5d7c" stroke="#fff" stroke-width="1"/><rect x="80" y="24" width="32" height="16" fill="#e8eef2"/><rect x="114" y="24" width="32" height="16" fill="#f2c230"/><rect x="28" y="8" width="32" height="16" fill="#e8eef2"/><rect x="62" y="8" width="32" height="16" fill="#f2c230"/><rect x="96" y="8" width="32" height="16" fill="#2f5d7c" stroke="#fff" stroke-width="1"/></g>
<text x="100" y="94" fill="#fff" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="17" font-weight="700" text-anchor="middle">Sjötransport</text></g>
<rect x="300" y="172" width="200" height="8" rx="2" fill="#4d6b80"/><g transform="translate(330 120)"><rect x="0" y="0" width="80" height="40" fill="#f2c230"/><path d="M80 12h22l14 16v12H80z" fill="#e8eef2"/><rect x="88" y="16" width="14" height="10" fill="#1f4560"/><circle cx="18" cy="44" r="8" fill="#13202b"/><circle cx="62" cy="44" r="8" fill="#13202b"/><circle cx="100" cy="44" r="8" fill="#13202b"/>
<text x="58" y="-8" fill="#fff" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="17" font-weight="700" text-anchor="middle">Distribution</text></g>
<g transform="translate(500 110)"><rect x="0" y="20" width="100" height="78" fill="#e8eef2"/><path d="M-6 20h112l-8-20H2z" fill="#c8372d"/><path d="M-6 20h16v8h-16zM22 20h16v8H22zM50 20h16v8H50zM78 20h16v8H78z" fill="#fff"/><rect x="12" y="44" width="34" height="54" fill="#1f4560"/><rect x="56" y="44" width="32" height="26" fill="#2f5d7c"/>
<text x="50" y="118" fill="#fff" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="17" font-weight="700" text-anchor="middle">Kund</text></g>
<g font-family="Barlow, Arial, sans-serif" font-size="14" font-weight="600">
<path d="M40 40H580" stroke="#f2c230" stroke-width="4" marker-end="url(#ah)"/><text x="40" y="30" fill="#f2c230">Material och varor</text>
<path d="M580 72H40" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 6" marker-end="url(#aw)"/><text x="580" y="94" fill="#fff" text-anchor="end">Order, prognoser och betalningar</text></g>
</svg>`;

/* ---------- startsida ---------- */
function startPage() {
  const done = M.filter(m => (best(m.id) || 0) >= 5).length;
  main.innerHTML = `
<section class="hero"><div class="wrap">
  <div><p class="kick">Grundkurs på teknisk högskolenivå</p>
  <h1>Logistik och Supply Chain Management</h1>
  <p>Lär dig styra flöden av material, information och pengar – från prognos och lager till transporter, inköp och strategi. Med räkneexempel, simuleringar du kan laborera med och riktig Python i webbläsaren.</p>
  <div class="row"><a class="btn" href="#${M[0].id}">Börja med modul 1</a><a class="btn ghost" href="#moduler">Se alla moduler</a></div></div>
  <div>${heroSVG}</div>
</div></section>
<div class="facts wrap" style="padding:0"><div><b>10</b><span>moduler</span></div><div><b>10</b><span>simuleringar</span></div><div><b>8</b><span>Python-uppgifter</span></div><div><b>60</b><span>quizfrågor</span></div><div><b>${done}/10</b><span>klarade quiz</span></div></div>
<section class="wrap" id="moduler-lista"><h2>Moduler</h2>
<div class="mods">${M.map(modCard).join("")}
<a class="mod" href="#python"><div class="n">Py</div><h3>Python för logistiker</h3><p>${esc(PY.ingress)}</p></a></div></section>
<section class="people"><div class="wrap"><h2>Pionjärerna och deras idéer</h2><p>Logistik är ett ungt ämne byggt av ingenjörer, matematiker och praktiker. Här är några av dem du möter i kursen.</p>
<div class="pgrid">${KURS.personer.map(p => `<article class="person"><div class="who"><div class="ini" aria-hidden="true">${p.ini}</div><div><h3>${esc(p.namn)}</h3><div class="yr">${esc(p.ar)}</div></div></div><div class="f">${tex(p.f, false)}</div><p>${esc(p.t)}</p><p><a href="#${p.mod}">Till modul ${p.mod.slice(1)}</a></p></article>`).join("")}</div></div></section>`;
}
function modCard(m) {
  const b = best(m.id), n = m.quiz.length;
  return `<a class="mod" href="#${m.id}"><div class="n">${m.nr}</div>${b != null ? `<span class="done">${b >= 5 ? "Klar" : ""} ${b}/${n}</span>` : ""}<h3>${esc(m.titel)}</h3><p>${esc(m.ingress)} · ${m.tid}</p><div class="bar"><i style="width:${100 * (b || 0) / n}%"></i></div></a>`;
}
function modulesPage() {
  main.innerHTML = `<section class="mhead" style="background:var(--steelbg)"><div class="wrap"><p class="meta">Kursöversikt</p><h1>Alla moduler</h1><p>Gå igenom modulerna i ordning – de bygger på varandra. Varje modul har teori, räkneexempel, en simulering, övningar med facit och ett quiz.</p></div></section><div class="wrap"><div class="mods">${M.map(modCard).join("")}<a class="mod" href="#python"><div class="n">Py</div><h3>Python för logistiker</h3><p>${esc(PY.ingress)}</p></a></div></div>`;
}

/* ---------- modulsida ---------- */
const TABS = [["teori", "Teori"], ["exempel", "Räkneexempel"], ["sim", "Simulering"], ["ovn", "Övningar"], ["quiz", "Quiz"]];
function modulePage(m) {
  const i = M.indexOf(m), prev = M[i - 1], next = M[i + 1], tab = store.get("tab-" + m.id, "teori");
  main.innerHTML = `
<section class="mhead"><div class="wrap"><p class="meta">Modul ${m.nr} av ${M.length} · ${m.tid}</p><h1>${esc(m.titel)}</h1><p>${esc(m.ingress)}</p></div></section>
<div class="tabs"><div class="wrap" role="tablist">${TABS.map(t => `<button role="tab" id="tab-${t[0]}" aria-selected="${t[0] === tab}" data-t="${t[0]}">${t[1]}</button>`).join("")}</div></div>
<div class="wrap">
<div class="pane" data-p="teori"><div class="goals"><h3>Efter modulen ska du kunna</h3><ul>${m.mal.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>${m.teori}<p><button class="btn red small" data-go="exempel">Vidare till räkneexemplen</button></p></div>
<div class="pane" data-p="exempel"><h2>Räkneexempel</h2>${m.exempel}<p><button class="btn red small" data-go="sim">Vidare till simuleringen</button></p></div>
<div class="pane" data-p="sim"><h2>Simulering</h2><div class="sim" id="simbox"></div><p><button class="btn red small" data-go="ovn">Vidare till övningarna</button></p></div>
<div class="pane" data-p="ovn"><h2>Övningar</h2><p>Lös uppgiften själv först och öppna sedan facit.</p>${m.ovningar.map((o, k) => `<div class="ovn"><h4>Övning ${m.nr}.${k + 1}</h4><p>${o.q}</p><details><summary>Visa facit</summary><p>${o.a}</p></details></div>`).join("")}
${PY.uppgifter.filter(p => p.mod === m.id).map(p => `<div class="box tip"><h4>Programmera själv</h4><p>Python-uppgiften <a href="#python">${esc(p.titel)}</a> hör till den här modulen.</p></div>`).join("")}
<p><button class="btn red small" data-go="quiz">Vidare till quizet</button></p></div>
<div class="pane" data-p="quiz"><h2>Quiz</h2><p>Sex frågor. Minst fem rätt räknas som godkänt, och ditt bästa resultat sparas i den här webbläsaren.</p><form id="quiz">${m.quiz.map((q, k) => `<fieldset class="q" style="border:1px solid var(--line)"><legend class="qq" style="font-weight:700;padding:0 6px">${k + 1}. ${esc(q.q)}</legend>${q.alt.map((a, j) => `<label><input type="radio" name="q${k}" value="${j}"> <span>${esc(a)}</span></label>`).join("")}<p class="fb" hidden></p></fieldset>`).join("")}
<div class="row"><button class="btn red" type="submit">Rätta</button><button class="btn ghost" type="button" id="qreset">Börja om</button><span class="score" id="qscore"></span></div></form></div>
<nav class="row" style="justify-content:space-between;padding:10px 0 40px;border-top:1px solid var(--line)">
${prev ? `<a class="btn ghost small" href="#${prev.id}">← Modul ${prev.nr}</a>` : `<a class="btn ghost small" href="#start">← Start</a>`}
${next ? `<a class="btn small" href="#${next.id}">Modul ${next.nr}: ${esc(next.titel)} →</a>` : `<a class="btn small" href="#python">Python-modulen →</a>`}</nav></div>`;
  let simDone = false;
  const show = t => {
    main.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.t === t));
    main.querySelectorAll(".pane").forEach(p => p.hidden = p.dataset.p !== t);
    store.set("tab-" + m.id, t);
    if (t === "sim" && !simDone && SIM[m.sim]) { simDone = true; try { SIM[m.sim]($("#simbox")); } catch (e) { $("#simbox").innerHTML = `<p>Simuleringen kunde inte startas: ${esc(e.message)}</p>`; } }
  };
  main.querySelectorAll(".tabs button").forEach(b => b.onclick = () => show(b.dataset.t));
  main.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { show(b.dataset.go); window.scrollTo({ top: $(".tabs").offsetTop - 56 }); });
  math(main);
  show(tab);
  const f = $("#quiz");
  f.onsubmit = e => {
    e.preventDefault(); let score = 0;
    m.quiz.forEach((q, k) => {
      const fs = f.querySelectorAll("fieldset")[k], val = f.querySelector(`input[name=q${k}]:checked`), fb = fs.querySelector(".fb");
      fs.querySelectorAll("label").forEach((l, j) => { l.classList.toggle("right", j === q.r); l.classList.toggle("wrong", val && +val.value === j && j !== q.r); });
      const ok = val && +val.value === q.r; if (ok) score++;
      fb.hidden = false; fb.innerHTML = `<b>${ok ? "Rätt." : val ? "Inte riktigt." : "Inte besvarad."}</b> ${esc(q.f)}`;
    });
    const prevBest = best(m.id) || 0; if (score > prevBest) store.set("quiz-" + m.id, score);
    $("#qscore").textContent = `${score} av ${m.quiz.length} rätt${score >= 5 ? " – godkänt!" : ""}`;
  };
  $("#qreset").onclick = () => { f.reset(); f.querySelectorAll("label").forEach(l => l.classList.remove("right", "wrong")); f.querySelectorAll(".fb").forEach(x => x.hidden = true); $("#qscore").textContent = ""; };
}

/* ---------- Python ---------- */
let pyodide = null, pyLoading = null;
function loadPy(status) {
  if (pyodide) return Promise.resolve(pyodide);
  if (pyLoading) return pyLoading;
  status("Laddar Python (Pyodide) …");
  pyLoading = new Promise((res, rej) => {
    const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
    s.onload = async () => { try { pyodide = await loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/" }); res(pyodide); } catch (e) { rej(e); } };
    s.onerror = () => rej(new Error("Pyodide kunde inte laddas. Kontrollera nätverket."));
    document.head.appendChild(s);
  });
  pyLoading.catch(() => { pyLoading = null; });
  return pyLoading;
}
function pythonPage() {
  main.innerHTML = `<section class="mhead" style="background:var(--steelbg)"><div class="wrap"><p class="meta">Programmeringsmodul</p><h1>Python för logistiker</h1><p>${esc(PY.ingress)}</p></div></section>
<div class="wrap py">${PY.intro}<p class="status" id="pystat">Python laddas när du kör din första uppgift.</p>
${PY.uppgifter.map((p, k) => `<section class="sim" id="${p.id}"><h3>${k + 1}. ${esc(p.titel)}</h3><p>${esc(p.text)} <a href="#${p.mod}">Teori i modul ${p.mod.slice(1)}</a>.</p>
<label for="${p.id}-code" class="note">Kod</label><textarea id="${p.id}-code" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
<div class="row" style="margin:8px 0"><button class="btn red small" data-run="${p.id}">Kör</button><button class="btn ghost small" data-reset="${p.id}">Återställ startkoden</button><button class="btn ghost small" data-copy="${p.id}">Kopiera koden</button></div>
<pre class="out" id="${p.id}-out" aria-live="polite"></pre>
<details><summary>Visa lösningsförslag</summary><pre class="out">${esc(p.losning)}</pre></details></section>`).join("")}</div>`;
  const status = t => { $("#pystat").textContent = t; };
  PY.uppgifter.forEach(p => {
    const ta = $(`#${p.id}-code`); ta.value = store.get("py-" + p.id, p.start);
    ta.addEventListener("input", () => store.set("py-" + p.id, ta.value));
    ta.addEventListener("keydown", e => { if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("    ", s, ta.selectionEnd, "end"); store.set("py-" + p.id, ta.value); } });
  });
  main.querySelectorAll("[data-reset]").forEach(b => b.onclick = () => { const p = PY.uppgifter.find(x => x.id === b.dataset.reset); $(`#${p.id}-code`).value = p.start; store.set("py-" + p.id, p.start); });
  main.querySelectorAll("[data-copy]").forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText($(`#${b.dataset.copy}-code`).value); b.textContent = "Kopierad"; } catch (e) { b.textContent = "Kopiering stöds inte här"; } setTimeout(() => b.textContent = "Kopiera koden", 1800); });
  main.querySelectorAll("[data-run]").forEach(b => b.onclick = async () => {
    const id = b.dataset.run, out = $(`#${id}-out`); out.textContent = "Kör …"; b.disabled = true;
    try {
      const py = await loadPy(status); status("Python är redo.");
      let buf = ""; py.setStdout({ batched: s => buf += s + "\n" }); py.setStderr({ batched: s => buf += s + "\n" });
      await py.runPythonAsync($(`#${id}-code`).value);
      out.textContent = buf || "(ingen utskrift)";
    } catch (e) { out.textContent = String(e.message || e).split("\n").slice(-8).join("\n"); }
    b.disabled = false;
  });
}

/* ---------- om kursen ---------- */
function aboutPage() {
  main.innerHTML = `<section class="mhead" style="background:var(--steelbg)"><div class="wrap"><p class="meta">Om kursen</p><h1>Kursplan och upplägg</h1><p>En introduktionskurs motsvarande ungefär 7,5 högskolepoäng.</p></div></section>
<div class="wrap">
<h2>Mål och målgrupp</h2><p>Kursen ger grunderna i logistik och supply chain management på den nivå som ges i grundkurser vid tekniska högskolor. Den passar civil- och högskoleingenjörsstudenter, men också yrkesverksamma inom verksamhetsutveckling, inköp, produktion och IT som vill förstå modellerna bakom planering och flöden.</p>
<p><b>Förkunskaper:</b> gymnasiematematik med derivata och grundläggande sannolikhetslära (medelvärde, standardavvikelse, normalfördelning). Python-modulen förutsätter ingen tidigare programmering, men det hjälper att ha provat.</p>
<h2>Upplägg</h2>
<table class="stack"><thead><tr><th>Del</th><th>Moduler</th><th>Tema</th></tr></thead><tbody>
<tr><td>Grunder</td><td>1–2</td><td>Mål, avvägningar och efterfrågeprognoser</td></tr>
<tr><td>Lager och produktion</td><td>3–5</td><td>EOQ, säkerhetslager, MRP, Lean och flaskhalsar</td></tr>
<tr><td>Kedjan</td><td>6–8</td><td>Bullwhip, transport och distribution, inköp</td></tr>
<tr><td>Strategi och framtid</td><td>9–10</td><td>Kedjedesign, risk, hållbarhet och digitalisering</td></tr>
<tr><td>Programmering</td><td>Python</td><td>Modellerna i kod, simulering och optimering</td></tr></tbody></table>
<h2>Så arbetar du</h2><ol><li>Läs teorin och följ med i formlerna med papper och penna.</li><li>Räkna igenom räkneexemplen själv innan du läser lösningen.</li><li>Laborera i simuleringen. Försök förutsäga vad som händer innan du drar i reglaget.</li><li>Lös övningarna och jämför med facit.</li><li>Gör quizet – minst fem av sex rätt.</li><li>Gör tillhörande Python-uppgift.</li></ol>
<h2>Fördjupande litteratur</h2><ul>
<li>Jonsson, P. &amp; Mattsson, S.-A. <i>Logistik – läran om effektiva materialflöden</i>. Studentlitteratur.</li>
<li>Chopra, S. <i>Supply Chain Management: Strategy, Planning, and Operation</i>. Pearson.</li>
<li>Christopher, M. <i>Logistics &amp; Supply Chain Management</i>. Pearson.</li>
<li>Hopp, W. J. &amp; Spearman, M. L. <i>Factory Physics</i>. Waveland Press.</li>
<li>Silver, E. A., Pyke, D. F. &amp; Thomas, D. J. <i>Inventory and Production Management in Supply Chains</i>. CRC Press.</li>
<li>Sterman, J. D. <i>Business Dynamics</i>. McGraw-Hill. (Ölspelet och systemdynamik.)</li>
<li>Goldratt, E. M. &amp; Cox, J. <i>The Goal</i>. North River Press.</li>
<li>Fisher, M. L. (1997). What is the right supply chain for your product? <i>Harvard Business Review</i>.</li>
<li>Lee, H. L., Padmanabhan, V. &amp; Whang, S. (1997). The bullwhip effect in supply chains. <i>Sloan Management Review</i>.</li></ul>
<p>Kursen är byggd i samma anda som de öppna logistikkurserna på <a href="https://ocw.mit.edu/">MIT OpenCourseWare</a>, där föreläsningsmaterial och uppgifter finns fritt tillgängliga.</p>
<h2>Ditt framsteg</h2><p>Quizresultat, valda flikar och din Python-kod sparas bara i den här webbläsaren. <button class="btn ghost small" id="resetall">Nollställ mitt framsteg</button> <span id="resetmsg" class="note"></span></p>
</div>`;
  $("#resetall").onclick = () => { try { Object.keys(localStorage).filter(k => k.startsWith("scm-")).forEach(k => localStorage.removeItem(k)); } catch (e) { } $("#resetmsg").textContent = "Framsteget är nollställt."; };
}

/* ---------- routing ---------- */
function route() {
  const h = location.hash.replace("#", "") || "start";
  const m = M.find(x => x.id === h);
  if (m) modulePage(m);
  else if (h === "python") pythonPage();
  else if (h === "om") aboutPage();
  else if (h === "moduler") modulesPage();
  else startPage();
  document.querySelectorAll(".top nav a").forEach(a => { if (a.getAttribute("href") === "#" + h) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  document.title = (m ? `Modul ${m.nr}: ${m.titel} – ` : h === "python" ? "Python – " : h === "om" ? "Om kursen – " : "") + "Logistik och Supply Chain Management";
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
}
