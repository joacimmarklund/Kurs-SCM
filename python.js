/* Python-modulen: uppgifter som körs i webbläsaren med Pyodide. */
window.PY = {
  ingress: "Riktig Python i webbläsaren – räkna, simulera och optimera med samma modeller som i kursen.",
  intro: String.raw`<p>I den här modulen programmerar du kursens modeller själv. Koden körs med <b>Pyodide</b>, en version av Python som går i webbläsaren – inget behöver installeras. Första gången laddas Python ned (cirka 10 MB), vilket kan ta en stund.</p>
<p>Varje uppgift har en startkod med <code>TODO</code>-markeringar. Kör koden, läs utskriften, ändra och kör igen. Ett lösningsförslag finns under varje uppgift. Uppgifterna använder bara Pythons standardbibliotek (<code>math</code>, <code>random</code>, <code>statistics</code>), så att du ser hela beräkningen.</p>
<p class="note">Din kod sparas i den här webbläsaren så länge den får spara data. Den skickas ingenstans.</p>`,
  uppgifter: [
    { id: "p1", titel: "EOQ och känslighetsanalys", mod: "m3",
      text: "Skriv en funktion som beräknar EOQ och totalkostnad, och skriv ut en tabell som visar hur kostnaden ändras när Q avviker från optimum.",
      start: String.raw`import math

D = 12000   # årsbehov (st)
S = 600     # ordersärkostnad (kr)
v = 150     # styckvärde (kr)
r = 0.20    # lagerhållningsränta
H = r * v

def eoq(D, S, H):
    # TODO: returnera den ekonomiska orderkvantiteten
    return float("nan")

def tk(Q, D, S, H):
    # TODO: returnera ordersärkostnad + lagerhållningskostnad per år
    return float("nan")

Qs = eoq(D, S, H)
print(f"Q* = {Qs:.0f} st, TK* = {tk(Qs, D, S, H):.0f} kr/år")
print("Q/Q*   Q      TK       merkostnad")
for k in [0.5, 0.75, 1.0, 1.25, 1.5, 2.0]:
    Q = k * Qs
    print(f"{k:4.2f} {Q:6.0f} {tk(Q, D, S, H):8.0f}   {tk(Q, D, S, H)/tk(Qs, D, S, H) - 1:6.1%}")`,
      losning: String.raw`def eoq(D, S, H):
    return math.sqrt(2 * D * S / H)

def tk(Q, D, S, H):
    return D / Q * S + Q / 2 * H` },
    { id: "p2", titel: "Exponentiell utjämning och prognosfel", mod: "m2",
      text: "Implementera exponentiell utjämning, beräkna MAD, bias och tracking signal, och hitta det α som ger lägst MAD.",
      start: String.raw`demand = [102, 98, 110, 107, 115, 112, 120, 118, 127, 123, 131, 129,
          138, 134, 141, 140, 149, 146, 152, 151]

def exp_smooth(D, alpha, F1=None):
    """Returnerar en lista med prognoser F[t] för varje period t."""
    F = [D[0] if F1 is None else F1]
    for t in range(1, len(D)):
        # TODO: F[t] = alpha*D[t-1] + (1-alpha)*F[t-1]
        F.append(F[-1])
    return F

def errors(D, F, start=3):
    e = [D[t] - F[t] for t in range(start, len(D))]
    mad = sum(abs(x) for x in e) / len(e)
    bias = sum(e) / len(e)
    ts = sum(e) / mad if mad else 0
    return mad, bias, ts

for a in [0.1, 0.3, 0.5, 0.7, 0.9]:
    mad, bias, ts = errors(demand, exp_smooth(demand, a))
    print(f"alpha={a:.1f}  MAD={mad:6.2f}  bias={bias:6.2f}  TS={ts:5.1f}")

# TODO: Serien har en trend. Vad händer med bias och TS? Implementera Holts metod och jämför.`,
      losning: String.raw`def exp_smooth(D, alpha, F1=None):
    F = [D[0] if F1 is None else F1]
    for t in range(1, len(D)):
        F.append(alpha * D[t-1] + (1 - alpha) * F[t-1])
    return F

def holt(D, alpha, beta):
    L, T = D[0], D[1] - D[0]
    F = [D[0], D[0]]
    L = D[1]
    for t in range(2, len(D)):
        F.append(L + T)
        L_new = alpha * D[t] + (1 - alpha) * (L + T)
        T = beta * (L_new - L) + (1 - beta) * T
        L = L_new
    return F

print("Holt:", errors(demand, holt(demand, 0.3, 0.2)))` },
    { id: "p3", titel: "Säkerhetslager och fyllnadsgrad", mod: "m4",
      text: "Bygg funktioner för normalfördelningen med math.erf och beräkna säkerhetslager, SERV1 och SERV2 för olika z.",
      start: String.raw`import math

def Phi(z):
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))

def phi(z):
    return math.exp(-z*z/2) / math.sqrt(2*math.pi)

def G(z):
    # TODO: förlustfunktionen G(z) = phi(z) - z*(1 - Phi(z))
    return 0

d, sd, L, Q = 40, 12, 9, 800
sL = sd * math.sqrt(L)

print(" z     SS    s     SERV1   SERV2")
for z in [0, 0.5, 1.0, 1.28, 1.645, 2.0, 2.33]:
    SS = z * sL
    s = d * L + SS
    serv1 = Phi(z)
    serv2 = 1 - sL * G(z) / Q
    print(f"{z:4.2f} {SS:5.0f} {s:5.0f}   {serv1:6.1%}  {serv2:7.2%}")

# TODO: Hitta det minsta z som ger SERV2 >= 99,5 % när Q = 200.`,
      losning: String.raw`def G(z):
    return phi(z) - z * (1 - Phi(z))

Q = 200
z = 0.0
while 1 - sL * G(z) / Q < 0.995:
    z += 0.001
print(f"Minsta z för SERV2 >= 99,5 % med Q = 200: {z:.3f} (SERV1 = {Phi(z):.1%})")` },
    { id: "p4", titel: "Monte Carlo-simulering av ett (s, Q)-system", mod: "m4",
      text: "Simulera ett beställningspunktsystem dag för dag i många år och jämför uppnådd fyllnadsgrad med teorin.",
      start: String.raw`import random, math

def simulate(d, sd, L, Q, s, days=365*20, seed=1):
    random.seed(seed)
    on_hand, backlog = s + Q/2, 0
    pipeline = []            # lista med (ankomstdag, kvantitet)
    demand_total = short_total = 0
    inv_sum = 0
    for t in range(days):
        # 1. Ta emot leveranser som anländer idag
        for (arr, q) in [p for p in pipeline if p[0] == t]:
            on_hand += q
        pipeline = [p for p in pipeline if p[0] != t]
        # 2. Leverera restorder
        f = min(backlog, on_hand); on_hand -= f; backlog -= f
        # 3. Dagens efterfrågan
        D = max(0, round(random.gauss(d, sd)))
        demand_total += D
        f = min(D, on_hand); on_hand -= f
        backlog += D - f; short_total += D - f
        # 4. TODO: Beräkna lagerpositionen och beställ Q om den är <= s
        #    position = lager i hand - restorder + det som är på väg
        inv_sum += on_hand
    return 1 - short_total / demand_total, inv_sum / days

d, sd, L, Q = 40, 12, 9, 400
sL = sd * math.sqrt(L)
for z in [0.5, 1.0, 1.645, 2.33]:
    s = d*L + z*sL
    fill, avg = simulate(d, sd, L, Q, s)
    print(f"z={z:5.3f}  s={s:4.0f}  fyllnadsgrad={fill:7.2%}  medellager={avg:5.0f}")`,
      losning: String.raw`        # 4. Beställ vid behov
        position = on_hand - backlog + sum(q for _, q in pipeline)
        if position <= s:
            pipeline.append((t + L, Q))` },
    { id: "p5", titel: "Ölspelet i fyra led", mod: "m6",
      text: "Programmera ölspelet med Stermans beslutsregel och mät bullwhip-kvoten per led för olika värden på β.",
      start: String.raw`import statistics as st

def beer_game(alpha=0.3, beta=0.3, theta=0.3, S_star=12, weeks=36, share_info=False):
    cust = [4]*4 + [8]*(weeks-4)
    n = 4
    I = [12]*n; B = [0]*n; Dh = [4.0]*n; SL = [12]*n
    ship = [[4, 4] for _ in range(n)]     # leveranser på väg till led i
    prod = [4, 4, 4]                      # bryggeriets produktion
    O = [[] for _ in range(n)]
    for t in range(weeks):
        incoming = [cust[t]] + [(4 if t == 0 else O[i-1][t-1]) for i in range(1, n)]
        shipped = []
        for i in range(n):
            arr = prod.pop(0) if i == 3 else ship[i].pop(0)
            I[i] += arr; SL[i] -= arr
            need = incoming[i] + B[i]
            out = min(I[i], need)
            I[i] -= out; B[i] = need - out
            shipped.append(out)
        for i in range(1, n):
            ship[i-1].append(shipped[i])
        for i in range(n):
            signal = cust[t] if share_info else incoming[i]
            Dh[i] = theta*signal + (1-theta)*Dh[i]
            # TODO: Stermans regel: o = max(0, Dh + alpha*((S* - nettolager) + beta*(Dh*3 - SL)))
            o = Dh[i]
            O[i].append(o); SL[i] += o
            if i == 3: prod.append(o)
    vc = st.pvariance(cust[2:])
    return [st.pvariance(o[2:]) / vc for o in O], max(O[3])

for b in [0.0, 0.3, 0.6, 1.0]:
    ratios, mx = beer_game(beta=b)
    print(f"beta={b:.1f}  bullwhip per led: " + "  ".join(f"{r:6.1f}" for r in ratios) + f"   bryggeriets max: {mx:5.1f}")

ratios, mx = beer_game(share_info=True)
print("Med delad information:", [round(r, 1) for r in ratios])`,
      losning: String.raw`            net = I[i] - B[i]
            o = max(0, Dh[i] + alpha*((S_star - net) + beta*(Dh[i]*3 - SL[i])))` },
    { id: "p6", titel: "Ruttplanering: närmaste granne och 2-opt", mod: "m7",
      text: "Implementera närmaste granne-heuristiken och förbättra rutten med 2-opt. Jämför längderna.",
      start: String.raw`import math, random

random.seed(4)
depot = (50, 50)
customers = [(random.uniform(0, 100), random.uniform(0, 100)) for _ in range(25)]

def dist(a, b):
    return math.hypot(a[0]-b[0], a[1]-b[1])

def tour_length(tour):
    return sum(dist(tour[i], tour[(i+1) % len(tour)]) for i in range(len(tour)))

def nearest_neighbour(depot, pts):
    tour, left = [depot], pts[:]
    while left:
        # TODO: välj den obesökta punkt som ligger närmast tour[-1]
        nxt = left[0]
        left.remove(nxt)
        tour.append(nxt)
    return tour

def two_opt(tour):
    best = tour[:]
    improved = True
    while improved:
        improved = False
        for i in range(1, len(best) - 1):
            for j in range(i + 1, len(best)):
                a, b = best[i-1], best[i]
                c, d = best[j], best[(j+1) % len(best)]
                # TODO: om dist(a,c)+dist(b,d) < dist(a,b)+dist(c,d): vänd segmentet best[i:j+1]
                pass
    return best

nn = nearest_neighbour(depot, customers)
op = two_opt(nn)
print(f"Närmaste granne: {tour_length(nn):.1f}")
print(f"Efter 2-opt:     {tour_length(op):.1f}  ({1 - tour_length(op)/tour_length(nn):.1%} kortare)")`,
      losning: String.raw`        nxt = min(left, key=lambda p: dist(tour[-1], p))

# i two_opt:
                if dist(a, c) + dist(b, d) < dist(a, b) + dist(c, d) - 1e-9:
                    best[i:j+1] = reversed(best[i:j+1])
                    improved = True` },
    { id: "p7", titel: "ABC-analys", mod: "m4",
      text: "Klassificera ett sortiment i A, B och C efter ackumulerat volymvärde och skriv ut en sammanställning.",
      start: String.raw`items = {
    "P1": (1200, 150), "P2": (300, 2200), "P3": (5000, 4), "P4": (80, 1100),
    "P5": (900, 20),  "P6": (40, 300),  "P7": (2500, 480), "P8": (600, 15),
    "P9": (150, 1650), "P10": (3000, 6),
}  # artikel: (årlig kvantitet, styckvärde kr)

# TODO 1: beräkna volymvärde = kvantitet * styckvärde för varje artikel
values = {k: 0 for k, (q, v) in items.items()}

total = sum(values.values()) or 1
acc = 0
print("Artikel  Volymvärde  Andel  Ackumulerat  Klass")
for k, val in sorted(values.items(), key=lambda x: -x[1]):
    prev = acc
    acc += val
    # TODO 2: klass A om föregående ackumulerat < 80 %, B om < 95 %, annars C
    cls = "?"
    print(f"{k:7} {val:11,.0f} {val/total:6.1%} {acc/total:11.1%}    {cls}")`,
      losning: String.raw`values = {k: q * v for k, (q, v) in items.items()}

# i loopen:
    cls = "A" if prev / total < 0.80 else ("B" if prev / total < 0.95 else "C")` },
    { id: "p8", titel: "MRP-beräkning", mod: "m5",
      text: "Skriv en funktion för nettobehovsberäkning med lot-for-lot och ledtidsförskjutning, och kör den nivå för nivå.",
      start: String.raw`def mrp(gross, on_hand, lead_time, scheduled=None):
    """gross: bruttobehov per period. Returnerar (nettobehov, planerade orderstarter)."""
    n = len(gross)
    scheduled = scheduled or [0]*n
    net, release = [0]*n, [0]*n
    inv = on_hand
    for t in range(n):
        inv += scheduled[t]
        # TODO: om inv räcker, dra av bruttobehovet. Annars blir nettobehovet
        #       gross[t] - inv, inv blir 0, och en order startas lead_time perioder tidigare.
        inv -= gross[t]
    return net, release

# Produkt A = 2 st B + 1 st C. Huvudplan för A:
mps_A = [0, 0, 0, 100, 0, 150, 0, 0]
net_A, rel_A = mrp(mps_A, on_hand=0, lead_time=1)
gross_B = [2*x for x in rel_A]
net_B, rel_B = mrp(gross_B, on_hand=120, lead_time=2)
print("Orderstart A:", rel_A)
print("Brutto B:   ", gross_B)
print("Netto B:    ", net_B)
print("Orderstart B:", rel_B)`,
      losning: String.raw`        if inv >= gross[t]:
            inv -= gross[t]
        else:
            net[t] = gross[t] - inv
            inv = 0
            if t - lead_time >= 0:
                release[t - lead_time] += net[t]
            else:
                print(f"Varning: order för period {t} skulle behövt startas före period 0")
    return net, release` }
  ]
};
