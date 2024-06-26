/* "use client";

import { cn } from "@/lib/utils";

import { Footer } from "@/components/admin-panel/footer";
import { Sidebar } from "@/components/admin-panel/sidebar";
import { useStore } from "../../hooks/use-store";
import { useSidebarToggle } from "../../hooks/use-sidebar-toggle";
import { Outlet } from "react-router-dom";
import { Suspense } from "react";
import { Loader } from "../../components/loader";

export default function AdminV2() {
  const sidebar = useStore(useSidebarToggle, (state) => state);

  return (
    <>
      <Sidebar />
      <main
        className={cn(
          "min-h-[calc(100vh_-_56px)] bg-zinc-50 dark:bg-background transition-[margin-left] ease-in-out duration-300",
          sidebar?.isOpen === false ? "lg:ml-[90px]" : "lg:ml-72",
        )}
      >
        <Suspense
          fallback={
            <Loader className="h-[calc(100svh-var(--header-height))]" />
          }
        >
          <div className=" flex-1 ">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <footer
        className={cn(
          "transition-[margin-left] ease-in-out duration-300",
          sidebar?.isOpen === false ? "lg:ml-[90px]" : "lg:ml-72",
        )}
      >
        <Footer />
      </footer>
    </>
  );
}
 */