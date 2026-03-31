"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface NavItem { id: string; name: string }
interface NavSection { label: string; items: NavItem[] }

const NAV_SECTIONS: NavSection[] = [
  {
    label: "Smart Form Fields",
    items: [
      { id: "form",               name: "Form" },
      { id: "input-field",        name: "InputField" },
      { id: "radio-field",        name: "RadioField" },
      { id: "checkbox-field",     name: "CheckboxField" },
      { id: "switch-field",       name: "SwitchField" },
      { id: "select-field",       name: "SelectField" },
      { id: "async-select-field", name: "AsyncSelectField" },
      { id: "date-field",         name: "DateField" },
    ],
  },
  {
    label: "UI Primitives",
    items: [
      { id: "button",    name: "Button" },
      { id: "badge",     name: "Badge" },
      { id: "card",      name: "Card" },
      { id: "input",     name: "Input" },
      { id: "skeleton",  name: "Skeleton" },
      { id: "separator", name: "Separator" },
      { id: "tooltip",   name: "Tooltip" },
      { id: "dialog",    name: "Dialog" },
    ],
  },
];

export function DocsNav() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const allIds = NAV_SECTIONS.flatMap((s) => s.items.map((i) => i.id));
    const intersecting = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        });
        // Pick the topmost intersecting section (first in DOM order)
        const topmost = allIds.find((id) => intersecting.has(id));
        if (topmost) setActiveId(topmost);
      },
      { rootMargin: "-10% 0px -75% 0px" }
    );

    allIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Component docs navigation" className="sticky top-6 w-44 shrink-0 self-start space-y-6">
      {NAV_SECTIONS.map((section) => (
        <div key={section.label}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {section.label}
          </p>
          <ul className="space-y-0.5">
            {section.items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "block rounded px-2 py-1 text-sm transition-colors",
                    activeId === item.id
                      ? "bg-slate-100 font-medium text-slate-900"
                      : "text-slate-500 hover:text-slate-800"
                  )}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
