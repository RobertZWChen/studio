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
        <div className="overflow-x-auto">
          <Table className="whitespace-nowrap min-w-[1200px]">
            <TableHeader className="sticky top-0 bg-card z-10">
              <TableRow>
                <TableHead>Seq No</TableHead>
                <TableHead>AI Flag</TableHead>
                <TableHead>Claim Type</TableHead>
                <TableHead>Claim Group</TableHead>
                <TableHead>Claim Code</TableHead>
                <TableHead>Frequency</TableHead>
                <TableHead>Connectivity</TableHead>
                <TableHead>Scenario</TableHead>
                <TableHead>Confirmation (recognize claim)</TableHead>
                <TableHead>PreOrder Problem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {product.claimCodeList.map((claim) => (
                <TableRow key={claim.id}>
                  <TableCell>{claim.seqNo}</TableCell>
                  <TableCell>{claim.aiFlag}</TableCell>
                  <TableCell>{claim.claimType}</TableCell>
                  <TableCell>{claim.claimGroup}</TableCell>
                  <TableCell className="max-w-xs truncate">{claim.claimCode}</TableCell>
                  <TableCell>{claim.frequency}</TableCell>
                  <TableCell>{claim.connectivity}</TableCell>
                  <TableCell>{claim.scenario}</TableCell>
                  <TableCell>{claim.confirmation}</TableCell>
                  <TableCell className="max-w-xs truncate">{claim.preOrderProblem}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ScrollArea>
    </GroupBox>
  );
}
