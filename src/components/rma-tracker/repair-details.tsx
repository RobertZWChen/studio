
"use client";

import { useState, useEffect } from "react";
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
            className="w-full h-24 p-2 rounded-md border border-muted text-black bg-card hover:bg-muted/30 cursor-pointer overflow-y-auto overflow-x-hidden"
        >
            <p className="text-sm whitespace-pre-wrap break-words">{value}</p>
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
                !disabled ? "cursor-pointer hover:bg-muted/30 border-muted text-black" : "border-muted bg-secondary opacity-70 cursor-not-allowed text-muted-foreground"
            )}
        >
            {value}
        </div>
    </div>
);

export function RepairInfoSection({ product, onOpenModal }: RepairInfoSectionProps) {
  const [isCidActive, setIsCidActive] = useState(product.cid);
  const [reasonCode, setReasonCode] = useState(product.cidReasonCode || '');
  const [noChargeReason, setNoChargeReason] = useState(product.cidNoChargeReason || '');

  // Sync internal state when the selected product changes
  useEffect(() => {
    setIsCidActive(product.cid);
    setReasonCode(product.cidReasonCode || '');
    setNoChargeReason(product.cidNoChargeReason || '');
  }, [product]);

  if (!product) {
    return (
      <div className="border-heavy rounded-lg bg-card p-4 flex items-center justify-center h-full text-black">
        <p>Select a Serial Number to see details.</p>
      </div>
    );
  }

  return (
    <GroupBox title="Repair Info" className="h-full text-black" collapsible={true}>
        <div className="space-y-6">
            {/* TOP GROUP: 3-column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                {/* 1) Serial No */}
                <div className="space-y-1">
                    <Label className="font-bold text-black">Serial No</Label>
                    <Input readOnly disabled value={product.sn} className="border-muted text-black" />
                </div>

                {/* 2) Product Type */}
                <div className="space-y-1">
                    <Label className="font-bold text-black">Product Type</Label>
                    <Input readOnly disabled value={product.productType} className="border-muted text-black" />
                </div>

                {/* 3) Part No */}
                <div className="space-y-1">
                    <Label className="font-bold text-black">Part No</Label>
                    <Input readOnly disabled value={product.partNo} className="border-muted text-black" />
                </div>

                {/* 4) Warranty */}
                <div className="space-y-1">
                    <Label className="font-bold text-black">Warranty</Label>
                    <Input readOnly disabled value={product.warranty} className="border-muted text-black" />
                </div>

                {/* 5) CID */}
                <div className="flex items-center space-x-2 pt-5">
                    <Checkbox 
                        id="cid-checkbox" 
                        checked={isCidActive} 
                        onCheckedChange={(checked) => setIsCidActive(!!checked)}
                        className="h-5 w-5 border-2 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                    />
                    <Label htmlFor="cid-checkbox" className="text-base font-bold text-black cursor-pointer">CID</Label>
                </div>

                {/* 6) CID Reason Code */}
                <div className="space-y-1">
                    <Label className="font-bold text-black">CID Reason Code</Label>
                    <Input 
                        disabled={!isCidActive} 
                        value={reasonCode} 
                        onChange={(e) => setReasonCode(e.target.value)}
                        className="border-muted text-black"
                        readOnly={!isCidActive}
                    />
                </div>

                {/* 7) CID Reason Memo */}
                <ClickableInput 
                    label="CID Reason Memo"
                    value={isCidActive ? (product.cidReasonMemo || '') : ''}
                    disabled={!isCidActive}
                    onClick={() => onOpenModal("CID Reason Memo", product.cidReasonMemo || '')}
                />

                {/* 8) CID No Charge Reason */}
                <div className="space-y-1">
                    <Label className="font-bold text-black">CID No Charge Reason</Label>
                    <Input 
                        disabled={!isCidActive} 
                        value={noChargeReason} 
                        onChange={(e) => setNoChargeReason(e.target.value)}
                        className="border-muted text-black"
                        readOnly={!isCidActive}
                    />
                </div>

                {/* 9) Charge Fee */}
                <div className="space-y-1">
                    <Label className="font-bold text-black">Charge Fee</Label>
                    <Input readOnly disabled value={product.chargeFee.toFixed(2)} className="border-muted text-black" />
                </div>
            </div>

            {/* BOTTOM GROUP: 3-column row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <ReadOnlyTextarea 
                    label="Problem Description"
                    value={product.problemDescription}
                    onClick={() => onOpenModal("Problem Description", product.problemDescription)}
                />

                <ReadOnlyTextarea 
                    label="Repair Solution"
                    value={product.repairSolution}
                    onClick={() => onOpenModal("Repair Solution", product.repairSolution)}
                />

                <ReadOnlyTextarea 
                    label="Accessory"
                    value={product.accessory}
                    onClick={() => onOpenModal("Accessory", product.accessory)}
                />
            </div>
        </div>
    </GroupBox>
  );
}
