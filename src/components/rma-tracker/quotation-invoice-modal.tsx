
"use client";

import type { RepairQuotation } from '@/lib/rma-data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';

interface QuotationInvoiceModalProps {
  quotation: RepairQuotation;
}

export function QuotationInvoiceModal({ quotation }: QuotationInvoiceModalProps) {
  return (
    <div className="p-4 bg-white text-black font-sans text-sm">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h2 className="text-lg font-bold">Quotation Invoice: {quotation.quotationInvoice}</h2>
          <p className="mt-1 text-xs">ASUS Computer International 48720 Kato Road Fremont</p>
        </div>
        <div className="text-right text-xs">
            <svg
                width="100"
                height="22"
                viewBox="0 0 100 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-auto mb-1"
                >
                <path
                    d="M37.9493 0.283129L27.4697 18.0693L16.9902 0.283129H0L22.2299 21.414H32.7095L54.9395 0.283129H37.9493Z"
                    fill="black"
                />
                <path
                    d="M74.3431 16.5369C73.3533 17.5268 72.057 18.2101 70.4542 18.5869C68.9102 18.9638 67.2438 19.1522 65.4552 19.1522C61.8778 19.1522 59.186 18.4689 57.3773 17.0954C55.5098 15.7218 54.5761 13.7351 54.5761 11.1352C54.5761 8.65775 55.451 6.73693 57.2008 5.37255C58.9506 4.00817 61.5034 3.32148 64.8593 3.32148H69.414V0.283129H64.9782C62.9915 0.283129 61.2115 0.505703 59.6385 0.95085C58.0655 1.396 56.799 2.05779 55.8415 2.93623C54.884 3.81467 54.1956 4.93514 53.7763 6.29951C53.357 7.66389 53.1473 9.2842 53.1473 11.1607C53.1473 13.916 53.8651 16.1433 55.3005 17.8427C56.736 19.5421 58.7461 20.7397 61.3308 21.4354C63.9155 22.1311 66.8617 22.479 70.1691 22.479H74.724V16.5369H74.3431Z"
                    fill="black"
                />
                <path
                    d="M87.3297 19.3306C88.8737 19.3306 90.2198 18.7844 91.3681 17.692C92.5163 16.5996 93.0905 15.1457 93.0905 13.3303C93.0905 11.5149 92.5163 10.061 91.3681 8.96859C90.2198 7.87618 88.8737 7.33001 87.3297 7.33001C85.7857 7.33001 84.4396 7.87618 83.2913 8.96859C82.1431 10.061 81.5689 11.5149 81.5689 13.3303C81.5689 15.1457 82.1431 16.5996 83.2913 17.692C84.4396 18.7844 85.7857 19.3306 87.3297 19.3306ZM87.3297 22.479C84.745 22.479 82.595 21.8413 80.8796 20.5658C79.1642 19.2903 78.3065 17.5028 78.3065 15.1953C78.3065 12.8291 79.1449 10.9647 80.8208 9.60032C82.4967 8.23594 84.6603 7.55375 87.3104 7.55375C89.9605 7.55375 92.1105 8.23594 93.7864 9.60032C95.4623 10.9647 96.3008 12.8291 96.3008 15.1953C96.3008 17.5028 95.443 19.2903 93.7276 20.5658C91.993 21.8413 89.8488 22.479 87.3297 22.479Z"
                    fill="black"
                />
                <path
                    d="M100 7.89746V21.414H96.7925V10.1232C96.7925 8.65002 96.7925 7.89746 96.7925 7.89746H94.1207V21.414H90.9131V7.89746H89.289V5.11688H95.7383V7.89746H100Z"
                    fill="black"
                />
            </svg>
            <p>Quotation Invoice: {quotation.quotationInvoice}</p>
            <p>Quotation Invoice Date: {quotation.quotationInvoiceDate}</p>
        </div>
      </div>
      
      <Separator className="bg-black my-2" />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="p-1 h-auto"><Checkbox disabled /></TableHead>
            <TableHead className="p-1 h-auto">Serial No.</TableHead>
            <TableHead className="p-1 h-auto">Part No.</TableHead>
            <TableHead className="p-1 h-auto">Part Description</TableHead>
            <TableHead className="p-1 h-auto">Warranty Type</TableHead>
            <TableHead className="p-1 h-auto">Qty</TableHead>
            <TableHead className="p-1 h-auto text-right">Unit Price($)</TableHead>
            <TableHead className="p-1 h-auto text-right">Subtotal($)</TableHead>
            <TableHead className="p-1 h-auto text-right">Discount($)</TableHead>
            <TableHead className="p-1 h-auto text-right">Total($)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotation.items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="p-1"><Checkbox disabled /></TableCell>
              <TableCell className="p-1">{item.serialNo}</TableCell>
              <TableCell className="p-1">{item.partNo}</TableCell>
              <TableCell className="p-1">{item.partDescription}</TableCell>
              <TableCell className="p-1">{item.warrantyType}</TableCell>
              <TableCell className="p-1">{item.qty}</TableCell>
              <TableCell className="p-1 text-right">{item.unitPrice.toFixed(2)}</TableCell>
              <TableCell className="p-1 text-right">{item.subtotal.toFixed(2)}</TableCell>
              <TableCell className="p-1 text-right">{item.discount.toFixed(2)}</TableCell>
              <TableCell className="p-1 text-right">{item.total.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      <div className="flex justify-end mt-2">
        <div className="text-right space-y-0.5 text-xs">
          <p>Item Total(Pre-Tax): {quotation.itemTotal.toFixed(2)}</p>
          <p>e-Waste Fee: {quotation.eWasteFee.toFixed(2)}</p>
          <p>Sales Tax: {quotation.salesTax.toFixed(2)}</p>
          <p className="font-bold text-sm">Balance Due(USD): {quotation.balanceDue.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
