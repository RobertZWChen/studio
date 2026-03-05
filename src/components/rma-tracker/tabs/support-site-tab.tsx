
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
}

export function SupportSiteTab({ rmaData, selectedProduct }: SupportSiteTabProps) {
  const headers = [
    "Item",
    "RMA No.",
    "Serial Number",
    "Product",
    "Receive Date",
    "Complete Date",
    "Repair Status",
    "Forwarder",
    "Tracking No.",
    "Memo"
  ];

  // Common style for input-like boxes that match Repair Detail List
  // PART 4: Ensure cell boxes are constrained and don't expand ancestors
  const cellInputClass = "text-left bg-card h-8 border-muted text-black truncate w-full max-w-full min-w-0";
  const multiLineCellClass = "flex flex-col justify-center px-3 py-1 bg-card border border-muted rounded-md text-black h-12 text-[10px] leading-tight w-full max-w-full min-w-0 overflow-hidden";

  return (
    /* PART 1: Lock the Support Site tab content area width */
    <div className="flex-1 w-full max-w-full min-w-0 overflow-hidden flex flex-col bg-background">
      <main className="flex-1 w-full max-w-full min-w-0 overflow-y-auto overflow-x-hidden">
        <div className="p-4 w-full max-w-full min-w-0 space-y-4">
          {/* PART 2: Constrain the Support Site View panel itself */}
          <GroupBox 
            title="Support Site View" 
            contentClassName="p-0" 
            collapsible={true} 
            className="text-black w-full max-w-full min-w-0 overflow-hidden shadow-md"
          >
            {/* PART 3: Put the TABLE inside a scroll wrapper (scroll only inside panel) */}
            <ScrollArea className="h-80 w-full border-t border-b border-black ssv-scroll-x">
              <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[2200px] border-collapse ssv-table")}>
                <TableHeader className="sticky top-0 z-10 bg-muted">
                  <TableRow className="hover:bg-muted border-b-2 border-black">
                    {headers.map((header) => (
                      <TableHead key={header} className="text-center font-bold h-10 px-2 text-xs border-none text-black">
                        {header}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-b border-muted-foreground/20 hover:bg-muted/30">
                    {/* Item: 1 */}
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="1" className={cellInputClass} />
                    </TableCell>
                    
                    {/* RMA No.: USBVT81287 */}
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="USBVT81287" className={cellInputClass} title="USBVT81287" />
                    </TableCell>
                    
                    {/* Serial Number: *******0036950A */}
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="*******0036950A" className={cellInputClass} title="*******0036950A" />
                    </TableCell>
                    
                    {/* Product: [Gaming NB]G614JIR */}
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="[Gaming NB]G614JIR" className={cellInputClass} title="[Gaming NB]G614JIR" />
                    </TableCell>
                    
                    {/* Receive Date: 2025/8/29 */}
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="2025/8/29" className={cellInputClass} />
                    </TableCell>
                    
                    {/* Complete Date: 2025/9/12 07:31:00 */}
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="2025/9/12  07:31:00" className={cellInputClass} />
                    </TableCell>
                    
                    {/* Repair Status */}
                    <TableCell className="p-1 border-none">
                      <Input 
                          readOnly 
                          value="Thanks for your inquiry! The repair process has completed and your product has been shipped" 
                          className={cellInputClass} 
                          title="Thanks for your inquiry! The repair process has completed and your product has been shipped"
                      />
                    </TableCell>
                    
                    {/* Forwarder: IN/OUT */}
                    <TableCell className="p-1 border-none">
                      <div className={multiLineCellClass}>
                        <div className="truncate font-bold">IN: FEDEX_US</div>
                        <div className="truncate font-bold">OUT: FEDEX_US</div>
                      </div>
                    </TableCell>
                    
                    {/* Tracking No.: IN/OUT */}
                    <TableCell className="p-1 border-none">
                      <div className={multiLineCellClass}>
                        <div className="truncate font-bold">IN: 791905862250</div>
                        <div className="truncate font-bold">OUT: 884310251916</div>
                      </div>
                    </TableCell>

                    {/* Memo: Empty */}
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
