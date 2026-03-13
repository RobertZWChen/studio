"use client";

import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ItemStatus } from "@/lib/rma-data";

interface LatestItemStatusProps {
  itemStatusData: ItemStatus[];
  onOpenModal: (title: string, content: React.ReactNode) => void;
}

export function LatestItemStatus({ itemStatusData, onOpenModal }: LatestItemStatusProps) {
  if (!itemStatusData || itemStatusData.length === 0) {
    return null;
  }

  // Strictly get the last visible row (last element in the array)
  const latest = itemStatusData[itemStatusData.length - 1];

  return (
    <div className="border-heavy rounded-lg bg-card p-3 flex items-center gap-6 mb-4 shadow-sm hover:shadow-md transition-shadow">
      {/* LEFT AREA: Item Status badge */}
      <div className="flex-shrink-0 min-w-[100px] flex justify-center">
        <Badge className="bg-primary text-primary-foreground hover:bg-primary px-3 py-1 text-sm font-bold uppercase rounded-md shadow-sm">
          {latest.status}
        </Badge>
      </div>

      {/* CENTER AREA: Product Serial and Repair Result / Memo */}
      <div className="flex-grow min-w-0 border-l border-black/10 pl-6 flex flex-col justify-center">
        <div className="mb-1.5">
          <p className="text-[10px] font-bold text-muted-foreground leading-none mb-0.5">Product Serial</p>
          <p className="text-sm font-bold text-black truncate">{latest.sn}</p>
        </div>
        <div>
          <p className="text-[10px] font-bold text-muted-foreground leading-none mb-0.5">Repair Result / Memo</p>
          <div 
            className="text-sm text-foreground truncate cursor-pointer hover:text-primary transition-colors max-w-full"
            onClick={() => onOpenModal("Repair Result / Memo", latest.repairResult)}
            title={latest.repairResult}
          >
            {latest.repairResult}
          </div>
        </div>
      </div>

      {/* RIGHT AREA: Last Updated */}
      <div className="flex-shrink-0 text-right border-l border-black/10 pl-6 min-w-[140px] flex flex-col justify-center">
        <p className="text-[10px] font-bold text-muted-foreground leading-none mb-0.5">Last Updated</p>
        <p className="text-sm font-bold text-black">{latest.entryDate}</p>
      </div>
    </div>
  );
}
