
"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { ScrollArea } from "../ui/scroll-area";
import React from "react";

interface RepairQuotationProps {
  product: Product;
}

export function RepairQuotation({ product }: RepairQuotationProps) {
  const { quotation } = product;

  return (
    <GroupBox 
      title="Repair Quotation"
      contentClassName="p-0"
      collapsible={true}
      className="text-black"
    >
      <ScrollArea className="w-full">
        <Table className="table-fixed w-full border-collapse border-b border-muted-foreground/20">
          <TableHeader className="bg-muted">
            <TableRow className="border-b-2 border-black hover:bg-muted">
              <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Quotation Invoice</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Invoice Date</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Item Total (Pre-Tax)</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">E-Waste Fee</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Sales Tax</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Balance Due (USD)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="border-b border-muted-foreground/20 hover:bg-muted/30">
              <TableCell className="text-center p-2 break-words align-top text-xs text-black">{quotation.quotationInvoice}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs text-black">{quotation.quotationInvoiceDate}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs text-black">{quotation.itemTotal.toFixed(2)}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs text-black">{quotation.eWasteFee.toFixed(2)}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs text-black">{quotation.salesTax.toFixed(2)}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs text-black">{quotation.balanceDue.toFixed(2)} USD</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </ScrollArea>
    </GroupBox>
  );
}
