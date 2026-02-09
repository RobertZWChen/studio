import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GroupBoxProps {
  title: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  onTitleClick?: () => void;
}

export function GroupBox({ title, children, className, contentClassName, onTitleClick }: GroupBoxProps) {
  const TitleComponent = onTitleClick ? 'button' : 'div';
  
  return (
    <div className={cn("border-heavy rounded-lg bg-card shadow", className)}>
      <TitleComponent 
        onClick={onTitleClick}
        className={cn(
            "relative w-full bg-muted py-1 font-bold rounded-t-md text-muted-foreground border-b-2 border-black",
            onTitleClick 
            ? "text-left px-4 cursor-pointer hover:bg-accent/20 transition-colors" 
            : "text-center"
        )}
        {...(TitleComponent === 'button' && {disabled: !onTitleClick})}
      >
        {title}
      </TitleComponent>
      <div className={cn("p-4", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
