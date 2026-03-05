"use client";

import { useTranslations } from "next-intl";
import { LogoutButton } from "@/components/logout-button";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

export function Navbar() {
  const t = useTranslations("nav");

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-white px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mx-1 h-4" />
      <span className="font-semibold text-slate-800">{t("appName")}</span>

      <div className="ml-auto flex items-center gap-3">
        <LocaleSwitcher />
        <Separator orientation="vertical" className="h-4" />
        <LogoutButton />
      </div>
    </header>
  );
}
