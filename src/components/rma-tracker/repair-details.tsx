"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface RepairInfoSectionProps {
  product: Product;
  onOpenModal: (title: string, content: string) => void;
}

const ReadOnlyTextarea = ({ label, value, onClick, className }: { label: string, value: string, onClick: () => void, className?: string }) => (
    <div className={cn("space-y-1", className)}>
        <Label>{label}</Label>
        <div 
            onClick={onClick}
            className="w-full h-24 p-2 rounded-md border-2 border-accent text-foreground bg-card hover:bg-accent/10 cursor-pointer overflow-hidden"
        >
            <p className="text-sm line-clamp-5 whitespace-pre-wrap">{value}</p>
        </div>
    </div>
);

export function RepairInfoSection({ product, onOpenModal }: RepairInfoSectionProps) {
  if (!product) {
    return (
      <div className="border-heavy rounded-lg bg-card p-4 flex items-center justify-center h-full">
        <p>Select a Serial Number to see details.</p>
      </div>
    );
  }

  return (
    <GroupBox title="Repair Info" className="h-full" collapsible={true}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            {/* 1. Serial No */}
            <div className="space-y-1">
                <Label>Serial No</Label>
                <Input disabled value={product.sn} />
            </div>

            {/* 2. Product Type */}
            <div className="space-y-1">
                <Label>Product Type</Label>
                <Input disabled value={product.productType} />
            </div>

            {/* 3. Part No */}
            <div className="space-y-1">
                <Label>Part No</Label>
                <Input disabled value={product.partNo} />
            </div>

            {/* 4. Warranty */}
            <div className="space-y-1">
                <Label>Warranty</Label>
                <Input disabled value={product.warranty} />
            </div>

            {/* 5. CID */}
            <div className="flex items-center space-x-2 pt-6">
                <Checkbox 
                    id="cid-checkbox" 
                    checked={product.cid} 
                    disabled
                    className="h-5 w-5 border-2 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                />
                <Label htmlFor="cid-checkbox" className="text-base font-bold cursor-pointer">CID</Label>
            </div>

            {/* 6. CID Reason Code */}
            <div className="space-y-1">
                <Label>CID Reason Code</Label>
                <Input disabled value={product.cid ? (product.cidReasonCode || '') : ''} />
            </div>

            {/* 7. CID Reason Memo */}
            <ReadOnlyTextarea 
                label="CID Reason Memo"
                value={product.cid ? (product.cidReasonMemo || '') : ''}
                onClick={() => product.cid && onOpenModal("CID Reason Memo", product.cidReasonMemo || '')}
            />

            {/* 8. CID No Charge Reason */}
            <div className="space-y-1">
                <Label>CID No Charge Reason</Label>
                <Input disabled value={product.cid ? (product.cidNoChargeReason || '') : ''} />
            </div>

            {/* 9. Problem Description */}
            <ReadOnlyTextarea 
                label="Problem Description"
                value={product.problemDescription}
                onClick={() => onOpenModal("Problem Description", product.problemDescription)}
            />

            {/* 10. Repair Solution */}
            <ReadOnlyTextarea 
                label="Repair Solution"
                value={product.repairSolution}
                onClick={() => onOpenModal("Repair Solution", product.repairSolution)}
            />

            {/* 11. Accessory */}
            <ReadOnlyTextarea 
                label="Accessory"
                value={product.accessory}
                onClick={() => onOpenModal("Accessory", product.accessory)}
            />
        </div>
    </GroupBox>
  );
}
