"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import type { Product, RmaData } from "@/lib/rma-data";
import { cn } from "@/lib/utils";

interface SupportSiteTabProps {
  rmaData: RmaData;
  selectedProduct: Product;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
  textModalContent: (content: string) => React.ReactNode;
}

export function SupportSiteTab({ rmaData, selectedProduct, onOpenModal, textModalContent }: SupportSiteTabProps) {
  const columns = [
    { label: "Item", width: "w-12" },
    { label: "RMA No.", width: "w-28" },
    { label: "Serial Number", width: "w-40" },
    { label: "Product", width: "w-40" },
    { label: "Receive Date", width: "w-28" },
    { label: "Complete Date", width: "w-44" },
    { label: "Repair Status", width: "flex-1 min-w-[200px]" },
    { label: "Forwarder", width: "w-32" },
    { label: "Tracking No.", width: "w-40" },
    { label: "Memo", width: "w-20" }
  ];

  // Common style for input-like boxes
  const cellInputClass = "text-left bg-card h-8 border-muted text-black truncate w-full max-w-full min-w-0";
  const multiLineCellClass = "flex flex-col justify-center px-3 py-1 bg-card border border-muted rounded-md text-black h-12 text-[10px] leading-tight w-full max-w-full min-w-0 overflow-hidden";

  const repairStatusValue = "Thanks for your inquiry! The repair process has completed and your product has been shipped";

  return (
    <div className="flex-1 w-full max-w-full min-w-0 overflow-hidden flex flex-col bg-background">
      <main className="flex-1 w-full max-w-full min-w-0 overflow-y-auto overflow-x-hidden">
        <div className="p-4 w-full max-w-full min-w-0 space-y-4">
          <GroupBox 
            title="Support Site View" 
            contentClassName="p-0" 
            collapsible={true} 
            className="text-black w-full max-w-full min-w-0 overflow-hidden shadow-md"
          >
            <ScrollArea className="h-80 w-full border-t border-b border-black ssv-scroll-x">
              <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[1200px] border-collapse ssv-table")}>
                <TableHeader className="sticky top-0 z-10 bg-muted">
                  <TableRow className="hover:bg-muted border-b-2 border-black">
                    {columns.map((col) => (
                      <TableHead key={col.label} className={cn("text-center font-bold h-10 px-2 text-xs border-none text-black", col.width)}>
                        {col.label}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-b border-muted-foreground/20 hover:bg-muted/30">
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="1" className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="****T81287" className={cellInputClass} title="****T81287" />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="SCNRKD00036950A" className={cellInputClass} title="SCNRKD00036950A" />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="[Gaming NB]G614JIR" className={cellInputClass} title="[Gaming NB]G614JIR" />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="2025/8/29" className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="2025/9/12  07:31:00" className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input 
                          readOnly 
                          value={repairStatusValue} 
                          onClick={() => onOpenModal("Repair Status", textModalContent(repairStatusValue))}
                          className={cn(cellInputClass, "cursor-pointer hover:bg-muted/30")} 
                          title={repairStatusValue}
                      />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <div className={multiLineCellClass}>
                        <div className="truncate font-bold">IN: FEDEX_US</div>
                        <div className="truncate font-bold">OUT: FEDEX_US</div>
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <div className={multiLineCellClass}>
                        <div className="truncate font-bold">IN: 791905862250</div>
                        <div className="truncate font-bold">OUT: 884310251916</div>
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="" className={cellInputClass} />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </GroupBox>
        </div>
      </main>
    </div>
  );
}
