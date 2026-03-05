
"use client";

import { cn } from "@/lib/utils";

const steps = [
  { id: "section-rma-info", label: "RMA Info" },
  { id: "section-repair-info", label: "Repair Info" },
  { id: "section-claim-code", label: "Claim Code" },
  { id: "section-ship-in", label: "Ship In" },
  { id: "section-quotation", label: "Quotation" },
  { id: "section-kbo", label: "Kbo" },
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
    <div className="w-full py-2">
      <div className="flex items-start w-full relative">
        {/* Background connector line for consistent spacing */}
        <div className="absolute top-[10px] left-[calc(50%/9)] right-[calc(50%/9)] h-[2px] bg-primary/20 z-0" />
        
        {steps.map((step, index) => (
          <div key={step.id} className="flex-1 flex flex-col items-center group relative z-10 min-w-0">
            <div className="flex items-center w-full justify-center">
              {/* Point Circle */}
              <button
                onClick={() => handleScroll(step.id)}
                className="flex flex-col items-center shrink-0 relative focus:outline-none"
              >
                <div className="h-5 w-5 rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-colors flex items-center justify-center shadow-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary group-hover:bg-background" />
                </div>
              </button>

              {/* Arrow Indicator (only if not the last item) */}
              {index < steps.length - 1 && (
                 <div className="absolute left-[calc(50%+10px)] right-[calc(-50%+10px)] flex items-center justify-center top-[10px]">
                    <div className="w-full h-[2px] bg-primary/40 flex items-center justify-end">
                        <div className="w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-primary/60" />
                    </div>
                 </div>
              )}
            </div>

            {/* Label centered under circle */}
            <div className="mt-2 px-1 w-full flex justify-center items-center min-w-0">
              <span 
                className="font-medium text-center text-muted-foreground group-hover:text-primary transition-colors block"
                style={{ 
                  fontSize: 'clamp(12px, 1.1vw, 15px)', 
                  lineHeight: '1.2',
                  maxWidth: '100%',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {step.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
