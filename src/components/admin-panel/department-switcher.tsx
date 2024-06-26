/* "use client";

import * as React from "react";
import {
  CaretSortIcon,
  CheckIcon,
  PlusCircledIcon,
} from "@radix-ui/react-icons";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDepartments } from "@/modules/departments/hooks/use-departments";
import { Department } from "@/modules/departments/data/schema";
import { usePageStore } from "@/store/use-page-store";

const groups = [
  {
    label: "Departments",
    departamentos: [
      {
        label: "Acme Inc.",
        value: "acme-inc",
      },
      {
        label: "Monsters Inc.",
        value: "monsters",
      },
    ],
  },
];

type PopoverTriggerProps = React.ComponentPropsWithoutRef<
  typeof PopoverTrigger
>;

interface DepartmentSwitcherProps extends PopoverTriggerProps {}

export default function DepartmentSwitcher({
  className,
}: DepartmentSwitcherProps) {
  const [open, setOpen] = React.useState(false);
  const { selectedDepartment, setSelectedDepartment } = usePageStore();

  const departmentsQuery = useDepartments();

  const departments = departmentsQuery.data ?? [];

  React.useEffect(() => {
    if (departments.length > 0 && !selectedDepartment?.id)
      setSelectedDepartment(departments[0]);
  }, [departments, selectedDepartment, setSelectedDepartment]);

  if (!selectedDepartment) return null;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="Select a departamento"
          className={cn("w-[200px] justify-between", className)}
        >
          <Avatar className="mr-2 h-5 w-5">          
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          {selectedDepartment?.name}
          <CaretSortIcon className="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandList>
            <CommandInput placeholder="Search departamento..." />
            <CommandEmpty>No departamento found.</CommandEmpty>

            <CommandGroup heading={"Departamentos"}>
              {departments.map((department) => (
                <CommandItem
                  key={department.id}
                  onSelect={() => {
                    setSelectedDepartment(department);
                    setOpen(false);
                  }}
                  className="text-sm"
                >
                  <Avatar className="mr-2 h-5 w-5">
                    <AvatarImage
                      src={`https://avatar.vercel.sh/${department.name}.png`}
                      alt={department.name}
                      className="grayscale"
                    />
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  {department.name}
                  <CheckIcon
                    className={cn(
                      "ml-auto h-4 w-4",
                      selectedDepartment.name === department.name
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
 */