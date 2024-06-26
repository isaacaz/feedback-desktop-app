import { cn } from "@/lib/utils";
import { HtmlHTMLAttributes } from "react";

type Props = HtmlHTMLAttributes<HTMLSpanElement>;

const Copyrigth: React.FC<Props> = ({ className, ...props }) => {
  return (
    <span className={cn([className])} {...props}>
      Sistema de Evaluación de la Calidad de Atención al Cliente v1.0 ©{" "}
      {new Date().getFullYear()}. Desarrollado por{" "}
      <a href="mailto:danteariastarifa@gmail.com" tabIndex={-1}>
        Dante Emanuel Arias Tarifa
      </a>
    </span>
  );
};
export default Copyrigth;
