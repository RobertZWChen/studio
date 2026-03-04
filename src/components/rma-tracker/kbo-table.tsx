
"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface KboTableProps {
  product: Product;
}

export function KboTable({ product }: KboTableProps) {
  const headers = [
    "Repair Detail Seq",
    "KBO Seq",
    "Request Type",
    "KBO Status",
    "KBO Action",
    "KBO Charge",
    "Order Type",
    "Part Group",
    "Brand Org SN",
    "Org PN",
    "Org PN Desc",
    "Brand New SN",
    "New PN",
    "New PN Desc",
    "Apply Date",
    "Allocated Date",
    "Book Date",
    "Ready Date",
    "KBO No",
    "ECD"
  ];

  return (
    <GroupBox title="KBO" contentClassName="p-0" collapsible={true} className="text-black">
      <ScrollArea className="h-72 w-full border-t border-b border-black">
        <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[4000px] border-collapse")}>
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
            {product.kboData.map((kbo) => (
              <TableRow key={kbo.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.repairDetailSeq} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.kboSeq} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.requestType} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.kboStatus} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.kboAction} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.kboCharge} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.orderType} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.partGroup} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.brandOrgSn} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.orgPn} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.orgPnDesc} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.brandNewSn} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.newPn} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.newPnDesc} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.applyDate} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.allocatedDate} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.bookDate} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.readyDate} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.kboNo} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={kbo.ecd} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
              </TableRow>
            ))}
            {product.kboData.length === 0 && (
              <TableRow>
                <TableCell colSpan={20} className="h-24 text-center text-muted-foreground border-none">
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
