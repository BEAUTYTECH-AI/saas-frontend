"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Inicio", href: "/dashboard" },
  {
    icon: MessageSquare,
    label: "Conversaciones",
    href: "/dashboard/conversations",
  },
  { icon: Users, label: "Contactos", href: "/dashboard/contacts" },
  { icon: BarChart3, label: "Reportes", href: "/dashboard/reports" },
  { icon: Settings, label: "Configuración", href: "/dashboard/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-sidebar-logo">
        <Image
          src="/logo.png"
          alt="BeautyChat logo"
          width={45}
          height={45}
          priority
        />
        <span>BeautyChat</span>
      </div>

      <nav className="dashboard-nav">
        {navItems.map(({ icon: Icon, label, href }) => {
          const isActive =
            href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`dashboard-nav-link${isActive ? " active" : ""}`}
            >
              <Icon />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
