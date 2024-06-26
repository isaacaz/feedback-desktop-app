import { useLocation } from "react-router-dom";

export const useActiveLink = () => {
  const { pathname } = useLocation();

  const checkActiveLink = (nav: string) => {
    const pathArray = pathname.split("/").filter((item) => item !== "");

    if (nav === "/" && pathArray.length < 1) return true;

    return pathArray.includes(nav.replace(/^\//, ""));
  };

  return { checkActiveLink };
};
