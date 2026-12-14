export const createStore = () => {
  const listeners = new Set<() => void>();

  const subscribe = (callback: () => void) => {
    listeners.add(callback);
    return () => {
      listeners.delete(callback);
    };
  };

  const notify = () => {
    listeners.forEach((listener) => listener());
  };

  return { subscribe, notify };
};