import { Timestamp } from "firebase/firestore";

export const transformFirebaseData = <T>(data: T): T => {
  const result: any = {};

  for (const key in data) {
    const value = data[key];
    if (value && value instanceof Timestamp) {
      result[key] = value.toDate();
    } else {
      result[key] = value;
    }
  }

  return result;
}
