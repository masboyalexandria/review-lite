import { PAYMENT_KEY, API_BASE, TIMEOUT_MS } from "./config.js";

export async function chargeCustomer(customerId, amountCents) {
  console.log("charging", customerId, amountCents); // leftover debug
  debugger; // leftover breakpoint
  const res = await fetch(`${API_BASE}/charges`, {
    method: "POST",
    headers: { Authorization: `Bearer ${PAYMENT_KEY}` },
    body: JSON.stringify({ customerId, amountCents }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  console.log("charge response", res.status);
  return res.json();
}

export async function loadOrders(userId) {
  try {
    const res = await fetch(`${API_BASE}/users/${userId}/orders`);
    return await res.json();
  } catch (err) {
    // TODO: show an error toast instead of silently returning nothing
  }
  return [];
}

export function formatTotal(orders) {
  // FIXME: currency rounding is wrong for JPY (zero-decimal currency)
  let total = 0;
  for (const o of orders) total += o.amountCents;
  console.log("total computed:", total);
  return (total / 100).toFixed(2);
}
