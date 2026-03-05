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
  headerAction?: ReactNode;
}

export function GroupBox({ title, children, className, contentClassName, collapsible = false, defaultOpen = true, headerAction }: GroupBoxProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const headerStyles = "relative w-full bg-muted py-2 font-bold rounded-t-md text-black border-b border-black text-center text-lg shrink-0";

  if (!collapsible) {
    return (
      <div className={cn("border-heavy rounded-lg bg-card shadow w-full max-w-full min-w-0 overflow-hidden flex flex-col", className)}>
        <div className={headerStyles}>
          {title}
          {headerAction && (
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
              {headerAction}
            </div>
          )}
        </div>
        <div className={cn("p-4 w-full max-w-full min-w-0 overflow-hidden", contentClassName)}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className={cn("border-heavy rounded-lg bg-card shadow w-full max-w-full min-w-0 overflow-hidden flex flex-col", className)}>
        <CollapsibleTrigger asChild>
            <div role="button" className={cn("flex items-center justify-center cursor-pointer shrink-0", headerStyles)}>
                {title}
                <div className="absolute right-2 flex items-center gap-2">
                    {headerAction && (
                        <div onClick={(e) => e.stopPropagation()} className="flex items-center">
                            {headerAction}
                        </div>
                    )}
                    <div className="flex items-center">
                        {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </div>
                </div>
            </div>
        </CollapsibleTrigger>
      <CollapsibleContent className="w-full max-w-full min-w-0 overflow-hidden">
        <div className={cn("p-4 w-full max-w-full min-w-0 overflow-hidden", contentClassName)}>
            {children}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
