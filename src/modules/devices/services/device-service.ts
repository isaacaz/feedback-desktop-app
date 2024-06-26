import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import type { Device, DeviceWithoutId } from "../data/schema";
import { FirebaseDB } from "../../../firebase/config";
import { FirebaseParamsQuery } from '../../shared/types/firebase-params-query';
import { transformFirebaseData } from "@/lib/transform-firebase-data";

const FIREBASE_KEY = "Devices";

const getAll = async (params?: FirebaseParamsQuery<DeviceWithoutId>) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);

    const queryFilters: any[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        console.log(filter.field, filter.operator, filter.value);
        queryFilters.push(where(filter.field, filter.operator, filter.value));
      });
    }

    queryFilters.push(where("status", "==", "Activo"));


    const finalQuery = query(dataRef, ...queryFilters);

    const snapshot = await getDocs(finalQuery);

    const data: Device[] = snapshot.docs.map((doc) => {
      const data = transformFirebaseData(doc.data()) as Device;

      return {
        ...data,
        id: doc.id,
      } as Device;
    });

    return data;
  } catch (e: any) {
    console.log("🚀 ../../.. getAll ~ e:", e);
    throw e;
  }
};

const getAllRealtime = (
  params?: FirebaseParamsQuery<DeviceWithoutId>,
  callback?: (data: Device[]) => void,
  onError?: (error: any) => void,) => {

  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);

    const queryFilters: any[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        queryFilters.push(where(filter.field, filter.operator, filter.value));
      });
    }

    queryFilters.push(where("status", "==", "Activo"));


    const finalQuery = query(dataRef, ...queryFilters);

    return onSnapshot(
      finalQuery,
      (snapshot) => {
        const devices: Device[] = [];

        snapshot.forEach((doc) => {
          const data = transformFirebaseData(doc.data() as Device);
          devices.push(data);
        });

        callback?.(devices)
      },
      (error) => {
        console.error("Error getting real-time document:", error);
        onError?.(error);
      },
    );

  } catch (e: any) {
    console.log("🚀 ../../.. getAllRealtime ~ e:", e);
    throw e;
  }
}

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("Device not found");

  const data = snapshot.data() as Device;

  if (data.status === "Eliminado") throw new Error("Device not found");

  return {
    ...data,
    id: snapshot.id,
  } as Device;
};

const getByIdRealtime = (
  id: string,
  callback: (data: Device | null) => void,
  onError?: (error: any) => void,
) => {
  if (!id) return null;
  console.log("🚀 ~ id:", id);

  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);

  return onSnapshot(
    dataRef,
    (snapshot) => {
      console.log("🚀 ~ snapshot:", snapshot);
      if (snapshot.exists()) {
        const data = snapshot.data() as Device;
        console.log("🚀 ~ REALTIME DATA:", data);

        callback({ ...data, id: snapshot.id } as Device);
      } else {
        callback(null);

        //useDeviceStore.getState().clearDevice();
      }
    },
    (error) => {
      console.error("Error getting real-time document:", error);
      onError?.(error);
    },
  );
};

/* const create = async (data: DeviceWithoutId) => {
  try {
    const document = await addDoc(
      collection(FirebaseDB, FIREBASE_KEY),
      sanitizeData(data),
    );
    return document.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
}; */

const update = async (data: Partial<Device>) => {
  if (!data.id) return;

  try {
    await updateDoc(doc(FirebaseDB, FIREBASE_KEY, data.id), data);
    return data.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

export default {
  getAll,
  getAllRealtime,
  getById,
  getByIdRealtime,
  update,
};
