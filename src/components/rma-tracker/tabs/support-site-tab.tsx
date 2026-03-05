"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Product, RmaData } from "@/lib/rma-data";
import { format } from "date-fns";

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

  const cellBoxClass = "flex flex-col justify-center px-3 py-1 min-h-[32px] bg-card border border-muted rounded-md text-sm text-black w-full";
  const headerClass = "text-center font-bold h-10 px-2 text-xs text-black";

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <GroupBox title="Support Site View" contentClassName="p-0">
            <div className="border-t">
              <Table className="border-collapse">
                  <TableHeader className="bg-muted">
                      <TableRow className="border-b border-black hover:bg-muted">
                          <TableHead className={headerClass}>Item</TableHead>
                          <TableHead className={headerClass}>RMA No.</TableHead>
                          <TableHead className={headerClass}>Serial Number</TableHead>
                          <TableHead className={headerClass}>Product</TableHead>
                          <TableHead className={headerClass}>Receive Date</TableHead>
                          <TableHead className={headerClass}>Complete Date</TableHead>
                          <TableHead className={headerClass}>Repair Status</TableHead>
                          <TableHead className={headerClass}>Forwarder</TableHead>
                          <TableHead className={headerClass}>Tracking No.</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {selectedProduct && (
                          <TableRow key={selectedProduct.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>1</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>{rmaData.rmaInfo.rmaNo}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>{maskSn(selectedProduct.sn)}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>
                                  <div>[Gaming NB]</div>
                                  <div>{selectedProduct.model}</div>
                                </div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>{receiveDate}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>{formatCompleteDate(selectedProduct)}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>{getRepairStatusText(selectedProduct.status)}</div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>
                                  <div>IN: {selectedProduct.shipInInfo.forwarder}</div>
                                  {selectedProduct.status === 'CLOSED' && <div>OUT: {selectedProduct.shipOutInfo.forwarder}</div>}
                                </div>
                              </TableCell>
                              <TableCell className="p-1 border-none">
                                <div className={cellBoxClass}>
                                  <div>IN: {selectedProduct.shipInInfo.trackingNo}</div>
                                  {selectedProduct.status === 'CLOSED' && <div>OUT: {selectedProduct.shipOutInfo.trackingNo}</div>}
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
