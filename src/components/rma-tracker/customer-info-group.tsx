"use client";

import type { CustomerInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { RequiredLabel } from "@/components/rma-tracker/required-label";
import { ExpandableButton } from "@/components/rma-tracker/expandable-button";

interface CustomerInfoGroupProps {
  customerInfo: CustomerInfo;
  onOpenModal: (title: string, content: string) => void;
}

export function CustomerInfoGroup({ customerInfo, onOpenModal }: CustomerInfoGroupProps) {
  return (
    <GroupBox title="Customer Info">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Contact</Label>
            <ExpandableButton
              value={customerInfo.contact}
              onClick={() => onOpenModal("Contact Details", `Contact ID: ${customerInfo.contact}\nName: ${customerInfo.contactName}`)}
            />
          </div>
          <div className="space-y-1">
            <Label>Contact Name</Label>
            <Input value={customerInfo.contactName} disabled />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Phone (Lean)</Label>
            <Input defaultValue={customerInfo.phoneLean} />
          </div>
          <div className="space-y-1">
            <Label>Mobile (Lean)</Label>
            <Input value={customerInfo.mobileLean} disabled />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Email</Label>
            <Input defaultValue={customerInfo.email} />
          </div>
          <div className="space-y-1">
            <Label>Fax (Lean)</Label>
            <Input value={customerInfo.faxLean} disabled />
          </div>
        </div>
        <div className="space-y-2">
            <RequiredLabel>Privacy policy clause</RequiredLabel>
            <RadioGroup defaultValue={customerInfo.privacyPolicyClause} className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Y" id="privacy-y" />
                    <Label htmlFor="privacy-y" className="font-normal">Y</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="N" id="privacy-n" />
                    <Label htmlFor="privacy-n" className="font-normal">N</Label>
                </div>
            </RadioGroup>
        </div>
        <div className="space-y-1">
            <Label>Customer Memo</Label>
            <ExpandableButton
              value={customerInfo.customerMemo}
              onClick={() => onOpenModal("Customer Memo", customerInfo.customerMemo)}
              className="h-20"
            />
        </div>
      </div>
    </GroupBox>
  );
}
