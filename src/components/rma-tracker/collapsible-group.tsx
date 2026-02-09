"use client";

import * as React from "react";
import * as Collapsible from "@radix-ui/react-collapsible";
import { ChevronUp, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface CollapsibleGroupProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function CollapsibleGroup({ title, children, className }: CollapsibleGroupProps) {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <Collapsible.Root open={isOpen} onOpenChange={setIsOpen} className={cn("border-heavy rounded-lg bg-card shadow", className)}>
      <div className="flex items-center bg-muted rounded-t-md border-b-2 border-black">
        <h2 className="text-center py-1 font-bold text-muted-foreground flex-grow">
          {title}
        </h2>
        <Collapsible.Trigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8 mr-2">
            {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            <span className="sr-only">Toggle</span>
          </Button>
        </Collapsible.Trigger>
      </div>
      <Collapsible.Content>
        {children}
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
