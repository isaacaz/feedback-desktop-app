import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import type { Department, DepartmentWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase";
import { sanitizeData } from "@/lib/sanitize-data";
import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";

const FIREBASE_KEY = "Departments";

const getAll = async (params?: FirebaseParamsQuery<DepartmentWithoutId>) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);

    const queryFilters: any[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        queryFilters.push(where(filter.field, filter.operator, filter.value));
      });
    }

    /* FILTER ACTIVE DATA */
    //    queryFilters.push(where("state", "==", true));

    const finalQuery = query(dataRef, ...queryFilters);

    const snapshot = await getDocs(finalQuery);

    const data = snapshot.docs.map((doc) => {
      const data = doc.data() as Department;

      return {
        ...data,
        id: doc.id,
      } as Department;
    });

    return data;
  } catch (e: any) {
    console.log("🚀 ~ getAll ~ e:", e);
    throw e;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("User not found");

  const data = snapshot.data() as Department;

  return {
    ...data,
    id: snapshot.id,
  } as Department;
};

/* const getUsersByRole = async (idRol: string) => {
  console.log("🚀 ~ getUsersByRole ~ idRol:", idRol);
  const dataRef = collection(FirebaseDB, FIREBASE_KEY);
  const querySnapshot = query(dataRef, where("idRol", "==", idRol));

  const snapshot = await getDocs(querySnapshot);

  const data = snapshot.docs.map((doc) => {
    const data = doc.data() as Department;

    return {
      ...data,
      id: doc.id,
    } as Department;
  });
  console.log("🚀 ~ data ~ data:", data);

  return data;
}; */

const create = async (data: DepartmentWithoutId) => {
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
};

const update = async (data: Partial<Department>) => {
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
  getById,
  create,
  update,
};
