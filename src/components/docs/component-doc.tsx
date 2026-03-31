"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./code-block";

export interface PropDef {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
}

export interface ComponentDocProps {
  id: string;
  name: string;
  description: string;
  props: PropDef[];
  preview: ReactNode;
  code: string;
}

export function ComponentDoc({ id, name, description, props, preview, code }: ComponentDocProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const panelId = `${id}-panel`;

  return (
    <section id={id} className="scroll-mt-6 space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">{name}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>

      {props.length > 0 && (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                {["Name", "Type", "Required", "Default", "Description"].map((h) => (
                  <th key={h} className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {props.map((p) => (
                <tr key={p.name} className="bg-white hover:bg-slate-50">
                  <td className="px-4 py-2 font-mono text-xs font-medium text-slate-800">{p.name}</td>
                  <td className="px-4 py-2 font-mono text-xs text-violet-700">{p.type}</td>
                  <td className="px-4 py-2 text-xs">{p.required ? "Yes" : "No"}</td>
                  <td className="px-4 py-2 font-mono text-xs text-slate-500">{p.defaultValue ?? "—"}</td>
                  <td className="px-4 py-2 text-xs text-slate-600">{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="overflow-hidden rounded-lg border">
        <div role="tablist" className="flex border-b bg-slate-50">
          {(["preview", "code"] as const).map((t) => (
            <button
              key={t}
              id={`${id}-tab-${t}`}
              role="tab"
              type="button"
              aria-selected={tab === t}
              aria-controls={panelId}
              onClick={() => setTab(t)}
              className={cn(
                "px-4 py-2 text-sm font-medium capitalize transition-colors",
                tab === t
                  ? "border-b-2 border-slate-900 bg-white text-slate-900"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div id={panelId} role="tabpanel" className="p-4">
          {tab === "preview" ? preview : <CodeBlock code={code} />}
        </div>
      </div>
    </section>
  );
}
