/* import { Home } from "lucide-react";
import { Link } from "react-router-dom";
import { useActiveLink } from "../../hooks/use-active-link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { LinkItem, links } from "./links";
import { Can } from "@/modules/ability/can";

type NavLinkProps = LinkItem;

const NavLink: React.FC<NavLinkProps> = (props) => {
  const { can, development = false } = props;
  //console.log("🚀 ~ development:", development, import.meta.env.VITE_PROD);

  if (development && JSON.parse(import.meta.env.VITE_PROD)) return null;

  if (can)
    return (
      <Can I={can.action} a={can.module}>
        <NavLinkItem {...props} />
      </Can>
    );

  return <NavLinkItem {...props} />;
};

const NavLinkItem: React.FC<NavLinkProps> = (props) => {
  const { to, icon: Icon, title, label } = props;

  const { checkActiveLink } = useActiveLink();

  const isActiveLink = checkActiveLink(to);

  return (
    <Link
      to={to}
      className={cn([
        "flex items-center gap-3 rounded-lg p-3 text-muted-foreground  hover:text-primary dark:hover:text-primary-foreground hover:bg-muted dark:hover:bg-primary/30 transition-all duration-300",
        isActiveLink &&
          "bg-primary text-primary-foreground hover:text-muted hover:bg-primary/80 ",
      ])}
    >
      <Icon className="h-4 w-4" />
      {title}

      {label && (
        <Badge
          className={cn([
            "ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full hover:bg-background",
            isActiveLink &&
              "bg-background text-primary hover:text-primary dark:bg-primary-foreground",
          ])}
        >
          {label}
        </Badge>
      )}
    </Link>
  );
};
export default NavLink;
 */