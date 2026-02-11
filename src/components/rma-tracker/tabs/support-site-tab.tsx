"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";

const tableData = [
    { item: 1, rmaNo: "RMA-202407-001", serialNumber: "SN20240001", product: "MB-X1000", receiveDate: "2024-07-15", completeDate: "2024-07-22", repairStatus: "CLOSED", forwarderIn: "UPS", trackingNoIn: "1Z...", forwarderOut: "FedEx", trackingNoOut: "987..." },
    { item: 2, rmaNo: "RMA-202407-001", serialNumber: "SN20240002", product: "MB-X1001", receiveDate: "2024-07-15", completeDate: "", repairStatus: "IN_REPAIR", forwarderIn: "UPS", trackingNoIn: "1Z...", forwarderOut: "", trackingNoOut: "" },
    { item: 3, rmaNo: "RMA-202407-002", serialNumber: "SN20240003", product: "MB-X1002", receiveDate: "2024-07-16", completeDate: "", repairStatus: "PENDING", forwarderIn: "DHL", trackingNoIn: "2Z...", forwarderOut: "", trackingNoOut: "" },
];

export function SupportSiteTab() {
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
                          <TableHead>Forwarder (IN / OUT)</TableHead>
                          <TableHead>Tracking No. (IN / OUT)</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {tableData.map((row) => (
                          <TableRow key={row.item}>
                              <TableCell>{row.item}</TableCell>
                              <TableCell>{row.rmaNo}</TableCell>
                              <TableCell>{row.serialNumber}</TableCell>
                              <TableCell>{row.product}</TableCell>
                              <TableCell>{row.receiveDate}</TableCell>
                              <TableCell>{row.completeDate}</TableCell>
                              <TableCell>{row.repairStatus}</TableCell>
                              <TableCell>{row.forwarderIn} / {row.forwarderOut}</TableCell>
                              <TableCell>{row.trackingNoIn} / {row.trackingNoOut}</TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
            </div>
        </GroupBox>
      </div>
    </ScrollArea>
  );
}
