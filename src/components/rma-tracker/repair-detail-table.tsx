"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface RepairDetailTableProps {
  product: Product;
}

export function RepairDetailTable({ product }: RepairDetailTableProps) {
  return (
    <GroupBox title="Repair Detail" contentClassName="p-0">
      <ScrollArea className="h-72 w-full border-t">
        <Table className="whitespace-nowrap">
          <TableHeader className="sticky top-0 bg-card z-10">
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Repair Code</TableHead>
              <TableHead>Repair Desc</TableHead>
              <TableHead>Component PN</TableHead>
              <TableHead>Component Desc</TableHead>
              <TableHead>Qty</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.repairDetailData.map((detail) => (
              <TableRow key={detail.id}>
                <TableCell>{detail.item}</TableCell>
                <TableCell>{detail.status}</TableCell>
                <TableCell>{detail.repairCode}</TableCell>
                <TableCell>{detail.repairDesc}</TableCell>
                <TableCell>{detail.componentPn}</TableCell>
                <TableCell>{detail.componentDesc}</TableCell>
                <TableCell>{detail.qty}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </GroupBox>
  );
}
