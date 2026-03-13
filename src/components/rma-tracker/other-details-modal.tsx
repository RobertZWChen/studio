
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
  const inputBorderClass = "border-[#E5E5E5]";

  return (
    <div className="flex flex-col space-y-2 p-1">
      {/* RMA Info Section */}
      <GroupBox title="RMA Info" contentClassName="p-3">
        <div className={gridClasses}>
          <div className="space-y-1">
            <Label className="font-bold text-black">Customer P/N</Label>
            <Input value={rmaInfo.customerPN} disabled className={inputBorderClass} />
          </div>
          <div className="space-y-1">
            <Label className="font-bold text-black">Apply Qty</Label>
            <Input value={rmaInfo.applyQty} disabled className={inputBorderClass} />
          </div>
          <DatePickerField label="Closed Date" dateVal={rmaInfo.closedDate} isClosedDate={true} />
          <div className="space-y-1">
            <Label className="font-bold text-black">Transfer RMA number</Label>
            <Input value={rmaInfo.transferRmaNumber} disabled className={inputBorderClass} />
          </div>
          <div className="space-y-1">
            <Label className="font-bold text-black">Charge Fee</Label>
            <Input value={chargeFee?.toFixed(2) || '0.00'} disabled className={inputBorderClass} />
          </div>
        </div>
      </GroupBox>

      {/* Fedex Label Section */}
      <GroupBox title="Fedex Label" contentClassName="p-3">
        <div className={gridClasses}>
            <div className="space-y-1">
                <Label className="font-bold text-black">Service Type</Label>
                <Select defaultValue={rmaInfo.serviceType}>
                    <SelectTrigger className={inputBorderClass}><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="FEDEX_GROUND">FedEx Ground</SelectItem>
                        <SelectItem value="PRIORITY_OVERNIGHT">Priority Overnight</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-1">
                <Label className="font-bold text-black">Signature Option</Label>
                <Select defaultValue={rmaInfo.signatureOption}>
                    <SelectTrigger className={inputBorderClass}><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="INDIRECT">Indirect Signature Required</SelectItem>
                        <SelectItem value="DIRECT">Direct Signature Required</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
              <Label className="font-bold text-black">FedEx No</Label>
              <Input value={rmaInfo.fedexNo} disabled className={inputBorderClass} />
            </div>
             <div className="space-y-1">
                <Label className="font-bold text-black">Reason Code</Label>
                <Select defaultValue={rmaInfo.reasonCode}>
                    <SelectTrigger className={inputBorderClass}><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="PUR">PUR</SelectItem>
                        <SelectItem value="OTH">Other</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
              <Label className="font-bold text-black">FedEx URL</Label>
              <Textarea 
                value={rmaInfo.fedexUrl} 
                rows={1} 
                disabled 
                wrap="off"
                className={`h-10 min-h-[40px] resize-none whitespace-nowrap overflow-x-auto overflow-y-hidden ${inputBorderClass}`} 
              />
            </div>
            <div className="space-y-1">
              <Label className="font-bold text-black">FedEx Message</Label>
              <Textarea 
                value={rmaInfo.fedexMessage} 
                rows={2} 
                disabled 
                className={`h-10 min-h-[40px] resize-none ${inputBorderClass}`} 
              />
            </div>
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
