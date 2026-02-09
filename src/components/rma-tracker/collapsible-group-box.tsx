
"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

interface CollapsibleGroupBoxProps {
  children: React.ReactNode;
  className?: string;
  defaultOpen?: boolean;
}

export function CollapsibleGroupBox({ children, className, defaultOpen = true }: CollapsibleGroupBoxProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className={cn("border-heavy rounded-lg bg-card shadow mb-4", className)}>
      <div className="flex items-center bg-muted rounded-t-md border-b-2 border-black p-2">
        <CollapsibleTrigger asChild>
          <button className="flex items-center justify-center p-1">
            {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            <span className="sr-only">{isOpen ? "Collapse" : "Expand"}</span>
          </button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
