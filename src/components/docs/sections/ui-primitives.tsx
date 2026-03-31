"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ComponentDoc } from "../component-doc";

// ─── Preview components ───────────────────────────────────────────────────────

function ButtonPreview() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}

function BadgePreview() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  );
}

function CardPreview() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>A short description of this card.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-600">Card body content goes here.</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Action</Button>
        <Button size="sm" variant="outline">Cancel</Button>
      </CardFooter>
    </Card>
  );
}

function InputPreview() {
  const [value, setValue] = useState("");
  return (
    <div className="max-w-sm space-y-3">
      <div className="space-y-1">
        <Label htmlFor="preview-default">Default</Label>
        <Input
          id="preview-default"
          placeholder="Type something…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="preview-disabled">Disabled</Label>
        <Input id="preview-disabled" value="Read-only value" disabled />
      </div>
      <div className="space-y-1">
        <Label htmlFor="preview-password">Password</Label>
        <Input id="preview-password" type="password" placeholder="Enter password…" />
      </div>
    </div>
  );
}

function SkeletonPreview() {
  return (
    <div className="max-w-sm space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-32 w-full rounded-lg" />
    </div>
  );
}

function SeparatorPreview() {
  return (
    <div className="max-w-sm space-y-4">
      <div className="space-y-2">
        <p className="text-sm font-medium">Above</p>
        <Separator />
        <p className="text-sm text-slate-500">Below</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm">Left</span>
        <Separator orientation="vertical" className="h-5" />
        <span className="text-sm">Right</span>
      </div>
    </div>
  );
}

function TooltipPreview() {
  return (
    <TooltipProvider>
      <div className="flex gap-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Tooltip on top (default)</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost">Bottom side</Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>Tooltip on bottom</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

function DialogPreview() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm Action</DialogTitle>
          <DialogDescription>
            This action cannot be undone. Are you sure you want to proceed?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button variant="destructive">Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Code strings ─────────────────────────────────────────────────────────────

const BUTTON_CODE = `// Variants
<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>

// States & composition
<Button disabled>Disabled</Button>
<Button asChild><a href="/page">Link button</a></Button>`;

const BADGE_CODE = `<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>`;

const CARD_CODE = `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>A short description.</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card body content.</p>
  </CardContent>
  <CardFooter>
    <Button size="sm">Action</Button>
    <Button size="sm" variant="outline">Cancel</Button>
  </CardFooter>
</Card>`;

const INPUT_CODE = `// Controlled
const [value, setValue] = useState("");

<Input
  placeholder="Type something…"
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>

// With label
<div className="space-y-1">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="user@example.com" />
</div>

// Disabled
<Input value="Read-only value" disabled />`;

const SKELETON_CODE = `// Avatar + text placeholder
<div className="flex items-center gap-3">
  <Skeleton className="h-10 w-10 rounded-full" />
  <div className="flex-1 space-y-2">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
  </div>
</div>

// Image placeholder
<Skeleton className="h-48 w-full rounded-lg" />`;

const SEPARATOR_CODE = `// Horizontal (default)
<Separator />

// Vertical — set a height
<div className="flex items-center gap-4">
  <span>Left</span>
  <Separator orientation="vertical" className="h-5" />
  <span>Right</span>
</div>`;

const TOOLTIP_CODE = `// Wrap once per page (or in a layout)
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Hover me</Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>Tooltip text here</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

// Different side
<TooltipContent side="bottom">Bottom tooltip</TooltipContent>`;

const DIALOG_CODE = `<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm Action</DialogTitle>
      <DialogDescription>
        This action cannot be undone. Are you sure?
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// Controlled
const [open, setOpen] = useState(false);
<Dialog open={open} onOpenChange={setOpen}>...</Dialog>`;

// ─── Section component ────────────────────────────────────────────────────────

export function UiPrimitivesDocs() {
  return (
    <>
      <ComponentDoc
        id="button"
        name="Button"
        description="Clickable element with multiple variants and sizes. Use asChild to render as an anchor or any other element."
        props={[
          { name: "variant",  type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"', required: false, defaultValue: '"default"', description: "Visual style" },
          { name: "size",     type: '"default" | "sm" | "lg" | "icon"', required: false, defaultValue: '"default"', description: "Size preset" },
          { name: "asChild",  type: "boolean", required: false, defaultValue: "false", description: "Renders as child element via Radix Slot" },
          { name: "disabled", type: "boolean", required: false, defaultValue: "false", description: "Disables the button" },
        ]}
        preview={<ButtonPreview />}
        code={BUTTON_CODE}
      />

      <ComponentDoc
        id="badge"
        name="Badge"
        description="Compact inline label for statuses, tags, or counts."
        props={[
          { name: "variant", type: '"default" | "secondary" | "outline" | "destructive"', required: false, defaultValue: '"default"', description: "Color variant" },
        ]}
        preview={<BadgePreview />}
        code={BADGE_CODE}
      />

      <ComponentDoc
        id="card"
        name="Card"
        description="Elevated surface with optional Header, Content, and Footer sub-components."
        props={[
          { name: "className", type: "string", required: false, description: "Extra classes on the card root" },
        ]}
        preview={<CardPreview />}
        code={CARD_CODE}
      />

      <ComponentDoc
        id="input"
        name="Input"
        description="Base text input. Use with Label for accessible forms. For react-hook-form integration see InputField."
        props={[
          { name: "type",        type: "HTMLInputTypeAttribute",               required: false, defaultValue: '"text"', description: "Native input type" },
          { name: "placeholder", type: "string",                               required: false, description: "Placeholder text" },
          { name: "disabled",    type: "boolean",                              required: false, defaultValue: "false", description: "Disables the input" },
          { name: "value",       type: "string",                               required: false, description: "Controlled value" },
          { name: "onChange",    type: "ChangeEventHandler<HTMLInputElement>", required: false, description: "Change handler for controlled usage" },
        ]}
        preview={<InputPreview />}
        code={INPUT_CODE}
      />

      <ComponentDoc
        id="skeleton"
        name="Skeleton"
        description="Animated loading placeholder. Size with Tailwind width/height/border-radius classes to match the content shape."
        props={[
          { name: "className", type: "string", required: false, description: "Tailwind classes controlling size and shape" },
        ]}
        preview={<SkeletonPreview />}
        code={SKELETON_CODE}
      />

      <ComponentDoc
        id="separator"
        name="Separator"
        description="Thin rule for visually dividing sections. Supports horizontal (default) and vertical orientations."
        props={[
          { name: "orientation", type: '"horizontal" | "vertical"', required: false, defaultValue: '"horizontal"', description: "Direction of the separator" },
          { name: "className",   type: "string",                    required: false, description: "Extra classes — use h-N for vertical height" },
        ]}
        preview={<SeparatorPreview />}
        code={SEPARATOR_CODE}
      />

      <ComponentDoc
        id="tooltip"
        name="Tooltip"
        description="Floating label on hover. Requires TooltipProvider as an ancestor (once per page is enough)."
        props={[
          { name: "side",       type: '"top" | "right" | "bottom" | "left"', required: false, defaultValue: '"top"', description: "Preferred side for the popover (on TooltipContent)" },
          { name: "sideOffset", type: "number",                               required: false, defaultValue: "4",    description: "Gap in px between trigger and tooltip (on TooltipContent)" },
        ]}
        preview={<TooltipPreview />}
        code={TOOLTIP_CODE}
      />

      <ComponentDoc
        id="dialog"
        name="Dialog"
        description="Modal overlay with focus trap and accessible markup. Supports both uncontrolled (DialogTrigger) and controlled (open/onOpenChange) usage."
        props={[
          { name: "open",         type: "boolean",                required: false, description: "Controlled open state" },
          { name: "onOpenChange", type: "(open: boolean) => void", required: false, description: "Called when open state changes" },
          { name: "defaultOpen",  type: "boolean",                required: false, defaultValue: "false", description: "Uncontrolled initial open state" },
        ]}
        preview={<DialogPreview />}
        code={DIALOG_CODE}
      />
    </>
  );
}
