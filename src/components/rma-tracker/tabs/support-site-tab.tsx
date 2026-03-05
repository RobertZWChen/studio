
"use client";

import React from "react";
import { GroupBox } from "../group-box";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import type { Product, RmaData } from "@/lib/rma-data";
import { cn } from "@/lib/utils";
import { Info, Truck, Hash, ClipboardList, CalendarDays, Package, ExternalLink } from "lucide-react";

interface SupportSiteTabProps {
  rmaData: RmaData;
  selectedProduct: Product;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
  textModalContent: (content: string) => React.ReactNode;
}

export function SupportSiteTab({ rmaData, selectedProduct, onOpenModal, textModalContent }: SupportSiteTabProps) {
  // Mocking the list based on existing data for demonstration of "multiple records" logic
  // In a full implementation, this would map over a specific array from rmaData
  const records = [
    {
      item: "1",
      rmaNo: "USBVT81287",
      sn: "SCNRKD00036950A",
      product: "[Gaming NB]G614JIR",
      receiveDate: "2025/8/29",
      estimatedCompleteDate: "2025/8/33",
      completeDate: "2025/9/12 07:31:00",
      repairStatus: "Thanks for your inquiry! The repair process has completed and your product has been shipped",
      forwarderIn: "FEDEX_US",
      forwarderOut: "FEDEX_US",
      trackingIn: "791905862250",
      trackingOut: "884310251916",
      memo: "Original S/N: T6YVMX00N619BF7"
    }
  ];

  const handleOpenDetailModal = (e: React.MouseEvent, title: string, content: string) => {
    e.stopPropagation(); // Prevent accordion from toggling
    onOpenModal(title, textModalContent(content));
  };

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
                    <AccordionTrigger className="hover:no-underline p-0 group">
                      <div className="flex flex-col lg:flex-row w-full text-left">
                        {/* Summary Header: Key information visible at a glance */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 w-full items-center">
                          
                          {/* 1. Identifiers (Left Section) */}
                          <div className="md:col-span-3 space-y-1 pr-4">
                            <div className="flex items-center gap-2">
                              <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                                Item #{record.item}
                              </span>
                            </div>
                            <div className="font-bold text-sm text-foreground truncate" title={record.rmaNo}>
                              RMA: {record.rmaNo}
                            </div>
                            <div className="text-xs text-muted-foreground font-medium truncate" title={record.sn}>
                              SN: {record.sn}
                            </div>
                          </div>

                          {/* 2. Repair Status (Middle Section) */}
                          <div className="md:col-span-3 border-l-0 md:border-l border-border/50 md:pl-4">
                            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">
                              Repair Status
                            </Label>
                            <div 
                              className="text-sm font-medium line-clamp-2 text-foreground group-hover:text-primary transition-colors cursor-help" 
                              title={record.repairStatus}
                              onClick={(e) => handleOpenDetailModal(e, "Repair Status", record.repairStatus)}
                            >
                              {record.repairStatus}
                            </div>
                          </div>

                          {/* 3. Logistics (Right Sections) */}
                          <div className="md:col-span-2 border-l-0 md:border-l border-border/50 md:pl-4">
                            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1 flex items-center gap-1">
                              <Truck className="h-3 w-3" /> Forwarder
                            </Label>
                            <div className="space-y-0.5">
                              <div className="text-[11px] font-medium text-foreground whitespace-nowrap">
                                <span className="text-muted-foreground">IN:</span> {record.forwarderIn}
                              </div>
                              <div className="text-[11px] font-medium text-foreground whitespace-nowrap">
                                <span className="text-muted-foreground">OUT:</span> {record.forwarderOut}
                              </div>
                            </div>
                          </div>

                          <div className="md:col-span-2 border-l-0 md:border-l border-border/50 md:pl-4">
                            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1 flex items-center gap-1">
                              <Hash className="h-3 w-3" /> Tracking
                            </Label>
                            <div className="space-y-0.5">
                              <div className="text-[11px] font-medium text-primary hover:underline cursor-pointer truncate" title={record.trackingIn}>
                                <span className="text-muted-foreground">IN:</span> {record.trackingIn}
                              </div>
                              <div className="text-[11px] font-medium text-primary hover:underline cursor-pointer truncate" title={record.trackingOut}>
                                <span className="text-muted-foreground">OUT:</span> {record.trackingOut}
                              </div>
                            </div>
                          </div>

                          {/* 4. Memo (Far Right) */}
                          <div className="md:col-span-2 border-l-0 md:border-l border-border/50 md:pl-4">
                            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1 flex items-center gap-1">
                              <ClipboardList className="h-3 w-3" /> Memo
                            </Label>
                            <div 
                              className="text-[11px] font-medium line-clamp-2 text-foreground/80 italic cursor-help" 
                              title={record.memo}
                              onClick={(e) => handleOpenDetailModal(e, "Memo", record.memo)}
                            >
                              {record.memo}
                            </div>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="bg-muted/30 border-t border-border/50">
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-4">
                          <Info className="h-4 w-4 text-primary" />
                          <h4 className="text-sm font-bold text-foreground">Detailed Information</h4>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          {/* Product Info */}
                          <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm transition-transform hover:scale-[1.02]">
                            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-2 flex items-center gap-1">
                              <Package className="h-3 w-3 text-primary" /> Product Model
                            </Label>
                            <div className="text-sm font-bold text-foreground break-words leading-tight">
                              {record.product}
                            </div>
                          </div>

                          {/* Receive Date */}
                          <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm transition-transform hover:scale-[1.02]">
                            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-2 flex items-center gap-1">
                              <CalendarDays className="h-3 w-3 text-primary" /> Receive Date
                            </Label>
                            <div className="text-sm font-bold text-foreground">
                              {record.receiveDate}
                            </div>
                          </div>

                          {/* Estimated Completion */}
                          <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm transition-transform hover:scale-[1.02]">
                            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-2 flex items-center gap-1 text-accent">
                              <CalendarDays className="h-3 w-3" /> Estimated Completion
                            </Label>
                            <div className="text-sm font-bold text-foreground">
                              {record.estimatedCompleteDate}
                            </div>
                          </div>

                          {/* Complete Date */}
                          <div className="bg-card p-4 rounded-xl border border-border/50 shadow-sm transition-transform hover:scale-[1.02]">
                            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-2 flex items-center gap-1 text-primary">
                              <CalendarDays className="h-3 w-3" /> Final Ship Date
                            </Label>
                            <div className="text-sm font-bold text-foreground">
                              {record.completeDate}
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
