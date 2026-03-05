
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

  return (
    <div className="flex-1 min-w-0 overflow-hidden flex flex-col w-full h-full">
      <ScrollArea className="flex-1 w-full h-full">
        <div className="p-4 space-y-4 w-full max-w-full min-w-0 overflow-hidden">
          {/* Repair Report Box */}
          <GroupBox title="Repair Report" className="w-full max-w-full">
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

          {/* Attachment List Box - Fixed height and width constrained */}
          <GroupBox title="Attachment List" contentClassName="p-0" collapsible={true} className="text-black w-full max-w-full">
            <ScrollArea className="h-60 w-full border-t border-b border-black overflow-hidden min-w-0">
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

          {/* On Site History Box - EXACTLY mirrors KBO pattern from RMA Status */}
          <GroupBox title="On Site History" contentClassName="p-0" collapsible={true} className="text-black w-full max-w-full">
            <ScrollArea className="h-60 w-full border-t border-b border-black overflow-hidden min-w-0">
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
      </ScrollArea>
    </div>
  );
}
