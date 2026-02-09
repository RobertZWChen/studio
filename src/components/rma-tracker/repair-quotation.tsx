"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Button } from "../ui/button";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { ScrollArea } from "../ui/scroll-area";

interface RepairQuotationProps {
  product: Product;
}

export function RepairQuotation({ product }: RepairQuotationProps) {
  const { quotation } = product;

  return (
    <GroupBox title="Repair Quotation" contentClassName="p-0">
       <div className="flex justify-end p-4 border-b-2 border-black">
        <Button asChild>
          <Link href="/repair-report-placeholder" target="_blank" rel="noopener noreferrer">
            Open
          </Link>
        </Button>
      </div>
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
