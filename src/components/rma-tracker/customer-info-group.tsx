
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
    <GroupBox title="Customer Info" className="h-full text-black">
      <div className="space-y-4">
        {/* Row 1: Contact, First Name */}
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1">
            <Label className="font-bold text-black">Contact</Label>
             <Input defaultValue={customerInfo.contact} className="border-muted bg-card text-black" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold text-black">First Name</Label>
            <Input value={customerInfo.firstName} disabled className="border-muted text-black" />
          </div>
        </div>

        {/* Row 2: Last Name, Member */}
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1">
            <Label className="font-bold text-black">Last Name</Label>
            <Input value={customerInfo.lastName} disabled className="border-muted text-black" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold text-black">Member</Label>
            <Input value={customerInfo.member} disabled className="border-muted text-black" />
          </div>
        </div>

        {/* Row 3: Company Name, Phone (Lean) */}
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1">
            <Label className="font-bold text-black">Company Name</Label>
            <Input value={customerInfo.companyName} disabled className="border-muted text-black" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold text-black">Phone (Lean)</Label>
            <Input defaultValue={customerInfo.phoneLean} className="border-muted bg-card text-black" />
          </div>
        </div>

        {/* Row 4: Mobile (Lean), Email */}
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1">
            <Label className="font-bold text-black">Mobile (Lean)</Label>
            <Input value={customerInfo.mobileLean} disabled className="border-muted text-black" />
          </div>
          <div className="space-y-1">
            <Label className="font-bold text-black">Email</Label>
            <Input defaultValue={customerInfo.email} className="border-muted bg-card text-black" />
          </div>
        </div>

        {/* Row 5: Privacy policy clause */}
        <div className="space-y-2">
            <Label className="font-bold text-black">Privacy policy clause</Label>
            <RadioGroup defaultValue={customerInfo.privacyPolicyClause} className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Y" id="privacy-y" />
                    <Label htmlFor="privacy-y" className="font-normal text-black">Y</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="N" id="privacy-n" />
                    <Label htmlFor="privacy-n" className="font-normal text-black">N</Label>
                </div>
            </RadioGroup>
        </div>

        {/* Row 6: Customer Memo */}
        <div className="space-y-1">
            <Label className="font-bold text-black">Customer Memo</Label>
            <Textarea 
                value={customerInfo.customerMemo} 
                readOnly 
                disabled
                className="h-20 border-muted text-black" 
            />
        </div>
      </div>
    </GroupBox>
  );
}
