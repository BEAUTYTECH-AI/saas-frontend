"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MessageSquare,
  Users,
  BarChart2,
  Settings,
} from "lucide-react";

const navItems = [
  {
    icon: MessageSquare,
    label: "Conversaciones",
    href: "/dashboard/conversations",
  },
  { icon: Users, label: "Contactos", href: "/dashboard/contacts" },
  { icon: BarChart2, label: "Reportes", href: "/dashboard/reports" },
  { icon: Settings, label: "Configuración", href: "/dashboard/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 flex flex-col h-full bg-brand-dark">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-white/10 flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-brand-gold shrink-0" />
        <span className="font-bold text-base text-white tracking-tight">
          BeautyChat
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-0.5">
        {navItems.map(({ icon: Icon, label, href }) => {
          const isActive = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand-purple text-white"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
