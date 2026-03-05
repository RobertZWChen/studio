"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/rma-data";

interface BusinessLogTabProps {
  selectedProduct: Product;
}

export function BusinessLogTab({ selectedProduct }: BusinessLogTabProps) {
  const logData = selectedProduct.businessLogData;

  const cellBoxClass = "flex items-center px-3 py-1 h-8 bg-card border border-muted rounded-md text-sm text-black w-full truncate";
  const headerClass = "text-left font-bold h-10 px-2 text-xs text-black";

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <GroupBox title="Business Log" contentClassName="p-0">
            <div className="border-t">
              <Table className="border-collapse">
                  <TableHeader className="bg-muted">
                      <TableRow className="border-b border-black hover:bg-muted">
                          <TableHead className={headerClass}>Time</TableHead>
                          <TableHead className={headerClass}>Operator</TableHead>
                          <TableHead className={headerClass}>Operating</TableHead>
                          <TableHead className={headerClass}>Operating Unit</TableHead>
                          <TableHead className={headerClass}>Manipulate Objects</TableHead>
                          <TableHead className={headerClass}>Description</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {logData.map((log) => (
                          <TableRow key={log.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass} title={log.time}>{log.time}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>
                                  <Button variant="link" className="p-0 h-auto text-primary text-xs font-bold">{log.operator}</Button>
                                </div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass} title={log.operating}>{log.operating}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass} title={log.operatingUnit}>{log.operatingUnit}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass} title={log.manipulateObjects}>{log.manipulateObjects}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass} title={log.description}>{log.description}</div>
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
