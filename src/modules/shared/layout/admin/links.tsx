import { ChatBubbleIcon } from "@radix-ui/react-icons";
import {
  Bell,
  Calendar,
  HelpCircle,
  Home,
  Lock,
  Newspaper,
  Package,
  ShieldCheck,
  Package2,
  Users,
  Users2,
  Wrench,
} from "lucide-react";

export type LinkItem = {
  title: string;
  to: string;
  icon: React.ElementType;
  label?: React.ReactNode;
  can?: {
    module: string;
    action: string;
  };
  development?: boolean;
};

export const links: LinkItem[] = [
  {
    title: "Dashboard",
    to: "/",
    icon: Home,
    can: {
      module: "DASHBOARD",
      action: "LISTAR",
    },
  },
  {
    title: "Comunicados",
    to: "/comunicados",
    icon: Newspaper,
    can: {
      module: "COMUNICADO",
      action: "LISTAR",
    },
  },
  {
    title: "Calendario Académico",
    to: "/calendario-academico",
    icon: Calendar,
    can: {
      module: "CALENDARIO",
      action: "LISTAR",
    },
  },
  {
    title: "Chat",
    to: "/chat",
    icon: ChatBubbleIcon,
    can: {
      module: "CHAT",
      action: "LISTAR",
    },
  },
  {
    title: "Notificaciones",
    to: "/notificaciones",
    icon: Bell,
    can: {
      module: "NOTIFICACION",
      action: "LISTAR",
    },
  },
  {
    title: "Preguntas Frecuentes",
    to: "/faq",
    icon: HelpCircle,
    can: {
      module: "PREGUNTA_FRECUENTE",
      action: "LISTAR",
    },
  },

  {
    title: "Usuarios",
    to: "/usuarios",
    icon: Users2,
    can: {
      module: "USUARIO",
      action: "LISTAR",
    },
  },

  {
    title: "Roles",
    to: "/roles",
    icon: ShieldCheck,
    can: {
      module: "ROL",
      action: "LISTAR",
    },
  },
  {
    title: "Permisos",
    to: "/permisos",
    icon: Lock,
    can: {
      module: "PERMISO",
      action: "LISTAR",
    },
  },
  {
    title: "Permisos Modulos",
    to: "/permisos-modulos",
    icon: Package2,
    can: {
      module: "PERMISO_MODULO",
      action: "LISTAR",
    },
  },
  {
    title: "Testing",
    to: "/testing",
    icon: Wrench,
    development: true,
  },
];

const linksWithSubLinks = [
  {
    title: "Roles & Permisos",
    icon: Users,
    subLinks: [
      {
        title: "Roles",
        to: "/roles",
        icon: Users,
      },
      {
        title: "Permisos",
        to: "/permisos",
        icon: Users,
      },
      {
        title: "Permisos Modulos",
        to: "/permisos-modulos",
        icon: Users,
      },
    ],
  },
];
