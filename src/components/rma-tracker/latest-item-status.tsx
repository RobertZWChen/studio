"use client";

import { Badge } from "@/components/ui/badge";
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
    <div className="border-heavy rounded-lg bg-card p-6 flex items-stretch gap-0 mb-4 shadow-sm hover:shadow-md transition-shadow">
      {/* LEFT AREA: Item Status label and badge */}
      <div className="flex-shrink-0 min-w-[140px] flex flex-col justify-center pr-10">
        <p className="text-[11px] font-bold text-black leading-none mb-2.5 text-center">Item Status</p>
        <div className="flex justify-center">
          <Badge className="bg-primary text-primary-foreground hover:bg-primary px-4 py-1.5 text-sm font-bold uppercase rounded-md shadow-sm">
            {latest.status}
          </Badge>
        </div>
      </div>

      {/* CENTER AREA: Product SN and Repair Result / Memo */}
      <div className="flex-grow min-w-0 border-l border-black/10 pl-10 flex flex-col justify-center space-y-6 py-1">
        <div>
          <p className="text-[11px] font-bold text-black leading-none mb-2.5">Product SN</p>
          <p className="text-sm font-normal text-foreground/80 truncate">{latest.sn}</p>
        </div>
        <div>
          <p className="text-[11px] font-bold text-black leading-none mb-2.5">Repair Result / Memo</p>
          <div 
            className="text-sm font-normal text-foreground/80 truncate cursor-pointer hover:text-primary transition-colors max-w-full"
            onClick={() => onOpenModal("Repair Result / Memo", latest.repairResult)}
            title={latest.repairResult}
          >
            {latest.repairResult}
          </div>
        </div>
      </div>

      {/* RIGHT AREA: Last Updated */}
      <div className="flex-shrink-0 text-right border-l border-black/10 pl-10 min-w-[180px] flex flex-col justify-center py-1">
        <p className="text-[11px] font-bold text-black leading-none mb-2.5">Last Updated</p>
        <p className="text-sm font-normal text-foreground/80">{latest.entryDate}</p>
      </div>
    </div>
  );
}
