"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { usePosts } from "@/hooks/usePosts";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const USER_IDS = Array.from({ length: 10 }, (_, i) => i + 1);

export default function PostsPage() {
  const t = useTranslations("posts");
  const { data, isLoading, isError } = usePosts();

  const [search, setSearch] = useState("");
  const [userFilter, setUserFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter((post) => {
      const matchesSearch =
        !search || post.title.toLowerCase().includes(search.toLowerCase());
      const matchesUser =
        userFilter === "all" || post.userId === Number(userFilter);
      return matchesSearch && matchesUser;
    });
  }, [data, search, userFilter]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder={t("searchPlaceholder")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <Select value={userFilter} onValueChange={setUserFilter}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder={t("filterByUser")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all")}</SelectItem>
            {USER_IDS.map((id) => (
              <SelectItem key={id} value={String(id)}>
                {t("user")} {id}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-md border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-4 py-3 font-medium w-12">#</th>
              <th className="text-left px-4 py-3 font-medium w-24">{t("colUser")}</th>
              <th className="text-left px-4 py-3 font-medium">{t("colTitle")}</th>
              <th className="text-left px-4 py-3 font-medium hidden md:table-cell">{t("colBody")}</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                  {t("loading")}
                </td>
              </tr>
            )}
            {isError && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-destructive">
                  {t("error")}
                </td>
              </tr>
            )}
            {!isLoading && !isError && filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                  {t("noResults")}
                </td>
              </tr>
            )}
            {filtered.map((post) => (
              <tr key={post.id} className="border-t hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 text-muted-foreground">{post.id}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
                    {t("user")} {post.userId}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium capitalize">{post.title}</td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell truncate max-w-xs">
                  {post.body}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Result count */}
      {!isLoading && (
        <p className="text-sm text-muted-foreground">
          {t("showing", { count: filtered.length, total: data?.length ?? 0 })}
        </p>
      )}
    </div>
  );
}
