"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface RepairInfoSectionProps {
  product: Product;
  onOpenModal: (title: string, content: string) => void;
}

const ReadOnlyTextarea = ({ label, value, onClick }: { label: string, value: string, onClick: () => void }) => (
    <div className="space-y-1">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label>Serial No</Label>
                  <Input disabled value={product.sn} />
                </div>
                <div className="space-y-1">
                  <Label>Product Type</Label>
                  <Input disabled value={product.productType} />
                </div>
                <div className="space-y-1">
                  <Label>Part No</Label>
                  <Input disabled value={product.partNo} />
                </div>
                <div className="space-y-1">
                  <Label>Warranty</Label>
                  <Input disabled value={product.warranty} />
                </div>
                
                {/* CID Section */}
                <div className="flex items-center space-x-2 pt-2 pb-1">
                  <Checkbox 
                    id="cid-checkbox" 
                    defaultChecked={product.cid} 
                    className="h-5 w-5 border-2 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                  />
                  <Label htmlFor="cid-checkbox" className="text-base font-bold cursor-pointer">CID</Label>
                </div>

                <div className="space-y-1">
                  <Label>CID Reason Code</Label>
                  <Input disabled value={product.cid ? (product.cidReasonCode || '') : ''} />
                </div>
                <ReadOnlyTextarea 
                    label="CID Reason Memo"
                    value={product.cid ? (product.cidReasonMemo || '') : ''}
                    onClick={() => product.cid && onOpenModal("CID Reason Memo", product.cidReasonMemo || '')}
                />
                <div className="space-y-1">
                  <Label>CID No Charge Reason</Label>
                  <Input disabled value={product.cid ? (product.cidNoChargeReason || '') : ''} />
                </div>
            </div>

            <div className="flex flex-col gap-4">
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
