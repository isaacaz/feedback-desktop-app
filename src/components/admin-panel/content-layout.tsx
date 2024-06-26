import { Navbar } from "@/components/admin-panel/navbar";
import BreadCrumb from "../custom/breadcrumb";
import { cn } from "@/lib/utils";

interface ContentLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  children: React.ReactNode;
  breadcrumbItems?: { title: string; link: string }[];
  navbar?: boolean;
  className?: string;
  classNameContainer?: string;
  filled?: boolean;
}

export function ContentLayout({
  title = "",
  children,
  breadcrumbItems,
  navbar = true,
  className,
  classNameContainer,
  style,
  filled = false,
}: ContentLayoutProps) {
  const hasBreadcrumb = breadcrumbItems?.length;
  return (
    <div>
      {navbar && <Navbar title={title} />}
      <div
        className={cn([
          "container  pb-8 px-4 sm:px-8",
          hasBreadcrumb && " pt-8",
          classNameContainer
        ])}
        style={style}
      >
        {breadcrumbItems && <BreadCrumb items={breadcrumbItems} />}

        {!filled ? (
          <main
            className={cn([
              "p-8 mt-8 rounded-lg border bg-card text-card-foreground shadow-sm h-full",
              className,
            ])}
          >
            {children}
          </main>
        ) : (
          <main className={cn(["pt-8", className])}>{children}</main>
        )}
      </div>
    </div>
  );
}
