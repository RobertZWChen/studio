
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { GroupBox } from "../group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import type { Product } from "@/lib/rma-data";
import { cn } from "@/lib/utils";

interface RepairDocTabProps {
  selectedProduct: Product;
}

export function RepairDocTab({ selectedProduct }: RepairDocTabProps) {
  const attachmentHeaders = ["File Name", "Type", "Comment", "Create Date"];
  const onSiteHeaders = [
    "Seq No", "Type", "Org Applied SN", "Contact Date/Time", "Contact Result", 
    "Appointment Date/Time", "On Site Distance", "Appointment Times", 
    "Postpone Reason", "Re-Schedule Reason", "On Site Date/Time", 
    "Arrive Date/Time", "Finished Date/Time", "On Site Result", 
    "On Site Times", "Engineer", "Approval Status"
  ];

  // Calculate Summary metrics
  const history = selectedProduct.onSiteHistory;
  const contactTimes = history.filter(h => h.contactDateTime && h.contactDateTime.trim() !== "").length;
  const appointmentTimes = history.filter(h => h.type === 'Appointment').length;
  const onSiteTimes = history.filter(h => h.type === 'On Site').length;
  const arriveTimes = history.filter(h => h.arriveDateTime && h.arriveDateTime.trim() !== "").length;
  
  const lastRecord = history.length > 0 ? history[history.length - 1] : null;
  const engineer = lastRecord?.engineer || "-";
  const stopReason = lastRecord?.postponeReason || lastRecord?.reScheduleReason || "-";

  return (
    <main className="flex-1 min-w-0 overflow-y-auto w-full h-full bg-background scroll-smooth">
      <div className="p-4 space-y-4 w-full max-w-full min-w-0 overflow-hidden">
        {/* Repair Report Box */}
        <GroupBox title="Repair Report" className="w-full max-w-full min-w-0 overflow-hidden">
            <div className="p-6 text-center">
                <Button asChild variant="link" className="text-primary text-lg font-bold">
                    <Link href="/repair-report-placeholder" target="_blank" rel="noopener noreferrer">
                    Report
                    <ExternalLink className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
                <p className="text-muted-foreground mt-2">Click the link above to open the PDF Repair Report in a new tab.</p>
            </div>
        </GroupBox>

        {/* Attachment List Box */}
        <GroupBox title="Attachment List" contentClassName="p-0" collapsible={true} className="text-black w-full max-w-full min-w-0 overflow-hidden">
          <ScrollArea className="h-60 w-full border-t border-b border-black">
            <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[1000px] border-collapse")}>
              <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
                <TableRow className="border-b-2 border-black hover:bg-muted">
                  {attachmentHeaders.map((header) => (
                    <TableHead key={header} className="text-center font-bold h-10 px-2 text-xs border-none text-black">
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedProduct.attachmentList.map((item) => (
                  <TableRow key={item.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                    <TableCell className="p-1 border-none">
                      <div className="flex items-center px-3 h-8 bg-card border border-muted rounded-md w-full">
                        <Link 
                          href={`/api/attachment/${encodeURIComponent(item.fileName)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-sm truncate font-bold"
                          title={item.fileName}
                        >
                          {item.fileName}
                        </Link>
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.type} className="text-left bg-card h-8 border-muted text-black" title={item.type} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.comment} className="text-left bg-card h-8 border-muted text-black" title={item.comment} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.createDate} className="text-left bg-card h-8 border-muted text-black" title={item.createDate} />
                    </TableCell>
                  </TableRow>
                ))}
                {selectedProduct.attachmentList.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground border-none">
                      No results found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </GroupBox>

        {/* On Site History Box */}
        <GroupBox title="On Site History" contentClassName="p-0" collapsible={true} className="text-black w-full max-w-full min-w-0 overflow-hidden">
          {/* History Summary Section */}
          <div className="p-3 space-y-3 bg-card border-b border-black">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-4 bg-primary rounded-full" />
              <h4 className="text-sm font-bold text-foreground">Summary</h4>
            </div>
            
            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: "Contact Times", value: contactTimes },
                { label: "Appointment Times", value: appointmentTimes },
                { label: "On Site Times", value: onSiteTimes },
                { label: "Arrive Times", value: arriveTimes },
              ].map((metric) => (
                <div key={metric.label} className="bg-muted/30 border border-border/50 rounded-lg py-3 px-[14px] shadow-sm hover:shadow-md transition-all duration-200 min-h-[72px] flex flex-col justify-center">
                  <p className="text-[10px] font-bold text-muted-foreground mb-0.5">
                    {metric.label}
                  </p>
                  <p className="text-xl font-bold text-primary leading-none">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Info Rows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-muted/10 rounded-lg py-2 px-[14px] border-l-4 border-primary/40 shadow-sm min-h-[56px] flex flex-col justify-center">
                <p className="text-[10px] font-bold text-muted-foreground mb-0.5">Engineer</p>
                <p className={cn("text-sm font-bold leading-tight", engineer === "-" ? "text-muted-foreground/60" : "text-foreground")}>
                  {engineer}
                </p>
              </div>
              <div className="bg-muted/10 rounded-lg py-2 px-[14px] border-l-4 border-accent/40 shadow-sm min-h-[56px] flex flex-col justify-center">
                <p className="text-[10px] font-bold text-muted-foreground mb-0.5">Stop Reason</p>
                <p className={cn("text-sm font-medium italic leading-tight", stopReason === "-" ? "text-muted-foreground/60" : "text-foreground")}>
                  {stopReason}
                </p>
              </div>
            </div>
          </div>

          <ScrollArea className="h-60 w-full border-t border-b border-black">
            <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[2400px] border-collapse")}>
              <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
                <TableRow className="border-b-2 border-black hover:bg-muted">
                  {onSiteHeaders.map((header) => (
                    <TableHead key={header} className="text-center font-bold h-10 px-2 text-xs border-none text-black">
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedProduct.onSiteHistory.map((item) => (
                  <TableRow key={item.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.seqNo} className="text-left bg-card h-8 border-muted text-black" title={item.seqNo} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.type} className="text-left bg-card h-8 border-muted text-black" title={item.type} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.orgAppliedSn} className="text-left bg-card h-8 border-muted text-black" title={item.orgAppliedSn} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.contactDateTime} className="text-left bg-card h-8 border-muted text-black" title={item.contactDateTime} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.contactResult} className="text-left bg-card h-8 border-muted text-black" title={item.contactResult} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.appointmentDateTime} className="text-left bg-card h-8 border-muted text-black" title={item.appointmentDateTime} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.onSiteDistance} className="text-left bg-card h-8 border-muted text-black" title={item.onSiteDistance} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.appointmentTimes} className="text-left bg-card h-8 border-muted text-black" title={item.appointmentTimes} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.postponeReason} className="text-left bg-card h-8 border-muted text-black" title={item.postponeReason} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.reScheduleReason} className="text-left bg-card h-8 border-muted text-black" title={item.reScheduleReason} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.onSiteDateTime} className="text-left bg-card h-8 border-muted text-black" title={item.onSiteDateTime} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.arriveDateTime} className="text-left bg-card h-8 border-muted text-black" title={item.arriveDateTime} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.finishedDateTime} className="text-left bg-card h-8 border-muted text-black" title={item.finishedDateTime} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.onSiteResult} className="text-left bg-card h-8 border-muted text-black" title={item.onSiteResult} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.onSiteTimes} className="text-left bg-card h-8 border-muted text-black" title={item.onSiteTimes} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.engineer} className="text-left bg-card h-8 border-muted text-black" title={item.engineer} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={item.approvalStatus} className="text-left bg-card h-8 border-muted text-black" title={item.approvalStatus} />
                    </TableCell>
                  </TableRow>
                ))}
                {selectedProduct.onSiteHistory.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={17} className="h-24 text-center text-muted-foreground border-none">
                      No results found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </GroupBox>
      </div>
    </main>
  );
}
