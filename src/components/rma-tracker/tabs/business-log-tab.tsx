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
  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <GroupBox title="Business Log" contentClassName="p-0">
            <div className="border-t">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Time</TableHead>
                          <TableHead>Operator</TableHead>
                          <TableHead>Operating</TableHead>
                          <TableHead>Operating Unit</TableHead>
                          <TableHead>Manipulate Objects</TableHead>
                          <TableHead>Description</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {logData.map((log) => (
                          <TableRow key={log.id}>
                              <TableCell>{log.time}</TableCell>
                              <TableCell>
                                  <Button variant="link" className="p-0 text-primary">{log.operator}</Button>
                              </TableCell>
                              <TableCell>{log.operating}</TableCell>
                              <TableCell>{log.operatingUnit}</TableCell>
                              <TableCell>{log.manipulateObjects}</TableCell>
                              <TableCell>{log.description}</TableCell>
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
