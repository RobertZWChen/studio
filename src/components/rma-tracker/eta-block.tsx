"use client";

import type { Product } from "@/lib/rma-data";
import { format } from 'date-fns';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarDays, FileText } from "lucide-react";

function SummaryItem({ label, value, icon, valueClassName }: { label: string; value: string; icon?: React.ReactNode; valueClassName?: string }) {
    return (
        <div className="flex items-center gap-2">
            {icon}
            <div className="text-sm">
                <p className="font-bold text-primary">{label}</p>
                <p className={valueClassName}>{value || 'N/A'}</p>
            </div>
        </div>
    );
}

interface EtaBlockProps {
  product: Product;
}

export function EtaBlock({ product }: EtaBlockProps) {
    if (!product) {
        return null;
    }

    return (
        <div className="border-heavy rounded-lg bg-card p-3 flex items-center justify-between flex-wrap gap-x-6 gap-y-3 mb-4">
            <div className="bg-primary/10 px-4 py-2 rounded-lg border border-primary/20 shadow-sm transition-all hover:bg-primary/15">
                <SummaryItem 
                    label="Estimate Repair Completion (ETA)" 
                    value={format(product.eta, 'yyyy-MM-dd')} 
                    icon={<CalendarDays className="h-6 w-6 text-primary"/>}
                    valueClassName="font-bold text-lg text-primary"
                />
            </div>
             <SummaryItem 
                label="Modify User" 
                value={product.modifyUser}
            />
             <SummaryItem 
                label="Modify Date" 
                value={product.modifyDate}
            />
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                <Label htmlFor="sn-memo" className="flex items-center gap-1.5 shrink-0"><FileText className="h-5 w-5 text-primary"/> Memo</Label>
                <Input id="sn-memo" defaultValue={product.memo} placeholder="Memo for this SN"/>
            </div>
        </div>
    )
}
