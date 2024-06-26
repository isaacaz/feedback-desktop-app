/* MOVE TYPE TO GENERIC 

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

*/

import type { OrderByDirection, WhereFilterOp } from "firebase/firestore";

export type FirebaseParamsQuery<T = string> = {
  where?: {
    field: T extends string ? string : keyof T;
    operator: WhereFilterOp,
    value: string;
  }[],
  joins?: {
    field: string
  }[],
  limit?: number;
  orderBy?: {
    field: T extends string ? string : keyof T;
    direction: OrderByDirection
  }
}
/* 
export type FirebaseParamsQueryWithDefaultTypeStringOrGeneric<T = string> = {
  where?: {
    field: T extends string ? string : keyof T;
    operator: WhereFilterOp,
    value: string;
  }[],
  joins?: {
    field: string
  }[],
  limit?: number;
  orderBy?: {
    field: T extends string ? string : keyof T;
    direction: OrderByDirection
  }
} */