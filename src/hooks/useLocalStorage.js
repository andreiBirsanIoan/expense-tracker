import { useState, useEffect } from "react";

function readStorage(key, initialValue) {
  try {
    const item = window.localStorage.getItem(key);
    if (item === null) return { value: initialValue, hadError: false };
    const parsed = JSON.parse(item);
    if (Array.isArray(initialValue) && !Array.isArray(parsed)) {
      throw new Error("Stored value is not an array");
    }
    return { value: parsed, hadError: false };
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return { value: initialValue, hadError: true };
  }
}
export function useLocalStorage(key, initialValue) {
  const [{ value, hadError }, setState] = useState(() =>
  readStorage(key, initialValue),
);
const setStoredValue = (updater) => {
  setState((prev) => ({
    ...prev,
    value: typeof updater === "function" ? updater(prev.value) : updater,
  }));

  };
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue, hadError];
}
