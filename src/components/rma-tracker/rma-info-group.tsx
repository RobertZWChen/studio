"use client";

import type { RmaInfo, Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { OtherDetailsModal } from "./other-details-modal";
import { format } from "date-fns";

interface RmaInfoGroupProps {
  rmaInfo: RmaInfo;
  selectedProduct: Product;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
}

const InfoField = ({ label, value, disabled = false }: { label: string; value?: string | number, disabled?: boolean }) => (
  <div className="space-y-1">
    <Label className="font-bold text-black">{label}</Label>
    <Input 
      disabled={disabled} 
      defaultValue={value?.toString() || ''} 
      className="border-muted bg-card"
    />
  </div>
);

export function RmaInfoGroup({ rmaInfo, selectedProduct, onOpenModal }: RmaInfoGroupProps) {
  return (
    <GroupBox title="RMA Info" className="h-full">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        {/* Left Column */}
        <div className="space-y-4">
          <InfoField label="RMA No." value={rmaInfo.rmaNo} disabled={true} />
          <InfoField label="RMA Center" value={rmaInfo.rmaCenter} />
          <InfoField label="Pre-Sale Flag." value={rmaInfo.preSaleFlag} disabled={true} />
          <InfoField label="Issue Date" value={format(rmaInfo.issueDate2, "yyyy-MM-dd")} />
          <InfoField label="Reason (Lean)" value={rmaInfo.reasonLean} />
          <InfoField label="Client (Lean)" value={rmaInfo.clientLean} disabled={true} />
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <InfoField label="Header Status" value={rmaInfo.headerStatus} />
          <InfoField label="Apply No." value={rmaInfo.applyNo} disabled={true} />
          <InfoField label="Issuer" value={rmaInfo.issuer} />
          <InfoField label="Repair Type (Lean)" value={rmaInfo.repairTypeLean} />
          <InfoField label="Cust Type" value={rmaInfo.custType} />
          <InfoField label="*Customer DOA" value={rmaInfo.customerDOA} />
        </div>
      </div>
      <div className="mt-4">
        <Button onClick={() => onOpenModal("Details", <OtherDetailsModal rmaInfo={rmaInfo} chargeFee={selectedProduct.chargeFee} />, "sm:max-w-[960px]")} className="w-full">Details</Button>
      </div>
    </GroupBox>
  );
}
