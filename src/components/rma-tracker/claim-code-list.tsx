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
            <TableHeader className="sticky top-0 bg-primary z-10">
              <TableRow className="hover:bg-primary">
                <TableHead className="text-primary-foreground">Seq No</TableHead>
                <TableHead className="text-primary-foreground">AI Flag</TableHead>
                <TableHead className="text-primary-foreground">Claim Type</TableHead>
                <TableHead className="text-primary-foreground">Claim Group</TableHead>
                <TableHead className="text-primary-foreground">Claim Code</TableHead>
                <TableHead className="text-primary-foreground">Frequency</TableHead>
                <TableHead className="text-primary-foreground">Connectivity</TableHead>
                <TableHead className="text-primary-foreground">Scenario</TableHead>
                <TableHead className="text-primary-foreground">Confirmation (recognize claim)</TableHead>
                <TableHead className="text-primary-foreground">PreOrder Problem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {product.claimCodeList.map((claim) => (
                <TableRow key={claim.id}>
                  <TableCell>{claim.seqNo}</TableCell>
                  <TableCell>{claim.aiFlag}</TableCell>
                  <TableCell>{claim.claimType}</TableCell>
                  <TableCell>{claim.claimGroup}</TableCell>
                  <TableCell>{claim.claimCode}</TableCell>
                  <TableCell>{claim.frequency}</TableCell>
                  <TableCell>{claim.connectivity}</TableCell>
                  <TableCell>{claim.scenario}</TableCell>
                  <TableCell>{claim.confirmation}</TableCell>
                  <TableCell>{claim.preOrderProblem}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ScrollArea>
    </GroupBox>
  );
}
