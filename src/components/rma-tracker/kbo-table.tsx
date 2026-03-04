"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface KboTableProps {
  product: Product;
}

export function KboTable({ product }: KboTableProps) {
  return (
    <GroupBox title="KBO" contentClassName="p-0" collapsible={true}>
      <ScrollArea className="h-72 w-full border-t border-b border-black">
          <table className={cn("table-fixed w-full caption-bottom text-sm min-w-[3000px] whitespace-nowrap border-collapse")}>
            <TableHeader className="sticky top-0 z-10 bg-muted">
              <tr className="hover:bg-muted border-b-2 border-black">
                <th className="text-center font-bold h-10 px-2 text-xs">Repair Detail Seq</th>
                <th className="text-center font-bold h-10 px-2 text-xs">KBO Seq</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Request Type</th>
                <th className="text-center font-bold h-10 px-2 text-xs">KBO Status</th>
                <th className="text-center font-bold h-10 px-2 text-xs">KBO Action</th>
                <th className="text-center font-bold h-10 px-2 text-xs">KBO Charge</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Order Type</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Part Group</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Brand Org SN</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Org PN</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Org PN Desc</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Brand New SN</th>
                <th className="text-center font-bold h-10 px-2 text-xs">New PN</th>
                <th className="text-center font-bold h-10 px-2 text-xs">New PN Desc</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Apply Date</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Allocated Date</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Book Date</th>
                <th className="text-center font-bold h-10 px-2 text-xs">Ready Date</th>
                <th className="text-center font-bold h-10 px-2 text-xs">KBO No</th>
                <th className="text-center font-bold h-10 px-2 text-xs">ECD</th>
              </tr>
            </TableHeader>
            <tbody>
              {product.kboData.map((kbo) => (
                <tr key={kbo.id} className="border-b border-muted-foreground/20 hover:bg-muted/30 h-10">
                  <td className="text-center p-2 truncate">{kbo.repairDetailSeq}</td>
                  <td className="text-center p-2 truncate">{kbo.kboSeq}</td>
                  <td className="text-center p-2 truncate">{kbo.requestType}</td>
                  <td className="text-center p-2 truncate">{kbo.kboStatus}</td>
                  <td className="text-center p-2 truncate">{kbo.kboAction}</td>
                  <td className="text-center p-2 truncate">{kbo.kboCharge}</td>
                  <td className="text-center p-2 truncate">{kbo.orderType}</td>
                  <td className="text-center p-2 truncate">{kbo.partGroup}</td>
                  <td className="text-center p-2 truncate">{kbo.brandOrgSn}</td>
                  <td className="text-center p-2 truncate">{kbo.orgPn}</td>
                  <td className="text-center p-2 truncate">{kbo.orgPnDesc}</td>
                  <td className="text-center p-2 truncate">{kbo.brandNewSn}</td>
                  <td className="text-center p-2 truncate">{kbo.newPn}</td>
                  <td className="text-center p-2 truncate">{kbo.newPnDesc}</td>
                  <td className="text-center p-2 truncate">{kbo.applyDate}</td>
                  <td className="text-center p-2 truncate">{kbo.allocatedDate}</td>
                  <td className="text-center p-2 truncate">{kbo.bookDate}</td>
                  <td className="text-center p-2 truncate">{kbo.readyDate}</td>
                  <td className="text-center p-2 truncate">{kbo.kboNo}</td>
                  <td className="text-center p-2 truncate">{kbo.ecd}</td>
                </tr>
              ))}
              {product.kboData.length === 0 && (
                <tr>
                  <td colSpan={20} className="h-24 text-center text-muted-foreground">
                    No results found.
                  </td>
                </tr>
              )}
            </tbody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}

function TableHeader({ children, className }: { children: React.ReactNode, className?: string }) {
    return <thead className={cn(className)}>{children}</thead>;
}