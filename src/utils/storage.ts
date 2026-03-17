export const getStorageItem = <T>(key: string, def: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : def;
  } catch { return def; }
};

export const setStorageItem = <T>(key: string, value: T): void =>
  localStorage.setItem(key, JSON.stringify(value));

export const removeStorageItem = (key: string): void =>
  localStorage.removeItem(key);
