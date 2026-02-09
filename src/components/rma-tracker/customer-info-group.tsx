"use client";

import type { CustomerInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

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
             <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="link" className="p-0 h-auto justify-start text-blue-600">
                        {customerInfo.contact}
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Contact Info</AlertDialogTitle>
                        <AlertDialogDescription>
                            This is a read-only view for '{customerInfo.contact}'.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction>OK</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
          </div>
          <div className="space-y-1">
            <Label>Contact Name</Label>
            <Input value={customerInfo.contactName} disabled />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Phone (Lean)</Label>
            <Input value={customerInfo.phoneLean} disabled />
          </div>
          <div className="space-y-1">
            <Label>Mobile (Lean)</Label>
            <Input value={customerInfo.mobileLean} disabled />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label>Email</Label>
            <Input value={customerInfo.email} disabled />
          </div>
          <div className="space-y-1">
            <Label>Fax (Lean)</Label>
            <Input value={customerInfo.faxLean} disabled />
          </div>
        </div>
        <div className="space-y-2">
            <Label>Privacy policy clause</Label>
            <RadioGroup value={customerInfo.privacyPolicyClause} className="flex items-center gap-6" disabled>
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
            <Textarea 
                value={customerInfo.customerMemo} 
                disabled 
                readOnly 
                className="h-20" 
                onClick={() => onOpenModal("Customer Memo", customerInfo.customerMemo)}
            />
        </div>
      </div>
    </GroupBox>
  );
}
