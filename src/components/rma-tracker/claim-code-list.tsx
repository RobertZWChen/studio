"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ClaimCodeListProps {
  product: Product;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
  textModalContent: (content: string) => React.ReactNode;
}

export function ClaimCodeList({ product, onOpenModal, textModalContent }: ClaimCodeListProps) {
  return (
    <GroupBox title="Claim Code List" contentClassName="p-0" collapsible={true}>
      <ScrollArea className="h-56 w-full border-t border-b border-black">
        <Table className="table-fixed w-full border-collapse">
          <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
            <TableRow className="hover:bg-muted border-b-2 border-black">
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none">Seq No</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none">Claim Type</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none">Claim Group</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none">Claim Code</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none">Frequency</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none">Connectivity</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none">Scenario</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none">Call Case</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.claimCodeList.map((claim) => (
              <TableRow key={claim.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.seqNo} className="text-center bg-card h-8 border-muted" title={claim.seqNo} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.claimType} className="text-center bg-card h-8 border-muted" title={claim.claimType} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <div 
                    onClick={() => onOpenModal("Claim Group", textModalContent(claim.claimGroup))}
                    className="flex items-center justify-center text-center bg-card h-8 border border-muted rounded-md px-3 text-sm cursor-pointer hover:bg-accent/10 truncate"
                    title={claim.claimGroup}
                  >
                    {claim.claimGroup}
                  </div>
                </TableCell>
                <TableCell className="p-1 border-none">
                  <div 
                    onClick={() => onOpenModal("Claim Code", textModalContent(claim.claimCode))}
                    className="flex items-center justify-center text-center bg-card h-8 border border-muted rounded-md px-3 text-sm cursor-pointer hover:bg-accent/10 truncate"
                    title={claim.claimCode}
                  >
                    {claim.claimCode}
                  </div>
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.frequency} className="text-center bg-card h-8 border-muted" title={claim.frequency} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.connectivity} className="text-center bg-card h-8 border-muted" title={claim.connectivity} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.scenario} className="text-center bg-card h-8 border-muted" title={claim.scenario} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.callCase} className="text-center bg-card h-8 border-muted" title={claim.callCase} />
                </TableCell>
              </TableRow>
            ))}
            {product.claimCodeList.length === 0 && (
                <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-muted-foreground border-none">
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
