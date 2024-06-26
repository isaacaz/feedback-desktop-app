/* import { PanelsTopLeft } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Menu } from "@/components/admin-panel/menu";

import { SidebarToggle } from "@/components/admin-panel/sidebar-toggle";
import { useStore } from "@/modules/shared/hooks/use-store";
import { useSidebarToggle } from "@/modules/shared/hooks/use-sidebar-toggle";
import { Link } from "react-router-dom";
import DepartmentSwitcher from "./department-switcher";

export function Sidebar() {
  const sidebar = useStore(useSidebarToggle, (state) => state);

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-20 h-screen -translate-x-full lg:translate-x-0 transition-[width] ease-in-out duration-300",
        sidebar?.isOpen === false ? "w-[90px]" : "w-72",
      )}
    >
      <SidebarToggle isOpen={sidebar?.isOpen} setIsOpen={sidebar?.setIsOpen} />

      <div className="relative h-full flex flex-col  pr-1 pb-4 overflow-y-auto shadow-md dark:shadow-zinc-800 space-y-2">
        <Button
          className={cn(
            "transition-transform ease-in-out duration-300 mb-0 h-[var(--header-height)]",
            sidebar?.isOpen === false ? "translate-x-1" : "translate-x-0",
          )}
          variant="link"
          asChild
        >
          <Link to="/dashboard" className="flex items-center gap-2">
            <PanelsTopLeft className="w-6 h-6 mr-1" />
            <h1
              className={cn(
                "font-bold text-lg whitespace-nowrap transition-[transform,opacity,display] ease-in-out duration-300",
                sidebar?.isOpen === false
                  ? "-translate-x-96 opacity-0 hidden"
                  : "translate-x-0 opacity-100",
              )}
            >
              SECAC
            </h1>
          </Link>
        </Button>

        <div className=" px-4">
          <DepartmentSwitcher className="w-full" />
        </div>

        <Menu isOpen={sidebar?.isOpen} />
      </div>
    </aside>
  );
}
 */