function kette729bis1(start = 729) {
  const kette = [];
  for (let n = start; n >= 1; n /= 3) kette.push(n);
  return kette; // [729, 243, 81, 27, 9, 3, 1]
}
