// Small, tidy module: short functions, no leftovers, tested.
export function centsToDisplay(cents, currency = "USD") {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${currency} ${(abs / 100).toFixed(2)}`;
}

export function sumCents(amounts) {
  return amounts.reduce((acc, n) => acc + n, 0);
}

export async function fetchRate(fetchImpl, pair) {
  try {
    const res = await fetchImpl(`https://api.example.com/rates/${pair}`);
    if (!res.ok) throw new Error(`rate fetch failed: ${res.status}`);
    return await res.json();
  } catch (err) {
    throw new Error(`could not load rate for ${pair}: ${err.message}`);
  }
}
