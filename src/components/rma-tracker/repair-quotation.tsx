
"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { ScrollArea } from "../ui/scroll-area";
import { QuotationInvoiceModal } from "./quotation-invoice-modal";
import React from "react";
import { Button } from "../ui/button";
import { ExternalLink } from "lucide-react";

interface RepairQuotationProps {
  product: Product;
  onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
}

export function RepairQuotation({ product, onOpenModal }: RepairQuotationProps) {
  const { quotation } = product;

  const handleOpenQuotation = () => {
    onOpenModal(
      `Quotation Invoice: ${quotation.quotationInvoice}`,
      <QuotationInvoiceModal quotation={quotation} />,
      "sm:max-w-5xl"
    );
  };

  const titleContent = (
    <>
      Repair Quotation
      <Button
        variant="link"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 h-auto text-primary font-bold"
        onClick={(e) => {
          e.stopPropagation();
          handleOpenQuotation();
        }}
      >
        <ExternalLink className="h-4 w-4 mr-1" />
        Open
      </Button>
    </>
  );

  return (
    <GroupBox 
      title={titleContent} 
      contentClassName="p-0"
      collapsible={true}
    >
      <ScrollArea className="w-full">
        <Table className="table-fixed w-full border-collapse border-b border-muted-foreground/20">
          <TableHeader className="bg-muted">
            <TableRow className="border-b-2 border-black hover:bg-muted">
              <TableHead className="text-center font-bold h-10 px-1 text-xs">Quotation Invoice</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs">Invoice Date</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs">Item Total (Pre-Tax)</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs">E-Waste Fee</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs">Sales Tax</TableHead>
              <TableHead className="text-center font-bold h-10 px-1 text-xs">Balance Due (USD)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="border-b border-muted-foreground/20 hover:bg-muted/30">
              <TableCell className="text-center p-2 break-words align-top text-xs">{quotation.quotationInvoice}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs">{quotation.quotationInvoiceDate}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs">{quotation.itemTotal.toFixed(2)}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs">{quotation.eWasteFee.toFixed(2)}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs">{quotation.salesTax.toFixed(2)}</TableCell>
              <TableCell className="text-center p-2 break-words align-top text-xs">{quotation.balanceDue.toFixed(2)} USD</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </ScrollArea>
    </GroupBox>
  );
}
