import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import RouteIcon from "@mui/icons-material/Route";
import TwoWheelerIcon from "@mui/icons-material/TwoWheeler";
import SettingsIcon from "@mui/icons-material/Settings";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";
import type { SvgIconComponent } from "@mui/icons-material";

export type AdminNavLinkItem = {
  type: "link";
  label: string;
  href: string;
  icon: SvgIconComponent;
};

export type AdminNavGroupItem = {
  type: "group";
  label: string;
  icon: SvgIconComponent;
  children: {
    label: string;
    href: string;
    icon?: SvgIconComponent;
  }[];
};

export type AdminNavEntry = AdminNavLinkItem | AdminNavGroupItem;

export const ADMIN_NAV_ITEMS: AdminNavEntry[] = [
  { type: "link", label: "Início", href: "/admin", icon: DashboardIcon },
  { type: "link", label: "Pedidos", href: "/admin/pedidos", icon: ReceiptLongIcon },
  { type: "link", label: "Rotas", href: "/admin/rotas", icon: RouteIcon },
  { type: "link", label: "Clientes", href: "/admin/clientes", icon: PeopleIcon },
  {
    type: "group",
    label: "Cadastro",
    icon: AppRegistrationIcon,
    children: [
      {
        label: "Motoboys",
        href: "/admin/cadastro/motoboys",
        icon: TwoWheelerIcon,
      },
      {
        label: "Usuários",
        href: "/admin/cadastro/usuarios",
        icon: PersonIcon,
      },
    ],
  },
  { type: "link", label: "Configurações", href: "/admin/configuracoes", icon: SettingsIcon },
  {
    type: "link",
    label: "Registrar Empresa",
    href: "/admin/cadastro/registro-empresa",
    icon: BusinessIcon,
  },
];

export function isPathActive(pathname: string, href: string): boolean {
  if (href === "/admin") {
    return pathname === "/admin";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isGroupActive(pathname: string, children: { href: string }[]): boolean {
  return children.some((child) => isPathActive(pathname, child.href));
}
