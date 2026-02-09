import { cn } from "@/lib/utils";
import { Label as ShadcnLabel } from "@/components/ui/label";

interface RequiredLabelProps extends React.ComponentProps<typeof ShadcnLabel> {
  children: React.ReactNode;
}

export function RequiredLabel({ children, className, ...props }: RequiredLabelProps) {
  return (
    <ShadcnLabel className={cn("flex items-center", className)} {...props}>
      <span className="text-destructive mr-1 text-lg">*</span>
      {children}
    </ShadcnLabel>
  );
}
