import { z } from "zod";

export const deviceSchema = z.object({
  id: z.string(),
  idDepartment: z.string(),
  idUser: z.string(), //  Id del usuario al que se califican el formulario de satisfacción del cliente
  name: z.string(), // Nombre del punto del dispositivo
  deviceId: z.string(), // ID único del dispositivo solicitado
  deviceName: z.string(), // Nombre del dispositivo solicitado
  //department: departmentSchema.optional(), // Información del departamento asociado al dispositivo
  date: z.date(), // Fecha de solicitud
  status: z.enum(["Pendiente", "Aprobado", "Rechazado", "Eliminado"]),
  cont: z.number(),
  idUserMachine: z.string(), // Id del usuario de la máquina
  isOnline: z.boolean(),
  lastActivity: z.date(),
});

export type Device = z.infer<typeof deviceSchema>;
export type DeviceWithoutId = Omit<Device, "id">;
