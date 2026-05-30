import { useEffect } from "react";

export function useFormPersist(key, state, setState) {
  useEffect(() => {
    const saved = sessionStorage.getItem(key);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch {
        sessionStorage.removeItem(key);
      }
    }
    return () => sessionStorage.removeItem(key);
  }, [key, setState]);

  const updateState = (updater) => {
    setState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      sessionStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  };

  return updateState;
}
}
