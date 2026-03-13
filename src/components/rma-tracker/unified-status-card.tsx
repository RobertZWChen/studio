"use client";

import type { Product, RmaInfo, ItemStatus } from "@/lib/rma-data";
import { format } from 'date-fns';
import { Label } from "@/components/ui/label";
import { CalendarDays, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import React from "react";

interface UnifiedStatusCardProps {
  product: Product;
  rmaInfo: RmaInfo;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
  textModalContent: (content: string) => React.ReactNode;
}

function SummaryItem({ label, value, icon, valueClassName }: { label: string; value: string; icon?: React.ReactNode; valueClassName?: string }) {
    return (
        <div className="flex items-center gap-2">
            {icon}
            <div className="text-sm">
                <p className="font-bold text-black">{label}</p>
                <p className={cn("text-foreground/80", valueClassName)}>{value || 'N/A'}</p>
            </div>
        </div>
    );
}

export function UnifiedStatusCard({ product, rmaInfo, onOpenModal, textModalContent }: UnifiedStatusCardProps) {
    if (!product || !rmaInfo) return null;

    const latestStatus: ItemStatus | undefined = product.itemStatusData[product.itemStatusData.length - 1];
    const memoDisplayValue = "*****";

    // Label style for bottom area
    const bottomLabelClass = "text-[13px] font-bold text-black mb-1.5 leading-none";

    return (
        <div className="border-heavy rounded-lg bg-card shadow-sm overflow-hidden flex flex-col">
            {/* TOP AREA: ECD / Management Info */}
            <div className="p-3 flex items-center justify-between flex-wrap gap-x-6 gap-y-3">
                <div className="bg-primary/10 px-4 py-2 rounded-lg border border-primary/20 shadow-sm transition-all hover:bg-primary/15">
                    <SummaryItem 
                        label="Estimate Repair Completion (ECD)" 
                        value={format(product.eta, 'yyyy-MM-dd')} 
                        icon={<CalendarDays className="h-6 w-6 text-primary"/>}
                        valueClassName="font-bold text-lg text-primary"
                    />
                </div>
                
                <SummaryItem label="RMA" value={rmaInfo.rmaNo} />
                <SummaryItem label="Modify User" value={product.modifyUser} />
                <SummaryItem label="Modify Date" value={product.modifyDate} />

                <div className="flex items-center gap-2 flex-1 min-w-[200px] justify-end">
                    <Label htmlFor="top-memo" className="flex items-center gap-1.5 shrink-0 font-bold text-black">
                        <FileText className="h-5 w-5 text-primary"/> Memo
                    </Label>
                    <div 
                        id="top-memo"
                        onClick={() => onOpenModal("Memo", textModalContent(memoDisplayValue))}
                        className="flex h-10 w-48 rounded-md border border-muted bg-card px-3 py-2 text-sm ring-offset-background hover:bg-muted/30 cursor-pointer items-center text-foreground truncate"
                    >
                        {memoDisplayValue}
                    </div>
                </div>
            </div>

            {/* HORIZONTAL DIVIDER */}
            <div className="px-6">
                <Separator className="bg-black/10" />
            </div>

            {/* BOTTOM AREA: Latest Item Status */}
            <div className="p-6 flex items-stretch gap-0">
                {/* LEFT: Item Status */}
                <div className="flex-shrink-0 min-w-[140px] flex flex-col justify-start pr-10 pt-1">
                    <p className={bottomLabelClass}>Item Status</p>
                    <div className="mt-1">
                        <Badge className="bg-primary text-primary-foreground hover:bg-primary px-4 py-1.5 text-sm font-bold uppercase rounded-md shadow-sm">
                            {latestStatus?.status || 'N/A'}
                        </Badge>
                    </div>
                </div>

                {/* VERTICAL DIVIDER */}
                <div className="border-l border-black/10" />

                {/* CENTER: SN and Repair Result */}
                <div className="flex-grow min-w-0 pl-10 flex flex-col justify-center space-y-6 py-1">
                    <div>
                        <p className={bottomLabelClass}>Product SN</p>
                        <p className="text-sm font-normal text-foreground/80 truncate">{latestStatus?.sn || 'N/A'}</p>
                    </div>
                    <div>
                        <p className={bottomLabelClass}>Repair Result / Memo</p>
                        <div 
                            className="text-sm font-normal text-foreground/80 h-[140px] overflow-y-auto pr-2 custom-scrollbar cursor-pointer hover:text-primary transition-colors border border-muted rounded-md p-2 bg-card/50"
                            onClick={() => latestStatus && onOpenModal("Repair Result / Memo", textModalContent(latestStatus.repairResult))}
                        >
                            {latestStatus?.repairResult || 'No history recorded.'}
                        </div>
                    </div>
                </div>

                {/* VERTICAL DIVIDER */}
                <div className="border-l border-black/10" />

                {/* RIGHT: Last Updated */}
                <div className="flex-shrink-0 text-right pl-10 min-w-[180px] flex flex-col justify-start py-1">
                    <p className={bottomLabelClass}>Last Updated</p>
                    <p className="text-sm font-normal text-foreground/80 mt-1">{latestStatus?.entryDate || 'N/A'}</p>
                </div>
            </div>
        </div>
    );
}
