"use client";

import { cn } from "@/lib/utils";

const steps = [
  { id: "section-rma-info", label: "RMA Info" },
  { id: "section-repair-info", label: "Repair Info" },
  { id: "section-claim-code", label: "Claim Code" },
  { id: "section-ship-in", label: "Ship In" },
  { id: "section-quotation", label: "Quotation" },
  { id: "section-kbo", label: "KBO" },
  { id: "section-repair-detail", label: "Repair Detail" },
  { id: "section-final-test", label: "Final Test" },
  { id: "section-ship-out", label: "Ship Out" },
];

export function TimelineNav() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full py-2 px-2">
      <div className="flex items-start w-full">
        {steps.map((step, index) => (
          <div key={step.id} className={cn("flex flex-col items-center", index < steps.length - 1 ? "flex-1" : "flex-none")}>
            <div className="flex items-center w-full">
              {/* Step Circle */}
              <button
                onClick={() => handleScroll(step.id)}
                className="group flex flex-col items-center shrink-0 relative focus:outline-none"
              >
                <div className="h-5 w-5 rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-colors flex items-center justify-center z-10 shadow-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary group-hover:bg-background" />
                </div>
              </button>

              {/* Connecting Line & Arrow */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-[2px] bg-primary/30 mx-0 relative flex items-center justify-end">
                   <div className="w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-primary/50 translate-x-[2px]" />
                </div>
              )}
            </div>

            {/* Label - Positioned below the circle */}
            <div className="w-full flex justify-start -ml-2.5 mt-2">
              <span className="text-[9px] font-bold text-center text-muted-foreground uppercase tracking-tighter leading-tight max-w-[60px] break-words">
                {step.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
