import Copyrigth from "@/modules/shared/components/copyrigth";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <div className="supports-backdrop-blur:bg-background/60 z-20 w-full shadow bg-background/95 backdrop-blur">
      <div className="mx-4 md:mx-8 flex h-14 items-center">
        <Copyrigth className="text-xs md:text-sm leading-loose text-muted-foreground text-left" />
      </div>
    </div>
  );
}
