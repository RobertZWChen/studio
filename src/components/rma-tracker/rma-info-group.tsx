"use client";

import { useState } from "react";
import type { RmaInfo } from "@/lib/rma-data";
import { format } from "date-fns";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { RequiredLabel } from "./required-label";
import { OtherDetailsModal } from "./other-details-modal";

interface RmaInfoGroupProps {
  rmaInfo: RmaInfo;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
}

export function RmaInfoGroup({ rmaInfo, onOpenModal }: RmaInfoGroupProps) {
  const [date, setDate] = useState<Date | undefined>(rmaInfo.issueDate2);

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
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal bg-card", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-1"><Label>Reason (Lean)</Label><Input defaultValue={rmaInfo.reasonLean} /></div>
          <div className="space-y-1"><Label>Client (Lean)</Label><Input disabled value={rmaInfo.clientLean} /></div>
          <div className="space-y-1">
            <Label>Other Details</Label>
            <Button variant="outline" className="w-full border-2 border-accent text-foreground hover:bg-accent/10" onClick={() => onOpenModal("Details", <OtherDetailsModal rmaInfo={rmaInfo} />, "sm:max-w-[960px]")}>Details</Button>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div className="space-y-1"><Label>Header Status</Label><Input defaultValue={rmaInfo.headerStatus} /></div>
          <div className="space-y-1"><Label>Apply No.</Label><Input disabled value={rmaInfo.applyNo} /></div>
          <div className="space-y-1"><Label>Issuer</Label><Input disabled value={rmaInfo.issuer} /></div>
          <div className="space-y-1"><Label>Repair Type (Lean)</Label><Input defaultValue={rmaInfo.repairTypeLean} /></div>
          <div className="space-y-1"><Label>Cust Type</Label><Input defaultValue={rmaInfo.custType} /></div>
          <div className="space-y-1">
            <RequiredLabel>Customer DOA</RequiredLabel>
            <Select defaultValue={rmaInfo.customerDOA}>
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
