"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

interface RepairDetailTableProps {
  product: Product;
}

export function RepairDetailTable({ product }: RepairDetailTableProps) {
  return (
    <GroupBox title="Repair Detail List" contentClassName="p-0" collapsible={true}>
      <ScrollArea className="w-full border-t">
        <div className="max-h-72 overflow-auto">
          <table className={cn("w-full caption-bottom text-sm min-w-[4000px] whitespace-nowrap")}>
            <TableHeader className="sticky top-0 z-10 bg-muted">
              <TableRow className="hover:bg-muted">
                  <TableHead>Seq No</TableHead>
                  <TableHead>Claim Group</TableHead>
                  <TableHead>Claim Code</TableHead>
                  <TableHead>Problem Group</TableHead>
                  <TableHead>Problem Code</TableHead>
                  <TableHead>Sub Reason Code</TableHead>
                  <TableHead>Action Group</TableHead>
                  <TableHead>Action Code</TableHead>
                  <TableHead>Org SN</TableHead>
                  <TableHead>Org PN</TableHead>
                  <TableHead>New SN</TableHead>
                  <TableHead>New PN</TableHead>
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
                  <TableHead>Equipment No</TableHead>
                  <TableHead>ATP Error Code</TableHead>
                  <TableHead>Action</TableHead>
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
                  <TableCell>{detail.subReasonCode}</TableCell>
                  <TableCell>{detail.actionGroup}</TableCell>
                  <TableCell>{detail.actionCode}</TableCell>
                  <TableCell>{detail.orgSn}</TableCell>
                  <TableCell>{detail.orgPn}</TableCell>
                  <TableCell>{detail.newSn}</TableCell>
                  <TableCell>{detail.newPn}</TableCell>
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
                  <TableCell>{detail.equipmentNo}</TableCell>
                  <TableCell>{detail.atpErrorCode}</TableCell>
                  <TableCell>
                      <Button size="sm" className="h-7">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </table>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
