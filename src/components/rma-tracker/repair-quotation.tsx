"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "../ui/button";

interface RepairQuotationProps {
  product: Product;
}

export function RepairQuotation({ product }: RepairQuotationProps) {
  return (
    <GroupBox title="Repair Quotation">
      <div className="flex justify-end mb-4">
        <Button>Open</Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>Currency</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {product.repairQuotation.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item.item}</TableCell>
              <TableCell className="text-right">{item.amount.toFixed(2)}</TableCell>
              <TableCell>{item.currency}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </GroupBox>
  );
}
