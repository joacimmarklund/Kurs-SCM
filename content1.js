/* Kursinnehåll, modul 1–5. Formler skrivs i KaTeX: \( ... \) inline och $$ ... $$ i block. */
window.KURS = window.KURS || { moduler: [] };

KURS.moduler.push({
  id: "m1", nr: 1, titel: "Introduktion till logistik och SCM", tid: "ca 10 tim",
  ingress: "Flöden, mål och avvägningar – grunden för allt som följer.",
  mal: [
    "Förklara skillnaden mellan logistik och supply chain management.",
    "Beskriva material-, informations- och pengaflödet i en försörjningskedja.",
    "Använda totalkostnadsprincipen för att analysera avvägningar mellan kostnadsslag.",
    "Beräkna lageromsättningshastighet, liggtid och lagrets kapitalkostnad.",
    "Koppla logistikbeslut till lönsamhet via räntabilitet på totalt kapital."
  ],
  teori: String.raw`
<h2>Vad är logistik?</h2>
<p>Logistik handlar om att planera, organisera och styra flödet av material och information från råvara till slutkund – och tillbaka i form av returer – så att rätt vara finns på rätt plats, vid rätt tidpunkt, i rätt mängd och till rätt kostnad. Ordet kommer från militären, där frågan om hur trupper ska få mat, ammunition och drivmedel ofta avgjorde utgången av fälttåg.</p>
<div class="box def"><h4>Definition</h4>
<p><b>Logistik</b> är läran om effektiva materialflöden inom och mellan företag. <b>Supply chain management (SCM)</b> är samordningen av flöden, processer och relationer över företagsgränserna i hela försörjningskedjan, från leverantörens leverantör till kundens kund.</p></div>
<p>Begreppet <i>supply chain management</i> myntades 1982 av konsulten Keith Oliver. Poängen var att ett enskilt företag inte kan optimera sitt flöde isolerat: konkurrensen står allt mer mellan försörjningskedjor än mellan enskilda företag.</p>

<h3>Tre flöden – och ett fjärde</h3>
<ul>
<li><b>Materialflödet</b> – fysiska varor som rör sig nedströms från leverantör till kund.</li>
<li><b>Informationsflödet</b> – order, prognoser, lagersaldon och leveransaviseringar, i båda riktningar.</li>
<li><b>Pengaflödet</b> – betalningar som går uppströms, med kredittider som påverkar rörelsekapitalet.</li>
<li><b>Returflödet</b> – reklamationer, emballage och produkter för återvinning eller renovering (<i>reverse logistics</i>).</li>
</ul>
<p>En typisk kedja består av råvaruleverantörer, komponentleverantörer, tillverkare, grossister eller distributörer, detaljister och slutkunder, sammanbundna av transporter och lager.</p>

<h3>Logistikens mål: effektivitet i tre dimensioner</h3>
<p>Ett effektivt materialflöde balanserar tre mål som ofta drar åt olika håll:</p>
<ol>
<li><b>Leveransservice</b> – lagertillgänglighet, leveranstid, leveranspålitlighet (i tid och rätt mängd), leveransflexibilitet och information till kunden.</li>
<li><b>Logistikkostnader</b> – transport, lagerhållning, hantering, administration, emballage och bristkostnader.</li>
<li><b>Kapitalbindning</b> – främst lager, men även anläggningar och kundfordringar.</li>
</ol>
<p>Till detta kommer allt oftare ett fjärde mål: <b>miljöpåverkan</b>, som behandlas i modul 10.</p>

<h3>Totalkostnadsprincipen</h3>
<p>Kostnadsslagen hänger ihop. Färre lager ger lägre lagerkostnad men längre och dyrare transporter till kund. Stora inköpsorder ger låg ordersärkostnad men högt lager. Att minimera en kostnad i taget leder därför fel. Totalkostnadsprincipen säger att man ska välja det alternativ som minimerar <i>summan</i> av alla påverkade kostnader, givet en servicenivå:</p>
$$TK = K_{\text{transport}} + K_{\text{lager}} + K_{\text{hantering}} + K_{\text{admin}} + K_{\text{brist}}$$
<p>Ett klassiskt exempel är antalet lager i ett distributionsnät. Enligt den så kallade <b>kvadratrotslagen</b> (Maister, 1976) växer det totala säkerhetslagret ungefär som \(\sqrt{n}\) när antalet lager \(n\) ökar, eftersom osäkerheten inte längre kan jämnas ut mellan regionerna. Samtidigt minskar kostnaden för utleveranser till kund. Summan blir en U-formad kurva – se simuleringen.</p>

<h3>Lager, kapital och lönsamhet</h3>
<p>Lager är pengar som står på hyllan. Två nyckeltal används överallt:</p>
$$\text{LOH} = \frac{\text{årlig förbrukning (kostnadsvärde)}}{\text{genomsnittligt lagervärde}} \qquad \text{Liggtid} = \frac{365}{\text{LOH}}\ \text{dagar}$$
<p>Kostnaden för att hålla lager uttrycks som en <b>lagerhållningsränta</b> \(r\) (ofta 15–30 % per år) som omfattar kapitalkostnad, lokaler, försäkring, svinn och inkurans. Årlig lagerhållningskostnad blir \(r \cdot \bar{I}\), där \(\bar{I}\) är genomsnittligt lagervärde.</p>
<p>Kopplingen till lönsamhet syns i Du Pont-modellen:</p>
$$\text{RT} = \frac{\text{Resultat}}{\text{Totalt kapital}} = \underbrace{\frac{\text{Resultat}}{\text{Omsättning}}}_{\text{vinstmarginal}} \times \underbrace{\frac{\text{Omsättning}}{\text{Totalt kapital}}}_{\text{kapitalets omsättningshastighet}}$$
<p>Logistiken påverkar båda faktorerna: lägre logistikkostnader höjer marginalen, och mindre lager höjer kapitalets omsättningshastighet. Bättre leveransservice kan dessutom öka omsättningen.</p>

<h3>Logistik som avvägning – inte optimering av delar</h3>
<p>Inköpsavdelningen vill köpa stort för rabatter, produktionen vill köra långa serier, försäljningen vill ha allt i lager och ekonomiavdelningen vill ha lite kapital bundet. Logistikerns roll är att se helheten och göra avvägningarna explicita. Det är också därför supply chain management så ofta är en fråga om organisation och samverkan, inte bara om matematik.</p>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel 1 – Lageromsättning och kapitalkostnad</h4>
<p>Ett grossistföretag har en årlig varukostnad på 120 MSEK och ett genomsnittligt lagervärde på 20 MSEK. Lagerhållningsräntan är 20 %.</p>
<p>Lageromsättningshastighet: \(\text{LOH} = 120/20 = 6\) gånger per år. Liggtid: \(365/6 \approx 61\) dagar. Årlig lagerhållningskostnad: \(0{,}20 \cdot 20 = 4\) MSEK.</p>
<p>Om företaget kan sänka lagret till 15 MSEK med bibehållen service ökar LOH till 8, liggtiden sjunker till cirka 46 dagar och lagerhållningskostnaden minskar med \(0{,}20 \cdot 5 = 1\) MSEK per år. Dessutom frigörs 5 MSEK i kapital som kan användas till annat.</p></div>

<div class="box ex"><h4>Räkneexempel 2 – Totalkostnad för två distributionsupplägg</h4>
<table class="stack"><thead><tr><th>Kostnad (MSEK/år)</th><th class="r">3 regionlager</th><th class="r">1 centrallager</th></tr></thead>
<tbody>
<tr><td>Inleveranstransport</td><td class="r">4,0</td><td class="r">3,0</td></tr>
<tr><td>Utleveranstransport</td><td class="r">6,5</td><td class="r">9,5</td></tr>
<tr><td>Lagerhållning</td><td class="r">5,2</td><td class="r">3,0</td></tr>
<tr><td>Lagerdrift och hantering</td><td class="r">7,8</td><td class="r">6,0</td></tr>
<tr><td><b>Total</b></td><td class="r"><b>23,5</b></td><td class="r"><b>21,5</b></td></tr>
</tbody></table>
<p>Centrallagret har dyrare utleveranser men vinner på totalen. Frågan som återstår är om längre leveranstid till kunderna längst bort är acceptabel – en servicefråga som måste vägas in.</p></div>
`,
  sim: "natverk",
  ovningar: [
    { q: String.raw`Ett företag har en årlig förbrukning (kostnadsvärde) på 48 MSEK och lageromsättningshastigheten 4. Hur stort är det genomsnittliga lagret och vad blir liggtiden? Vad sparar företaget per år om LOH höjs till 6 och lagerhållningsräntan är 25 %?`,
      a: String.raw`Lager = 48/4 = 12 MSEK, liggtid = 365/4 ≈ 91 dagar. Med LOH 6 blir lagret 8 MSEK. Besparing: 0,25 · (12 − 8) = 1 MSEK per år.` },
    { q: String.raw`Ge tre exempel på avvägningar (trade-offs) mellan kostnadsslag i logistiken och förklara varför totalkostnadsprincipen behövs.`,
      a: String.raw`Exempel: (1) färre lager – lägre lagerkostnad men högre utleveranskostnad; (2) större order – lägre ordersärkostnad men högre lagerhållningskostnad; (3) flyg i stället för båt – högre transportkostnad men lägre kapitalbindning i transit och kortare ledtid. Totalkostnadsprincipen behövs eftersom optimering av en kostnad i taget flyttar kostnader mellan avdelningar utan att minska summan.` },
    { q: String.raw`Ett företag har vinstmarginalen 5 % och kapitalets omsättningshastighet 1,6. Lagret utgör 30 % av totalt kapital. Vad blir räntabiliteten på totalt kapital om lagret halveras och resultatet är oförändrat?`,
      a: String.raw`Före: RT = 0,05 · 1,6 = 8 %. Lagret halveras → totalt kapital minskar med 15 %, till 0,85 av tidigare. Omsättningshastigheten blir 1,6/0,85 ≈ 1,88. RT = 0,05 · 1,88 ≈ 9,4 %. (Lägre lagerhållningskostnad skulle dessutom höja marginalen.)` }
  ],
  quiz: [
    { q: "Vad skiljer supply chain management från logistik i snäv mening?", alt: ["SCM handlar bara om transporter", "SCM samordnar flöden och relationer över företagsgränserna", "SCM handlar enbart om inköp", "Det finns ingen skillnad"], r: 1, f: "SCM tar ett helhetsgrepp över flera företag i kedjan, från leverantörens leverantör till kundens kund." },
    { q: "Vad säger totalkostnadsprincipen?", alt: ["Minimera transportkostnaden först", "Minimera summan av alla påverkade logistikkostnader givet en servicenivå", "Välj alltid lägsta inköpspris", "Lagerkostnaden ska vara noll"], r: 1, f: "Kostnadsslagen påverkar varandra, så det är summan som ska minimeras." },
    { q: "Ett lager på 10 MSEK och årlig förbrukning på 50 MSEK ger liggtiden …", alt: ["ca 37 dagar", "ca 73 dagar", "5 dagar", "ca 182 dagar"], r: 1, f: "LOH = 50/10 = 5, liggtid = 365/5 = 73 dagar." },
    { q: "Enligt kvadratrotslagen växer det totala säkerhetslagret ungefär som …", alt: ["n", "n²", "√n", "log n"], r: 2, f: "Säkerhetslagret ökar med √n när efterfrågan delas upp på n lager med oberoende variation." },
    { q: "Vilket flöde går typiskt uppströms i en försörjningskedja?", alt: ["Materialflödet", "Pengaflödet", "Leveranserna", "Färdigvarorna"], r: 1, f: "Betalningar går från kund mot leverantör, alltså uppströms." },
    { q: "Hur påverkar ett minskat lager räntabiliteten på totalt kapital, allt annat lika?", alt: ["Den minskar", "Den påverkas inte", "Den ökar, eftersom kapitalets omsättningshastighet ökar", "Den ökar bara om priserna höjs"], r: 2, f: "Mindre kapital ger högre omsättningshastighet, och lägre lagerkostnader ger dessutom högre marginal." }
  ]
});

KURS.moduler.push({
  id: "m2", nr: 2, titel: "Efterfrågan och prognoser", tid: "ca 12 tim",
  ingress: "Alla planer börjar med en uppskattning av framtida efterfrågan – och den är alltid fel.",
  mal: [
    "Beskriva komponenterna i en efterfrågeserie: nivå, trend, säsong och slump.",
    "Beräkna prognoser med glidande medelvärde, exponentiell utjämning och Holts metod.",
    "Mäta prognosfel med MAD, MSE, MAPE, bias och tracking signal.",
    "Välja utjämningskonstant och metod utifrån efterfrågans mönster.",
    "Förklara varför aggregerade och kortsiktiga prognoser är träffsäkrare."
  ],
  teori: String.raw`
<h2>Varför prognoser?</h2>
<p>Ledtider gör att beslut måste fattas innan efterfrågan är känd: råvaror köps in, kapacitet planeras och varor positioneras i lager långt innan kunden beställer. Prognosen är därför startpunkten för lagerstyrning, produktionsplanering och kapacitetsplanering. Tre tumregler gäller nästan alltid:</p>
<ol><li>Prognoser är alltid fel – därför ska felet mätas och planeras för.</li>
<li>Aggregerade prognoser (produktfamilj, region, månad) är bättre än detaljerade.</li>
<li>Kortsiktiga prognoser är bättre än långsiktiga.</li></ol>

<h3>Efterfrågans komponenter</h3>
<p>En efterfrågeserie \(D_t\) kan ses som en kombination av <b>nivå</b>, <b>trend</b> (systematisk ökning eller minskning), <b>säsong</b> (återkommande mönster under året, veckan eller dygnet) och <b>slumpvariation</b> som inte går att förutsäga. Metoden ska väljas efter vilka komponenter som finns.</p>

<h3>Kvalitativa och kvantitativa metoder</h3>
<p>Kvalitativa metoder – säljarbedömningar, expertpaneler, Delphimetoden, marknadsundersökningar – används när historik saknas, till exempel vid nya produkter. Kvantitativa metoder delas in i <i>tidsseriemetoder</i> (historiken förutsäger framtiden) och <i>kausala metoder</i> (efterfrågan förklaras av andra variabler, till exempel pris eller väder, ofta med regression).</p>

<h3>Glidande medelvärde</h3>
$$F_{t+1} = \frac{D_t + D_{t-1} + \dots + D_{t-n+1}}{n}$$
<p>Ett stort \(n\) jämnar ut slumpen men reagerar långsamt på förändringar. Metoden släpar efter vid trend.</p>

<h3>Exponentiell utjämning</h3>
$$F_{t+1} = \alpha D_t + (1-\alpha) F_t = F_t + \alpha (D_t - F_t), \quad 0 < \alpha < 1$$
<p>Den nya prognosen är den gamla plus en andel \(\alpha\) av felet. Alla historiska värden ingår men med exponentiellt avtagande vikt. Ett litet \(\alpha\) (0,05–0,2) ger stabila prognoser; ett stort \(\alpha\) reagerar snabbt men följer också slumpen. Ett glidande medelvärde över \(n\) perioder har ungefär samma medelålder på data som exponentiell utjämning med \(\alpha = 2/(n+1)\).</p>

<h3>Holts metod – nivå och trend</h3>
$$L_t = \alpha D_t + (1-\alpha)(L_{t-1} + T_{t-1})$$
$$T_t = \beta (L_t - L_{t-1}) + (1-\beta) T_{t-1}$$
$$F_{t+k} = L_t + k\,T_t$$
<p>För säsongsvariation finns Holt–Winters metod, som lägger till säsongsindex. Ett enklare alternativ är att säsongsrensa data, prognostisera den rensade serien och sedan multiplicera med säsongsindex.</p>

<h3>Att mäta prognosfel</h3>
<p>Prognosfelet är \(e_t = D_t - F_t\). Över \(n\) perioder:</p>
$$\text{MAD} = \frac{1}{n}\sum |e_t| \qquad \text{MSE} = \frac{1}{n}\sum e_t^2 \qquad \text{MAPE} = \frac{100}{n}\sum \left|\frac{e_t}{D_t}\right|$$
$$\text{Bias} = \frac{1}{n}\sum e_t \qquad \text{TS} = \frac{\sum e_t}{\text{MAD}}$$
<p>MAD och MSE mäter spridning, bias mäter systematiskt fel. En <b>tracking signal</b> (TS) utanför ungefär ±4 tyder på att prognosen systematiskt ligger fel – ofta för att en trend inte fångas. För normalfördelade fel gäller \(\sigma \approx 1{,}25 \cdot \text{MAD}\), vilket används när säkerhetslager dimensioneras i modul 4.</p>

<div class="box tip"><h4>Från prognos till plan</h4>
<p>I många företag samlas prognoser, försäljningsplaner och kapacitet i en månatlig process för <b>sälj- och verksamhetsplanering</b> (S&amp;OP). Där fattas beslut på aggregerad nivå som sedan bryts ned i huvudplanering och materialplanering (modul 5).</p></div>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – Exponentiell utjämning</h4>
<p>Efterfrågan de fyra senaste veckorna: 100, 110, 104, 118. Startprognos \(F_1 = 100\), \(\alpha = 0{,}3\).</p>
<table class="stack"><thead><tr><th>Vecka t</th><th class="r">D<sub>t</sub></th><th class="r">F<sub>t</sub></th><th class="r">e<sub>t</sub></th></tr></thead><tbody>
<tr><td>1</td><td class="r">100</td><td class="r">100,0</td><td class="r">0,0</td></tr>
<tr><td>2</td><td class="r">110</td><td class="r">100,0</td><td class="r">10,0</td></tr>
<tr><td>3</td><td class="r">104</td><td class="r">103,0</td><td class="r">1,0</td></tr>
<tr><td>4</td><td class="r">118</td><td class="r">103,3</td><td class="r">14,7</td></tr>
<tr><td>5</td><td class="r">–</td><td class="r">107,7</td><td class="r">–</td></tr></tbody></table>
<p>Till exempel \(F_3 = 0{,}3 \cdot 110 + 0{,}7 \cdot 100 = 103\). MAD för vecka 2–4 är \((10 + 1 + 14{,}7)/3 \approx 8{,}6\). Alla fel är positiva: prognosen ligger systematiskt för lågt, vilket tyder på en trend. Holts metod vore ett bättre val.</p></div>
`,
  sim: "prognos",
  ovningar: [
    { q: String.raw`Efterfrågan har varit 200, 220, 190, 230 och 240. Beräkna prognosen för period 6 med glidande medelvärde över 3 perioder, och med exponentiell utjämning med α = 0,2 och F₁ = 200.`,
      a: String.raw`Glidande medelvärde: (190 + 230 + 240)/3 = 220. Exponentiell utjämning: F₂ = 200, F₃ = 0,2·220 + 0,8·200 = 204, F₄ = 0,2·190 + 0,8·204 = 201,2, F₅ = 0,2·230 + 0,8·201,2 = 206,96, F₆ = 0,2·240 + 0,8·206,96 ≈ 213,6.` },
    { q: String.raw`Prognosfelen för sex perioder är 12, −5, 8, 15, 10 och 9. Beräkna MAD, bias och tracking signal. Vad drar du för slutsats?`,
      a: String.raw`Σ|e| = 59, MAD ≈ 9,83. Σe = 49, bias ≈ 8,17. TS = 49/9,83 ≈ 5,0. TS ligger över 4 och nästan alla fel är positiva: prognosen underskattar efterfrågan systematiskt, troligen på grund av en trend.` },
    { q: String.raw`Med Holts metod är L₁₀ = 500 och T₁₀ = 12. Efterfrågan i period 11 blir 530. Uppdatera nivå och trend med α = 0,3 och β = 0,2 och gör en prognos för period 13.`,
      a: String.raw`L₁₁ = 0,3·530 + 0,7·(500 + 12) = 159 + 358,4 = 517,4. T₁₁ = 0,2·(517,4 − 500) + 0,8·12 = 3,48 + 9,6 = 13,08. F₁₃ = L₁₁ + 2·T₁₁ = 517,4 + 26,16 ≈ 543,6.` }
  ],
  quiz: [
    { q: "Vad händer när α ökar i exponentiell utjämning?", alt: ["Prognosen blir stabilare", "Prognosen reagerar snabbare på förändringar och följer mer av slumpen", "Prognosen tar hänsyn till säsong", "Ingenting"], r: 1, f: "Större α ger mer vikt åt den senaste observationen." },
    { q: "Vilket mått avslöjar systematiska prognosfel?", alt: ["MAD", "MSE", "Bias och tracking signal", "Standardavvikelsen för efterfrågan"], r: 2, f: "Bias och TS summerar felen med tecken, så positiva och negativa fel tar inte ut varandra." },
    { q: "Varför är en prognos för en produktfamilj ofta bättre än för en enskild artikel?", alt: ["För att den har fler decimaler", "För att slumpvariationer mellan artiklar delvis tar ut varandra", "För att den görs oftare", "För att den alltid är högre"], r: 1, f: "Aggregering minskar den relativa variationen (variationskoefficienten)." },
    { q: "Ett glidande medelvärde vid stark uppåtgående trend …", alt: ["ligger systematiskt för högt", "ligger systematiskt för lågt", "är väntevärdesriktigt", "ger noll fel"], r: 1, f: "Medelvärdet av gamla, lägre värden släpar efter trenden." },
    { q: "Ungefär vilket samband gäller mellan σ och MAD för normalfördelade fel?", alt: ["σ ≈ 0,8·MAD", "σ ≈ MAD", "σ ≈ 1,25·MAD", "σ ≈ 2·MAD"], r: 2, f: "σ ≈ 1,25·MAD, eller MAD ≈ 0,8·σ." },
    { q: "Vilken metod passar när historik saknas, till exempel för en helt ny produkt?", alt: ["Holt–Winters", "Glidande medelvärde", "Kvalitativa metoder som expertbedömning eller Delphi", "Exponentiell utjämning med α = 0,1"], r: 2, f: "Utan historik måste man förlita sig på bedömningar eller analogier med liknande produkter." }
  ]
});

KURS.moduler.push({
  id: "m3", nr: 3, titel: "Lagerstyrning I – lagrets roll och EOQ", tid: "ca 12 tim",
  ingress: "Hur mycket ska vi beställa åt gången? Svaret från 1913 gäller fortfarande.",
  mal: [
    "Redogöra för lagrets funktioner och vilka kostnader lagerhållning ger upphov till.",
    "Härleda och tillämpa formeln för ekonomisk orderkvantitet (EOQ).",
    "Analysera hur känslig totalkostnaden är för avvikelser från optimal orderkvantitet.",
    "Hantera mängdrabatter och produktion med ändlig takt (EPQ).",
    "Bestämma beställningspunkt vid deterministisk efterfrågan och ledtid."
  ],
  teori: String.raw`
<h2>Varför har vi lager?</h2>
<p>Lager frikopplar processer som inte går i samma takt. Man brukar skilja på:</p>
<ul>
<li><b>Omsättningslager (cykellager)</b> – uppstår för att man köper eller tillverkar i partier större än det omedelbara behovet.</li>
<li><b>Säkerhetslager</b> – skydd mot osäkerhet i efterfrågan och ledtid (modul 4).</li>
<li><b>Säsongslager och utjämningslager</b> – byggs upp för att jämna ut kapacitetsbehovet.</li>
<li><b>Transitlager (pipeline)</b> – varor under transport eller i process. Medelvärdet är efterfrågan gånger ledtid.</li>
<li><b>Spekulationslager</b> – köps in inför väntade prisökningar.</li>
</ul>

<h3>Kostnaderna</h3>
<p>Med årsbehov \(D\), ordersärkostnad \(S\) (kostnad per order, oberoende av kvantitet: administration, transport, ställtid, mottagning), styckvärde \(v\) och lagerhållningsränta \(r\) blir lagerhållningskostnaden per styck och år \(H = r \cdot v\).</p>

<h3>Wilsonformeln (EOQ)</h3>
<p>Antaganden: konstant och känd efterfrågan, hela ordern levereras på en gång, ingen brist tillåts och kostnaderna är konstanta. Lagret följer då en sågtandskurva mellan \(Q\) och 0 med medellager \(Q/2\). Årlig relevant kostnad:</p>
$$TK(Q) = \underbrace{\frac{D}{Q} S}_{\text{ordersärkostnad}} + \underbrace{\frac{Q}{2} H}_{\text{lagerhållning}}$$
<p>Derivera och sätt till noll:</p>
$$\frac{dTK}{dQ} = -\frac{DS}{Q^2} + \frac{H}{2} = 0 \quad\Longrightarrow\quad Q^* = \sqrt{\frac{2DS}{H}}$$
<p>Vid optimum är ordersärkostnaden lika stor som lagerhållningskostnaden, och</p>
$$TK^* = \sqrt{2DSH}, \qquad N^* = \frac{D}{Q^*}, \qquad T^* = \frac{Q^*}{D}.$$
<p>Formeln publicerades av Ford W. Harris 1913 och spreds av R. H. Wilson på 1930-talet, därav de svenska namnen Wilsonformeln eller Harris–Wilsons formel.</p>

<h3>Känslighet – varför EOQ fungerar i praktiken</h3>
<p>Kvoten mellan kostnaden för en godtycklig kvantitet och den optimala är</p>
$$\frac{TK(Q)}{TK^*} = \frac{1}{2}\left(\frac{Q}{Q^*} + \frac{Q^*}{Q}\right).$$
<p>Att beställa 50 % för mycket ökar kostnaden med bara cirka 8 %, och 50 % för lite med cirka 25 %. Totalkostnadskurvan är flat runt optimum. Därför kan man avrunda till hela förpackningar eller pallar, och osäkra kostnadsparametrar spelar mindre roll än man kan tro: ett fel på 100 % i \(S\) ger bara ett fel på \(\sqrt{2} \approx 41\) % i \(Q^*\).</p>

<h3>Beställningspunkt</h3>
<p>Om ledtiden är \(L\) och efterfrågan per tidsenhet är \(d\) ska en ny order läggas när lagret når <b>beställningspunkten</b> \(s = d \cdot L\). Vid osäkerhet läggs ett säkerhetslager till (modul 4).</p>

<h3>Mängdrabatter</h3>
<p>Vid rabatt på hela kvantiteten (all-units discount) beräknas EOQ för varje prisnivå. Om \(Q^*\) hamnar under nivåns lägsta kvantitet justeras den upp till brytpunkten. Därefter jämförs <i>totalkostnaden inklusive inköpskostnad</i> \(D \cdot v\) för alla kandidater.</p>

<h3>Produktion med ändlig takt (EPQ)</h3>
<p>Om partiet tillverkas i takten \(p\) samtidigt som det förbrukas i takten \(d\) når lagret aldrig upp till \(Q\), utan till \(Q(1 - d/p)\):</p>
$$Q^*_{\text{EPQ}} = \sqrt{\frac{2DS}{H(1-d/p)}}$$

<div class="box tip"><h4>Lean-perspektivet</h4>
<p>EOQ tar ordersärkostnaden som given. Toyota vände på frågan: om ställtiden kan sänkas från timmar till minuter (SMED, se modul 5) blir \(S\) liten och därmed också den optimala partistorleken. Mindre partier ger mindre lager, kortare genomloppstid och snabbare upptäckt av kvalitetsfel.</p></div>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – EOQ</h4>
<p>En komponent förbrukas med \(D = 12\,000\) st per år. Ordersärkostnaden är \(S = 600\) kr, styckvärdet \(v = 150\) kr och lagerhållningsräntan \(r = 20\) %. Då är \(H = 0{,}2 \cdot 150 = 30\) kr per st och år.</p>
$$Q^* = \sqrt{\frac{2 \cdot 12\,000 \cdot 600}{30}} = \sqrt{480\,000} \approx 693 \text{ st}$$
$$TK^* = \sqrt{2 \cdot 12\,000 \cdot 600 \cdot 30} \approx 20\,785 \text{ kr/år}$$
<p>Antal order per år: \(12\,000/693 \approx 17{,}3\), alltså ungefär var tredje vecka. Om leverantören bara säljer i pall om 1 000 st blir kostnadskvoten \(\tfrac12(1000/693 + 693/1000) \approx 1{,}068\) – knappt 7 % dyrare än optimum.</p>
<p>Med ledtiden 2 veckor och 50 arbetsveckor per år blir beställningspunkten \(s = (12\,000/50) \cdot 2 = 480\) st.</p></div>

<div class="box ex"><h4>Räkneexempel – Mängdrabatt</h4>
<p>Samma artikel, men leverantören erbjuder 3 % rabatt (\(v = 145{,}50\) kr) vid order om minst 2 000 st.</p>
<p>Utan rabatt: \(TK = 20\,785 + 12\,000 \cdot 150 = 1\,820\,785\) kr.</p>
<p>Med rabatt: \(H = 29{,}10\), \(Q^* \approx 703 < 2\,000\), så kandidaten blir \(Q = 2\,000\): \(TK = \tfrac{12\,000}{2\,000}\cdot 600 + \tfrac{2\,000}{2}\cdot 29{,}10 + 12\,000 \cdot 145{,}50 = 3\,600 + 29\,100 + 1\,746\,000 = 1\,778\,700\) kr.</p>
<p>Rabatten lönar sig med drygt 42 000 kr per år – förutsatt att lagerutrymme finns och att inkuransrisken är låg.</p></div>
`,
  sim: "eoq",
  ovningar: [
    { q: String.raw`En butikskedja säljer 5 200 kaffebryggare per år. Ordersärkostnaden är 900 kr, inköpspriset 400 kr och lagerhållningsräntan 25 %. Beräkna EOQ, antal order per år och total relevant kostnad.`,
      a: String.raw`H = 0,25·400 = 100 kr. Q* = √(2·5200·900/100) = √93 600 ≈ 306 st. N = 5200/306 ≈ 17 order per år. TK* = √(2·5200·900·100) ≈ 30 594 kr per år.` },
    { q: String.raw`Ordersärkostnaden i uppgiften ovan visar sig egentligen vara 1 800 kr, men företaget har fortsatt att beställa 306 st. Hur stor är kostnadsökningen jämfört med den nya optimala kvantiteten?`,
      a: String.raw`Ny Q* = 306·√2 ≈ 433. Kvot = ½(306/433 + 433/306) = ½(0,707 + 1,415) ≈ 1,061. Kostnaden är cirka 6 % högre än optimalt – trots att S var fel med en faktor 2.` },
    { q: String.raw`En maskin tillverkar en detalj i takten 100 st per dag medan monteringen förbrukar 40 st per dag (250 dagar per år). Ställkostnaden är 2 000 kr och H = 20 kr per st och år. Beräkna EPQ och maximalt lager.`,
      a: String.raw`D = 40·250 = 10 000. EPQ = √(2·10 000·2 000/(20·(1 − 40/100))) = √(40 000 000/12) ≈ 1 826 st. Maxlager = Q(1 − d/p) = 1 826·0,6 ≈ 1 095 st.` }
  ],
  quiz: [
    { q: "Vid EOQ-optimum gäller att …", alt: ["lagerhållningskostnaden är noll", "ordersärkostnaden är lika stor som lagerhållningskostnaden", "inköpskostnaden är minimerad", "antal order är 12 per år"], r: 1, f: "Det är en egenskap hos funktionen DS/Q + QH/2 vid minimum." },
    { q: "Om årsbehovet fyrdubblas blir EOQ …", alt: ["fyra gånger större", "dubbelt så stor", "oförändrad", "hälften så stor"], r: 1, f: "Q* är proportionell mot √D, och √4 = 2." },
    { q: "Ungefär hur mycket ökar kostnaden om man beställer 50 % mer än EOQ?", alt: ["ca 50 %", "ca 25 %", "ca 8 %", "ca 0 %"], r: 2, f: "½(1,5 + 1/1,5) ≈ 1,083." },
    { q: "Vilket antagande gäller INTE för den grundläggande EOQ-modellen?", alt: ["Konstant efterfrågan", "Ingen brist tillåts", "Hela ordern levereras samtidigt", "Efterfrågan är normalfördelad"], r: 3, f: "Grundmodellen är deterministisk. Osäkerhet hanteras med säkerhetslager." },
    { q: "Vilken effekt har kortare ställtider (SMED) på den ekonomiska partistorleken?", alt: ["Den ökar", "Den minskar", "Ingen effekt", "Den blir negativ"], r: 1, f: "Lägre S ger lägre Q*." },
    { q: "Medellagret av omsättningslager i EOQ-modellen är …", alt: ["Q", "Q/2", "2Q", "√Q"], r: 1, f: "Lagret sjunker linjärt från Q till 0, så medelvärdet är Q/2." }
  ]
});

KURS.moduler.push({
  id: "m4", nr: 4, titel: "Lagerstyrning II – osäkerhet och servicenivå", tid: "ca 14 tim",
  ingress: "Säkerhetslager, servicemått och prioritering av artiklar.",
  mal: [
    "Beskriva beställningspunktsystem och system med periodisk översyn.",
    "Dimensionera säkerhetslager för osäker efterfrågan och osäker ledtid.",
    "Skilja mellan cykelservice (SERV1) och fyllnadsgrad (SERV2) och beräkna båda.",
    "Genomföra en ABC-analys och föreslå differentierad styrning.",
    "Förstå sambandet mellan servicenivå, säkerhetslager och kostnad."
  ],
  teori: String.raw`
<h2>Styrsystem för lager</h2>
<ul>
<li><b>Beställningspunktsystem \((s, Q)\)</b> – lagret bevakas kontinuerligt. När lagerpositionen (lager + utestående order − restorder) når \(s\) beställs kvantiteten \(Q\).</li>
<li><b>Periodisk översyn \((R, S)\)</b> – var \(R\):e tidsenhet beställs upp till nivån \(S\). Enkelt att samordna flera artiklar från samma leverantör.</li>
<li><b>\((s, S)\)</b> – periodisk översyn, men beställning sker bara om lagret är under \(s\).</li>
</ul>

<h3>Efterfrågan under ledtiden</h3>
<p>Brist kan bara uppstå under ledtiden, mellan att ordern läggs och att den kommer. Om efterfrågan per dag har medelvärde \(d\) och standardavvikelse \(\sigma_d\), och dagarna är oberoende, gäller för ledtiden \(L\):</p>
$$\mu_L = d\,L, \qquad \sigma_L = \sigma_d \sqrt{L}$$
<p>Om även ledtiden är osäker, med medelvärde \(\bar L\) och standardavvikelse \(\sigma_{LT}\):</p>
$$\sigma_L = \sqrt{\bar L\,\sigma_d^2 + d^2 \sigma_{LT}^2}$$

<h3>Säkerhetslager och beställningspunkt</h3>
$$SS = z \cdot \sigma_L, \qquad s = \mu_L + SS$$
<p>Säkerhetsfaktorn \(z\) väljs utifrån önskad servicenivå. Vid normalfördelning:</p>
<table class="stack"><thead><tr><th>SERV1</th><th class="r">90 %</th><th class="r">95 %</th><th class="r">97,5 %</th><th class="r">99 %</th><th class="r">99,9 %</th></tr></thead>
<tbody><tr><td>z</td><td class="r">1,28</td><td class="r">1,645</td><td class="r">1,96</td><td class="r">2,33</td><td class="r">3,09</td></tr></tbody></table>
<p>Observera att säkerhetslagret växer snabbt mot höga servicenivåer: steget från 99 % till 99,9 % kostar lika mycket säkerhetslager som steget från 50 % till 80 %.</p>

<h3>Två servicemått</h3>
<div class="box def"><h4>SERV1 – cykelservice</h4><p>Sannolikheten att <i>ingen</i> brist inträffar under en ordercykel: \(\text{SERV1} = \Phi(z)\). Enkelt, men tar inte hänsyn till hur stor bristen blir eller hur ofta man beställer.</p></div>
<div class="box def"><h4>SERV2 – fyllnadsgrad</h4><p>Andelen av efterfrågan som levereras direkt från lager. Med förväntad brist per cykel \(\sigma_L\,G(z)\):</p>
$$\text{SERV2} = 1 - \frac{\sigma_L\,G(z)}{Q}, \qquad G(z) = \varphi(z) - z\bigl(1 - \Phi(z)\bigr)$$
<p>där \(\varphi\) är täthetsfunktionen och \(\Phi\) fördelningsfunktionen för standardnormalfördelningen. \(G(z)\) kallas förlustfunktionen.</p></div>
<p>Samma säkerhetslager ger mycket högre SERV2 än SERV1 när orderkvantiteten är stor, eftersom brist då bara kan uppstå vid få tillfällen per år. Det är vanligt att kunder mäter fyllnadsgrad medan system dimensioneras för cykelservice – en källa till missförstånd.</p>

<h3>Periodisk översyn</h3>
<p>I ett \((R, S)\)-system måste skyddet täcka översynsperioden plus ledtiden:</p>
$$S = d\,(R + L) + z\,\sigma_d\sqrt{R + L}$$
<p>Periodisk översyn kräver alltså mer säkerhetslager än kontinuerlig, men är billigare att administrera och möjliggör samlastning.</p>

<h3>ABC-analys</h3>
<p>Alla artiklar förtjänar inte samma uppmärksamhet. Sortera artiklarna efter årlig förbrukning i kronor (volymvärde) och beräkna den ackumulerade andelen. Typiskt gäller ett Pareto-mönster:</p>
<ul><li><b>A</b>: cirka 10–20 % av artiklarna, 70–80 % av volymvärdet – noggrann styrning, täta order, nära uppföljning.</li>
<li><b>B</b>: cirka 30 % av artiklarna, 15–20 % av värdet.</li>
<li><b>C</b>: cirka 50 % av artiklarna, 5–10 % av värdet – enkla regler, större order, hög servicenivå till låg kostnad.</li></ul>
<p>ABC kombineras ofta med en <b>XYZ-analys</b> av efterfrågans variation (variationskoefficient \(\sigma/\mu\)), där X är jämn efterfrågan och Z är oregelbunden.</p>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – Säkerhetslager och servicemått</h4>
<p>En reservdel har \(d = 40\) st per dag, \(\sigma_d = 12\) och ledtiden \(L = 9\) dagar. Målet är SERV1 = 95 %, och orderkvantiteten är \(Q = 800\).</p>
<p>\(\sigma_L = 12\sqrt{9} = 36\), \(SS = 1{,}645 \cdot 36 \approx 59\), \(s = 40 \cdot 9 + 59 = 419\) st.</p>
<p>Fyllnadsgrad: \(\varphi(1{,}645) \approx 0{,}1031\), \(G(1{,}645) = 0{,}1031 - 1{,}645 \cdot 0{,}05 \approx 0{,}0209\). Förväntad brist per cykel: \(36 \cdot 0{,}0209 \approx 0{,}75\) st. \(\text{SERV2} = 1 - 0{,}75/800 \approx 99{,}9\) %.</p>
<p>Om ledtiden dessutom varierar med \(\sigma_{LT} = 2\) dagar blir \(\sigma_L = \sqrt{9 \cdot 144 + 1600 \cdot 4} = \sqrt{7696} \approx 87{,}7\) och säkerhetslagret \(1{,}645 \cdot 87{,}7 \approx 144\) st – mer än en fördubbling. Pålitliga ledtider är värdefulla.</p></div>

<div class="box ex"><h4>Räkneexempel – ABC-analys</h4>
<table class="stack"><thead><tr><th>Artikel</th><th class="r">Volymvärde (tkr/år)</th><th class="r">Andel</th><th class="r">Ackumulerat</th><th>Klass</th></tr></thead><tbody>
<tr><td>P7</td><td class="r">1 200</td><td class="r">48 %</td><td class="r">48 %</td><td>A</td></tr>
<tr><td>P2</td><td class="r">650</td><td class="r">26 %</td><td class="r">74 %</td><td>A</td></tr>
<tr><td>P9</td><td class="r">250</td><td class="r">10 %</td><td class="r">84 %</td><td>B</td></tr>
<tr><td>P1</td><td class="r">180</td><td class="r">7,2 %</td><td class="r">91,2 %</td><td>B</td></tr>
<tr><td>P4</td><td class="r">90</td><td class="r">3,6 %</td><td class="r">94,8 %</td><td>C</td></tr>
<tr><td>P3, P5, P6, P8, P10</td><td class="r">130</td><td class="r">5,2 %</td><td class="r">100 %</td><td>C</td></tr></tbody></table>
<p>Två av tio artiklar står för tre fjärdedelar av volymvärdet. Simuleringen nedan gör samma analys för ett större sortiment.</p></div>
`,
  sim: "lager",
  ovningar: [
    { q: String.raw`Efterfrågan är i medel 25 st per dag med σ = 8 st per dag, och ledtiden är 16 dagar. Vilket säkerhetslager och vilken beställningspunkt krävs för SERV1 = 99 %?`,
      a: String.raw`σ_L = 8·√16 = 32. SS = 2,33·32 ≈ 75 st. s = 25·16 + 75 = 475 st.` },
    { q: String.raw`Samma artikel styrs i stället med periodisk översyn varannan vecka (R = 10 arbetsdagar). Vilken beställningsnivå S krävs för samma servicenivå? Hur mycket större blir säkerhetslagret?`,
      a: String.raw`R + L = 26 dagar. SS = 2,33·8·√26 ≈ 95 st. S = 25·26 + 95 = 745 st. Säkerhetslagret ökar med cirka 20 st, eller drygt 25 %.` },
    { q: String.raw`Med σ_L = 50 och z = 1,0 (SERV1 ≈ 84 %) blir G(1,0) ≈ 0,0833. Vilken fyllnadsgrad får man med Q = 200 respektive Q = 2 000? Kommentera.`,
      a: String.raw`Förväntad brist per cykel = 50·0,0833 ≈ 4,17 st. Q = 200: SERV2 = 1 − 4,17/200 ≈ 97,9 %. Q = 2 000: SERV2 ≈ 99,8 %. Samma cykelservice ger högre fyllnadsgrad med större order, eftersom brist uppstår vid färre tillfällen.` }
  ],
  quiz: [
    { q: "Hur ändras σ under ledtiden om ledtiden fyrdubblas (oberoende dagar)?", alt: ["Fyrdubblas", "Fördubblas", "Oförändrad", "Halveras"], r: 1, f: "σ_L = σ_d·√L, och √4 = 2." },
    { q: "SERV1 = 95 % betyder att …", alt: ["95 % av efterfrågan levereras direkt", "det inte blir någon brist i 95 % av ordercyklerna", "95 % av artiklarna finns i lager", "leveranstiden hålls i 95 % av fallen"], r: 1, f: "SERV1 är sannolikheten för ingen brist per cykel." },
    { q: "Varför kräver periodisk översyn mer säkerhetslager än kontinuerlig?", alt: ["Den har högre efterfrågan", "Skyddet måste täcka översynsperiod plus ledtid", "Den använder ett annat z", "Det gör den inte"], r: 1, f: "Osäkerheten ackumuleras över R + L i stället för bara L." },
    { q: "I en ABC-analys sorteras artiklarna efter …", alt: ["styckpris", "antal sålda enheter", "årligt volymvärde", "ledtid"], r: 2, f: "Volymvärde = årlig kvantitet × styckvärde." },
    { q: "Vad händer med säkerhetslagret om ledtiden blir mer osäker?", alt: ["Det minskar", "Det ökar", "Det påverkas inte", "Det blir negativt"], r: 1, f: "σ_LT ingår i σ_L, så större variation ger större säkerhetslager." },
    { q: "Vilken artikelgrupp brukar man ge enkla regler och generösa säkerhetslager?", alt: ["A-artiklar", "B-artiklar", "C-artiklar", "Alla lika"], r: 2, f: "C-artiklar binder lite kapital, så hög service är billig och enkel styrning sparar administration." }
  ]
});

KURS.moduler.push({
  id: "m5", nr: 5, titel: "Produktions- och materialstyrning", tid: "ca 14 tim",
  ingress: "MRP, Lean och flaskhalsar – tre sätt att se på samma fabrik.",
  mal: [
    "Beskriva planeringshierarkin från S&OP till verkstadsstyrning.",
    "Genomföra en MRP-beräkning med struktur, nettobehov och ledtidsförskjutning.",
    "Förklara Toyotas produktionssystem, slöserier, JIT och kanban, och beräkna antal kanbankort.",
    "Tillämpa Littles lag och förklara sambandet mellan utnyttjandegrad och kötid.",
    "Använda Theory of Constraints för att förbättra ett flöde."
  ],
  teori: String.raw`
<h2>Planeringshierarkin</h2>
<ol>
<li><b>Sälj- och verksamhetsplanering (S&amp;OP)</b> – månadsvis, produktfamiljer, 12–24 månader framåt.</li>
<li><b>Huvudplanering (MPS)</b> – vad som ska tillverkas av varje slutprodukt, per vecka.</li>
<li><b>Materialbehovsplanering (MRP)</b> – vilka komponenter som behövs och när.</li>
<li><b>Verkstadsstyrning och inköpsavrop</b> – frisläppning, sekvensering och uppföljning.</li>
</ol>

<h3>Beroende och oberoende efterfrågan</h3>
<p>Joseph Orlicky formulerade på 1960–70-talen en central insikt: efterfrågan på slutprodukter är <i>oberoende</i> och måste prognostiseras, men efterfrågan på komponenter är <i>beroende</i> och kan beräknas från huvudplanen. Att styra komponenter med beställningspunkter, som om efterfrågan var jämn, leder till onödigt lager och brist på samma gång.</p>

<h3>MRP-logiken</h3>
<p>För varje artikel och period:</p>
$$\text{Nettobehov} = \max\bigl(0,\ \text{Bruttobehov} - \text{Disponibelt lager} - \text{Planerade inleveranser}\bigr)$$
<p>Nettobehovet täcks med planerade order (partiformning: lot-for-lot, fast kvantitet eller EOQ), som tidigareläggs med ledtiden. Planerade order för en förälder blir bruttobehov för barnen, multiplicerat med antal per i produktstrukturen (BOM). Beräkningen görs nivå för nivå nedåt i strukturen.</p>

<h3>Lean och Toyotas produktionssystem</h3>
<p>Taiichi Ohno och Shigeo Shingo utvecklade efter andra världskriget ett system med två pelare: <b>just-in-time</b> (rätt sak, i rätt mängd, när den behövs) och <b>jidoka</b> (automation med mänsklig touch – stoppa vid fel). Grunden är utjämnad produktion (<i>heijunka</i>), standardiserat arbete och ständiga förbättringar (<i>kaizen</i>).</p>
<p>Ohnos sju slöserier (<i>muda</i>): överproduktion, väntan, transport, överarbete, lager, onödiga rörelser och defekter. Ofta läggs outnyttjad kreativitet till som den åttonde.</p>
<p><b>Kanban</b> är ett dragande system: ett kort följer en behållare, och en tom behållare med kort är signalen att fylla på. Antal kort:</p>
$$N = \frac{D \cdot L \cdot (1 + \alpha)}{C}$$
<p>där \(D\) är efterfrågan per tidsenhet, \(L\) påfyllnadstiden, \(\alpha\) en säkerhetsfaktor och \(C\) antal per behållare. Att ta bort kort sänker lagret och tvingar fram förbättringar.</p>
<p><b>SMED</b> (Single-Minute Exchange of Die, Shingo) är en metod för att korta ställtider genom att skilja inre ställ (maskinen står) från yttre (kan göras medan maskinen går).</p>

<h3>Flödesfysik: Littles lag</h3>
<p>För varje stabilt system gäller, oberoende av fördelningar och prioriteringsregler (John Little, 1961):</p>
$$\text{PIA} = \text{TH} \times \text{GLT}$$
<p>Produkter i arbete (PIA, eng. WIP) = genomflöde × genomloppstid. Halverat PIA ger halverad genomloppstid vid samma genomflöde.</p>

<h3>Utnyttjandegrad och köer</h3>
<p>Med variation i ankomster och bearbetningstider växer köerna kraftigt när utnyttjandegraden \(u\) närmar sig 1. Kingmans approximation (VUT-ekvationen) för en station:</p>
$$\text{Kötid} \approx \underbrace{\frac{c_a^2 + c_e^2}{2}}_{V} \cdot \underbrace{\frac{u}{1-u}}_{U} \cdot \underbrace{t_e}_{T}$$
<p>där \(c_a\) och \(c_e\) är variationskoefficienter för ankomster och bearbetning och \(t_e\) är bearbetningstiden. Vid \(u = 0{,}9\) är \(U = 9\), vid \(u = 0{,}95\) är \(U = 19\). Att planera med 100 % beläggning ger alltså ändlösa köer.</p>

<h3>Theory of Constraints</h3>
<p>Eliyahu Goldratt (<i>The Goal</i>, 1984) konstaterade att flödet genom ett system bestäms av dess flaskhals. En timme förlorad i flaskhalsen är en timme förlorad för hela systemet; en timme sparad i en icke-flaskhals är en hägring. De fem fokuseringsstegen:</p>
<ol><li>Identifiera flaskhalsen.</li><li>Utnyttja den maximalt.</li><li>Underordna allt annat flaskhalsen.</li><li>Höj flaskhalsens kapacitet.</li><li>Börja om – och låt inte trögheten bli den nya begränsningen.</li></ol>
<p>Styrprincipen <b>drum–buffer–rope</b>: flaskhalsen ger takten (trumman), en tidsbuffert skyddar den, och frisläppningen av material knyts till flaskhalsens takt (repet) så att PIA inte byggs upp.</p>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – MRP</h4>
<p>Produkt A består av 2 st B och 1 st C. Huvudplanen anger 100 st A vecka 4 och 150 st A vecka 6. A har ledtid 1 vecka och inget lager. B har ledtid 2 veckor, lager 120 st och lot-for-lot.</p>
<table class="scroll"><thead><tr><th>B</th><th class="r">v1</th><th class="r">v2</th><th class="r">v3</th><th class="r">v4</th><th class="r">v5</th><th class="r">v6</th></tr></thead><tbody>
<tr><td>Bruttobehov</td><td class="r"></td><td class="r"></td><td class="r">200</td><td class="r"></td><td class="r">300</td><td class="r"></td></tr>
<tr><td>Lager (slut)</td><td class="r">120</td><td class="r">120</td><td class="r">0</td><td class="r">0</td><td class="r">0</td><td class="r">0</td></tr>
<tr><td>Nettobehov</td><td class="r"></td><td class="r"></td><td class="r">80</td><td class="r"></td><td class="r">300</td><td class="r"></td></tr>
<tr><td>Planerad orderstart</td><td class="r">80</td><td class="r"></td><td class="r">300</td><td class="r"></td><td class="r"></td><td class="r"></td></tr></tbody></table>
<p>A:s planerade orderstarter (v3: 100, v5: 150) ger bruttobehov för B på 2 × 100 = 200 och 2 × 150 = 300. Efter lagret återstår nettobehov 80 och 300, som startas två veckor tidigare.</p></div>

<div class="box ex"><h4>Räkneexempel – Kanban och Littles lag</h4>
<p>En monteringslina förbrukar 200 st per dag. Påfyllnadstiden är en halv dag, säkerhetsfaktorn 10 % och varje låda rymmer 25 st: \(N = 200 \cdot 0{,}5 \cdot 1{,}1 / 25 = 4{,}4\), alltså 5 kort.</p>
<p>En fabrik producerar 50 st per timme och har 600 st i arbete. Genomloppstiden är \(600/50 = 12\) timmar. Om PIA sänks till 300 med samma takt blir genomloppstiden 6 timmar.</p></div>
`,
  sim: "linje",
  ovningar: [
    { q: String.raw`En produkt X består av 3 st Y. Huvudplanen: 40 st X vecka 3, 60 st vecka 5. Ledtid X = 1 vecka, Y = 1 vecka. Lager Y = 50 st. Y beställs i fasta partier om 100 st. Gör MRP-beräkningen för Y.`,
      a: String.raw`Planerade orderstarter X: v2 = 40, v4 = 60. Bruttobehov Y: v2 = 120, v4 = 180. v2: 50 i lager, nettobehov 70 → ett parti om 100 med inleverans v2, start v1. Slutlager v2 = 30. v4: nettobehov 150 → två partier (200) med inleverans v4, start v3. Slutlager v4 = 50.` },
    { q: String.raw`En station har bearbetningstiden 9 minuter, c_a = c_e = 1 och tar emot ett jobb var 10:e minut. Uppskatta kötiden. Vad händer om bearbetningstiden ökar till 9,5 minuter?`,
      a: String.raw`u = 0,9 → kötid ≈ 1·(0,9/0,1)·9 = 81 min. u = 0,95 → kötid ≈ 1·19·9,5 ≈ 180 min. En ökning av bearbetningstiden med 5,6 % mer än fördubblar kötiden.` },
    { q: String.raw`En lina har fyra stationer med kapaciteterna 60, 45, 55 och 70 st per timme. Vad blir linans maximala takt? Var bör förbättringsarbetet sättas in, och vad händer om station 1 förbättras till 80 st per timme?`,
      a: String.raw`Maximal takt = 45 st/h (station 2 är flaskhalsen). Förbättringar ska riktas mot station 2: undvik stopp, avlasta, kör raster, lägg kvalitetskontroll före. Att förbättra station 1 ger inget högre genomflöde – bara mer PIA framför station 2 om man inte strypar frisläppningen.` }
  ],
  quiz: [
    { q: "Varför bör komponenter med beroende efterfrågan styras med MRP i stället för beställningspunkt?", alt: ["MRP är billigare", "Behovet kan beräknas från huvudplanen och är ojämnt", "Komponenter har inga ledtider", "Beställningspunkt fungerar inte i datorer"], r: 1, f: "Beroende efterfrågan är klumpig och känd i förväg, vilket MRP utnyttjar." },
    { q: "Littles lag säger att …", alt: ["PIA = TH × GLT", "TH = PIA × GLT", "GLT = PIA × TH", "PIA = TH / GLT"], r: 0, f: "Produkter i arbete = genomflöde × genomloppstid." },
    { q: "Vad händer med kötiden när utnyttjandegraden går från 80 % till 95 %?", alt: ["Den ökar med 15 %", "Den blir ungefär 5 gånger längre", "Den halveras", "Den är oförändrad"], r: 1, f: "u/(1−u) går från 4 till 19." },
    { q: "Vilket påstående stämmer enligt Theory of Constraints?", alt: ["Alla resurser ska ha 100 % beläggning", "En timme sparad i en icke-flaskhals ökar genomflödet", "Flaskhalsen bestämmer systemets genomflöde", "Lager framför flaskhalsen ska undvikas helt"], r: 2, f: "Systemets takt sätts av flaskhalsen; en buffert framför den skyddar dess utnyttjande." },
    { q: "Vilken av följande är INTE en av Ohnos sju slöserier?", alt: ["Överproduktion", "Väntan", "Planering", "Defekter"], r: 2, f: "De sju är överproduktion, väntan, transport, överarbete, lager, rörelser och defekter." },
    { q: "Hur påverkas antalet kanbankort om påfyllnadstiden halveras?", alt: ["Det fördubblas", "Det halveras ungefär", "Det är oförändrat", "Det blir noll"], r: 1, f: "N är proportionellt mot L." }
  ]
});
