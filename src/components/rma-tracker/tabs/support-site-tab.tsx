"use client";

import React from "react";
import { GroupBox } from "../group-box";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import type { Product, RmaData } from "@/lib/rma-data";
import { cn } from "@/lib/utils";
import { Truck, Hash, ClipboardList, CalendarDays, Package } from "lucide-react";

interface SupportSiteTabProps {
  rmaData: RmaData;
  selectedProduct: Product;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
  textModalContent: (content: string) => React.ReactNode;
}

export function SupportSiteTab({ rmaData, selectedProduct, onOpenModal, textModalContent }: SupportSiteTabProps) {
  // Mocking the list based on existing data for demonstration of "multiple records" logic
  const records = [
    {
      item: "1",
      rmaNo: "USBVT81287",
      sn: "SCNRKD00036950A",
      product: "[Gaming NB]G614JIR",
      receiveDate: "2025/8/29",
      estimatedCompleteDate: "2025/8/33",
      completeDate: "2025/9/12 07:31:00",
      repairStatus: "Thanks for your inquiry! The repair process has completed and your product has been shipped. All functional tests have passed and the device has been securely packaged for return delivery. Please monitor the tracking number for real-time updates. The device was handled by technician Huy Ngo and passed all quality assurance checks before dispatching via FedEx Ground.",
      forwarderIn: "FEDEX_US",
      forwarderOut: "FEDEX_US",
      trackingIn: "791905862250",
      trackingOut: "884310251916",
      memo: "Original S/N: T6YVMX00N619BF7. Replaced LCD-LCD cover and bezel. Keyboard replaced."
    }
  ];

  // Common label style for consistent hierarchy
  const fieldLabelClass = "text-[13px] font-bold text-black block mb-1.5 flex items-center gap-1.5";
  const fieldValueClass = "text-sm font-normal text-foreground/80";

  return (
    <div className="flex-1 w-full max-w-full min-w-0 overflow-hidden flex flex-col bg-background">
      <main className="flex-1 w-full max-w-full min-w-0 overflow-y-auto">
        <div className="p-4 w-full max-w-full min-w-0 space-y-4">
          <GroupBox 
            title="Support Site View" 
            collapsible={false} 
            className="text-black w-full max-w-full min-w-0 overflow-hidden shadow-md"
          >
            <div className="p-4">
              <Accordion type="single" collapsible defaultValue="item-0" className="space-y-4">
                {records.map((record, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="border border-border rounded-xl bg-card shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
                  >
                    <AccordionTrigger className="hover:no-underline p-0 group [&[data-state=open]]:bg-muted/10">
                      <div className="flex flex-col lg:flex-row w-full text-left">
                        {/* Summary Header: Always Visible Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 w-full items-start">
                          
                          {/* Identifiers Section */}
                          <div className="md:col-span-3 space-y-3 pr-4">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">
                                Item #{record.item}
                              </span>
                            </div>
                            <div>
                                <Label className={fieldLabelClass}>RMA No.</Label>
                                <div className={fieldValueClass}>{record.rmaNo}</div>
                            </div>
                            <div>
                                <Label className={fieldLabelClass}>Serial Number</Label>
                                <div className={fieldValueClass}>{record.sn}</div>
                            </div>
                          </div>

                          {/* Product Model */}
                          <div className="md:col-span-3 border-l-0 md:border-l border-border/50 md:pl-4">
                            <Label className={fieldLabelClass}>
                              <Package className="h-3.5 w-3.5 text-primary" /> Product Model
                            </Label>
                            <div className={cn(fieldValueClass, "line-clamp-3")}>
                              {record.product}
                            </div>
                          </div>

                          {/* Dates Grid */}
                          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-l-0 md:border-l border-border/50 md:pl-4">
                            <div>
                              <Label className={fieldLabelClass}>
                                <CalendarDays className="h-3.5 w-3.5 text-primary" /> Receive Date
                              </Label>
                              <div className={fieldValueClass}>
                                {record.receiveDate}
                              </div>
                            </div>
                            <div>
                              <Label className={fieldLabelClass}>
                                <CalendarDays className="h-3.5 w-3.5 text-primary" /> Estimated Complete Date
                              </Label>
                              <div className={fieldValueClass}>
                                {record.estimatedCompleteDate}
                              </div>
                            </div>
                            <div>
                              <Label className={fieldLabelClass}>
                                <CalendarDays className="h-3.5 w-3.5 text-primary" /> Complete Date
                              </Label>
                              <div className={fieldValueClass}>
                                {record.completeDate}
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="bg-muted/30 border-t border-border/50">
                      <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          
                          {/* Repair Status - Expanded height with internal scroll */}
                          <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm transition-transform hover:scale-[1.01] flex flex-col h-[180px]">
                            <Label className={fieldLabelClass}>
                              Repair Status
                            </Label>
                            <div 
                              className="text-sm font-normal text-foreground/80 overflow-y-auto pr-2 custom-scrollbar h-full"
                            >
                              {record.repairStatus}
                            </div>
                          </div>

                          {/* Logistics - Forwarder */}
                          <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm transition-transform hover:scale-[1.01]">
                            <Label className={fieldLabelClass}>
                              <Truck className="h-3.5 w-3.5 text-primary" /> Forwarder
                            </Label>
                            <div className="space-y-2 pt-1">
                              <div className="text-xs font-medium text-foreground flex items-center gap-2">
                                <span className="bg-muted px-1.5 py-0.5 rounded text-[10px] text-muted-foreground w-8 text-center">IN</span> 
                                <span className={fieldValueClass}>{record.forwarderIn}</span>
                              </div>
                              <div className="text-xs font-medium text-foreground flex items-center gap-2">
                                <span className="bg-muted px-1.5 py-0.5 rounded text-[10px] text-muted-foreground w-8 text-center">OUT</span> 
                                <span className={fieldValueClass}>{record.forwarderOut}</span>
                              </div>
                            </div>
                          </div>

                          {/* Logistics - Tracking No */}
                          <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm transition-transform hover:scale-[1.01]">
                            <Label className={fieldLabelClass}>
                              <Hash className="h-3.5 w-3.5 text-primary" /> Tracking No.
                            </Label>
                            <div className="space-y-2 pt-1">
                              <div className="text-xs font-medium flex items-center gap-2">
                                <span className="bg-muted px-1.5 py-0.5 rounded text-[10px] text-muted-foreground w-8 text-center">IN</span>
                                <span className="text-primary hover:underline cursor-pointer truncate text-sm" title={record.trackingIn}>
                                  {record.trackingIn}
                                </span>
                              </div>
                              <div className="text-xs font-medium flex items-center gap-2">
                                <span className="bg-muted px-1.5 py-0.5 rounded text-[10px] text-muted-foreground w-8 text-center">OUT</span>
                                <span className="text-primary hover:underline cursor-pointer truncate text-sm" title={record.trackingOut}>
                                  {record.trackingOut}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Memo */}
                          <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm transition-transform hover:scale-[1.01] flex flex-col h-[180px]">
                            <Label className={fieldLabelClass}>
                              <ClipboardList className="h-3.5 w-3.5 text-primary" /> Memo
                            </Label>
                            <div className="text-sm font-normal text-foreground/80 overflow-y-auto pr-2 custom-scrollbar h-full">
                              {record.memo}
                            </div>
                          </div>

                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </GroupBox>
        </div>
      </main>
    </div>
  );
}