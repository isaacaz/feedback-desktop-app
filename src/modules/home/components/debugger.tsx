import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Code2 } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Check, ChevronsUpDown } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { cn } from "@/lib/utils"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { useDepartments } from "@/modules/departments/hooks/use-departments"
import { useUsers } from "@/modules/users/hooks/use-users"
import { useEffect } from "react"
import { FakeUser, useDebugger } from "@/store/use-debugger"
import { relaunch } from '@tauri-apps/api/process';

const FormSchema = z.object({
    idDepartment: z.string().min(1),
    email: z.string().min(1)
})

const FormDebugger = () => {
    console.log('start deugger');
    const { setFakeUser, fakeUser } = useDebugger()
    const form = useForm<FakeUser>({
        resolver: zodResolver(FormSchema),
        defaultValues: fakeUser

    })
    console.log("🚀 ~ FormDebugger ~ fakeUser:", fakeUser)

    const departmentsQuery = useDepartments()
    const departments = departmentsQuery.data ?? []

    const usersQuery = useUsers({
        where: [
            {
                field: "idDepartment",
                operator: "==",
                value: form.watch("idDepartment"),
            },
        ],
    }, {
        enabled: Boolean(form.watch("idDepartment"))
    })

    const users = usersQuery.data ?? []

    const onSubmit = async (data: FakeUser) => {
        setFakeUser(data)
        await relaunch()
    }

    useEffect(() => {
        if (!form.watch("idDepartment")) return
        const email = form.getValues("email")

        if (!users.find(user => user.email === email)) {
            form.setValue("email", "")
        }
    }, [form.watch("idDepartment")])


    return (
        <>
            <DialogHeader>
                <DialogTitle>Simular usuario</DialogTitle>
            </DialogHeader>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 my-5">
                    <FormField
                        control={form.control}
                        name="idDepartment"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>Departamento</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                                variant="outline"
                                                role="combobox"
                                                className={cn(
                                                    "w-full justify-between",
                                                    !field.value && "text-muted-foreground"
                                                )}
                                            >
                                                {field.value
                                                    ? departments.find(
                                                        (department) => department.id === field.value
                                                    )?.name
                                                    : "Selecciona un departamento"}
                                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                            </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-full p-0">
                                        <Command>
                                            <CommandInput placeholder="Buscar..." />
                                            <CommandEmpty>No hay data.</CommandEmpty>
                                            <CommandList>
                                                <CommandGroup>
                                                    {departments.toSorted((a, b) => a.name.localeCompare(b.name)).map((department) => (
                                                        <CommandItem
                                                            value={department.name}
                                                            key={department.id}
                                                            onSelect={() => {
                                                                form.setValue("idDepartment", department.id)
                                                            }}
                                                        >
                                                            <Check
                                                                className={cn(
                                                                    "mr-2 h-4 w-4",
                                                                    department.id === field.value
                                                                        ? "opacity-100"
                                                                        : "opacity-0"
                                                                )}
                                                            />
                                                            {department.name}
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </CommandList>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                                <FormDescription>
                                    El departamento a simular
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>Usuario</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                                variant="outline"
                                                role="combobox"
                                                className={cn(
                                                    "w-full justify-between",
                                                    !field.value && "text-muted-foreground"
                                                )}
                                            >
                                                {field.value
                                                    ? users.find(
                                                        (user) => user.email === field.value
                                                    )?.email
                                                    : "Selecciona un Usuario"}
                                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                            </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-full p-0">
                                        <Command>
                                            <CommandInput placeholder="Buscar..." />
                                            <CommandEmpty>No hay data.</CommandEmpty>
                                            <CommandList>
                                                <CommandGroup>
                                                    {users.toSorted((a, b) => a.name.localeCompare(b.name)).map((user) => (
                                                        <CommandItem
                                                            value={user.name}
                                                            key={user.id}
                                                            onSelect={() => {
                                                                form.setValue("email", user.email)
                                                            }}
                                                        >
                                                            <Check
                                                                className={cn(
                                                                    "mr-2 h-4 w-4",
                                                                    user.id === field.value
                                                                        ? "opacity-100"
                                                                        : "opacity-0"
                                                                )}
                                                            />
                                                            {user.email}
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </CommandList>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                                <FormDescription>
                                    El departamento a simular
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button type="submit">Confirmar</Button>
                    <Button type="button" variant="destructive" className="ml-2" onClick={async () => {
                        setFakeUser(null)
                        await relaunch()
                    }}>Limpiar</Button>
                </form>
            </Form>



        </>

    )
}

const Debugger = () => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="size-10 rounded-full" size="icon">
                    <Code2 size={20} />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <FormDebugger />
            </DialogContent>
        </Dialog>

    )
}

export default Debugger