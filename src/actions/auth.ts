"use server";

import { login, logout } from "@/lib/auth";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";

export async function loginAction(
  username: string,
  password: string
): Promise<{ error: string } | void> {
  const success = await login(username, password);
  if (!success) {
    return { error: "invalid" };
  }
  const locale = await getLocale();
  redirect({ href: "/", locale });
}

export async function logoutAction(): Promise<void> {
  await logout();
  const locale = await getLocale();
  redirect({ href: "/login", locale });
}
