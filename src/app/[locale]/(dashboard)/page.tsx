import { getTranslations } from "next-intl/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function DashboardPage() {
  const t = await getTranslations("private");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t("title")}</h1>
        <p className="text-slate-500 mt-1">{t("subtitle")}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t("profile")}</CardTitle>
            <CardDescription>{t("profileDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium text-slate-700">
                  {t("usernameLabel")}:
                </span>{" "}
                <span className="text-slate-500">admin</span>
              </p>
              <p>
                <span className="font-medium text-slate-700">
                  {t("roleLabel")}:
                </span>{" "}
                <span className="text-slate-500">{t("roleValue")}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t("quickActions")}</CardTitle>
            <CardDescription>{t("quickActionsDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-500">
              Use the sidebar to navigate between sections.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
