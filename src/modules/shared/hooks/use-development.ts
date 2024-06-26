export const useDevelopment = (callback: () => any) => {
  const isDevelopment = import.meta.env.DEV;

  if (isDevelopment) {
    callback();
  }
};
