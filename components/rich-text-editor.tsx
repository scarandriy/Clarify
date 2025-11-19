"use client";

import { Textarea } from "@/components/ui/textarea";
import { Bold, Italic, Strikethrough, Link, List, ListOrdered } from "lucide-react";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function RichTextEditor({
  placeholder = "Write here...",
  className,
  value,
  onChange,
}: RichTextEditorProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center gap-1 rounded-md border border-border bg-background p-1">
        <button
          type="button"
          className="rounded px-2 py-1.5 hover:bg-muted"
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="rounded px-2 py-1.5 hover:bg-muted"
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="rounded px-2 py-1.5 hover:bg-muted"
          title="Strikethrough"
        >
          <Strikethrough className="h-4 w-4" />
        </button>
        <div className="mx-1 h-4 w-px bg-border" />
        <button
          type="button"
          className="rounded px-2 py-1.5 hover:bg-muted"
          title="Link"
        >
          <Link className="h-4 w-4" />
        </button>
        <div className="mx-1 h-4 w-px bg-border" />
        <button
          type="button"
          className="rounded px-2 py-1.5 hover:bg-muted"
          title="Bullet list"
        >
          <List className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="rounded px-2 py-1.5 hover:bg-muted"
          title="Numbered list"
        >
          <ListOrdered className="h-4 w-4" />
        </button>
        <div className="ml-auto flex items-center gap-2 px-2 text-xs text-muted-foreground">
          <span>{value?.length || 0}</span>
        </div>
      </div>
      <Textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="min-h-[200px] resize-none text-base"
      />
    </div>
  );
}

