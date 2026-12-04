import { useState } from "react";
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initialValue;
    } catch {
      return initialValue;
    }
  });
  function update(next) {
    setValue(next);
    localStorage.setItem(key, JSON.stringify(next));
  }
  return [value, update];
}
