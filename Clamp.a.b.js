const a = clampUnit(u1);
const b = clampUnit(u2);

// ab hier: u1, u2 verboten
const wert      = (a + b) / 2;
const differenz = Math.abs(a - b);
const tiefe     = 1 - differenz;
const richtung  = a === b ? 0 : a > b ? 1 : -1;

const out = {
  a,
  b,
  wert,
  differenz,
  tiefe,
  richtung,
  stabil: differenz === 0
};
