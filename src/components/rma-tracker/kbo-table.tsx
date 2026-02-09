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
    <GroupBox title="KBO" contentClassName="p-0">
      <ScrollArea className="h-72 w-full border-t">
          <table className={cn("w-full caption-bottom text-sm min-w-[4000px] whitespace-nowrap")}>
            <TableHeader className="sticky top-0 z-10 bg-muted">
              <TableRow className="hover:bg-muted">
                <TableHead>Repair Detail Seq</TableHead>
                <TableHead>KBO Seq</TableHead>
                <TableHead>Request Type</TableHead>
                <TableHead>KBO Status</TableHead>
                <TableHead>KBO Action</TableHead>
                <TableHead>KBO Charge</TableHead>
                <TableHead>Order Type</TableHead>
                <TableHead>Part Descr</TableHead>
                <TableHead>Org Part N</TableHead>
                <TableHead>Brand Org N</TableHead>
                <TableHead>Org PN Desc</TableHead>
                <TableHead>New Part N</TableHead>
                <TableHead>Brand New N</TableHead>
                <TableHead>New PN Desc</TableHead>
                <TableHead>Apply User</TableHead>
                <TableHead>Warranted User</TableHead>
                <TableHead>Booked User</TableHead>
                <TableHead>Ready User</TableHead>
                <TableHead>Drop User</TableHead>
                <TableHead>Submit User</TableHead>
                <TableHead>Apply Date</TableHead>
                <TableHead>Warranted Date</TableHead>
                <TableHead>Book Date</TableHead>
                <TableHead>Ready Date</TableHead>
                <TableHead>Drop Date</TableHead>
                <TableHead>Submit Date</TableHead>
                <TableHead>KBO No</TableHead>
                <TableHead>CSL No</TableHead>
                <TableHead>Order T</TableHead>
                <TableHead>Part N Code</TableHead>
                <TableHead>Cancel Reason</TableHead>
                <TableHead>Allocation Reason</TableHead>
                <TableHead>Allocation Company</TableHead>
                <TableHead>Allocated Warehouse</TableHead>
                <TableHead>Allocated Location</TableHead>
                <TableHead>Allocated Lot</TableHead>
                <TableHead>Allocation Real location</TableHead>
                <TableHead>ECR</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {product.kboData.map((kbo) => (
                <TableRow key={kbo.id}>
                  <TableCell>{kbo.repairDetailSeq}</TableCell>
                  <TableCell>{kbo.kboSeq}</TableCell>
                  <TableCell>{kbo.requestType}</TableCell>
                  <TableCell>{kbo.kboStatus}</TableCell>
                  <TableCell>{kbo.kboAction}</TableCell>
                  <TableCell>{kbo.kboCharge}</TableCell>
                  <TableCell>{kbo.orderType}</TableCell>
                  <TableCell>{kbo.partDescr}</TableCell>
                  <TableCell>{kbo.orgPartN}</TableCell>
                  <TableCell>{kbo.brandOrgN}</TableCell>
                  <TableCell>{kbo.orgPNDesc}</TableCell>
                  <TableCell>{kbo.newPartN}</TableCell>
                  <TableCell>{kbo.brandNewN}</TableCell>
                  <TableCell>{kbo.newPNDesc}</TableCell>
                  <TableCell>{kbo.applyUser}</TableCell>
                  <TableCell>{kbo.warrantedUser}</TableCell>
                  <TableCell>{kbo.bookedUser}</TableCell>
                  <TableCell>{kbo.readyUser}</TableCell>
                  <TableCell>{kbo.dropUser}</TableCell>
                  <TableCell>{kbo.submitUser}</TableCell>
                  <TableCell>{kbo.applyDate}</TableCell>
                  <TableCell>{kbo.warrantedDate}</TableCell>
                  <TableCell>{kbo.bookDate}</TableCell>
                  <TableCell>{kbo.readyDate}</TableCell>
                  <TableCell>{kbo.dropDate}</TableCell>
                  <TableCell>{kbo.submitDate}</TableCell>
                  <TableCell>{kbo.kboNo}</TableCell>
                  <TableCell>{kbo.cslNo}</TableCell>
                  <TableCell>{kbo.orderT}</TableCell>
                  <TableCell>{kbo.partNCode}</TableCell>
                  <TableCell>{kbo.cancelReason}</TableCell>
                  <TableCell>{kbo.allocationReason}</TableCell>
                  <TableCell>{kbo.allocationCompany}</TableCell>
                  <TableCell>{kbo.allocatedWarehouse}</TableCell>
                  <TableCell>{kbo.allocatedLocation}</TableCell>
                  <TableCell>{kbo.allocatedLot}</TableCell>
                  <TableCell>{kbo.allocationRealLocation}</TableCell>
                  <TableCell>{kbo.ecr}</TableCell>
                </TableRow>
              ))}
            </TableBody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
