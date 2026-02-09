"use client";

import type { RmaInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { DatePickerField, InfoLinkButton } from "./dialog-components";
import React from "react";

interface OtherDetailsModalProps {
  rmaInfo: RmaInfo;
}

export function OtherDetailsModal({ rmaInfo }: OtherDetailsModalProps) {
  return (
    <div className="space-y-4 p-1">
      {/* RMA Info Section */}
      <GroupBox title="RMA Info" contentClassName="p-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
          <div className="space-y-1"><Label>Customer P/N</Label><Input value={rmaInfo.customerPN} disabled /></div>
          <div className="space-y-1"><Label>Apply Qty</Label><Input value={rmaInfo.applyQty} disabled /></div>
          
          <DatePickerField label="Closed Date" dateVal={rmaInfo.closedDate} disabled />
          <div className="space-y-1"><Label>Transfer RMA number</Label><Input value={rmaInfo.transferRmaNumber} disabled /></div>
          
          <div className="space-y-1"><Label>Dest Port</Label><Input value={rmaInfo.destPort} disabled /></div>
          <div className="space-y-1"><Label>Transaction ID</Label><Input value={rmaInfo.transactionID} disabled /></div>
          
          <div className="space-y-1"><Label>SH Transaction ID</Label><Input value={rmaInfo.shTransactionID} disabled /></div>
          <div className="flex items-end pb-1">
            <div className="flex items-center space-x-2">
                <Checkbox id="cid" defaultChecked={rmaInfo.cid} disabled />
                <Label htmlFor="cid" className="font-bold">CID</Label>
            </div>
          </div>
        </div>
      </GroupBox>

      {/* Fedex Label Section */}
      <GroupBox title="Fedex Label" contentClassName="p-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            <div className="space-y-1">
                <Label>Service Type</Label>
                <Select defaultValue={rmaInfo.serviceType}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="FEDEX_GROUND">FedEx Ground</SelectItem>
                        <SelectItem value="PRIORITY_OVERNIGHT">Priority Overnight</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-1">
                <Label>Signature Option</Label>
                <Select defaultValue={rmaInfo.signatureOption}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="INDIRECT">Indirect Signature Required</SelectItem>
                        <SelectItem value="DIRECT">Direct Signature Required</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1"><Label>FedEx No</Label><Input value={rmaInfo.fedexNo} disabled /></div>
             <div className="space-y-1">
                <Label>Reason Code</Label>
                <Select defaultValue={rmaInfo.reasonCode}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="PUR">PUR</SelectItem>
                        <SelectItem value="OTH">Other</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
        <div className="grid grid-cols-1 gap-y-3 mt-3">
          <div className="space-y-1"><Label>FedEx URL</Label><Textarea value={rmaInfo.fedexUrl} rows={2} disabled /></div>
          <div className="space-y-1"><Label>FedEx Message</Label><Textarea value={rmaInfo.fedexMessage} rows={2} disabled /></div>
        </div>
      </GroupBox>

      {/* Management Section */}
      <GroupBox title="Management" contentClassName="p-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            <InfoLinkButton label="Create Dept" value={rmaInfo.createDept} />
            <DatePickerField label="Create Date" dateVal={rmaInfo.createDate} showTime={true} disabled />
            <InfoLinkButton label="Call Case" value={rmaInfo.callCase} />
            <DatePickerField label="Last Modify Date" dateVal={rmaInfo.lastModifyDate} showTime={true} disabled />
            <InfoLinkButton label="Last Modify Dept" value={rmaInfo.lastModifyDept} />
        </div>
      </GroupBox>
    </div>
  );
}
