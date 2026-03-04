"use client";

import type { RmaInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DatePickerField, InfoLinkButton } from "./dialog-components";
import React from "react";

interface OtherDetailsModalProps {
  rmaInfo: RmaInfo;
  chargeFee?: number;
}

export function OtherDetailsModal({ rmaInfo, chargeFee }: OtherDetailsModalProps) {
  const gridClasses = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-3";

  return (
    <div className="flex flex-col space-y-[1.5cm] p-1">
      {/* RMA Info Section */}
      <GroupBox title="RMA Info" contentClassName="p-3">
        <div className={gridClasses}>
          <div className="space-y-1"><Label className="font-bold text-black">Customer P/N</Label><Input value={rmaInfo.customerPN} disabled /></div>
          <div className="space-y-1"><Label className="font-bold text-black">Apply Qty</Label><Input value={rmaInfo.applyQty} disabled /></div>
          <DatePickerField label="Closed Date" dateVal={rmaInfo.closedDate} disabled />
          <div className="space-y-1"><Label className="font-bold text-black">Transfer RMA number</Label><Input value={rmaInfo.transferRmaNumber} disabled /></div>
          <div className="space-y-1"><Label className="font-bold text-black">Charge Fee</Label><Input value={chargeFee?.toFixed(2) || '0.00'} disabled /></div>
        </div>
      </GroupBox>

      {/* Fedex Label Section */}
      <GroupBox title="Fedex Label" contentClassName="p-3">
        <div className={gridClasses}>
            <div className="space-y-1">
                <Label className="font-bold text-black">Service Type</Label>
                <Select defaultValue={rmaInfo.serviceType}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="FEDEX_GROUND">FedEx Ground</SelectItem>
                        <SelectItem value="PRIORITY_OVERNIGHT">Priority Overnight</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-1">
                <Label className="font-bold text-black">Signature Option</Label>
                <Select defaultValue={rmaInfo.signatureOption}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="INDIRECT">Indirect Signature Required</SelectItem>
                        <SelectItem value="DIRECT">Direct Signature Required</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1"><Label className="font-bold text-black">FedEx No</Label><Input value={rmaInfo.fedexNo} disabled /></div>
             <div className="space-y-1">
                <Label className="font-bold text-black">Reason Code</Label>
                <Select defaultValue={rmaInfo.reasonCode}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="PUR">PUR</SelectItem>
                        <SelectItem value="OTH">Other</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1"><Label className="font-bold text-black">FedEx URL</Label><Textarea value={rmaInfo.fedexUrl} rows={2} disabled className="h-10 min-h-[40px]" /></div>
            <div className="space-y-1"><Label className="font-bold text-black">FedEx Message</Label><Textarea value={rmaInfo.fedexMessage} rows={2} disabled className="h-10 min-h-[40px]" /></div>
        </div>
      </GroupBox>

      {/* Management Section */}
      <GroupBox title="Management" contentClassName="p-3">
        <div className={gridClasses}>
            <InfoLinkButton label="Create Dept" value={rmaInfo.createDept} />
            <DatePickerField label="Create Date" dateVal={rmaInfo.createDate} showTime={true} disabled />
            <InfoLinkButton label="Last Modify Dept" value={rmaInfo.lastModifyDept} />
            <DatePickerField label="Last Modify Date" dateVal={rmaInfo.lastModifyDate} showTime={true} disabled />
            <InfoLinkButton label="Call Case" value={rmaInfo.callCase} />
        </div>
      </GroupBox>
    </div>
  );
}
