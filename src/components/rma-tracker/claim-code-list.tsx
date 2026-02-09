"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "../ui/scroll-area";

interface ClaimCodeListProps {
  product: Product;
}

export function ClaimCodeList({ product }: ClaimCodeListProps) {
  return (
    <GroupBox title="Claim Code List" contentClassName="p-0">
       <ScrollArea className="h-72 w-full border-t">
        <Table className="whitespace-nowrap">
          <TableHeader className="sticky top-0 bg-card z-10">
            <TableRow>
              <TableHead>Claim Code</TableHead>
              <TableHead>Confirmation</TableHead>
              <TableHead>PreOrder Problem</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.claimCodeList.map((claim) => (
              <TableRow key={claim.id}>
                <TableCell className="max-w-xs truncate">{claim.claimCode}</TableCell>
                <TableCell>{claim.confirmation}</TableCell>
                <TableCell className="max-w-xs truncate">{claim.preOrderProblem}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </GroupBox>
  );
}
