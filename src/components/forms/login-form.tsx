"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";

import { loginAction } from "@/actions/auth";
import { Form, InputField } from "@/components/ui/form-fields";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const t = useTranslations("login");
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);
    const result = await loginAction(values.username, values.password);
    if (result?.error) setServerError(t("invalidCredentials"));
  }

  return (
    <Card className="w-full max-w-sm shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form form={form} onSubmit={onSubmit}>
          <InputField<LoginFormValues>
            name="username"
            label={t("username")}
            placeholder={t("usernamePlaceholder")}
            autoComplete="username"
            suppressHydrationWarning
            required
          />
          <InputField<LoginFormValues>
            name="password"
            type="password"
            label={t("password")}
            placeholder={t("passwordPlaceholder")}
            autoComplete="current-password"
            suppressHydrationWarning
            required
          />

          {serverError && (
            <p className="text-sm font-medium text-destructive">{serverError}</p>
          )}

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? t("submitting") : t("submit")}
          </Button>
        </Form>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {t("demo")} <span className="font-mono">admin</span> /{" "}
          <span className="font-mono">password</span>
        </p>
      </CardContent>
    </Card>
  );
}
