import { ModeToggle } from "@/components/custom/mode-toggle";
import { UserNav } from "@/components/admin-panel/user-nav";
import { useAppStore } from "@/store/use-app-store";

interface NavbarProps {
  title: string;
}

export function Navbar({ title }: NavbarProps) {

  return (
    <header className="z-10 h-[var(--header-height)] supports-backdrop-blur:bg-background/60 sticky top-0 w-full shadow dark:shadow-secondary bg-background/95 backdrop-blur">
      <div className="mx-4 sm:mx-8 flex  items-center  h-full">
        <div className="flex items-center space-x-4 lg:space-x-0">

          <h1 className="font-bold">{title}</h1>
        </div>
        <div className="flex flex-1 items-center space-x-2 justify-end">
          <ModeToggle />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
