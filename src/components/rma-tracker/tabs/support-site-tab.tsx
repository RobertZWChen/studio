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

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <GroupBox title="Support Site View" contentClassName="p-0">
            <div className="border-t">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>RMA No.</TableHead>
                          <TableHead>Serial Number</TableHead>
                          <TableHead>Product</TableHead>
                          <TableHead>Receive Date</TableHead>
                          <TableHead>Complete Date</TableHead>
                          <TableHead>Repair Status</TableHead>
                          <TableHead>Forwarder</TableHead>
                          <TableHead>Tracking No.</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {selectedProduct && (
                          <TableRow key={selectedProduct.id}>
                              <TableCell>1</TableCell>
                              <TableCell>{rmaData.rmaInfo.rmaNo}</TableCell>
                              <TableCell>{maskSn(selectedProduct.sn)}</TableCell>
                              <TableCell>
                                  <div>[Gaming NB]</div>
                                  <div>{selectedProduct.model}</div>
                              </TableCell>
                              <TableCell>{receiveDate}</TableCell>
                              <TableCell>{formatCompleteDate(selectedProduct)}</TableCell>
                              <TableCell>{getRepairStatusText(selectedProduct.status)}</TableCell>
                              <TableCell>
                                <div>IN: {selectedProduct.shipInInfo.forwarder}</div>
                                {selectedProduct.status === 'CLOSED' && <div>OUT: {selectedProduct.shipOutInfo.forwarder}</div>}
                              </TableCell>
                              <TableCell>
                                <div>IN: {selectedProduct.shipInInfo.trackingNo}</div>
                                {selectedProduct.status === 'CLOSED' && <div>OUT: {selectedProduct.shipOutInfo.trackingNo}</div>}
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
