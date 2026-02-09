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
        <table className={cn("w-full caption-bottom text-sm min-w-[3000px] whitespace-nowrap")}>
          <TableHeader className="sticky top-0 z-10 bg-muted">
            <TableRow className="hover:bg-muted">
              <TableHead>Repair Detail Seq</TableHead>
              <TableHead>KBO Seq</TableHead>
              <TableHead>Claim Code</TableHead>
              <TableHead>Problem Group</TableHead>
              <TableHead>Problem Code</TableHead>
              <TableHead>Action Group</TableHead>
              <TableHead>Action Code</TableHead>
              <TableHead>Action Sub Reason Code</TableHead>
              <TableHead>Org SN</TableHead>
              <TableHead>Org Part SN</TableHead>
              <TableHead>Org Part Desc</TableHead>
              <TableHead>New SN</TableHead>
              <TableHead>New Part SN</TableHead>
              <TableHead>New Part Desc</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Equipment No</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.repairDetailData.map((detail) => (
              <TableRow key={detail.id}>
                <TableCell>{detail.repairDetailSeq}</TableCell>
                <TableCell>{detail.kboSeq}</TableCell>
                <TableCell>{detail.claimCode}</TableCell>
                <TableCell>{detail.problemGroup}</TableCell>
                <TableCell>{detail.problemCode}</TableCell>
                <TableCell>{detail.actionGroup}</TableCell>
                <TableCell>{detail.actionCode}</TableCell>
                <TableCell>{detail.actionSubReasonCode}</TableCell>
                <TableCell>{detail.orgSn}</TableCell>
                <TableCell>{detail.orgPartSn}</TableCell>
                <TableCell>{detail.orgPartDesc}</TableCell>
                <TableCell>{detail.newSn}</TableCell>
                <TableCell>{detail.newPartSn}</TableCell>
                <TableCell>{detail.newPartDesc}</TableCell>
                <TableCell>{detail.technician}</TableCell>
                <TableCell>{detail.equipmentNo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
