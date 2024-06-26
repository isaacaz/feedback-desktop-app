import { departmentSchema } from "@/modules/departments/data/schema";
//import { roleSchema } from "@/modules/roles/data/schema";
import { z } from "zod";

export const userSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  email: z.string(),
  position: z.string().optional(),
  idRol: z.string(),
  // rol: roleSchema.optional().nullable(),
  provider: z.enum(["google.com", "microsoft.com"]).optional(),
  idDepartment: z.string(),
  department: departmentSchema.optional().nullable(),
  /* permissions: z.array(permissionSchema).default([]), */
});

export type User = z.infer<typeof userSchema>;
export type UserWithoutId = Omit<User, "id">;
