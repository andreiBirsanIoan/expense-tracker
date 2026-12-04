const currency = new Intl.NumberFormat("ro-RO", {
  style: "currency",
  currency: "RON",
});

export function formatCurrency(value) {
  return currency.format(value);
}
