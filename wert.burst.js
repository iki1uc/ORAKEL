function brustBurst2U(u1, u2, vorher = null) {
  // 1. CTRL: Eingang sichern
  const a = Math.max(0, Math.min(100, Number(u1) || 0));
  const b = Math.max(0, Math.min(100, Number(u2) || 0));

  // 2. Dein alter Kern, bleibt Zeuge
  const mittel = (a + b) / 2;
  const wert = Math.min(mittel, 40);
  const differenz = Math.abs(a - b);

  // 3. NIBBLER
  const nibble = (v) => {
    const byte = Math.round(v * 2.55);
    return { byte, hi: (byte >> 4) & 0xF, lo: byte & 0xF };
  };
  const n1 = nibble(a);
  const n2 = nibble(b);

  // 4. BURST
  const burst = Math.max(0, mittel - 40);
  const burstStufe = Math.floor(burst / 10);

  // 5. TIEFE
  const tiefe = differenz
    + Math.abs(n1.hi - n2.hi) * 4
    + Math.abs(n1.lo - n2.lo);

  const richtung = a === b ? "GLEICH" : a > b ? "u1>u2" : "u2>u1";

  // 6. NEU: RÜCKWEG — der Bereich der noch nicht da ist
  const rueck = {
    mittel: wert + burst,                    // muss = mittel sein
    u1: Math.round(((n1.hi << 4) | n1.lo) / 2.55),
    u2: Math.round(((n2.hi << 4) | n2.lo) / 2.55),
  };
  rueck.ok = rueck.mittel === mittel;

  // 7. NEU: ZUSTAND — was ist es gerade?
  const zustand =
    burst === 0 && differenz === 0 ? "RUHE" :
    burst === 0 ? "UNTER GRENZE" :
    burstStufe >= 6 ? "VOLL BURST" :
    "BURST LÄUFT";

  // 8. NEU: ZEUGE — Kette, damit Fehler nicht verschwinden
  const roh = [a, b, wert, burst, tiefe, vorher?.zeuge || 0].join("|");
  let zeuge = 0;
  for (let i = 0; i < roh.length; i++) {
    zeuge = ((zeuge << 5) - zeuge + roh.charCodeAt(i)) | 0;
  }

  return {
    name: "BRUST.BURST 2U",
    u1: a, u2: b,
    wert, differenz, mittel,
    burst, burstStufe, tiefe, richtung,
    n1, n2,
    rueck,      // NEU
    zustand,    // NEU
    zeuge,      // NEU
  };
}
