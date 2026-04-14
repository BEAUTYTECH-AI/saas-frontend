"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

const PAGE_NAMES: Record<string, string> = {
  "/dashboard": "Inicio",
  "/dashboard/conversations": "Conversaciones",
  "/dashboard/contacts": "Contactos",
  "/dashboard/reports": "Reportes",
  "/dashboard/settings": "Configuración",
};

type UserInfo = {
  fullName: string;
  orgName: string;
  initials: string;
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  const pageTitle = PAGE_NAMES[pathname] ?? "Dashboard";

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;

      const fullName: string =
        user.user_metadata?.full_name ??
        user.user_metadata?.name ??
        user.email ??
        "";

      const orgName: string =
        user.user_metadata?.organization_name ??
        user.user_metadata?.org_name ??
        "";

      setUserInfo({
        fullName,
        orgName,
        initials: fullName ? getInitials(fullName) : "?",
      });
    });
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <header className="dashboard-header">
      <span className="dashboard-header-title">{pageTitle}</span>

      <div className="dashboard-header-right">
        {userInfo && (
          <div className="dashboard-header-user">
            <p className="dashboard-header-name">{userInfo.fullName}</p>
            {userInfo.orgName && (
              <p className="dashboard-header-org">{userInfo.orgName}</p>
            )}
          </div>
        )}

        <div className="dashboard-avatar">{userInfo?.initials ?? "…"}</div>

        <button
          onClick={handleLogout}
          aria-label="Cerrar sesión"
          className="dashboard-logout-btn"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
