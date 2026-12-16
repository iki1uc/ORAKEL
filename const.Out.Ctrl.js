function clampUnit(x) {
  const n = Number(x);
  if (!Number.isFinite(n)) return 0;
  return Math.min(1, Math.max(0, n));
}

function constOutCtrl(u1, u2) {
  const a = clampUnit(u1);
  const b = clampUnit(u2);

  const wert      = (a + b) / 2;
  const differenz = Math.abs(a - b);

  return {
    a, b,
    wert,
    differenz,
    tiefe: 1 - differenz,
    richtung: Math.sign(a - b)
  };
}
