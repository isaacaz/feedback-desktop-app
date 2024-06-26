// remove undiefined values from complete object
export function sanitizeData<T>(data: T): T {
  return Object.fromEntries(

    Object.entries(data).filter(([, value]) => value !== undefined),
  ) as T;
}
