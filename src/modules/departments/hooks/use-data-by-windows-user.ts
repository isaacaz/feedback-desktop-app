import { Command } from '@tauri-apps/api/shell';
import { useQuery } from "@tanstack/react-query";
import departmentService from '../services/department-service';
import userService from '@/modules/users/services/user-service';
import { useAppStore } from '@/store/use-app-store';
import { useDebugger } from '@/store/use-debugger';


export const useDataByWindowsUser = () => {
    const { fakeUser } = useDebugger()
    return useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            let email: string = ""
console.log(1);
            try {
                const commandResponse = await new Command('get-user', [
                    "/upn"
                ]).execute()

                console.log(commandResponse);

                if (commandResponse.code === 1) throw new Error("No se pudo obtener el usuario de Windows. Asegurate de iniciar sesión en Windows con tu cuenta de la empresa.")

                email = commandResponse.stdout.replace(/[\r\n]+/g, '')
            } catch (e) {
                console.log("🚀 ~ queryFn: ~ e:", e)
                email = "";

                // FAKE EMAIL
                //email = "dante.arias@upds.edu.bo"
            }

            if (fakeUser?.email) {
                email = fakeUser.email
            }

            let name: string = ""

            try {
                const commandResponse = await new Command('get-user').execute()
                if (commandResponse.code === 1) throw new Error("No se pudo obtener el nombre de  usuario de Windows. Asegurate de iniciar sesión en Windows con tu cuenta de la empresa.")

                name = commandResponse.stdout.replace(/[\r\n]+/g, '');
            } catch (e) {
                name = ""
            }

            if (email === "") {
                throw new Error("No se pudo obtener el usuario de Windows. Asegurate de iniciar sesión en Windows con tu cuenta de la empresa.")
            }

            if (name === "") {
                throw new Error("No se pudo obtener el nombre del usuario de Windows. Asegurate de iniciar sesión en Windows con tu cuenta de la empresa.")
            }
            console.log("🚀 ~ queryFn: ~ email:", email)

            const users = await userService.getAll({
                where: [
                    {
                        field: "email",
                        operator: "==",
                        value: email
                    }
                ]
            })
            console.log("🚀 ~ queryFn: ~ users:", users)
            if (users.length === 0) throw new Error("No se encontró el usuario en la base de datos")

            const user = users[0]

            const deparment = await departmentService.getById(user.idDepartment)

            if (!deparment) throw new Error("No se encontró el departamento del usuario")

            return {
                deparment,
                user
            }
        },
        // CACHIN 1 HOUR
        staleTime: 60 * 60 * 1000
    })
}