"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { ScrollArea } from "../ui/scroll-area";
import { QuotationInvoiceModal } from "./quotation-invoice-modal";
import React from "react";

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

  return (
    <GroupBox 
      title="Repair Quotation" 
      contentClassName="p-0"
      onTitleClick={handleOpenQuotation}
    >
      <ScrollArea className="w-full">
        <Table className="min-w-[800px] whitespace-nowrap">
          <TableHeader>
            <TableRow>
              <TableHead>Quotation Invoice</TableHead>
              <TableHead>Invoice Date</TableHead>
              <TableHead>Item Total (Pre-Tax)</TableHead>
              <TableHead>E-Waste Fee</TableHead>
              <TableHead>Sales Tax</TableHead>
              <TableHead>Balance Due (USD)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>{quotation.quotationInvoice}</TableCell>
              <TableCell>{quotation.quotationInvoiceDate}</TableCell>
              <TableCell>{quotation.itemTotal.toFixed(2)}</TableCell>
              <TableCell>{quotation.eWasteFee.toFixed(2)}</TableCell>
              <TableCell>{quotation.salesTax.toFixed(2)}</TableCell>
              <TableCell>{quotation.balanceDue.toFixed(2)} USD</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </ScrollArea>
    </GroupBox>
  );
}
