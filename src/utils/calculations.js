export function getAvailableMonths(transactions) {
  const currentMonth = new Date().toLocaleDateString("sv-SE").slice(0, 7);
  const months = new Set([currentMonth]);

  for (const t of transactions) {
    months.add(t.date.slice(0, 7));
  }

  return Array.from(months).sort().reverse();
}
export function filterTransactions(
  transactions,
  { month, type, category, search },
) {
  const text = (search || "").trim().toLowerCase();

  return transactions.filter((t) => {
    if (month && !t.date.startsWith(month)) return false;
    if (type && t.type !== type) return false;
    if (category && t.category !== category) return false;

    if (text) {
      const descMatch = (t.description || "").toLowerCase().includes(text);
      const catMatch = t.category.toLowerCase().includes(text);
      if (!descMatch && !catMatch) return false;
    }

    return true;
  });
}
export function calculateCategoryTotals(transactions) {
  const byCategory = {};
  let totalExpenses = 0;

  for (const t of transactions) {
    if (t.type !== "expense") continue;
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    totalExpenses += t.amount;
  }

  return Object.entries(byCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage:
        totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}
export function calculateSummary(transactions) {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === "income") {
      income += t.amount;
    } else if (t.type === "expense") {
      expense += t.amount;
    }
  }
  income = Math.round(income * 100) / 100;
  expense = Math.round(expense * 100) / 100;
  let balance = income - expense;
  balance = Math.round(balance * 100) / 100;
  return { income, expense, balance };
}
