"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ClaimCodeListProps {
  product: Product;
}

export function ClaimCodeList({ product }: ClaimCodeListProps) {
  return (
    <GroupBox title="Claim Code List" contentClassName="p-0" collapsible={true}>
      <ScrollArea className="h-56 w-full border-t">
        <Table className="table-fixed w-full border-collapse border-b border-muted-foreground/20">
          <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
            <TableRow className="hover:bg-muted border-b-2 border-black">
              <TableHead className="text-center font-bold border-r border-black last:border-r-0 h-10 px-1 text-xs">Seq No</TableHead>
              <TableHead className="text-center font-bold border-r border-black last:border-r-0 h-10 px-1 text-xs">Claim Type</TableHead>
              <TableHead className="text-center font-bold border-r border-black last:border-r-0 h-10 px-1 text-xs">Claim Group</TableHead>
              <TableHead className="text-center font-bold border-r border-black last:border-r-0 h-10 px-1 text-xs">Claim Code</TableHead>
              <TableHead className="text-center font-bold border-r border-black last:border-r-0 h-10 px-1 text-xs">Frequency</TableHead>
              <TableHead className="text-center font-bold border-r border-black last:border-r-0 h-10 px-1 text-xs">Connectivity</TableHead>
              <TableHead className="text-center font-bold border-r border-black last:border-r-0 h-10 px-1 text-xs">Scenario</TableHead>
              <TableHead className="text-center font-bold border-r border-black last:border-r-0 h-10 px-1 text-xs">Call Case</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.claimCodeList.map((claim) => (
              <TableRow key={claim.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                <TableCell className="text-left border-r border-muted-foreground/20 last:border-r-0 p-2 break-words align-top text-xs">{claim.seqNo}</TableCell>
                <TableCell className="text-left border-r border-muted-foreground/20 last:border-r-0 p-2 break-words align-top text-xs">{claim.claimType}</TableCell>
                <TableCell className="text-left border-r border-muted-foreground/20 last:border-r-0 p-2 break-words align-top text-xs">{claim.claimGroup}</TableCell>
                <TableCell className="text-left border-r border-muted-foreground/20 last:border-r-0 p-2 break-words align-top text-xs">{claim.claimCode}</TableCell>
                <TableCell className="text-left border-r border-muted-foreground/20 last:border-r-0 p-2 break-words align-top text-xs">{claim.frequency}</TableCell>
                <TableCell className="text-left border-r border-muted-foreground/20 last:border-r-0 p-2 break-words align-top text-xs">{claim.connectivity}</TableCell>
                <TableCell className="text-left border-r border-muted-foreground/20 last:border-r-0 p-2 break-words align-top text-xs">{claim.scenario}</TableCell>
                <TableCell className="text-left border-r border-muted-foreground/20 last:border-r-0 p-2 break-words align-top text-xs">{claim.callCase}</TableCell>
              </TableRow>
            ))}
            {product.claimCodeList.length === 0 && (
                <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                        No results found.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </ScrollArea>
    </GroupBox>
  );
}
