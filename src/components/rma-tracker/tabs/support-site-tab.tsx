
"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import type { Product, RmaData } from "@/lib/rma-data";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface SupportSiteTabProps {
  rmaData: RmaData;
  selectedProduct: Product;
}

const formatReceiveDate = (rmaData: RmaData) => {
    const receiveMessage = rmaData.messageTransData.find(m => m.messageType === 'EMAIL_en-US_RECEIVE');
    return receiveMessage ? format(new Date(receiveMessage.createDate), 'yyyy/MM/dd') : 'N/A';
};

const formatCompleteDate = (product: Product) => {
    if (product.status === 'CLOSED' && product.shipOutInfo.pickupDateTime) {
        return format(new Date(product.shipOutInfo.pickupDateTime), 'yyyy/MM/dd HH:mm');
    }
    return '';
};

const getRepairStatusText = (status: Product['status']) => {
    switch(status) {
        case 'CLOSED':
            return 'Thanks for your inquiry! The repair process has completed and your product has been shipped.';
        case 'FINALTEST':
            return 'Your product is in final testing.';
        case 'IN_REPAIR':
            return 'Your product is currently being repaired.';
        case 'PENDING':
            return 'Your repair request is pending.';
        default:
            return status;
    }
};

const maskSn = (sn: string) => {
    if (sn.length <= 7) return sn;
    return `*******${sn.substring(7)}`;
}

export function SupportSiteTab({ rmaData, selectedProduct }: SupportSiteTabProps) {
  const receiveDate = formatReceiveDate(rmaData);

  const headers = [
    "Item",
    "RMA No.",
    "Serial Number",
    "Product",
    "Receive Date",
    "Complete Date",
    "Repair Status",
    "Forwarder",
    "Tracking No."
  ];

  // Common style for input-like boxes that match Repair Detail List
  const cellInputClass = "text-left bg-card h-8 border-muted text-black";
  const multiLineCellClass = "flex flex-col justify-center px-3 py-1 bg-card border border-muted rounded-md text-sm text-black min-h-8";

  return (
    <ScrollArea className="h-full w-full">
      <div className="p-4 w-full max-w-full min-w-0 overflow-hidden">
        <GroupBox title="Support Site View" contentClassName="p-0" collapsible={true} className="text-black">
          <ScrollArea className="h-72 w-full border-t border-b border-black">
            <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[1800px] border-collapse")}>
              <TableHeader className="sticky top-0 z-10 bg-muted">
                <TableRow className="hover:bg-muted border-b-2 border-black">
                  {headers.map((header) => (
                    <TableHead key={header} className="text-center font-bold h-10 px-2 text-xs border-none text-black">
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedProduct && (
                  <TableRow className="border-b border-muted-foreground/20 hover:bg-muted/30">
                    <TableCell className="p-1 border-none">
                      <Input readOnly value="1" className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={rmaData.rmaInfo.rmaNo} className={cellInputClass} title={rmaData.rmaInfo.rmaNo} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={maskSn(selectedProduct.sn)} className={cellInputClass} title={selectedProduct.sn} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <div className={cn(multiLineCellClass, "h-12")}>
                        <div className="font-bold text-[10px] leading-tight text-primary">[Gaming NB]</div>
                        <div className="truncate text-xs">{selectedProduct.model}</div>
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={receiveDate} className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <Input readOnly value={formatCompleteDate(selectedProduct)} className={cellInputClass} />
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <div className={cn(multiLineCellClass, "h-12 overflow-y-auto whitespace-normal py-1 text-xs leading-tight")}>
                        {getRepairStatusText(selectedProduct.status)}
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <div className={cn(multiLineCellClass, "h-12 text-[10px] leading-tight")}>
                        <div className="truncate font-medium">IN: {selectedProduct.shipInInfo.forwarder}</div>
                        {selectedProduct.status === 'CLOSED' && <div className="truncate font-medium">OUT: {selectedProduct.shipOutInfo.forwarder}</div>}
                      </div>
                    </TableCell>
                    <TableCell className="p-1 border-none">
                      <div className={cn(multiLineCellClass, "h-12 text-[10px] leading-tight")}>
                        <div className="truncate font-medium">IN: {selectedProduct.shipInInfo.trackingNo}</div>
                        {selectedProduct.status === 'CLOSED' && <div className="truncate font-medium">OUT: {selectedProduct.shipOutInfo.trackingNo}</div>}
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </GroupBox>
      </div>
    </ScrollArea>
  );
}
