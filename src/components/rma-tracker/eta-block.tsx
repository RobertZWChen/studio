"use client";

import type { Product } from "@/lib/rma-data";
import { format } from 'date-fns';
import { Label } from "@/components/ui/label";
import { CalendarDays, FileText } from "lucide-react";

function SummaryItem({ label, value, icon, valueClassName }: { label: string; value: string; icon?: React.ReactNode; valueClassName?: string }) {
    return (
        <div className="flex items-center gap-2">
            {icon}
            <div className="text-sm">
                <p className="font-bold text-black">{label}</p>
                <p className={valueClassName}>{value || 'N/A'}</p>
            </div>
        </div>
    );
}

interface EtaBlockProps {
  product: Product;
  rmaNo: string;
  onOpenModal: (title: string, content: string) => void;
}

export function EtaBlock({ product, rmaNo, onOpenModal }: EtaBlockProps) {
    if (!product) {
        return null;
    }

    const memoDisplayValue = "*****";

    return (
        <div className="border-heavy rounded-lg bg-card p-3 flex items-center justify-between flex-wrap gap-x-6 gap-y-3 mb-4">
            <div className="bg-primary/10 px-4 py-2 rounded-lg border border-primary/20 shadow-sm transition-all hover:bg-primary/15">
                <SummaryItem 
                    label="Estimate Repair Completion (ECD)" 
                    value={format(product.eta, 'yyyy-MM-dd')} 
                    icon={<CalendarDays className="h-6 w-6 text-primary"/>}
                    valueClassName="font-bold text-lg text-primary"
                />
            </div>
            
            <SummaryItem 
                label="RMA" 
                value={rmaNo}
            />

            <SummaryItem 
                label="Serial No." 
                value={product.sn}
            />

             <SummaryItem 
                label="Modify User" 
                value={product.modifyUser}
            />
             <SummaryItem 
                label="Modify Date" 
                value={product.modifyDate}
            />
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                <Label htmlFor="sn-memo" className="flex items-center gap-1.5 shrink-0 font-bold text-black">
                    <FileText className="h-5 w-5 text-primary"/> Memo
                </Label>
                <div 
                    id="sn-memo"
                    onClick={() => onOpenModal("Memo", memoDisplayValue)}
                    className="flex h-10 w-full rounded-md border border-muted bg-card px-3 py-2 text-sm ring-offset-background hover:bg-muted/30 cursor-pointer items-center text-foreground truncate"
                >
                    {memoDisplayValue}
                </div>
            </div>
        </div>
    )
}
