"use client";

import { useTranslations } from "next-intl";
import { logoutAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const t = useTranslations("nav");

  return (
    <form action={logoutAction}>
      <Button type="submit" variant="outline">
        {t("signOut")}
      </Button>
    </form>
  );
}
