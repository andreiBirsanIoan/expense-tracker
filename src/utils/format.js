const currency = new Intl.NumberFormat("ro-RO", {
  style: "currency",
  currency: "RON",
});

export function formatCurrency(value) {
  return currency.format(value);
}
export function monthLabel(month) {
  return new Date(`${month}-15`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
}
