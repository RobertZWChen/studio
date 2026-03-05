"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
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

  // Base styles for the input-like cell box
  const baseBoxClass = "flex w-full bg-card border border-muted rounded-md text-sm text-black px-3 py-1 box-border";
  
  // Specific styles for different column types
  const standardCellClass = cn(baseBoxClass, "h-10 items-center overflow-x-auto whitespace-nowrap");
  const multiLineCellClass = cn(baseBoxClass, "h-12 flex-col justify-center overflow-y-auto whitespace-normal");
  const repairStatusCellClass = cn(baseBoxClass, "flex-col justify-start max-h-[80px] min-h-[40px] overflow-y-auto whitespace-normal py-2");

  const headerClass = "text-center font-bold h-10 px-2 text-xs text-black sticky top-0 bg-muted z-10";

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <GroupBox title="Support Site View" contentClassName="p-0">
            <div className="border-t">
              <Table className="border-collapse table-fixed w-full">
                  <TableHeader className="bg-muted">
                      <TableRow className="border-b border-black hover:bg-muted">
                          <TableHead className={cn(headerClass, "w-16")}>Item</TableHead>
                          <TableHead className={cn(headerClass, "w-32")}>RMA No.</TableHead>
                          <TableHead className={cn(headerClass, "w-48")}>Serial Number</TableHead>
                          <TableHead className={cn(headerClass, "w-48")}>Product</TableHead>
                          <TableHead className={cn(headerClass, "w-32")}>Receive Date</TableHead>
                          <TableHead className={cn(headerClass, "w-32")}>Complete Date</TableHead>
                          <TableHead className={cn(headerClass, "w-64")}>Repair Status</TableHead>
                          <TableHead className={cn(headerClass, "w-48")}>Forwarder</TableHead>
                          <TableHead className={cn(headerClass, "w-48")}>Tracking No.</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {selectedProduct && (
                          <TableRow key={selectedProduct.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title="1">1</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title={rmaData.rmaInfo.rmaNo}>{rmaData.rmaInfo.rmaNo}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title={selectedProduct.sn}>{maskSn(selectedProduct.sn)}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={multiLineCellClass}>
                                  <div className="font-bold">[Gaming NB]</div>
                                  <div className="truncate">{selectedProduct.model}</div>
                                </div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title={receiveDate}>{receiveDate}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={standardCellClass} title={formatCompleteDate(selectedProduct)}>{formatCompleteDate(selectedProduct)}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={repairStatusCellClass}>
                                  {getRepairStatusText(selectedProduct.status)}
                                </div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={multiLineCellClass}>
                                  <div className="truncate">IN: {selectedProduct.shipInInfo.forwarder}</div>
                                  {selectedProduct.status === 'CLOSED' && <div className="truncate">OUT: {selectedProduct.shipOutInfo.forwarder}</div>}
                                </div>
                              </TableCell>
                              <TableCell className="p-1 border-none align-top">
                                <div className={multiLineCellClass}>
                                  <div className="truncate">IN: {selectedProduct.shipInInfo.trackingNo}</div>
                                  {selectedProduct.status === 'CLOSED' && <div className="truncate">OUT: {selectedProduct.shipOutInfo.trackingNo}</div>}
                                </div>
                              </TableCell>
                          </TableRow>
                      )}
                  </TableBody>
              </Table>
            </div>
        </GroupBox>
      </div>
    </ScrollArea>
  );
}
