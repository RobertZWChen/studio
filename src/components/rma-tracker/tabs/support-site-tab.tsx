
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
  // Balanced column widths for Support Site View
  const columns = [
    { label: "Item", width: "w-16" },
    { label: "RMA No.", width: "w-40" },
    { label: "Serial Number", width: "w-52" },
    { label: "Product", width: "w-52" },
    { label: "Receive Date", width: "w-40" },
    { label: "Estimated Complete Date", width: "w-52" },
    { label: "Complete Date", width: "w-52" },
    { label: "Repair Status", width: "w-96" },
    { label: "Forwarder", width: "w-52" },
    { label: "Tracking No.", width: "w-64" },
    { label: "Memo", width: "w-64" }
  ];

  // Base style for single-line inputs used in two-row cells (Forwarder/Tracking)
  const baseInputClass = "text-left bg-card h-8 border-muted text-black overflow-x-auto whitespace-nowrap w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-3 border rounded-md flex items-center";
  
  // Tall cell style for single-value fields (Matches height of two h-8 inputs + gap-1)
  const tallCellInputClass = "text-left bg-card h-[68px] border-muted text-black overflow-x-auto whitespace-nowrap w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-3 border rounded-md flex items-center";

  const repairStatusValue = "Thanks for your inquiry! The repair process has completed and your product has been shipped";
  const memoValue = "Original S/N: T6YVMX00N619BF7";

  return (
    <div className="flex-1 w-full max-w-full min-w-0 overflow-hidden flex flex-col bg-background">
      <main className="flex-1 w-full max-w-full min-w-0 overflow-y-auto overflow-x-hidden">
        <div className="p-4 w-full max-w-full min-w-0 space-y-4">
          <GroupBox 
            title="Support Site View" 
            contentClassName="p-0" 
            collapsible={false} 
            className="text-black w-full max-w-full min-w-0 overflow-hidden shadow-md"
          >
            {/* ScrollArea provides the horizontal scrollbar at the bottom to keep table in viewport */}
            <ScrollArea className="h-[480px] w-full border-t border-b border-black ssv-scroll-x">
              <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[1400px] border-collapse ssv-table")}>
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
                    <TableCell className="p-1 border-none align-middle">
                      <div className={tallCellInputClass} title="1">1</div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className={tallCellInputClass} title="****T81287">****T81287</div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className={tallCellInputClass} title="SCNRKD00036950A">SCNRKD00036950A</div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className={tallCellInputClass} title="[Gaming NB]G614JIR">[Gaming NB]G614JIR</div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className={tallCellInputClass} title="2025/8/29">2025/8/29</div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className={tallCellInputClass} title="2025/8/33">2025/8/33</div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className={tallCellInputClass} title="2025/9/12  07:31:00">2025/9/12  07:31:00</div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div 
                          onClick={() => onOpenModal("Repair Status", textModalContent(repairStatusValue))}
                          className={cn(tallCellInputClass, "cursor-pointer hover:bg-muted/30")} 
                          title={repairStatusValue}
                      >
                        {repairStatusValue}
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className="flex flex-col gap-1">
                        <div className={baseInputClass} title="IN: FEDEX_US">IN: FEDEX_US</div>
                        <div className={baseInputClass} title="OUT: FEDEX_US">OUT: FEDEX_US</div>
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className="flex flex-col gap-1">
                        <div className={baseInputClass} title="IN: 791905862250">IN: 791905862250</div>
                        <div className={baseInputClass} title="OUT: 884310251916">OUT: 884310251916</div>
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div 
                          onClick={() => onOpenModal("Memo", textModalContent(memoValue))}
                          className={cn(tallCellInputClass, "cursor-pointer hover:bg-muted/30")} 
                          title={memoValue}
                      >
                        {memoValue}
                      </div>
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
