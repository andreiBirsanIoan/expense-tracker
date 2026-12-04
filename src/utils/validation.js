const MAX_AMOUNT = 1_000_000_000;
import { CATEGORIES_BY_TYPE } from "../constants/expenseCategories";
export function parseAmount(rawValue) {
  const text = String(rawValue ?? "").trim();

  if (text === "") {
    return { error: "Amount is required." };
  }

  // "1.234,50" -> both separators present -> thousands separator, rejected
  if (text.includes(".") && text.includes(",")) {
    return {
      error: "Use a single decimal separator, without thousands separators.",
    };
  }

  // "12,50" -> "12.50"
  const normalized = text.replace(",", ".");

  // optional minus, digits, optionally a dot followed by digits
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) {
    return { error: "Amount must be a number." };
  }

  const decimals = normalized.split(".")[1];
  if (decimals && decimals.length > 2) {
    return { error: "Amount can have at most 2 decimal places." };
  }

  const value = Number(normalized);

  if (value <= 0) {
    return { error: "Amount must be greater than 0." };
  }
  if (value > MAX_AMOUNT) {
    return { error: "Amount is too large." };
  }

  return { value };
}

export function validateTransaction({
  type,
  amount,
  category,
  date,
  description,
}) {
  const errors = {};

  if (type !== "income" && type !== "expense") {
    errors.type = "Type is required.";
  }

  const parsed = parseAmount(amount);
  if (parsed.error) errors.amount = parsed.error;

  if (!category) {
    errors.category = "Category is required.";
  } else if (!CATEGORIES_BY_TYPE[type]?.includes(category)) {
    errors.category = "Category does not match the selected type.";
  }

  const today = new Date().toLocaleDateString("sv-SE");
  if (!date) {
    errors.date = "Date is required.";
  } else if (Number.isNaN(new Date(date).getTime())) {
    errors.date = "Date is not valid.";
  } else if (date > today) {
    errors.date = "Date cannot be in the future.";
  }

  if ((description ?? "").length > 60) {
    errors.description = "Description can have at most 60 characters.";
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    amountValue: parsed.value,
  };
}
