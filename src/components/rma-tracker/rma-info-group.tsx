"use client";

import type { RmaInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { OtherDetailsModal } from "./other-details-modal";
import { RequiredLabel } from "./required-label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { format } from "date-fns";


interface RmaInfoGroupProps {
  rmaInfo: RmaInfo;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
}

export function RmaInfoGroup({ rmaInfo, onOpenModal }: RmaInfoGroupProps) {

  return (
    <GroupBox title="RMA Info">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        {/* Left Column */}
        <div className="space-y-4">
          <div className="space-y-1"><Label>RMA No.</Label><Input disabled value={rmaInfo.rmaNo} /></div>
          <div className="space-y-1"><Label>RMA Center</Label><Input disabled value={rmaInfo.rmaCenter} /></div>
          <div className="space-y-1"><Label>Pre-Sale Flag.</Label><Input disabled value={rmaInfo.preSaleFlag} /></div>
          <div className="space-y-1">
            <Label>Issue Date2</Label>
             <Input disabled value={format(rmaInfo.issueDate2, "yyyy-MM-dd")} />
          </div>
          <div className="space-y-1"><Label>Reason (Lean)</Label><Input disabled value={rmaInfo.reasonLean} /></div>
          <div className="space-y-1"><Label>Client (Lean)</Label><Input disabled value={rmaInfo.clientLean} /></div>
          <div className="space-y-1">
            <Label>Other Details</Label>
            <Button variant="link" className="p-0 h-auto text-blue-600" onClick={() => onOpenModal("Details", <OtherDetailsModal rmaInfo={rmaInfo} />, "sm:max-w-[960px]")}>Details</Button>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div className="space-y-1"><Label>Header Status</Label><Input disabled value={rmaInfo.headerStatus} /></div>
          <div className="space-y-1"><Label>Apply No.</Label><Input disabled value={rmaInfo.applyNo} /></div>
          <div className="space-y-1"><Label>Issuer</Label><Input disabled value={rmaInfo.issuer} /></div>
          <div className="space-y-1"><Label>Repair Type (Lean)</Label><Input disabled value={rmaInfo.repairTypeLean} /></div>
          <div className="space-y-1"><Label>Cust Type</Label><Input disabled value={rmaInfo.custType} /></div>
          <div className="space-y-1">
            <RequiredLabel>Customer DOA</RequiredLabel>
            <Select disabled defaultValue={rmaInfo.customerDOA}>
                <SelectTrigger>
                    <SelectValue placeholder="Select Y/N" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Y">Y</SelectItem>
                    <SelectItem value="N">N</SelectItem>
                </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </GroupBox>
  );
}
