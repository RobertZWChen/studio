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
  // Define averaged column widths for a balanced layout
  const columns = [
    { label: "Item", width: "w-16" },
    { label: "RMA No.", width: "w-36" },
    { label: "Serial Number", width: "w-48" },
    { label: "Product", width: "w-52" },
    { label: "Receive Date", width: "w-36" },
    { label: "Estimated Complete Date", width: "w-48" },
    { label: "Complete Date", width: "w-52" },
    { label: "Repair Status", width: "w-80" },
    { label: "Forwarder", width: "w-48" },
    { label: "Tracking No.", width: "w-56" },
    { label: "Memo", width: "w-64" }
  ];

  // Standard single-line input style with internal mouse scroll support and no visible scrollbar
  const cellInputClass = "text-left bg-card h-8 border-muted text-black overflow-x-auto whitespace-nowrap w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";
  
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
            {/* ScrollArea provides the horizontal scrollbar at the bottom */}
            <ScrollArea className="h-[400px] w-full border-t border-b border-black ssv-scroll-x">
              <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[1800px] border-collapse ssv-table")}>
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
                      <Input readOnly value="1" className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <Input readOnly value="****T81287" className={cellInputClass} title="****T81287" />
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <Input readOnly value="SCNRKD00036950A" className={cellInputClass} title="SCNRKD00036950A" />
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <Input readOnly value="[Gaming NB]G614JIR" className={cellInputClass} title="[Gaming NB]G614JIR" />
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <Input readOnly value="2025/8/29" className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <Input readOnly value="2025/8/33" className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <Input readOnly value="2025/9/12  07:31:00" className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div 
                          onClick={() => onOpenModal("Repair Status", textModalContent(repairStatusValue))}
                          className={cn(cellInputClass, "cursor-pointer hover:bg-muted/30 flex items-center px-3 border rounded-md")} 
                          title={repairStatusValue}
                      >
                        {repairStatusValue}
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className="flex flex-col gap-1">
                        <div className={cn(cellInputClass, "flex items-center px-3 border rounded-md")}>IN: FEDEX_US</div>
                        <div className={cn(cellInputClass, "flex items-center px-3 border rounded-md")}>OUT: FEDEX_US</div>
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div className="flex flex-col gap-1">
                        <div className={cn(cellInputClass, "flex items-center px-3 border rounded-md")}>IN: 791905862250</div>
                        <div className={cn(cellInputClass, "flex items-center px-3 border rounded-md")}>OUT: 884310251916</div>
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none align-middle">
                      <div 
                          onClick={() => onOpenModal("Memo", textModalContent(memoValue))}
                          className={cn(cellInputClass, "cursor-pointer hover:bg-muted/30 flex items-center px-3 border rounded-md")} 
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
