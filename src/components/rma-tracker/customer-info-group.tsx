"use client";

import type { CustomerInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

interface CustomerInfoGroupProps {
  customerInfo: CustomerInfo;
}

export function CustomerInfoGroup({ customerInfo }: CustomerInfoGroupProps) {
  return (
    <GroupBox title="Customer Info" className="h-full">
      <div className="space-y-4">
        {/* Row 1: Contact, First Name */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Contact</Label>
             <Input defaultValue={customerInfo.contact} />
          </div>
          <div className="space-y-1">
            <Label>First Name</Label>
            <Input value={customerInfo.firstName} disabled />
          </div>
        </div>

        {/* Row 2: Last Name, Member */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Last Name</Label>
            <Input value={customerInfo.lastName} disabled />
          </div>
          <div className="space-y-1">
            <Label>Member</Label>
            <Input value={customerInfo.member} disabled />
          </div>
        </div>

        {/* Row 3: Company Name, Phone (Lean) */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Company Name</Label>
            <Input value={customerInfo.companyName} disabled />
          </div>
          <div className="space-y-1">
            <Label>Phone (Lean)</Label>
            <Input defaultValue={customerInfo.phoneLean} />
          </div>
        </div>

        {/* Row 4: Mobile (Lean), Email */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Mobile (Lean)</Label>
            <Input value={customerInfo.mobileLean} disabled />
          </div>
          <div className="space-y-1">
            <Label>Email</Label>
            <Input defaultValue={customerInfo.email} />
          </div>
        </div>

        {/* Row 5: Privacy policy clause */}
        <div className="space-y-2">
            <Label>Privacy policy clause</Label>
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

        {/* Row 6: Customer Memo */}
        <div className="space-y-1">
            <Label>Customer Memo</Label>
            <Textarea 
                value={customerInfo.customerMemo} 
                readOnly 
                disabled
                className="h-20" 
            />
        </div>
      </div>
    </GroupBox>
  );
}
