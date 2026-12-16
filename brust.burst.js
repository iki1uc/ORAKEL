function calculate2U(u1, u2) {
  // 1. CTRL: Eingang sichern
  const a = Math.max(0, Math.min(100, Number(u1) || 0));
  const b = Math.max(0, Math.min(100, Number(u2) || 0));

  // 2. Dein alter Kern, bleibt Zeuge
  const mittel = (a + b) / 2;
  const wert = Math.min(mittel, 40);
  const differenz = Math.abs(a - b);

  // 3. NIBBLER: jedes U in 2x 4 Bit zerlegen
  const nibble = (v) => {
    const byte = Math.round(v * 2.55); // 0..100 -> 0..255
    return {
      byte,
      hi: (byte >> 4) & 0xF,  // oberes Nibble 0..15
      lo: byte & 0xF,         // unteres Nibble 0..15
    };
  };

  const n1 = nibble(a);
  const n2 = nibble(b);

  // 4. BURST: was über 40 abgeschnitten wurde, geht nicht verloren
  const burst = Math.max(0, mittel - 40);        // 0..60
  const burstStufe = Math.floor(burst / 10);     // 0..6

  // 5. TIEFE: aus Differenz + Nibbles
  const tiefe = differenz + Math.abs(n1.hi - n2.hi) * 4
                         + Math.abs(n1.lo - n2.lo);

  const richtung = a === b ? "GLEICH" : a > b ? "u1>u2" : "u2>u1";

  return {
    u1: a, u2: b,
    wert,          // wie bisher, max 40
    differenz,     // wie bisher
    mittel,
    burst,         // NEU: der abgeschnittene Rest
    burstStufe,    // NEU: 0..6
    tiefe,         // NEU
    richtung,      // NEU
    n1, n2,        // NEU: {byte, hi, lo}
  };
}
