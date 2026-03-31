import type { ReactNode } from "react";
import { DocsNav } from "./docs-nav";

export function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-10">
      <DocsNav />
      <div className="min-w-0 flex-1 space-y-16">{children}</div>
    </div>
  );
}
