import { DocsLayout } from "@/components/docs/docs-layout";
import { FormFieldsDocs } from "@/components/docs/sections/form-fields";
import { UiPrimitivesDocs } from "@/components/docs/sections/ui-primitives";

export default function DevDocsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Component Docs</h1>
        <p className="mt-1 text-slate-500">
          Reference for all UI components — live previews and copy-paste code examples.
        </p>
      </div>
      <DocsLayout>
        <FormFieldsDocs />
        <UiPrimitivesDocs />
      </DocsLayout>
    </div>
  );
}
