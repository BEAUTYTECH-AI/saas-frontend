"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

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
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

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
    <header className="h-14 shrink-0 bg-white border-b border-border px-6 flex items-center justify-end gap-4">
      {userInfo && (
        <div className="text-right">
          <p className="text-sm font-medium leading-none text-foreground">
            {userInfo.fullName}
          </p>
          {userInfo.orgName && (
            <p className="text-xs mt-0.5 text-brand-secondary">
              {userInfo.orgName}
            </p>
          )}
        </div>
      )}

      <Avatar className="h-8 w-8">
        <AvatarFallback className="bg-brand-purple text-white text-xs font-semibold">
          {userInfo?.initials ?? "…"}
        </AvatarFallback>
      </Avatar>

      <button
        onClick={handleLogout}
        aria-label="Cerrar sesión"
        className="text-brand-secondary hover:text-brand-purple transition-colors"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </header>
  );
}
