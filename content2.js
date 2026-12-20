/* Kursinnehåll, modul 6–10, samt personer till startsidan. */
window.KURS = window.KURS || { moduler: [] };

KURS.moduler.push({
  id: "m6", nr: 6, titel: "Försörjningskedjans dynamik – bullwhip", tid: "ca 12 tim",
  ingress: "Varför små svängningar hos kunden blir stora svängningar hos leverantören.",
  mal: [
    "Beskriva bullwhip-effekten och mäta den som variansförstärkning.",
    "Förklara de fyra orsakerna enligt Lee, Padmanabhan och Whang.",
    "Förstå hur fördröjningar och återkoppling ger svängningar (systemdynamik).",
    "Analysera ölspelet och förklara varför människor underskattar pipelinen.",
    "Föreslå åtgärder som dämpar bullwhip-effekten."
  ],
  teori: String.raw`
<h2>Bullwhip-effekten</h2>
<p>Konsumenternas efterfrågan på blöjor är mycket jämn. Ändå såg Procter &amp; Gamble på 1990-talet stora svängningar i grossisternas order, och ännu större i de egna beställningarna till leverantörerna av råvaror. Fenomenet – att variationen i order förstärks för varje led uppströms – kallas <b>bullwhip-effekten</b> eller piskeffekten.</p>
<p>Förstärkningen mäts som kvoten mellan variansen i ett leds utgående order och variansen i den efterfrågan det möter:</p>
$$\text{Bullwhip} = \frac{\operatorname{Var}(\text{order})}{\operatorname{Var}(\text{efterfrågan})}$$
<p>En kvot större än 1 betyder förstärkning. Konsekvenserna är överkapacitet, omväxlande överlager och brist, dåligt kapacitetsutnyttjande och sämre service – i alla led.</p>

<h3>Forrester och systemdynamik</h3>
<p>Jay Forrester vid MIT visade redan 1958–1961 (<i>Industrial Dynamics</i>) att svängningarna inte kräver några yttre störningar. De uppstår ur kedjans <i>struktur</i>: fördröjningar i material- och informationsflöden kombinerat med beslutsregler som reagerar på lokala signaler. Det är samma mekanism som när duschen blir omväxlande för varm och för kall för att vattnet tar tid att nå munstycket.</p>

<h3>Ölspelet</h3>
<p>Ölspelet utvecklades vid MIT Sloan på 1960-talet. Fyra lag – detaljist, grossist, distributör och bryggeri – styr var sitt lager. Kundefterfrågan är 4 back per vecka och ökar en gång till 8, och ligger sedan stilla. Trots detta uppstår kraftiga svängningar, och bryggeriet ser ofta order på 30–40 back. John Sterman analyserade tusentals spel (1989) och fann en konsekvent förklaring: spelarna tar hänsyn till sitt lager men <b>underskattar det som redan är beställt och på väg</b> (supply line). De beställer igen och igen, och när allt anländer blir lagren enorma.</p>
<p>Stermans beslutsregel, som används i simuleringen, är</p>
$$O_t = \max\Bigl(0,\ \hat D_t + \alpha\bigl[(S^* - S_t) + \beta\,(SL^*_t - SL_t)\bigr]\Bigr)$$
<p>där \(\hat D_t\) är förväntad efterfrågan, \(S_t\) nettolager (lager minus restorder), \(S^*\) önskat lager, \(SL_t\) utestående order (supply line), \(SL^*_t = \hat D_t \cdot\) ledtid den önskade mängden i pipelinen, \(\alpha\) hur snabbt avvikelser korrigeras och \(\beta\) hur stor del av pipelinen som räknas in. \(\beta = 1\) är rationellt; spelare har typiskt \(\beta \approx 0{,}3\).</p>

<h3>Fyra orsaker (Lee, Padmanabhan och Whang, 1997)</h3>
<ol>
<li><b>Prognosuppdatering</b> – varje led prognostiserar på de order det får, inte på slutkundens efterfrågan, och lägger säkerhetsmarginaler ovanpå.</li>
<li><b>Orderbatchning</b> – order läggs i stora partier eller vid samma tidpunkt (till exempel månadsskifte) av transport- eller administrationsskäl.</li>
<li><b>Prisvariation</b> – kampanjer och rabatter får kunder att köpa i förväg, så att köpmönstret inte speglar konsumtionen.</li>
<li><b>Ransonering och bristspel</b> – när leverantören fördelar knapp kapacitet efter orderstorlek beställer kunderna mer än de behöver, och avbeställer sedan.</li>
</ol>
<p>Teoretiskt kan förstärkningen visas även med helt rationella aktörer. Om ett led använder ett glidande medelvärde över \(p\) perioder och har ledtiden \(L\) gäller en nedre gräns (Chen m.fl., 2000):</p>
$$\frac{\operatorname{Var}(q)}{\operatorname{Var}(D)} \geq 1 + \frac{2L}{p} + \frac{2L^2}{p^2}$$

<h3>Åtgärder</h3>
<ul>
<li><b>Dela information</b> – kassadata (POS) och lagersaldon delas uppströms, så att alla led prognostiserar på slutkundens efterfrågan.</li>
<li><b>Leverantörsstyrda lager (VMI)</b> och <b>CPFR</b> – gemensam planering, prognostisering och påfyllnad.</li>
<li><b>Korta ledtider</b> – både fysiska och informationsmässiga.</li>
<li><b>Mindre och jämnare order</b> – lägre ordersärkostnad, samlastning med andra artiklar.</li>
<li><b>Stabila priser</b> (Every Day Low Price) i stället för kampanjer.</li>
<li><b>Fördelning efter historik</b> vid brist, inte efter orderstorlek.</li>
<li><b>Ta hänsyn till pipelinen</b> i beställningsbesluten.</li>
</ul>
<div class="box tip"><h4>Koppling till System Dynamics</h4><p>Ölspelet är ett klassiskt exempel i systemdynamik. Har du gått kursen i System Dynamics känner du igen balanserande återkopplingar med fördröjning, som ger svängningar.</p></div>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – Nedre gräns för bullwhip</h4>
<p>En grossist prognostiserar med glidande medelvärde över \(p = 5\) veckor och har ledtiden \(L = 2\) veckor. Den lägsta möjliga förstärkningen blir \(1 + 4/5 + 8/25 = 2{,}12\). Order till leverantören varierar alltså minst dubbelt så mycket som efterfrågan.</p>
<p>Med \(p = 10\): \(1 + 0{,}4 + 0{,}08 = 1{,}48\). Med \(L = 1\) och \(p = 5\): \(1 + 0{,}4 + 0{,}08 = 1{,}48\). Kortare ledtid och mer utjämnade prognoser dämpar effekten.</p>
<p>Om varje led i en kedja med fyra led förstärker med 2,12 blir variansen hos det översta ledet ungefär \(2{,}12^4 \approx 20\) gånger större än hos slutkunden – om leden inte delar information.</p></div>
`,
  sim: "olspel",
  ovningar: [
    { q: String.raw`Veckoefterfrågan hos en detaljist har standardavvikelsen 20 st. Detaljistens order till grossisten har standardavvikelsen 36 st. Beräkna bullwhip-kvoten.`,
      a: String.raw`Kvot = 36²/20² = 1 296/400 = 3,24.` },
    { q: String.raw`Använd simuleringen. Kör standardinställningen (α = 0,3, β = 0,3) och notera bryggeriets maxorder. Sätt sedan β = 1. Vad händer, och varför?`,
      a: String.raw`Med β = 1 räknas hela pipelinen in. Leden slutar beställa samma behov flera gånger, svängningarna dämpas kraftigt och bryggeriets maxorder blir mycket lägre. Det visar Stermans slutsats: problemet är inte efterfrågan utan att utestående order ignoreras.` },
    { q: String.raw`En tillverkare av livsmedel har kraftiga svängningar i order från dagligvarukedjorna. Ge fyra konkreta åtgärder och koppla var och en till en av de fyra orsakerna.`,
      a: String.raw`(1) Dela kassadata eller införa VMI → prognosuppdatering. (2) Mindre, tätare leveranser med samlastade bilar → orderbatchning. (3) Ersätta kampanjer med stabila priser → prisvariation. (4) Fördela knappa varor efter historisk försäljning → ransonering och bristspel.` }
  ],
  quiz: [
    { q: "Vad mäter bullwhip-kvoten?", alt: ["Medelordern dividerat med medelefterfrågan", "Variansen i utgående order dividerat med variansen i efterfrågan", "Antal led i kedjan", "Ledtiden gånger efterfrågan"], r: 1, f: "Det är en variansförstärkning." },
    { q: "Vad fann Sterman var huvudorsaken till svängningarna i ölspelet?", alt: ["Slumpmässig efterfrågan", "Att spelarna underskattade utestående order i pipelinen", "Att bryggeriet hade för liten kapacitet", "Att spelarna fuskade"], r: 1, f: "Spelarna beställer om samma behov eftersom de inte räknar in det som redan är på väg." },
    { q: "Vilken av följande är en orsak till bullwhip enligt Lee m.fl.?", alt: ["Orderbatchning", "Kort ledtid", "Stabila priser", "Informationsdelning"], r: 0, f: "Batchning gör orderflödet klumpigare än efterfrågan." },
    { q: "Hur påverkar en kortare ledtid bullwhip-effekten?", alt: ["Den ökar", "Den minskar", "Ingen påverkan", "Den försvinner helt alltid"], r: 1, f: "Ledtiden ingår i förstärkningen; kortare ledtid ger mindre förstärkning." },
    { q: "Vad är VMI?", alt: ["Ett transportslag", "Leverantörsstyrda lager där leverantören ansvarar för kundens påfyllnad", "En prognosmetod", "Ett kvalitetssystem"], r: 1, f: "Vendor Managed Inventory flyttar påfyllnadsbeslutet till leverantören, som får se kundens lager och försäljning." },
    { q: "Kan bullwhip uppstå även om alla aktörer är rationella?", alt: ["Nej, den beror bara på irrationalitet", "Ja, till exempel genom prognosuppdatering och ledtider", "Bara vid prisvariation", "Bara om efterfrågan är konstant"], r: 1, f: "Chen m.fl. visade en nedre gräns som gäller även för rationella aktörer som prognostiserar." }
  ]
});

KURS.moduler.push({
  id: "m7", nr: 7, titel: "Transport och distribution", tid: "ca 14 tim",
  ingress: "Transportslag, distributionsnät, lokalisering och ruttplanering.",
  mal: [
    "Jämföra transportslagens egenskaper och kostnadsstrukturer.",
    "Beskriva distributionsstrukturer: direktleverans, central- och regionallager, cross-docking.",
    "Lokalisera en anläggning med tyngdpunktsmetoden och förklara dess begränsningar.",
    "Lösa enkla ruttplaneringsproblem med närmaste granne, 2-opt och Clarke–Wrights besparingsmetod.",
    "Förklara containerns och standardiseringens betydelse för global handel."
  ],
  teori: String.raw`
<h2>Transportslagen</h2>
<table class="stack"><thead><tr><th>Transportslag</th><th>Styrkor</th><th>Svagheter</th><th>Typiskt gods</th></tr></thead><tbody>
<tr><td>Väg</td><td>Flexibel, dörr till dörr, snabb på korta avstånd</td><td>Högre kostnad och utsläpp per tonkm, trängsel</td><td>Styckegods, dagligvaror, distribution</td></tr>
<tr><td>Järnväg</td><td>Låg kostnad och låga utsläpp per tonkm, stora volymer</td><td>Kräver spår och omlastning, mindre flexibel</td><td>Malm, skog, stål, kombitrafik</td></tr>
<tr><td>Sjö</td><td>Lägst kostnad per tonkm, enorma volymer</td><td>Långsam, hamnberoende</td><td>Containrar, bulk, olja</td></tr>
<tr><td>Flyg</td><td>Snabbast på långa avstånd</td><td>Dyrast, höga utsläpp, begränsad volym</td><td>Högvärdigt, brådskande, färskvaror</td></tr>
<tr><td>Rör</td><td>Mycket låg rörlig kostnad, kontinuerlig</td><td>Hög investering, bara vissa produkter</td><td>Olja, gas, vatten</td></tr></tbody></table>
<p><b>Intermodala transporter</b> kombinerar transportslag med samma lastbärare – container, växelflak eller trailer – så att godset inte behöver lastas om.</p>

<h3>Containern</h3>
<p>Malcom McLean lät 1956 fartyget <i>Ideal X</i> lasta 58 trailerlådor i Newark. Innan dess lastades fartyg för hand, styck för styck. Standardiseringen av containern (ISO, 20 och 40 fot, mätt i TEU – tjugofotsekvivalenter) sänkte hanteringskostnaden dramatiskt, kortade liggtiden i hamn från dagar till timmar och gjorde global produktion möjlig.</p>

<h3>Transportkostnadens struktur</h3>
<p>Transportkostnaden har en fast del per sändning (lastning, administration) och en rörlig del som beror på avstånd och tid. Kostnaden per ton sjunker med avstånd (taper) och med sändningsstorlek. Därför lönar det sig att <b>konsolidera</b>: samla små sändningar till fulla lastbärare, genom samlastning, milk runs eller terminaler. Viktiga nyckeltal är fyllnadsgrad, kostnad per tonkm och andel tomkörning.</p>

<h3>Distributionsstrukturer</h3>
<ul>
<li><b>Direktleverans</b> från fabrik till kund – inga mellanlager, men små sändningar.</li>
<li><b>Centrallager</b> – riskutjämning och låg lagernivå (se modul 9), men längre avstånd till kund.</li>
<li><b>Regionallager</b> – närhet och korta leveranstider, men mer lager.</li>
<li><b>Cross-docking</b> – gods sorteras om direkt från inkommande till utgående fordon utan att lagras.</li>
<li><b>Milk run</b> – ett fordon hämtar eller lämnar hos flera aktörer på en fast slinga.</li>
</ul>

<h3>Lokalisering: tyngdpunktsmetoden</h3>
<p>Med kunder i punkterna \((x_i, y_i)\) och volymer \(w_i\) är den volymvägda tyngdpunkten</p>
$$\bar x = \frac{\sum w_i x_i}{\sum w_i}, \qquad \bar y = \frac{\sum w_i y_i}{\sum w_i}.$$
<p>Tyngdpunkten minimerar summan av volym gånger <i>kvadrerat</i> avstånd, inte transportarbetet. Den punkt som minimerar \(\sum w_i d_i\) (Webers problem) hittas iterativt med <b>Weiszfelds algoritm</b>:</p>
$$x^{(k+1)} = \frac{\sum w_i x_i / d_i}{\sum w_i / d_i}, \qquad y^{(k+1)} = \frac{\sum w_i y_i / d_i}{\sum w_i / d_i}$$
<p>där \(d_i\) är avståndet från nuvarande punkt till kund \(i\). I praktiken begränsas valet av vägnät, mark, arbetskraft och befintliga anläggningar.</p>

<h3>Ruttplanering</h3>
<p>Att hitta den kortaste slingan genom alla kunder är <b>handelsresandeproblemet</b> (TSP). Med fordon som har begränsad kapacitet blir det <b>fordonsruttproblemet</b> (VRP). Båda är NP-svåra, så i praktiken används heuristiker:</p>
<ul>
<li><b>Närmaste granne</b> – åk alltid till närmaste obesökta kund. Snabbt, oftast 15–25 % från optimum.</li>
<li><b>2-opt</b> – byt ut två kanter i rutten mot två andra om det blir kortare, upprepa tills ingen förbättring finns. Tar bort korsande kanter.</li>
<li><b>Clarke–Wrights besparingsmetod</b> – utgå från att varje kund får en egen tur från depån. Besparingen av att slå ihop kund \(i\) och \(j\) i samma tur är</li>
</ul>
$$s_{ij} = d_{0i} + d_{0j} - d_{ij}.$$
<p>Slå ihop turer i fallande besparingsordning så länge fordonets kapacitet räcker.</p>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – Tyngdpunkt</h4>
<p>Tre kunder: A i (2, 8) med 400 ton, B i (6, 2) med 300 ton och C i (9, 7) med 300 ton.</p>
<p>\(\bar x = (400\cdot 2 + 300\cdot 6 + 300\cdot 9)/1000 = 5{,}3\) och \(\bar y = (400 \cdot 8 + 300 \cdot 2 + 300 \cdot 7)/1000 = 5{,}9\).</p></div>
<div class="box ex"><h4>Räkneexempel – Besparing</h4>
<p>Depån ligger 10 km från kund 1 och 12 km från kund 2. Avståndet mellan kunderna är 5 km. Två separata turer: \(2 \cdot 10 + 2 \cdot 12 = 44\) km. En gemensam tur: \(10 + 5 + 12 = 27\) km. Besparingen \(s_{12} = 10 + 12 - 5 = 17\) km.</p></div>
`,
  sim: "karta",
  ovningar: [
    { q: String.raw`Fyra butiker ligger i (1, 1), (5, 1), (5, 5) och (1, 5) med veckovolymerna 10, 20, 30 och 40 ton. Beräkna tyngdpunkten.`,
      a: String.raw`Σw = 100. x̄ = (10·1 + 20·5 + 30·5 + 40·1)/100 = 300/100 = 3,0. ȳ = (10·1 + 20·1 + 30·5 + 40·5)/100 = 380/100 = 3,8.` },
    { q: String.raw`Från depån är avstånden till kunderna 1, 2 och 3: 8, 10 och 6 km. Mellan kunderna: d₁₂ = 4, d₁₃ = 9, d₂₃ = 11. Beräkna besparingarna och föreslå en rutt om ett fordon kan ta alla tre.`,
      a: String.raw`s₁₂ = 8 + 10 − 4 = 14, s₁₃ = 8 + 6 − 9 = 5, s₂₃ = 10 + 6 − 11 = 5. Störst först: slå ihop 1–2. Sedan läggs 3 till i en ände: 1–3 (s = 5) eller 2–3 (s = 5). Rutt 0–3–1–2–0 = 6 + 9 + 4 + 10 = 29 km (alternativt 0–1–2–3–0 = 8 + 4 + 11 + 6 = 29 km). Jämfört med tre separata turer (48 km) sparas 19 km.` },
    { q: String.raw`Varför kan ett företag välja järnväg för en sträcka trots att lastbil är snabbare och mer flexibel? Ge minst tre skäl.`,
      a: String.raw`Lägre kostnad per tonkm för stora volymer, betydligt lägre koldioxidutsläpp (särskilt med el från förnybara källor), mindre känsligt för förarbrist och trängsel, samt kundkrav på hållbara transporter. Nackdelen är omlastning och längre total ledtid, vilket kräver mer transitlager.` }
  ],
  quiz: [
    { q: "Vilket transportslag har normalt lägst kostnad per tonkm för långväga transporter?", alt: ["Flyg", "Väg", "Sjö", "Lastcykel"], r: 2, f: "Sjöfart har enorma skalfördelar." },
    { q: "Vad är cross-docking?", alt: ["Lagring i höglager", "Omlastning direkt från inkommande till utgående fordon utan lagring", "Transport över gränser", "Tullhantering"], r: 1, f: "Godset passerar terminalen utan att lagras." },
    { q: "Vad minimerar tyngdpunktsmetoden egentligen?", alt: ["Summan av volym × avstånd", "Summan av volym × kvadrerat avstånd", "Det maximala avståndet", "Antalet kunder"], r: 1, f: "Den minimerar summan av viktade kvadrerade avstånd; Weiszfeld behövs för transportarbete." },
    { q: "Besparingen s₁₂ i Clarke–Wrights metod är …", alt: ["d₁₂", "d₀₁ + d₀₂ + d₁₂", "d₀₁ + d₀₂ − d₁₂", "d₀₁ − d₀₂"], r: 2, f: "Två separata turer ersätts av en, och kanterna tillbaka till depån sparas." },
    { q: "Vad gör 2-opt?", alt: ["Bygger en rutt från början", "Byter två kanter i rutten om det ger kortare total sträcka", "Väljer två fordon", "Halverar avstånden"], r: 1, f: "2-opt är en förbättringsheuristik som bland annat tar bort korsningar." },
    { q: "Vad är en TEU?", alt: ["En lastbil", "En tjugofotscontainer som måttenhet", "En tullavgift", "En järnvägsvagn"], r: 1, f: "Twenty-foot Equivalent Unit; en 40-fotscontainer är 2 TEU." }
  ]
});

KURS.moduler.push({
  id: "m8", nr: 8, titel: "Inköp och leverantörssamverkan", tid: "ca 10 tim",
  ingress: "Rätt leverantör, rätt relation och den verkliga kostnaden.",
  mal: [
    "Beskriva inköpsprocessen från behov till uppföljning.",
    "Klassificera köp med Kraljics matris och välja strategi per kategori.",
    "Beräkna totalkostnad (TCO) för leverantörsalternativ.",
    "Analysera beslut om att tillverka själv eller köpa (make-or-buy) och om var man ska köpa.",
    "Förklara hur Incoterms fördelar kostnader och risker mellan köpare och säljare."
  ],
  teori: String.raw`
<h2>Inköpets betydelse</h2>
<p>I tillverkande företag utgör köpta varor och tjänster ofta 50–70 % av omsättningen. En procents lägre inköpskostnad påverkar därför resultatet mer än flera procents ökad försäljning. Men inköp handlar också om kvalitet, leveranssäkerhet, innovation och risk.</p>

<h3>Inköpsprocessen</h3>
<ol><li>Behovsidentifiering och specifikation</li><li>Leverantörsundersökning och förfrågan</li><li>Utvärdering och val av leverantör</li><li>Förhandling och avtal</li><li>Avrop och leverans</li><li>Uppföljning och leverantörsutveckling</li></ol>

<h3>Kraljics matris</h3>
<p>Peter Kraljic (1983) föreslog att köp klassificeras efter två dimensioner: <b>påverkan på resultatet</b> (volym, andel av kostnad, betydelse för produktens kvalitet) och <b>försörjningsrisk</b> (antal leverantörer, substituerbarhet, marknadens struktur).</p>
<table class="stack"><thead><tr><th>Kategori</th><th>Resultatpåverkan</th><th>Försörjningsrisk</th><th>Strategi</th></tr></thead><tbody>
<tr><td>Strategiska</td><td>Hög</td><td>Hög</td><td>Partnerskap, långa avtal, gemensam utveckling</td></tr>
<tr><td>Hävstång</td><td>Hög</td><td>Låg</td><td>Konkurrensutsätt, förhandla, utnyttja köpkraft</td></tr>
<tr><td>Flaskhals</td><td>Låg</td><td>Hög</td><td>Säkra tillgång: buffertlager, alternativa leverantörer, omkonstruktion</td></tr>
<tr><td>Rutinköp</td><td>Låg</td><td>Låg</td><td>Effektivisera: ramavtal, e-handel, få leverantörer</td></tr></tbody></table>

<h3>Totalkostnad (TCO)</h3>
<p>Det lägsta priset är sällan den lägsta kostnaden. <b>Total Cost of Ownership</b> omfattar alla kostnader som ett leverantörsval ger upphov till:</p>
$$\text{TCO per st} = \text{pris} + \text{frakt} + \text{tull} + \text{kapitalkostnad i transit och säkerhetslager} + \text{kvalitetskostnad} + \text{administration}$$
<p>Lång ledtid ger både transitlager \(D \cdot L\) och större säkerhetslager. Kvalitetsbrister ger kostnader för kontroll, kassation, omarbete och reklamationer.</p>

<h3>Make-or-buy, offshoring och nearshoring</h3>
<p>Att köpa i stället för att tillverka själv frigör kapital och ger tillgång till leverantörens skalfördelar och specialisering. Att behålla tillverkningen skyddar kärnkompetens och ger kontroll. Under 2000-talet flyttade mycket produktion till lågkostnadsländer (<i>offshoring</i>). Pandemin, fartygsstoppet i Suezkanalen 2021 och geopolitiska spänningar har lett till att många företag omvärderar och flyttar närmare (<i>nearshoring</i>) eller sprider risken på fler leverantörer. Rätt beslut kräver en TCO-analys som också prissätter risk.</p>

<h3>Leverantörsrelationer</h3>
<p>Relationer sträcker sig från armlängdsavstånd – många leverantörer, korta avtal, fokus på pris – till partnerskap med få leverantörer, informationsdelning och gemensam utveckling. Exempel på samverkan är <b>VMI</b>, <b>konsignationslager</b> (leverantören äger lagret hos kunden tills det förbrukas) och leverantörsutveckling. Leverantörsbedömning görs ofta med viktade kriterier: pris, kvalitet, leveransprecision, flexibilitet, finansiell stabilitet och hållbarhet.</p>

<h3>Incoterms</h3>
<p>Incoterms är internationella leveransvillkor från Internationella handelskammaren (ICC). De anger var kostnaden och risken går över från säljare till köpare – inte när äganderätten går över. Gällande version är Incoterms 2020. Några vanliga:</p>
<ul>
<li><b>EXW</b> (Ex Works) – köparen hämtar hos säljaren och står för allt.</li>
<li><b>FCA</b> (Free Carrier) – säljaren lämnar till köparens transportör på angiven plats.</li>
<li><b>FOB</b> (Free On Board) – risken går över när godset är ombord på fartyget (endast sjötransport).</li>
<li><b>CIF</b> (Cost, Insurance and Freight) – säljaren betalar frakt och försäkring till destinationshamnen, men risken går över redan vid ombordläggning.</li>
<li><b>DAP</b> (Delivered at Place) – säljaren levererar till angiven plats, oförtullat.</li>
<li><b>DDP</b> (Delivered Duty Paid) – säljaren står för allt, inklusive tull.</li>
</ul>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – TCO för två leverantörer</h4>
<p>Årsbehov 10 000 st, lagerhållningsränta 20 %, kostnad per kvalitetsfel 100 kr.</p>
<table class="stack"><thead><tr><th>Kostnad per st (kr)</th><th class="r">A (Sverige)</th><th class="r">B (Asien)</th></tr></thead><tbody>
<tr><td>Pris</td><td class="r">100,00</td><td class="r">78,00</td></tr>
<tr><td>Frakt</td><td class="r">3,00</td><td class="r">9,00</td></tr>
<tr><td>Tull 4 % på pris + frakt</td><td class="r">–</td><td class="r">3,48</td></tr>
<tr><td>Transitlager (1 resp. 8 veckor)</td><td class="r">0,40</td><td class="r">2,78</td></tr>
<tr><td>Extra säkerhetslager (600 st)</td><td class="r">–</td><td class="r">1,09</td></tr>
<tr><td>Kvalitet (0,5 % resp. 3 % fel)</td><td class="r">0,50</td><td class="r">3,00</td></tr>
<tr><td>Administration och resor</td><td class="r">–</td><td class="r">1,50</td></tr>
<tr><td><b>TCO</b></td><td class="r"><b>103,90</b></td><td class="r"><b>98,85</b></td></tr></tbody></table>
<p>Transitlagret för B: \(10\,000 \cdot 8/52 \approx 1\,538\) st à 90,48 kr gånger 20 % ≈ 27 800 kr per år, alltså 2,78 kr per st. B är fortfarande billigast, men skillnaden är cirka 5 % i stället för de 22 % som prislappen antyder – och då är risken för längre störningar inte prissatt.</p></div>
`,
  sim: "tco",
  ovningar: [
    { q: String.raw`Placera följande köp i Kraljics matris och motivera: (a) kontorsmaterial, (b) en specialkrets från en enda leverantör som används i alla produkter, (c) stålplåt som utgör 30 % av materialkostnaden och finns hos många leverantörer, (d) en billig men unik packning som bara en leverantör tillverkar.`,
      a: String.raw`(a) Rutinköp – låg påverkan, låg risk. (b) Strategiskt – hög påverkan, hög risk. (c) Hävstång – hög påverkan, låg risk. (d) Flaskhals – låg påverkan, hög risk.` },
    { q: String.raw`I simuleringen: hur stor måste kvalitetsfelandelen hos leverantör B bli för att A och B ska kosta lika mycket, med övriga standardvärden?`,
      a: String.raw`Skillnaden i TCO är cirka 5,05 kr per st. Varje procentenhet fel kostar 1 kr per st (100 kr per fel). Felandelen behöver alltså öka med cirka 5 procentenheter, från 3 % till ungefär 8 %. Kontrollera i simuleringen.` },
    { q: String.raw`Ett svenskt företag köper maskiner från Tyskland på villkoret DAP Göteborg. Vem betalar frakten och vem bär risken under transporten? Vem förtullar?`,
      a: String.raw`Säljaren betalar frakten och bär risken fram till att godset är tillgängligt för lossning i Göteborg. Köparen förtullar vid import, men inom EU:s inre marknad sker ingen förtullning.` }
  ],
  quiz: [
    { q: "Vilken kategori i Kraljics matris har låg resultatpåverkan men hög försörjningsrisk?", alt: ["Strategiska", "Hävstång", "Flaskhals", "Rutinköp"], r: 2, f: "Flaskhalsartiklar kostar lite men kan stoppa produktionen." },
    { q: "Varför ökar lång ledtid TCO?", alt: ["Priset blir alltid högre", "Det ger större transitlager och säkerhetslager som binder kapital", "Tullen beror på ledtiden", "Det gör den inte"], r: 1, f: "Transitlager = efterfrågan × ledtid, och osäkerheten växer med ledtiden." },
    { q: "Vad reglerar Incoterms?", alt: ["Äganderätt och betalning", "Fördelning av kostnader och risker vid leverans", "Produktkvalitet", "Valutakurser"], r: 1, f: "Incoterms handlar om kostnads- och riskövergång, inte äganderätt." },
    { q: "Under CIF går risken över till köparen …", alt: ["i destinationshamnen", "när godset är ombord på fartyget i avsändarhamnen", "när köparen betalar", "vid förtullning"], r: 1, f: "Säljaren betalar frakt och försäkring, men risken går över tidigt – en vanlig fälla." },
    { q: "Vilken strategi passar hävstångsprodukter?", alt: ["Långsiktigt partnerskap", "Konkurrensutsättning och förhandling", "Stort buffertlager", "Ingen styrning alls"], r: 1, f: "Många leverantörer och stor volym ger köparen förhandlingsstyrka." },
    { q: "Vad är ett konsignationslager?", alt: ["Ett lager som ägs av staten", "Ett lager hos kunden som leverantören äger tills varorna förbrukas", "Ett tullager", "Ett lager för returer"], r: 1, f: "Kunden betalar vid förbrukning, vilket flyttar kapitalbindningen till leverantören." }
  ]
});

KURS.moduler.push({
  id: "m9", nr: 9, titel: "Supply chain-strategi och design", tid: "ca 12 tim",
  ingress: "Rätt kedja för rätt produkt – effektiv, responsiv eller både och.",
  mal: [
    "Matcha produkttyp och försörjningskedja enligt Fisher.",
    "Förklara kundorderpunkten och välja mellan MTS, ATO, MTO och ETO.",
    "Beräkna effekten av riskutjämning (risk pooling) och förklara senareläggning (postponement).",
    "Beskriva SCOR-modellen som ramverk för processer och nyckeltal.",
    "Analysera risker och resiliens i försörjningskedjor."
  ],
  teori: String.raw`
<h2>Strategisk passform</h2>
<p>Marshall Fisher ställde 1997 frågan <i>What is the right supply chain for your product?</i> Hans svar: produkter skiljer sig i efterfrågans förutsägbarhet, och kedjan ska utformas därefter.</p>
<table class="stack"><thead><tr><th></th><th>Funktionella produkter</th><th>Innovativa produkter</th></tr></thead><tbody>
<tr><td>Exempel</td><td>Mjölk, blöjor, standardskruv</td><td>Mode, ny elektronik</td></tr>
<tr><td>Efterfrågan</td><td>Förutsägbar</td><td>Osäker</td></tr>
<tr><td>Livscykel</td><td>Lång</td><td>Kort (månader)</td></tr>
<tr><td>Marginal</td><td>Låg</td><td>Hög</td></tr>
<tr><td>Prognosfel</td><td>Litet (ca 10 %)</td><td>Stort (40–100 %)</td></tr>
<tr><td>Passande kedja</td><td><b>Fysiskt effektiv</b>: låg kostnad, högt utnyttjande, hög lageromsättning</td><td><b>Marknadsresponsiv</b>: kort ledtid, buffertkapacitet, flexibilitet</td></tr></tbody></table>
<p>Felet många gör är att driva innovativa produkter genom en kostnadseffektiv kedja. Då blir resultatet både brist på det som säljer och reor på det som inte säljer.</p>

<h3>Lean, agil och leagil</h3>
<p>Martin Christopher och andra beskriver motsvarande skillnad som <b>lean</b> (eliminera slöseri, jämn efterfrågan) och <b>agil</b> (snabb anpassning till oförutsägbar efterfrågan). En <b>leagil</b> kedja kombinerar dem: lean uppströms om kundorderpunkten, agil nedströms.</p>

<h3>Kundorderpunkten</h3>
<p>Kundorderpunkten (customer order decoupling point, CODP) är var i flödet en produkt knyts till en specifik kundorder. Före punkten styrs flödet av prognoser, efter av order.</p>
<ul><li><b>MTS</b> – tillverka mot lager (dagligvaror)</li><li><b>ATO</b> – montera mot order (datorer, lastbilar)</li><li><b>MTO</b> – tillverka mot order (möbler, specialmaskiner)</li><li><b>ETO</b> – konstruera mot order (fartyg, anläggningar)</li></ul>
<p>Valet avgörs av kvoten mellan kundens accepterade leveranstid och produktens ledtid, samt av variantrikedomen.</p>

<h3>Riskutjämning (risk pooling)</h3>
<p>Om \(n\) marknader var och en har efterfrågan med standardavvikelsen \(\sigma\) och korrelationen \(\rho\) emellan, blir standardavvikelsen för den sammanlagda efterfrågan</p>
$$\sigma_{\text{tot}} = \sigma\sqrt{n + n(n-1)\rho}.$$
<p>Vid oberoende (\(\rho = 0\)) blir \(\sigma_{\text{tot}} = \sigma\sqrt n\), så ett centrallager behöver bara \(1/\sqrt n\) av det sammanlagda säkerhetslagret i \(n\) decentrala lager. Vid fullständig korrelation (\(\rho = 1\)) försvinner fördelen. Samma princip ligger bakom komponentgemensamhet och flexibel kapacitet.</p>

<h3>Senareläggning (postponement)</h3>
<p>Genom att skjuta upp differentieringen – färgning, märkning, språkanpassning, slutmontering – så långt nedströms som möjligt kan man prognostisera generiska produkter, där riskutjämningen verkar. Klassiska exempel är Benettons tröjor som stickades ofärgade och färgades efter säsongens efterfrågan, och HP:s skrivare som anpassades med strömförsörjning och manualer i regionala distributionscentraler.</p>

<h3>SCOR-modellen</h3>
<p>SCOR (Supply Chain Operations Reference) är ett standardramverk för att beskriva, mäta och jämföra försörjningskedjor. Den klassiska versionen bygger på processerna <b>Plan, Source, Make, Deliver, Return</b> och <b>Enable</b>, och på nyckeltal i fem dimensioner: tillförlitlighet, responsivitet, flexibilitet, kostnad och kapitaleffektivitet. Ett välkänt nyckeltal är <b>cash-to-cash-cykeln</b> = lagerdagar + kunddagar − leverantörsdagar. Branschorganisationen ASCM har senare reviderat modellen till SCOR Digital Standard med processerna Orchestrate, Plan, Order, Source, Transform, Fulfill och Return.</p>

<h3>Risk och resiliens</h3>
<p>Försörjningsrisker kan vara operativa (kvalitetsfel, maskinhaveri), leverantörsrelaterade (konkurs, kapacitetsbrist), logistiska (hamnstopp), naturrelaterade (jordbävning, översvämning) eller geopolitiska (sanktioner, konflikter). Störningar sprider sig i nätverket (<i>ripple effect</i>). Resiliens byggs med:</p>
<ul><li>Synlighet i flera led – vem är leverantörens leverantör?</li><li>Redundans – dubbla leverantörer, strategiska buffertlager, reservkapacitet.</li><li>Flexibilitet – standardiserade komponenter, flexibla fabriker, alternativa transportvägar.</li><li>Samverkan och beredskapsplaner.</li></ul>
<p>Avvägningen mellan effektivitet och resiliens är en av de viktigaste strategiska frågorna: varje buffert kostar pengar i normalläget, men kan vara avgörande vid en störning.</p>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – Riskutjämning</h4>
<p>Ett företag har fyra regionlager. Veckoefterfrågan i varje region har \(\sigma = 50\) st, oberoende. Ledtiden är 1 vecka och målet är SERV1 = 95 % (\(z = 1{,}645\)).</p>
<p>Decentralt: \(4 \cdot 1{,}645 \cdot 50 \approx 329\) st. Centralt: \(\sigma_{\text{tot}} = 50\sqrt4 = 100\), säkerhetslager \(1{,}645 \cdot 100 \approx 165\) st. Centraliseringen halverar säkerhetslagret.</p>
<p>Om efterfrågan är korrelerad med \(\rho = 0{,}5\): \(\sigma_{\text{tot}} = 50\sqrt{4 + 12 \cdot 0{,}5} = 50\sqrt{10} \approx 158\) och säkerhetslagret blir cirka 260 st – vinsten krymper från 50 % till cirka 21 %.</p></div>
<div class="box ex"><h4>Räkneexempel – Cash-to-cash</h4>
<p>Lagerdagar 60, kundkredit 45 dagar, leverantörskredit 30 dagar: cash-to-cash = 60 + 45 − 30 = 75 dagar. Med en dags kostnad på 1 MSEK binds 75 MSEK i rörelsekapital.</p></div>
`,
  sim: "pool",
  ovningar: [
    { q: String.raw`Klassificera och föreslå kedjetyp: (a) toalettpapper, (b) en ny smartklocka med livscykel på nio månader, (c) reservdelar till industrimaskiner med lång livslängd men oregelbunden efterfrågan.`,
      a: String.raw`(a) Funktionell → effektiv kedja, fokus på kostnad och fulla transporter. (b) Innovativ → responsiv kedja, korta ledtider, flexibel kapacitet, senareläggning. (c) Funktionell produkt men oförutsägbar efterfrågan per artikel → centraliserat lager med riskutjämning och snabba transporter, inte effektiv massproduktion.` },
    { q: String.raw`Nio regionlager har var och ett σ = 30 per vecka, oberoende. Hur mycket minskar säkerhetslagret procentuellt om de ersätts av ett centrallager?`,
      a: String.raw`Decentralt ∝ 9·30 = 270. Centralt ∝ 30·√9 = 90. Minskningen är (270 − 90)/270 ≈ 67 %.` },
    { q: String.raw`En tillverkare av elcyklar säljer i 12 länder med olika laddare och språk på displayen. Föreslå en strategi med senareläggning och kundorderpunkt.`,
      a: String.raw`Tillverka en generisk cykel mot prognos (MTS uppströms) i ett centralt flöde. Lägg kundorderpunkten i regionala centraler där laddare, manual och mjukvaruspråk läggs till (ATO). Prognosen görs på den generiska cykeln, där riskutjämningen över 12 länder sänker säkerhetslagret.` }
  ],
  quiz: [
    { q: "Vilken kedja passar en innovativ produkt enligt Fisher?", alt: ["Fysiskt effektiv", "Marknadsresponsiv", "Ingen kedja", "Den billigaste"], r: 1, f: "Osäker efterfrågan och hög marginal motiverar snabbhet och flexibilitet." },
    { q: "Hur stor del av det sammanlagda säkerhetslagret behövs vid centralisering av 4 oberoende lager?", alt: ["25 %", "50 %", "75 %", "100 %"], r: 1, f: "1/√4 = 0,5." },
    { q: "Vad händer med fördelen av riskutjämning när efterfrågan är fullständigt korrelerad?", alt: ["Den blir större", "Den försvinner", "Den halveras", "Den påverkas inte"], r: 1, f: "Med ρ = 1 blir σ_tot = nσ, alltså samma som decentralt." },
    { q: "Vad innebär ATO?", alt: ["Tillverka mot lager", "Montera mot order", "Konstruera mot order", "Automatisk transportoptimering"], r: 1, f: "Assemble to order: komponenter i lager, slutmontering efter kundorder." },
    { q: "Vad är syftet med senareläggning (postponement)?", alt: ["Att leverera senare till kund", "Att skjuta upp produktdifferentiering så att prognosen kan göras på generiska produkter", "Att betala leverantörer senare", "Att minska antalet produkter"], r: 1, f: "Senareläggning utnyttjar riskutjämning mellan varianter." },
    { q: "Hur beräknas cash-to-cash-cykeln?", alt: ["Lagerdagar + kunddagar − leverantörsdagar", "Lagerdagar − kunddagar", "Omsättning / lager", "Kunddagar + leverantörsdagar"], r: 0, f: "Den mäter hur länge pengarna är bundna från betalning till leverantör till betalning från kund." }
  ]
});

KURS.moduler.push({
  id: "m10", nr: 10, titel: "Hållbar och digital supply chain", tid: "ca 10 tim",
  ingress: "Utsläpp, cirkularitet och digitala verktyg – logistikens nya agenda.",
  mal: [
    "Beräkna transportutsläpp med tonkm och emissionsfaktorer.",
    "Förklara scope 1, 2 och 3 enligt GHG-protokollet och varför scope 3 domineras av försörjningskedjan.",
    "Beskriva åtgärder för minskad klimatpåverkan i logistik och deras avvägningar.",
    "Redogöra för returlogistik och cirkulära affärsmodeller.",
    "Beskriva informationssystem och digital teknik i försörjningskedjor och deras möjligheter och begränsningar."
  ],
  teori: String.raw`
<h2>Hållbarhet i tre dimensioner</h2>
<p>Hållbar supply chain management omfattar ekonomisk, miljömässig och social hållbarhet – ibland kallat <i>triple bottom line</i>. Socialt handlar det om arbetsvillkor, mänskliga rättigheter och säkerhet hos leverantörer i flera led. Miljömässigt handlar det om utsläpp, resursanvändning, avfall och biologisk mångfald.</p>

<h3>Växthusgaser och GHG-protokollet</h3>
<ul><li><b>Scope 1</b> – direkta utsläpp från egna källor, till exempel egna lastbilar.</li>
<li><b>Scope 2</b> – indirekta utsläpp från inköpt el och värme.</li>
<li><b>Scope 3</b> – övriga indirekta utsläpp i värdekedjan: inköpta varor, köpta transporter, användning och slutbehandling av sålda produkter.</li></ul>
<p>För de flesta företag står scope 3 för den största delen av utsläppen, ofta mer än tre fjärdedelar. Det gör försörjningskedjan till den viktigaste arenan för klimatarbete – och kräver data från leverantörer och transportörer.</p>
<p>EU har på senare år infört regler om hållbarhetsrapportering och om tillbörlig aktsamhet i värdekedjan (bland annat CSRD och CSDDD). Reglernas omfattning och tidplaner har ändrats flera gånger, så kontrollera aktuell status innan du bygger på dem.</p>

<h3>Transportutsläpp</h3>
<p>En enkel modell är</p>
$$E = m \cdot d \cdot e_f$$
<p>där \(m\) är godsets vikt i ton, \(d\) sträckan i km och \(e_f\) en emissionsfaktor i gram CO₂-ekvivalenter per tonkm. Faktorerna varierar kraftigt med fordon, fyllnadsgrad, bränsle och elmix. Ungefärliga storleksordningar:</p>
<table class="stack"><thead><tr><th>Transportslag</th><th class="r">g CO₂e per tonkm (ungefär)</th></tr></thead><tbody>
<tr><td>Tung lastbil, diesel, god fyllnadsgrad</td><td class="r">50–100</td></tr>
<tr><td>Eldrivet godståg</td><td class="r">5–30 (beror på elmix)</td></tr>
<tr><td>Containerfartyg</td><td class="r">5–20</td></tr>
<tr><td>Flygfrakt</td><td class="r">500–1 000</td></tr></tbody></table>
<p class="note">Värdena är typvärden för undervisning. För verkliga beräkningar används uppdaterade databaser och standarder, till exempel GLEC-ramverket och ISO 14083.</p>

<h3>Åtgärder</h3>
<ul>
<li><b>Fyllnadsgrad och samlastning</b> – den billigaste transporten är den som inte körs.</li>
<li><b>Byte av transportslag</b> (modal shift) – från väg och flyg till järnväg och sjö.</li>
<li><b>Ruttoptimering</b> och mindre tomkörning.</li>
<li><b>Fordon och bränsle</b> – el, biogas, HVO, vätgas.</li>
<li><b>Lägre hastighet</b> – sjöfartens <i>slow steaming</i> minskar bränsleförbrukningen kraftigt men förlänger ledtiden och ökar transitlagret.</li>
<li><b>Nätverksdesign</b> – produktion närmare marknaden, färre men fullare flöden.</li>
</ul>
<p>Avvägningarna är tydliga: lägre utsläpp kräver ofta längre ledtider, större sändningar och därmed mer lager, eller högre kostnad.</p>

<h3>Returlogistik och cirkulär ekonomi</h3>
<p>Returflöden omfattar reklamationer, e-handelsreturer, emballage, produkter för återtillverkning (<i>remanufacturing</i>) och material för återvinning. Cirkulära affärsmodeller – uthyrning, produkt som tjänst, återköp – gör returflödet till en del av affären. Returlogistik är svårare än framåtflödet: kvalitet, tidpunkt och kvantitet är osäkra, och varje retur måste sorteras och bedömas.</p>

<h3>Digitala verktyg</h3>
<table class="stack"><thead><tr><th>System</th><th>Funktion</th></tr></thead><tbody>
<tr><td>ERP (affärssystem)</td><td>Ordrar, lager, ekonomi och MRP i en gemensam databas</td></tr>
<tr><td>WMS</td><td>Lagerstyrning: inlagring, plock, inventering</td></tr>
<tr><td>TMS</td><td>Transportplanering, ruttoptimering, fraktköp</td></tr>
<tr><td>APS</td><td>Avancerad planering med kapacitetsbegränsningar och optimering</td></tr>
<tr><td>EDI och API</td><td>Elektroniskt informationsutbyte mellan företag</td></tr>
<tr><td>RFID och IoT</td><td>Automatisk identifiering och spårning, sensorer för temperatur och position</td></tr></tbody></table>
<p><b>Kontrolltorn</b> (control towers) samlar realtidsdata från hela kedjan. <b>Digitala tvillingar</b> är simuleringsmodeller av en verklig kedja som används för att testa scenarier – samma idé som simuleringarna i den här kursen, men kopplad till verkliga data. <b>Maskininlärning och AI</b> används för prognoser, dynamisk prissättning, planering och automatisering av rutinbeslut. Förutsättningen är alltid god datakvalitet och tydliga processer – teknik löser inte ett dåligt utformat flöde.</p>
<div class="box tip"><h4>Verksamhet och IT</h4><p>Många misslyckade systemprojekt i logistik beror inte på tekniken utan på att processerna inte har analyserats och förändrats. Börja med flödet, kraven och nyckeltalen – välj system sedan.</p></div>
`,
  exempel: String.raw`
<div class="box ex"><h4>Räkneexempel – Lastbil eller tåg?</h4>
<p>20 ton gods ska fraktas 470 km. Transportarbetet är \(20 \cdot 470 = 9\,400\) tonkm.</p>
<p>Lastbil med 70 g per tonkm: \(9\,400 \cdot 70 = 658\,000\) g ≈ 658 kg CO₂e.</p>
<p>Eltåg med 15 g per tonkm plus 2 × 20 km lastbil till och från terminalerna: \(9\,400 \cdot 15 + 20 \cdot 40 \cdot 70 = 141\,000 + 56\,000\) g ≈ 197 kg CO₂e.</p>
<p>Tåglösningen minskar utsläppen med cirka 70 %, men kräver omlastning och sannolikt längre total ledtid.</p></div>
`,
  sim: "co2",
  ovningar: [
    { q: String.raw`En sändning på 2 ton ska från Shanghai till Göteborg. Jämför flyg (9 000 km, 600 g/tonkm) med containerfartyg (20 000 km, 12 g/tonkm). Hur många gånger större blir flygets utsläpp?`,
      a: String.raw`Flyg: 2·9 000·600 = 10 800 kg. Sjö: 2·20 000·12 = 480 kg. Flyget ger cirka 22 gånger större utsläpp, trots den kortare sträckan.` },
    { q: String.raw`Ett rederi sänker farten och förlänger transporttiden från 30 till 36 dagar. Företaget importerar varor för 365 MSEK per år med lagerhållningsräntan 15 %. Hur mycket ökar kostnaden för transitlager?`,
      a: String.raw`Värde per dag = 1 MSEK. Transitlagret ökar med 6 MSEK. Kostnad: 0,15·6 = 0,9 MSEK per år. Den ska jämföras med lägre fraktkostnad och utsläpp.` },
    { q: String.raw`Ett e-handelsföretag har 25 % returer på kläder. Beskriv tre åtgärder som minskar kostnaden och miljöpåverkan från returflödet.`,
      a: String.raw`Exempel: bättre storleksguider och produktinformation för att minska returerna; snabb sortering och återföring till säljbart lager för att undvika inkurans; samlade returer via ombud i stället för hemhämtning; avgifter eller incitament som påverkar beteendet; försäljning av returer i andrahandskanaler.` }
  ],
  quiz: [
    { q: "Vilket scope omfattar köpta transporter och inköpta varor?", alt: ["Scope 1", "Scope 2", "Scope 3", "Inget"], r: 2, f: "Scope 3 är indirekta utsläpp i värdekedjan." },
    { q: "Hur beräknas transportutsläpp i den enkla modellen?", alt: ["Vikt × sträcka × emissionsfaktor", "Sträcka / hastighet", "Pris × vikt", "Antal fordon × förare"], r: 0, f: "Tonkm gånger g CO₂e per tonkm." },
    { q: "Vilket transportslag har normalt högst utsläpp per tonkm?", alt: ["Containerfartyg", "Eltåg", "Flyg", "Lastbil"], r: 2, f: "Flygfrakt ligger en till två tiopotenser över sjö och järnväg." },
    { q: "Vilken avvägning innebär slow steaming?", alt: ["Lägre utsläpp men längre ledtid och mer transitlager", "Högre utsläpp men lägre kostnad", "Kortare ledtid men högre utsläpp", "Ingen avvägning"], r: 0, f: "Lägre fart sparar bränsle men ökar tiden till sjöss." },
    { q: "Vad är ett WMS?", alt: ["Ett transportsystem", "Ett system för lagerstyrning", "Ett ekonomisystem", "En miljöstandard"], r: 1, f: "Warehouse Management System." },
    { q: "Vad är en digital tvilling i supply chain-sammanhang?", alt: ["En kopia av ERP-systemet", "En simuleringsmodell av en verklig kedja som används för scenarioanalys", "Ett reservlager", "En robot"], r: 1, f: "Den speglar den verkliga kedjan och används för att testa beslut innan de genomförs." }
  ]
});

/* Pionjärer till startsidan. Formler i KaTeX. */
KURS.personer = [
  { namn: "Ford W. Harris", ini: "FH", ar: "1877–1962", f: String.raw`Q^* = \sqrt{\dfrac{2DS}{H}}`, t: "Ingenjör som 1913 publicerade formeln för ekonomisk orderkvantitet – grunden för all lagerteori.", mod: "m3" },
  { namn: "Henry Ford", ini: "HF", ar: "1863–1947", f: String.raw`\text{takt} = \dfrac{\text{tillgänglig tid}}{\text{efterfrågan}}`, t: "Införde det rörliga löpande bandet 1913 och visade vad ett taktat, standardiserat flöde kan åstadkomma.", mod: "m5" },
  { namn: "Taiichi Ohno", ini: "TO", ar: "1912–1990", f: String.raw`N = \dfrac{D\,L\,(1+\alpha)}{C}`, t: "Skapade Toyotas produktionssystem med just-in-time och kanban, och formulerade de sju slöserierna.", mod: "m5" },
  { namn: "Shigeo Shingo", ini: "SS", ar: "1909–1990", f: String.raw`S \downarrow \;\Rightarrow\; Q^* \downarrow`, t: "Utvecklade SMED för snabba omställningar och poka-yoke för felsäkring – små partier blev lönsamma.", mod: "m3" },
  { namn: "John D. C. Little", ini: "JL", ar: "1928–2024", f: String.raw`L = \lambda W`, t: "Bevisade 1961 att antal i systemet är ankomsttakt gånger tid i systemet – Littles lag, flödenas grundlag.", mod: "m5" },
  { namn: "Jay W. Forrester", ini: "JF", ar: "1918–2016", f: String.raw`\dfrac{\operatorname{Var}(O)}{\operatorname{Var}(D)} > 1`, t: "Grundade systemdynamiken vid MIT och visade i Industrial Dynamics (1961) hur kedjor själva skapar svängningar.", mod: "m6" },
  { namn: "Eliyahu M. Goldratt", ini: "EG", ar: "1947–2011", f: String.raw`TH_{\text{system}} = \min_i \mu_i`, t: "Fysiker som med romanen The Goal (1984) lanserade Theory of Constraints: flaskhalsen styr allt.", mod: "m5" },
  { namn: "Malcom McLean", ini: "MM", ar: "1913–2001", f: String.raw`1 \text{ FEU} = 2 \text{ TEU}`, t: "Åkeriägare som 1956 skeppade de första containrarna och därmed förändrade världshandeln.", mod: "m7" },
  { namn: "George B. Dantzig", ini: "GD", ar: "1914–2005", f: String.raw`\min \sum_{i,j} c_{ij} x_{ij}`, t: "Skapade simplexmetoden för linjärprogrammering, som löser transportproblemet och otaliga planeringsproblem.", mod: "m7" },
  { namn: "Joseph Orlicky", ini: "JO", ar: "MRP, 1960–70-talen", f: String.raw`\text{NB} = \max(0,\ BB - \text{lager} - PI)`, t: "Formulerade MRP och skillnaden mellan beroende och oberoende efterfrågan.", mod: "m5" },
  { namn: "Peter Kraljic", ini: "PK", ar: "matrisen 1983", f: String.raw`\text{påverkan} \times \text{risk}`, t: "Konsult vars matris från 1983 lärde inköpare att olika köp kräver olika strategier.", mod: "m8" },
  { namn: "Marshall L. Fisher", ini: "MF", ar: "artikeln 1997", f: String.raw`\text{produkt} \leftrightarrow \text{kedja}`, t: "Professor vid Wharton som 1997 visade att funktionella och innovativa produkter behöver olika kedjor.", mod: "m9" },
  { namn: "Hau L. Lee", ini: "HL", ar: "artikeln 1997", f: String.raw`1 + \dfrac{2L}{p} + \dfrac{2L^2}{p^2}`, t: "Professor vid Stanford som 1997 förklarade bullwhip-effektens fyra orsaker och hur de motverkas.", mod: "m6" },
  { namn: "Keith Oliver", ini: "KO", ar: "1982", f: String.raw`\text{SCM}`, t: "Konsulten som 1982 myntade uttrycket supply chain management.", mod: "m1" }
];
