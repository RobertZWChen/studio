import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GroupBoxProps {
  title: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function GroupBox({ title, children, className, contentClassName }: GroupBoxProps) {
  return (
    <div className={cn("border-heavy rounded-lg bg-card shadow", className)}>
      <h2 className={cn("text-center bg-muted py-1 font-bold rounded-t-md text-muted-foreground", "border-b-2 border-black")}>
        {title}
      </h2>
      <div className={cn("p-4", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
