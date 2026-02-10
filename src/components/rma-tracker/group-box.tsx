"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

interface GroupBoxProps {
  title: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
}

export function GroupBox({ title, children, className, contentClassName, collapsible = false, defaultOpen = true }: GroupBoxProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (!collapsible) {
    return (
      <div className={cn("border-heavy rounded-lg bg-card shadow", className)}>
        <div 
          className={cn("relative w-full bg-muted py-1 font-bold rounded-t-md text-muted-foreground border-b-2 border-black text-center")}
        >
          {title}
        </div>
        <div className={cn("p-4", contentClassName)}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className={cn("border-heavy rounded-lg bg-card shadow", className)}>
        <CollapsibleTrigger asChild>
            <div role="button" className={cn("relative flex items-center justify-center w-full bg-muted py-1 font-bold rounded-t-md text-muted-foreground border-b-2 border-black cursor-pointer")}>
                {title}
                <div className="absolute right-2 flex items-center">
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>
            </div>
        </CollapsibleTrigger>
      <CollapsibleContent>
        <div className={cn("p-4", contentClassName)}>
            {children}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
