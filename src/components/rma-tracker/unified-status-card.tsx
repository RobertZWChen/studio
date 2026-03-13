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

    // Standardized label style to match SummaryItem labels (text-sm font-bold)
    const bottomLabelClass = "text-sm font-bold text-black mb-1.5 leading-none";

    return (
        <div className="border-heavy rounded-lg bg-card shadow-sm overflow-hidden flex flex-col">
            {/* TOP AREA: ECD / Management Info */}
            <div className="p-3 flex items-center justify-start flex-wrap gap-x-12 gap-y-3">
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

                {/* Memo section shifted left and balanced */}
                <div className="flex items-center gap-2 flex-initial min-w-0">
                    <Label htmlFor="top-memo" className="flex items-center gap-1.5 shrink-0 font-bold text-black text-sm">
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
            <div className="py-4 px-6 flex items-stretch gap-0">
                {/* LEFT: Item Status */}
                <div className="flex-shrink-0 min-w-[140px] flex flex-col justify-start pr-10 pt-4">
                    <p className="text-base font-bold text-black mb-2 leading-none">Item Status</p>
                    <div className="mt-1">
                        <Badge className="bg-primary text-primary-foreground hover:bg-primary px-4 py-1.5 text-xs font-bold uppercase rounded-md shadow-sm">
                            {latestStatus?.status || 'N/A'}
                        </Badge>
                    </div>
                </div>

                {/* VERTICAL DIVIDER */}
                <div className="border-l border-black/10" />

                {/* CENTER: SN and Repair Result */}
                <div className="flex-grow min-w-0 pl-10 flex flex-col justify-center space-y-4 py-1">
                    <div>
                        <p className={bottomLabelClass}>Product SN</p>
                        <p className="text-sm font-normal text-foreground/80 truncate">{latestStatus?.sn || 'N/A'}</p>
                    </div>
                    <div>
                        <p className={bottomLabelClass}>Repair Result / Memo</p>
                        <div 
                            className="text-sm font-normal text-foreground/80 h-10 flex items-center px-3 cursor-pointer hover:text-primary transition-colors border border-muted rounded-md bg-card/50 truncate"
                            onClick={() => latestStatus && onOpenModal("Repair Result / Memo", textModalContent(latestStatus.repairResult))}
                        >
                            {latestStatus?.repairResult || 'No history recorded.'}
                        </div>
                    </div>
                </div>

                {/* VERTICAL DIVIDER */}
                <div className="border-l border-black/10" />

                {/* RIGHT: Last Updated */}
                <div className="flex-shrink-0 text-right pl-10 min-w-[180px] flex flex-col justify-start pt-4 pb-1">
                    <p className={bottomLabelClass}>Last Updated</p>
                    <p className="text-sm font-normal text-foreground/80 mt-1">{latestStatus?.entryDate || 'N/A'}</p>
                </div>
            </div>
        </div>
    );
}
