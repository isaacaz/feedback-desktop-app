import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/custom/theme/theme-provider";
import { BASE_URL } from "../../../lib/constants";

type LoaderProps = HTMLAttributes<HTMLDivElement>;

export const Loader: React.FC<LoaderProps> = (props) => {
  const { className, ...rest } = props;
  const { theme } = useTheme();
  return (
    <div
      {...rest}
      className={cn([
        "flex justify-center items-center h-screen bg-background",
        className,
      ])}
    >
      <div className="relative">
        <div className="animate-spin rounded-full  size-44 border-t-2 border-b-2 border-primary" />
        <div className="absolute top-0 left-0 right-0 bottom-0 grid place-items-center">
          {/*   <img
            src={`${BASE_URL}/img/logo-light.png`}
            className="size-20 animate-pulse dark:hidden"
            alt="Logo Upds"
          />
          <img
            src={`${BASE_URL}/img/logo-dark.png`}
            className="size-20 animate-pulse hidden dark:block"
            alt="Logo Upds"
          /> */}
        </div>
      </div>
    </div>
  );
};
