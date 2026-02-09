"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface ClaimCodeListProps {
  product: Product;
}

export function ClaimCodeList({ product }: ClaimCodeListProps) {
  return (
    <GroupBox title="Claim Code List">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Code</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {product.claimCodeList.map((claim) => (
            <TableRow key={claim.code}>
              <TableCell>{claim.code}</TableCell>
              <TableCell>{claim.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </GroupBox>
  );
}
