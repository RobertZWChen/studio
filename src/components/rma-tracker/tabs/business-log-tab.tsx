"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/rma-data";
import { cn } from "@/lib/utils";

interface BusinessLogTabProps {
  selectedProduct: Product;
}

export function BusinessLogTab({ selectedProduct }: BusinessLogTabProps) {
  const logData = selectedProduct.businessLogData;

  // Base styles for the input-like cell box
  const baseBoxClass = "flex w-full bg-card border border-muted rounded-md text-sm text-black px-3 py-1 box-border";
  
  // Specific styles for different column types
  const standardCellClass = cn(baseBoxClass, "h-8 items-center overflow-x-auto whitespace-nowrap");
  const descriptionCellClass = cn(baseBoxClass, "flex-col justify-start max-h-[72px] min-h-[32px] overflow-y-auto whitespace-normal py-1 items-start");

  const headerClass = "text-left font-bold h-10 px-2 text-xs text-black sticky top-0 bg-muted z-10";

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <GroupBox title="Business Log" contentClassName="p-0">
            <div className="border-t">
              <Table className="border-collapse table-fixed w-full">
                  <TableHeader className="bg-muted">
                      <TableRow className="border-b border-black hover:bg-muted">
                          <TableHead className={cn(headerClass, "w-44")}>Time</TableHead>
                          <TableHead className={cn(headerClass, "w-32")}>Operator</TableHead>
                          <TableHead className={cn(headerClass, "w-40")}>Operating</TableHead>
                          <TableHead className={cn(headerClass, "w-48")}>Operating Unit</TableHead>
                          <TableHead className={cn(headerClass, "w-48")}>Manipulate Objects</TableHead>
                          <TableHead className={cn(headerClass, "flex-1")}>Description</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {logData.map((log) => (
                          <TableRow key={log.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title={log.time}>{log.time}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass}>
                                  <Button variant="link" className="p-0 h-auto text-primary text-xs font-bold truncate">
                                    {log.operator}
                                  </Button>
                                </div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title={log.operating}>{log.operating}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title={log.operatingUnit}>{log.operatingUnit}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title={log.manipulateObjects}>{log.manipulateObjects}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={descriptionCellClass}>
                                  {log.description}
                                </div>
                              </TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
            </div>
        </GroupBox>
      </div>
    </ScrollArea>
  );
}
