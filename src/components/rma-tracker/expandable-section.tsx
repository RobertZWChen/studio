"use client";

import { cn } from "@/lib/utils";

interface ExpandableSectionProps {
  title: string;
  content: string;
  onExpand: () => void;
  className?: string;
}

export function ExpandableSection({ title, content, onExpand, className }: ExpandableSectionProps) {
  return (
    <div className={cn("flex flex-col h-full rounded-lg overflow-hidden border-2 border-accent", className)}>
      <h3 className="text-center bg-muted py-1 font-bold">{title}</h3>
      <button
        onClick={onExpand}
        className="flex-grow p-2 text-left bg-card hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <p className="text-sm line-clamp-6">{content}</p>
      </button>
    </div>
  );
}
