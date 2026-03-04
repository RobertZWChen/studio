"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface ClaimCodeListProps {
  product: Product;
}

export function ClaimCodeList({ product }: ClaimCodeListProps) {
  return (
    <GroupBox title="Claim Code List" contentClassName="p-0" collapsible={true}>
      <ScrollArea className="h-72 w-full border-t">
          <table className={cn("w-full caption-bottom text-sm min-w-[1200px] whitespace-nowrap")}>
            <TableHeader className="sticky top-0 z-10 bg-muted">
              <TableRow className="hover:bg-muted">
                <TableHead>Seq No</TableHead>
                <TableHead>Claim Type</TableHead>
                <TableHead>Claim Group</TableHead>
                <TableHead>Claim Code</TableHead>
                <TableHead>Frequency</TableHead>
                <TableHead>Connectivity</TableHead>
                <TableHead>Scenario</TableHead>
                <TableHead>Call Case</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {product.claimCodeList.map((claim) => (
                <TableRow key={claim.id}>
                  <TableCell>{claim.seqNo}</TableCell>
                  <TableCell>{claim.claimType}</TableCell>
                  <TableCell>{claim.claimGroup}</TableCell>
                  <TableCell className="max-w-[500px] whitespace-normal">{claim.claimCode}</TableCell>
                  <TableCell>{claim.frequency}</TableCell>
                  <TableCell>{claim.connectivity}</TableCell>
                  <TableCell>{claim.scenario}</TableCell>
                  <TableCell>{claim.callCase}</TableCell>
                </TableRow>
              ))}
            </TableBody>
        </table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
