"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import Link from "next/link";

interface RepairQuotationProps {
  product: Product;
}

const InfoField = ({ label, value, currency }: { label: string; value?: string | number, currency?: string }) => (
  <div className="space-y-1">
    <Label>{label}</Label>
    <Input disabled value={currency ? `${value} ${currency}` : value || 'N/A'} />
  </div>
);

export function RepairQuotation({ product }: RepairQuotationProps) {
  const { quotation } = product;

  return (
    <GroupBox title="Repair Quotation">
      <div className="flex justify-end mb-4">
        <Button asChild>
          <Link href="/repair-report-placeholder" target="_blank" rel="noopener noreferrer">
            Open
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <InfoField label="Quotation Invoice" value={quotation.quotationInvoice} />
        <InfoField label="Quotation Invoice Date" value={quotation.quotationInvoiceDate} />
        <InfoField label="Item Total (Pre-Tax)" value={quotation.itemTotal} />
        <InfoField label="E-Waste Fee" value={quotation.eWasteFee} />
        <InfoField label="Sales Tax" value={quotation.salesTax} />
        <InfoField label="Balance Due (USD)" value={quotation.balanceDue} currency="USD" />
      </div>
    </GroupBox>
  );
}
