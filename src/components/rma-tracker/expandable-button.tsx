"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ExpandableButtonProps {
  value: string;
  onClick: () => void;
  className?: string;
}

export function ExpandableButton({ value, onClick, className }: ExpandableButtonProps) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className={cn(
        "w-full h-10 justify-start text-left font-normal border-2 border-accent text-foreground hover:bg-accent/10 whitespace-normal p-2 leading-tight",
        className
      )}
    >
      <p className="line-clamp-3">{value}</p>
    </Button>
  );
}
