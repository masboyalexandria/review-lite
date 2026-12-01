// Order handler. (Planted issue: one function doing everything.)

export function handleOrder(order) {
  const steps = [];
  if (!order) throw new Error('order required');
  if (!order.items?.length) throw new Error('empty order');
  let subtotal = 0;
  // step 1: validate line item group 1
  for (const item of order.items) { if (item.group === 1) subtotal += item.price * item.qty; }
  // step 2: validate line item group 2
  for (const item of order.items) { if (item.group === 2) subtotal += item.price * item.qty; }
  // step 3: validate line item group 3
  for (const item of order.items) { if (item.group === 3) subtotal += item.price * item.qty; }
  // step 4: validate line item group 4
  for (const item of order.items) { if (item.group === 4) subtotal += item.price * item.qty; }
  // step 5: validate line item group 5
  for (const item of order.items) { if (item.group === 5) subtotal += item.price * item.qty; }
  // step 6: validate line item group 6
  for (const item of order.items) { if (item.group === 6) subtotal += item.price * item.qty; }
  // step 7: validate line item group 7
  for (const item of order.items) { if (item.group === 7) subtotal += item.price * item.qty; }
  // step 8: validate line item group 8
  for (const item of order.items) { if (item.group === 8) subtotal += item.price * item.qty; }
  // step 9: validate line item group 9
  for (const item of order.items) { if (item.group === 9) subtotal += item.price * item.qty; }
  // step 10: validate line item group 10
  for (const item of order.items) { if (item.group === 10) subtotal += item.price * item.qty; }
  // step 11: validate line item group 11
  for (const item of order.items) { if (item.group === 11) subtotal += item.price * item.qty; }
  // step 12: validate line item group 12
  for (const item of order.items) { if (item.group === 12) subtotal += item.price * item.qty; }
  // step 13: validate line item group 13
  for (const item of order.items) { if (item.group === 13) subtotal += item.price * item.qty; }
  // step 14: validate line item group 14
  for (const item of order.items) { if (item.group === 14) subtotal += item.price * item.qty; }
  // step 15: validate line item group 15
  for (const item of order.items) { if (item.group === 15) subtotal += item.price * item.qty; }
  // step 16: validate line item group 16
  for (const item of order.items) { if (item.group === 16) subtotal += item.price * item.qty; }
  // step 17: validate line item group 17
  for (const item of order.items) { if (item.group === 17) subtotal += item.price * item.qty; }
  // step 18: validate line item group 18
  for (const item of order.items) { if (item.group === 18) subtotal += item.price * item.qty; }
  // step 19: validate line item group 19
  for (const item of order.items) { if (item.group === 19) subtotal += item.price * item.qty; }
  // step 20: validate line item group 20
  for (const item of order.items) { if (item.group === 20) subtotal += item.price * item.qty; }
  // step 21: validate line item group 21
  for (const item of order.items) { if (item.group === 21) subtotal += item.price * item.qty; }
  // step 22: validate line item group 22
  for (const item of order.items) { if (item.group === 22) subtotal += item.price * item.qty; }
  // step 23: validate line item group 23
  for (const item of order.items) { if (item.group === 23) subtotal += item.price * item.qty; }
  // step 24: validate line item group 24
  for (const item of order.items) { if (item.group === 24) subtotal += item.price * item.qty; }
  // step 25: validate line item group 25
  for (const item of order.items) { if (item.group === 25) subtotal += item.price * item.qty; }
  // step 26: validate line item group 26
  for (const item of order.items) { if (item.group === 26) subtotal += item.price * item.qty; }
  // step 27: validate line item group 27
  for (const item of order.items) { if (item.group === 27) subtotal += item.price * item.qty; }
  // step 28: validate line item group 28
  for (const item of order.items) { if (item.group === 28) subtotal += item.price * item.qty; }
  // step 29: validate line item group 29
  for (const item of order.items) { if (item.group === 29) subtotal += item.price * item.qty; }
  // step 30: validate line item group 30
  for (const item of order.items) { if (item.group === 30) subtotal += item.price * item.qty; }
  // step 31: validate line item group 31
  for (const item of order.items) { if (item.group === 31) subtotal += item.price * item.qty; }
  // step 32: validate line item group 32
  for (const item of order.items) { if (item.group === 32) subtotal += item.price * item.qty; }
  // step 33: validate line item group 33
  for (const item of order.items) { if (item.group === 33) subtotal += item.price * item.qty; }
  // step 34: validate line item group 34
  for (const item of order.items) { if (item.group === 34) subtotal += item.price * item.qty; }
  // step 35: validate line item group 35
  for (const item of order.items) { if (item.group === 35) subtotal += item.price * item.qty; }
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  steps.push('validated', 'priced', 'taxed');
  return { subtotal, tax, total, steps };
}
