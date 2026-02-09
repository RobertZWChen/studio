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
    <GroupBox title="Repair Detail List" contentClassName="p-0">
      <ScrollArea className="h-72 w-full border-t">
        <table className={cn("w-full caption-bottom text-sm min-w-[1400px] whitespace-nowrap")}>
          <TableHeader className="sticky top-0 z-10 bg-muted">
            <TableRow className="hover:bg-muted">
              <TableHead>Initial SN(taken from warehouse)</TableHead>
              <TableHead>Loc</TableHead>
              <TableHead>Memo</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Engineer</TableHead>
              <TableHead>Create Date</TableHead>
              <TableHead>Modify Date</TableHead>
              <TableHead>ECN/RCN No</TableHead>
              <TableHead>Technician</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.repairDetailData.map((detail) => (
              <TableRow key={detail.id}>
                <TableCell>{detail.initialSN}</TableCell>
                <TableCell>{detail.loc}</TableCell>
                <TableCell>{detail.memo}</TableCell>
                <TableCell>{detail.action}</TableCell>
                <TableCell>{detail.source}</TableCell>
                <TableCell>{detail.engineer}</TableCell>
                <TableCell>{detail.createDate}</TableCell>
                <TableCell>{detail.modifyDate}</TableCell>
                <TableCell>{detail.ecnRcnNo}</TableCell>
                <TableCell>{detail.technician}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
