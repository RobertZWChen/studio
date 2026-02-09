"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface KboTableProps {
  product: Product;
}

export function KboTable({ product }: KboTableProps) {
  return (
    <GroupBox title="KBO" contentClassName="p-0">
      <ScrollArea className="h-72 w-full border-t">
        <div className="overflow-x-auto">
          <Table className="whitespace-nowrap min-w-[1600px]">
            <TableHeader className="sticky top-0 bg-card z-10">
              <TableRow>
                <TableHead>Group</TableHead>
                <TableHead>Seq No</TableHead>
                <TableHead>Cancel Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Req Type</TableHead>
                <TableHead>Charge</TableHead>
                <TableHead>KBO Charge</TableHead>
                <TableHead>Order Type</TableHead>
                <TableHead>New PN</TableHead>
                <TableHead>New PN Desc</TableHead>
                <TableHead>New SN</TableHead>
                <TableHead>Org PN</TableHead>
                <TableHead>Org PN Desc</TableHead>
                <TableHead>Org SN</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {product.kboData.map((kbo) => (
                <TableRow key={kbo.id}>
                  <TableCell>{kbo.group}</TableCell>
                  <TableCell>{kbo.seqNo}</TableCell>
                  <TableCell>{kbo.cancelReason}</TableCell>
                  <TableCell>{kbo.status}</TableCell>
                  <TableCell>{kbo.reqType}</TableCell>
                  <TableCell>{kbo.charge}</TableCell>
                  <TableCell>{kbo.kboCharge}</TableCell>
                  <TableCell>{kbo.orderType}</TableCell>
                  <TableCell>{kbo.newPn}</TableCell>
                  <TableCell>{kbo.newPnDesc}</TableCell>
                  <TableCell>{kbo.newSn}</TableCell>
                  <TableCell>{kbo.orgPn}</TableCell>
                  <TableCell>{kbo.orgPnDesc}</TableCell>
                  <TableCell>{kbo.orgSn}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ScrollArea>
    </GroupBox>
  );
}
