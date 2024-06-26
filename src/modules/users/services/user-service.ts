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
import { User, UserWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase";
//import roleService from "@/modules/roles/services/role-service";
import { sanitizeData } from "@/lib/sanitize-data";
import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";

const FIREBASE_KEY = "Users";

export type GetAllParams = {
  where?: {
    field: "idDepartment";
    operator: "<" | "<=" | "==" | "!=" | ">" | ">=";
    value: string;
  }[],
  joins?: {
    field: "rol"
  }[]
}

const getAll = async (params?: FirebaseParamsQuery<UserWithoutId>) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const queryFilters: any[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        queryFilters.push(where(filter.field, filter.operator, filter.value));
      });
    }

    //  const joins = params?.joins?.map(j => j.field) ?? ["rol"];

    const finalQuery = query(dataRef, ...queryFilters);

    const snapshot = await getDocs(finalQuery);

    const data = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data() as User;

        //  const rol = joins.includes("rol") ? await roleService.getById(data.idRol) : undefined;

        return {
          ...data,
          id: doc.id,
          //  rol,
        } as User;
      }),
    );

    return data;
  } catch (e: any) {
    console.log("🚀 ~ getAll ~ e:", e, params);
    throw e;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("User not found");

  const data = snapshot.data() as User;

  //const rol = await roleService.getById(data.idRol);

  return {
    ...data,
    id: snapshot.id,
    //   rol,
  } as User;
};

const existUser = async (email: string) => {
  const dataRef = collection(FirebaseDB, FIREBASE_KEY);
  const querySnapshot = query(dataRef, where("email", "==", email));

  const snapshot = await getDocs(querySnapshot);

  return snapshot.docs.length > 0;
};

const getUsersByRole = async (idRol: string) => {
  console.log("🚀 ~ getUsersByRole ~ idRol:", idRol);
  const dataRef = collection(FirebaseDB, FIREBASE_KEY);
  const querySnapshot = query(dataRef, where("idRol", "==", idRol));

  const snapshot = await getDocs(querySnapshot);

  const data = snapshot.docs.map((doc) => {
    const data = doc.data() as User;

    return {
      ...data,
      id: doc.id,
    } as User;
  });
  console.log("🚀 ~ data ~ data:", data);

  return data;
};

const create = async (data: UserWithoutId) => {
  try {
    const existAccount = await existUser(data.email);

    if (existAccount) {
      const error = new Error("User already exists");
      // @ts-ignore
      error.code = "auth/email-already-in-use";
      throw error;
    }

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

const update = async (data: Partial<User>) => {
  if (!data.id) return;

  try {
    await updateDoc(doc(FirebaseDB, FIREBASE_KEY, data.id), sanitizeData(data));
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
  getUsersByRole,

};
