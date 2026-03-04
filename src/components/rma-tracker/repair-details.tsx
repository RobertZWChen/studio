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
        <Label className="font-bold text-black">{label}</Label>
        <div 
            onClick={onClick}
            className="w-full h-24 p-2 rounded-md border border-muted text-foreground bg-card hover:bg-muted/30 cursor-pointer overflow-hidden"
        >
            <p className="text-sm line-clamp-5 whitespace-pre-wrap">{value}</p>
        </div>
    </div>
);

const ClickableInput = ({ label, value, onClick, disabled }: { label: string, value: string, onClick: () => void, disabled?: boolean }) => (
    <div className="space-y-1">
        <Label className="font-bold text-black">{label}</Label>
        <div 
            onClick={!disabled ? onClick : undefined}
            className={cn(
                "flex h-10 w-full rounded-md border bg-card px-3 py-2 text-sm ring-offset-background truncate items-center",
                !disabled ? "cursor-pointer hover:bg-muted/30 border-muted text-foreground" : "border-muted bg-secondary opacity-70 cursor-not-allowed text-muted-foreground"
            )}
        >
            {value}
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

  const isCidActive = product.cid;

  return (
    <GroupBox title="Repair Info" className="h-full" collapsible={true}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            {/* Row 1: Serial No, CID */}
            <div className="space-y-1">
                <Label className="font-bold text-black">Serial No</Label>
                <Input disabled value={product.sn} className="border-muted" />
            </div>

            <div className="flex items-center space-x-2 pt-6">
                <Checkbox 
                    id="cid-checkbox" 
                    checked={product.cid} 
                    disabled
                    className="h-5 w-5 border-2 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                />
                <Label htmlFor="cid-checkbox" className="text-base font-bold text-black cursor-pointer">CID</Label>
            </div>

            {/* Row 2: Product Type, CID Reason Code */}
            <div className="space-y-1">
                <Label className="font-bold text-black">Product Type</Label>
                <Input disabled value={product.productType} className="border-muted" />
            </div>

            <div className="space-y-1">
                <Label className="font-bold text-black">CID Reason Code</Label>
                <Input disabled value={isCidActive ? (product.cidReasonCode || '') : ''} className="border-muted" />
            </div>

            {/* Row 3: Part No, CID Reason Memo */}
            <div className="space-y-1">
                <Label className="font-bold text-black">Part No</Label>
                <Input disabled value={product.partNo} className="border-muted" />
            </div>

            <ClickableInput 
                label="CID Reason Memo"
                value={isCidActive ? (product.cidReasonMemo || '') : ''}
                disabled={!isCidActive}
                onClick={() => onOpenModal("CID Reason Memo", product.cidReasonMemo || '')}
            />

            {/* Row 4: Warranty, CID No Charge Reason */}
            <div className="space-y-1">
                <Label className="font-bold text-black">Warranty</Label>
                <Input disabled value={product.warranty} className="border-muted" />
            </div>

            <div className="space-y-1">
                <Label className="font-bold text-black">CID No Charge Reason</Label>
                <Input disabled value={isCidActive ? (product.cidNoChargeReason || '') : ''} className="border-muted" />
            </div>

            {/* Remaining Fields */}
            <ReadOnlyTextarea 
                label="Problem Description"
                value={product.problemDescription}
                onClick={() => onOpenModal("Problem Description", product.problemDescription)}
                className="md:col-span-1"
            />

            <ReadOnlyTextarea 
                label="Repair Solution"
                value={product.repairSolution}
                onClick={() => onOpenModal("Repair Solution", product.repairSolution)}
                className="md:col-span-1"
            />

            <ReadOnlyTextarea 
                label="Accessory"
                value={product.accessory}
                onClick={() => onOpenModal("Accessory", product.accessory)}
                className="md:col-span-1"
            />
        </div>
    </GroupBox>
  );
}
