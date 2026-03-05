"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { Product } from "@/lib/rma-data";
import { cn } from "@/lib/utils";

interface BusinessLogTabProps {
  selectedProduct: Product;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
  textModalContent: (content: string) => React.ReactNode;
}

export function BusinessLogTab({ selectedProduct, onOpenModal, textModalContent }: BusinessLogTabProps) {
  const logData = selectedProduct.businessLogData;

  const columns = [
    { label: "Time", width: "w-48" },
    { label: "Operator", width: "w-36" },
    { label: "Operating", width: "w-40" },
    { label: "Operating Unit", width: "w-48" },
    { label: "Manipulate Objects", width: "w-52" },
    { label: "Description", width: "flex-1" },
  ];

  // Scoped style for the input-like cell box that matches Repair Detail List
  const cellInputClass = cn(
    "flex items-center h-8 w-full bg-card border border-muted rounded-md px-3",
    "text-sm text-black cursor-pointer hover:bg-muted/30 transition-colors",
    "overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
  );

  const headerClass = "text-center font-bold h-10 px-2 text-xs text-black sticky top-0 bg-muted z-10 border-none";

  return (
    <div className="flex-1 w-full max-w-full min-w-0 overflow-hidden flex flex-col bg-background">
      <main className="flex-1 w-full max-w-full min-w-0 overflow-y-auto">
        <div className="p-4 w-full max-w-full min-w-0 space-y-4">
          <GroupBox 
            title="Business Log" 
            contentClassName="p-0" 
            collapsible={true} 
            className="text-black w-full max-w-full min-w-0 overflow-hidden"
          >
            {/* Height adjusted to h-[480px] to align with sidebar item SCNRKD0036957A */}
            <ScrollArea className="h-[480px] w-full border-t border-b border-black">
              <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[1400px] border-collapse")}>
                <TableHeader className="bg-muted">
                  <TableRow className="hover:bg-muted border-b-2 border-black">
                    {columns.map((col) => (
                      <TableHead key={col.label} className={cn(headerClass, col.width)}>
                        {col.label}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logData.map((log) => (
                    <TableRow key={log.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                      <TableCell className="p-1 border-none">
                        <div 
                          className={cellInputClass} 
                          title={log.time}
                          onClick={() => onOpenModal("Time", textModalContent(log.time))}
                        >
                          {log.time}
                        </div>
                      </TableCell>
                      <TableCell className="p-1 border-none">
                        <div 
                          className={cellInputClass} 
                          title={log.operator}
                          onClick={() => onOpenModal("Operator", textModalContent(log.operator))}
                        >
                          {log.operator}
                        </div>
                      </TableCell>
                      <TableCell className="p-1 border-none">
                        <div 
                          className={cellInputClass} 
                          title={log.operating}
                          onClick={() => onOpenModal("Operating", textModalContent(log.operating))}
                        >
                          {log.operating}
                        </div>
                      </TableCell>
                      <TableCell className="p-1 border-none">
                        <div 
                          className={cellInputClass} 
                          title={log.operatingUnit}
                          onClick={() => onOpenModal("Operating Unit", textModalContent(log.operatingUnit))}
                        >
                          {log.operatingUnit}
                        </div>
                      </TableCell>
                      <TableCell className="p-1 border-none">
                        <div 
                          className={cellInputClass} 
                          title={log.manipulateObjects}
                          onClick={() => onOpenModal("Manipulate Objects", textModalContent(log.manipulateObjects))}
                        >
                          {log.manipulateObjects}
                        </div>
                      </TableCell>
                      <TableCell className="p-1 border-none">
                        <div 
                          className={cellInputClass} 
                          title={log.description}
                          onClick={() => onOpenModal("Description", textModalContent(log.description))}
                        >
                          {log.description}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {logData.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-muted-foreground border-none">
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
    </div>
  );
}
