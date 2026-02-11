"use client";

import { ChevronRight } from "lucide-react";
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
    <div className="bg-card border-heavy rounded-lg p-3 shadow-sm overflow-x-auto mb-6">
      <div className="flex items-center justify-between min-w-[900px] px-2">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1 last:flex-none">
            <button
              onClick={() => handleScroll(step.id)}
              className="flex flex-col items-center group transition-transform active:scale-95 shrink-0"
            >
              <div className="h-6 w-6 rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-colors flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-primary group-hover:bg-background" />
              </div>
              <span className="text-[10px] font-bold mt-1 text-center whitespace-nowrap text-muted-foreground group-hover:text-primary">
                {step.label}
              </span>
            </button>
            {index < steps.length - 1 && (
              <div className="flex-1 flex items-center justify-center px-1">
                <div className="h-[2px] bg-muted w-full relative">
                  <ChevronRight className="absolute -top-[9px] left-1/2 -translate-x-1/2 h-5 w-5 text-muted-foreground" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
