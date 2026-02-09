"use client";

import type { RmaInfo } from "@/lib/rma-data";
import { format } from "date-fns";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import React from "react";

interface OtherDetailsModalProps {
  rmaInfo: RmaInfo;
}

function InfoLinkButton({ label, value }: { label: string, value?: string }) {
    return (
        <div className="space-y-1">
            <Label>{label}</Label>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                        variant="outline"
                        className="w-full justify-between font-normal bg-secondary text-foreground opacity-70 cursor-default hover:bg-secondary"
                        disabled
                    >
                        <span>{value}</span>
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <ChevronDown className="h-4 w-4" />
                        </div>
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{label} Info</AlertDialogTitle>
                        <AlertDialogDescription>
                            This is a read-only view of the data for '{value}'.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction>OK</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

function DatePickerField({ label, dateVal, showTime = false, disabled = false }: { label:string, dateVal?: Date, showTime?: boolean, disabled?: boolean }) {
    const [date, setDate] = React.useState<Date | undefined>(dateVal);
    const dateFormat = showTime ? "yyyy-MM-dd HH:mm:ss" : "yyyy-MM-dd";

    if (disabled) {
        return (
            <div className="space-y-1">
                <Label>{label}</Label>
                <div className="relative flex items-center">
                    <CalendarIcon className="absolute left-3 h-4 w-4 text-muted-foreground" />
                    <Input disabled value={date ? format(date, dateFormat) : ''} className="pl-10" />
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-1">
            <Label>{label}</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal bg-card", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, dateFormat) : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
        </div>
    )
}


export function OtherDetailsModal({ rmaInfo }: OtherDetailsModalProps) {
  return (
    <div className="space-y-4 p-1">
      {/* RMA Info Section */}
      <GroupBox title="RMA Info" contentClassName="p-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
          <div className="space-y-1"><Label>Customer P/N</Label><Input defaultValue={rmaInfo.customerPN} /></div>
          <div className="space-y-1"><Label>Apply Qty</Label><Input disabled value={rmaInfo.applyQty} /></div>
          
          <DatePickerField label="Closed Date" dateVal={rmaInfo.closedDate} />
          <div className="space-y-1"><Label>Transfer RMA number</Label><Input defaultValue={rmaInfo.transferRmaNumber} /></div>
          
          <div className="space-y-1"><Label>Dest Port</Label><Input defaultValue={rmaInfo.destPort} /></div>
          <div className="space-y-1"><Label>Transaction ID</Label><Input defaultValue={rmaInfo.transactionID} /></div>
          
          <div className="space-y-1"><Label>SH Transaction ID</Label><Input defaultValue={rmaInfo.shTransactionID} /></div>
          <div className="flex items-end pb-1">
            <div className="flex items-center space-x-2">
                <Checkbox id="cid" defaultChecked={rmaInfo.cid} />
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
            <InfoLinkButton label="Last Modify Dept" value={rmaInfo.lastModifyDept} />
            <DatePickerField label="Last Modify Date" dateVal={rmaInfo.lastModifyDate} showTime={true} disabled />
        </div>
      </GroupBox>
    </div>
  );
}
