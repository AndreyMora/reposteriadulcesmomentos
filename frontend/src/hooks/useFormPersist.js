import { useCallback, useEffect } from "react";

export function useFormPersist(key, formData, setFormData) {
  useEffect(() => {
    const saved = sessionStorage.getItem(key);
    if (saved) {
      try {
        setFormData(JSON.parse(saved));
      } catch {
        sessionStorage.removeItem(key);
      }
    }
    return () => sessionStorage.removeItem(key);
  }, []);

  const persist = useCallback(
    (updater) => {
      setFormData((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        sessionStorage.setItem(key, JSON.stringify(next));
        return next;
      });
    },
    [key, setFormData],
  );

  return persist;
}
