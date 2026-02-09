"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface RepairDetailTableProps {
  product: Product;
}

export function RepairDetailTable({ product }: RepairDetailTableProps) {
  return (
    <GroupBox title="Repair Detail" contentClassName="p-0">
      <ScrollArea className="h-72 w-full border-t">
        <table className={cn("w-full caption-bottom text-sm min-w-[800px] whitespace-nowrap")}>
          <TableHeader className="sticky top-0 z-10 bg-muted">
            <TableRow className="hover:bg-muted">
              <TableHead>Seq No</TableHead>
              <TableHead>Claim Group</TableHead>
              <TableHead>Claim Code</TableHead>
              <TableHead>Problem Group</TableHead>
              <TableHead>Problem Code</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.repairDetailData.map((detail) => (
              <TableRow key={detail.id}>
                <TableCell>{detail.seqNo}</TableCell>
                <TableCell>{detail.claimGroup}</TableCell>
                <TableCell>{detail.claimCode}</TableCell>
                <TableCell>{detail.problemGroup}</TableCell>
                <TableCell>{detail.problemCode}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
