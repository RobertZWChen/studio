
"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface RepairDetailTableProps {
  product: Product;
}

export function RepairDetailTable({ product }: RepairDetailTableProps) {
  const headers = [
    "Repair Detail Seq",
    "KBO Seq",
    "Claim Code",
    "Problem Group",
    "Problem Code",
    "Action Group",
    "Action Code",
    "Action Sub Reason Code",
    "Org SN",
    "Org Part SN",
    "Org Part Desc",
    "New SN",
    "New Part SN",
    "New Part Desc",
    "Exception Code",
    "Exception Sub Reason Code",
    "Repair Eng",
    "Modify Date"
  ];

  return (
    <GroupBox title="Repair Detail List" contentClassName="p-0" collapsible={true} className="text-black">
      <ScrollArea className="h-72 w-full border-t border-b border-black">
        <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[3600px] border-collapse")}>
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
            {product.repairDetailData.map((detail) => (
              <TableRow key={detail.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.repairDetailSeq} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.kboSeq} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.claimCode} className="text-left bg-card h-8 border-muted text-black" title={detail.claimCode} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.problemGroup} className="text-left bg-card h-8 border-muted text-black" title={detail.problemGroup} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.problemCode} className="text-left bg-card h-8 border-muted text-black" title={detail.problemCode} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.actionGroup} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.actionCode} className="text-left bg-card h-8 border-muted text-black" title={detail.actionCode} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.actionSubReasonCode} className="text-left bg-card h-8 border-muted text-black" title={detail.actionSubReasonCode} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.orgSn} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.orgPartSn} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.orgPartDesc} className="text-left bg-card h-8 border-muted text-black" title={detail.orgPartDesc} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.newSn} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.newPartSn} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.newPartDesc} className="text-left bg-card h-8 border-muted text-black" title={detail.newPartDesc} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.exceptionCode} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.exceptionSubReasonCode} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.repairEng} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={detail.modifyDate} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
              </TableRow>
            ))}
            {product.repairDetailData.length === 0 && (
              <TableRow>
                <TableCell colSpan={18} className="h-24 text-center text-muted-foreground border-none">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
