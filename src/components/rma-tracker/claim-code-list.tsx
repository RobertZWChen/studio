
"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

interface ClaimCodeListProps {
  product: Product;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
  textModalContent: (content: string) => React.ReactNode;
}

export function ClaimCodeList({ product, onOpenModal, textModalContent }: ClaimCodeListProps) {
  return (
    <GroupBox title="Claim Code List" contentClassName="p-0" collapsible={true} className="text-black">
      <ScrollArea className="h-56 w-full border-t border-b border-black">
        <Table className="table-fixed w-full border-collapse">
          <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
            <TableRow className="hover:bg-muted border-b-2 border-black">
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none text-black">Seq No</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none text-black">Claim Type</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none text-black">Claim Group</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none text-black">Claim Code</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none text-black">Frequency</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none text-black">Connectivity</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none text-black">Scenario</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs border-none text-black">Call Case</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.claimCodeList.map((claim) => (
              <TableRow key={claim.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.seqNo} className="text-left bg-card h-8 border-muted text-black" title={claim.seqNo} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.claimType} className="text-left bg-card h-8 border-muted text-black" title={claim.claimType} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input 
                    readOnly 
                    value={claim.claimGroup} 
                    onClick={() => onOpenModal("Claim Group", textModalContent(claim.claimGroup))}
                    className="text-left bg-card h-8 border-muted cursor-pointer hover:bg-accent/5 focus:bg-accent/5 text-black" 
                    title={claim.claimGroup} 
                  />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input 
                    readOnly 
                    value={claim.claimCode} 
                    onClick={() => onOpenModal("Claim Code", textModalContent(claim.claimCode))}
                    className="text-left bg-card h-8 border-muted cursor-pointer hover:bg-accent/5 focus:bg-accent/5 text-black" 
                    title={claim.claimCode} 
                  />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.frequency} className="text-left bg-card h-8 border-muted text-black" title={claim.frequency} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.connectivity} className="text-left bg-card h-8 border-muted text-black" title={claim.connectivity} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.scenario} className="text-left bg-card h-8 border-muted text-black" title={claim.scenario} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={claim.callCase} className="text-left bg-card h-8 border-muted text-black" title={claim.callCase} />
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
