"use client";

import { useTranslations } from "next-intl";
import { LayoutDashboard, Users, User, Settings, SquareStack, ListTodo, FileText, BookOpen } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  const navItems = [
    { label: t("dashboard"),  href: "/",           icon: LayoutDashboard },
    { label: t("components"), href: "/components",  icon: SquareStack },
    { label: t("users"),      href: "/users",       icon: Users },
    { label: t("todos"),      href: "/todos",       icon: ListTodo },
    { label: t("posts"),      href: "/posts",       icon: FileText },
    { label: t("profile"),    href: "/profile",     icon: User },
    { label: t("settings"),   href: "/settings",    icon: Settings },
  ] as const;

  const devItems = [
    { label: t("docs"), href: "/dev/docs", icon: BookOpen },
  ] as const;

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-4 py-3">
        <span className="text-base font-bold tracking-tight text-slate-900">
          {t("appName")}
        </span>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t("menuGroup")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link href={item.href}>
                      <item.icon className="size-4" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t("devGroup")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {devItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link href={item.href}>
                      <item.icon className="size-4" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
