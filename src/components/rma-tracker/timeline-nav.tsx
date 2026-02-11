"use client";

import { cn } from "@/lib/utils";

const steps = [
  { id: "section-rma-info", label: "RMA Info" },
  { id: "section-repair-info", label: "Repair Info" },
  { id: "section-claim-code", label: "Claim Code List" },
  { id: "section-ship-in", label: "Ship In Info" },
  { id: "section-quotation", label: "Repair Quotation" },
  { id: "section-kbo", label: "KBO" },
  { id: "section-repair-detail", label: "Repair Detail List" },
  { id: "section-final-test", label: "Final Test" },
  { id: "section-ship-out", label: "Ship Out Info" },
];

export function TimelineNav() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full py-3 overflow-x-auto scrollbar-hide">
      <div className="flex items-center justify-between min-w-[1000px] px-10">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1 last:flex-none">
            <button
              onClick={() => handleScroll(step.id)}
              className="flex flex-col items-center group transition-all shrink-0 relative"
            >
              {/* The Circle */}
              <div className="h-6 w-6 rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-colors flex items-center justify-center z-10">
                <div className="h-2 w-2 rounded-full bg-primary group-hover:bg-background" />
              </div>
              
              {/* The Label (Below the circle) */}
              <span className="text-[10px] font-bold mt-2 text-center whitespace-nowrap text-muted-foreground group-hover:text-primary transition-colors uppercase tracking-tight">
                {step.label}
              </span>
            </button>
            
            {/* The Connecting Line & Arrow */}
            {index < steps.length - 1 && (
              <div className="flex-1 flex items-center justify-center px-1 -mt-6">
                <div className="h-[2px] bg-primary/20 w-full relative flex items-center justify-end">
                  <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-primary/40" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
