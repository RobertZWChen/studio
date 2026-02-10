"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

interface KboTableProps {
  product: Product;
}

export function KboTable({ product }: KboTableProps) {
  return (
    <GroupBox title="KBO" contentClassName="p-0" collapsible={true}>
      <ScrollArea className="h-72 w-full border-t">
          <table className={cn("w-full caption-bottom text-sm min-w-[3000px] whitespace-nowrap")}>
            <TableHeader className="sticky top-0 z-10 bg-muted">
              <TableRow className="hover:bg-muted">
                <TableHead>Group</TableHead>
                <TableHead>Seq No</TableHead>
                <TableHead>Cancel Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Req Type</TableHead>
                <TableHead>Charge</TableHead>
                <TableHead>KBO Charge</TableHead>
                <TableHead>Order Type</TableHead>
                <TableHead>New PN / Desc</TableHead>
                <TableHead>New SN</TableHead>
                <TableHead>Org PN / Desc</TableHead>
                <TableHead>Org SN</TableHead>
                <TableHead>Brand New/Org PN</TableHead>
                <TableHead>KBO No / Order ID</TableHead>
                <TableHead>ETD/ETA End</TableHead>
                <TableHead>Claim Group / Code</TableHead>
                <TableHead>BIOS Key</TableHead>
                <TableHead>CSN</TableHead>
                <TableHead>KP Type</TableHead>
                <TableHead>Reusable</TableHead>
                <TableHead>CID/OOW MB Repair</TableHead>
                <TableHead>Order From</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {product.kboData.map((kbo) => (
                <TableRow key={kbo.id}>
                  <TableCell>{kbo.group}</TableCell>
                  <TableCell>{kbo.seqNo}</TableCell>
                  <TableCell>{kbo.cancelReason}</TableCell>
                  <TableCell>
                      <Button variant="link" className="p-0 text-primary">{kbo.status}</Button>
                  </TableCell>
                  <TableCell>{kbo.reqType}</TableCell>
                  <TableCell>{kbo.charge}</TableCell>
                  <TableCell>{kbo.kboCharge}</TableCell>
                  <TableCell>{kbo.orderType}</TableCell>
                  <TableCell>
                      <div>{kbo.newPn}</div>
                      <div className="text-muted-foreground">{kbo.newPnDesc}</div>
                  </TableCell>
                  <TableCell>{kbo.newSn}</TableCell>
                  <TableCell>
                      <div>{kbo.orgPn}</div>
                      <div className="text-muted-foreground">{kbo.orgPnDesc}</div>
                  </TableCell>
                  <TableCell>{kbo.orgSn}</TableCell>
                  <TableCell></TableCell> {/* Brand New/Org PN is empty */}
                  <TableCell>{kbo.kboNo}</TableCell>
                  <TableCell></TableCell> {/* ETD/ETA End is empty */}
                  <TableCell>
                      <div>{kbo.claimGroup}</div>
                      <div className="text-muted-foreground">{kbo.claimCode}</div>
                  </TableCell>
                  <TableCell>{kbo.biosKey}</TableCell>
                  <TableCell>{kbo.csn}</TableCell>
                  <TableCell>{kbo.kpType}</TableCell>
                  <TableCell></TableCell> {/* Reusable is empty */}
                  <TableCell>{kbo.cidOowMbRepair}</TableCell>
                  <TableCell>{kbo.orderFrom}</TableCell>
                  <TableCell>
                      <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                              <Button variant="outline" className="h-8 w-24">
                                  <span className="flex-1 text-left"></span>
                                  <ChevronDown className="h-4 w-4" />
                              </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                              <DropdownMenuItem>Action 1</DropdownMenuItem>
                              <DropdownMenuItem>Action 2</DropdownMenuItem>
                          </DropdownMenuContent>
                      </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
