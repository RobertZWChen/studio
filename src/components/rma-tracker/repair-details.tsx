"use client";

import type { Product } from "@/lib/rma-data";
import { format } from 'date-fns';
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarDays, FileText } from "lucide-react";
import { ExpandableSection } from "@/components/rma-tracker/expandable-section";
import { ShipInInfo } from "./ship-in-info";
import { ShipOutInfo } from "./ship-out-info";
import { RepairReportLink } from "./repair-report-link";

interface RepairDetailsProps {
  product: Product;
  onOpenModal: (title: string, content: string) => void;
}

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

export function RepairDetails({ product, onOpenModal }: RepairDetailsProps) {
  if (!product) {
    return (
      <div className="border-heavy rounded-lg bg-card p-4 flex items-center justify-center h-full">
        <p>Select a Serial Number to see details.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
        {/* Top Summary Bar */}
        <div className="border-heavy rounded-lg bg-card p-3 flex items-center justify-between flex-wrap gap-4">
            <SummaryItem 
                label="Estimate Repair Completion (ETA)" 
                value={format(product.eta, 'yyyy-MM-dd')} 
                icon={<CalendarDays className="h-6 w-6 text-primary"/>}
                valueClassName="font-bold"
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
                <Label htmlFor="sn-memo" className="flex items-center gap-1.5 shrink-0"><FileText className="h-5 w-5 text-primary"/> Memo</Label>
                <Input id="sn-memo" defaultValue={product.memo} placeholder="Memo for this SN"/>
            </div>
        </div>

        {/* Repair Info Section */}
        <div className="flex items-center gap-3">
             <div className="w-1.5 h-6 bg-accent rounded-full"></div>
             <h2 className="text-2xl font-bold">Repair Info</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
            <div className="flex flex-col gap-4">
                <GroupBox title="Product Info" className="h-full">
                    <div className="space-y-3">
                        <div className="space-y-1"><Label>Product Type</Label><Input disabled value={product.productType} /></div>
                        <div className="space-y-1"><Label>Product SN</Label><Input disabled value={product.productSN} /></div>
                        <div className="space-y-1"><Label>Model</Label><Input disabled value={product.model} /></div>
                        <div className="space-y-1"><Label>Part No</Label><Input disabled value={product.partNo} /></div>
                        <div className="space-y-1"><Label>Warranty</Label><Input disabled value={product.warranty} /></div>
                    </div>
                </GroupBox>
            </div>
            <div className="flex flex-col gap-4">
                <ExpandableSection 
                    title="Problem Description"
                    content={product.problemDescription}
                    onExpand={() => onOpenModal("Problem Description", product.problemDescription)}
                />
                <ExpandableSection 
                    title="Repair Solution"
                    content={product.repairSolution}
                    onExpand={() => onOpenModal("Repair Solution", product.repairSolution)}
                />
            </div>
        </div>

        <ShipInInfo shippingInfo={product.shipInInfo} />
        <ShipOutInfo shippingInfo={product.shipOutInfo} />
        <RepairReportLink />
    </div>
  );
}
