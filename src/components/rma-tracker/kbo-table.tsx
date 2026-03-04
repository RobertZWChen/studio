"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface KboTableProps {
  product: Product;
}

export function KboTable({ product }: KboTableProps) {
  return (
    <GroupBox title="KBO" contentClassName="p-0" collapsible={true}>
      <ScrollArea className="h-72 w-full border-t">
          <table className={cn("w-full caption-bottom text-sm min-w-[2800px] whitespace-nowrap")}>
            <TableHeader className="sticky top-0 z-10 bg-muted">
              <TableRow className="hover:bg-muted border-b-2 border-black">
                <TableHead className="text-center font-bold">Repair Detail Seq</TableHead>
                <TableHead className="text-center font-bold">KBO Seq</TableHead>
                <TableHead className="text-center font-bold">Request Type</TableHead>
                <TableHead className="text-center font-bold">KBO Status</TableHead>
                <TableHead className="text-center font-bold">KBO Action</TableHead>
                <TableHead className="text-center font-bold">KBO Charge</TableHead>
                <TableHead className="text-center font-bold">Order Type</TableHead>
                <TableHead className="text-center font-bold">Part Group</TableHead>
                <TableHead className="text-center font-bold">Brand Org SN</TableHead>
                <TableHead className="text-center font-bold">Org PN</TableHead>
                <TableHead className="text-center font-bold">Org PN Desc</TableHead>
                <TableHead className="text-center font-bold">Brand New SN</TableHead>
                <TableHead className="text-center font-bold">New PN</TableHead>
                <TableHead className="text-center font-bold">New PN Desc</TableHead>
                <TableHead className="text-center font-bold">Apply Date</TableHead>
                <TableHead className="text-center font-bold">Allocated Date</TableHead>
                <TableHead className="text-center font-bold">Book Date</TableHead>
                <TableHead className="text-center font-bold">Ready Date</TableHead>
                <TableHead className="text-center font-bold">KBO No</TableHead>
                <TableHead className="text-center font-bold">ECD</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {product.kboData.map((kbo) => (
                <TableRow key={kbo.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                  <TableCell className="text-center p-2">{kbo.repairDetailSeq}</TableCell>
                  <TableCell className="text-center p-2">{kbo.kboSeq}</TableCell>
                  <TableCell className="text-center p-2">{kbo.requestType}</TableCell>
                  <TableCell className="text-center p-2">{kbo.kboStatus}</TableCell>
                  <TableCell className="text-center p-2">{kbo.kboAction}</TableCell>
                  <TableCell className="text-center p-2">{kbo.kboCharge}</TableCell>
                  <TableCell className="text-center p-2">{kbo.orderType}</TableCell>
                  <TableCell className="text-center p-2">{kbo.partGroup}</TableCell>
                  <TableCell className="text-center p-2">{kbo.brandOrgSn}</TableCell>
                  <TableCell className="text-center p-2">{kbo.orgPn}</TableCell>
                  <TableCell className="text-center p-2">{kbo.orgPnDesc}</TableCell>
                  <TableCell className="text-center p-2">{kbo.brandNewSn}</TableCell>
                  <TableCell className="text-center p-2">{kbo.newPn}</TableCell>
                  <TableCell className="text-center p-2">{kbo.newPnDesc}</TableCell>
                  <TableCell className="text-center p-2">{kbo.applyDate}</TableCell>
                  <TableCell className="text-center p-2">{kbo.allocatedDate}</TableCell>
                  <TableCell className="text-center p-2">{kbo.bookDate}</TableCell>
                  <TableCell className="text-center p-2">{kbo.readyDate}</TableCell>
                  <TableCell className="text-center p-2">{kbo.kboNo}</TableCell>
                  <TableCell className="text-center p-2">{kbo.ecd}</TableCell>
                </TableRow>
              ))}
            </TableBody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
