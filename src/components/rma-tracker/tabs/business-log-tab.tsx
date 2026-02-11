"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

const logData = [
    { time: "2024-07-22 10:05:00", operator: "Agent-Smith", operating: "Update Status", operatingUnit: "RMA-202407-001", manipulateObjects: "SN20240001", description: "Status changed to Case Closed" },
    { time: "2024-07-21 15:30:12", operator: "Tech-02", operating: "Final Test", operatingUnit: "RMA-202407-001", manipulateObjects: "SN20240001", description: "All tests passed." },
    { time: "2024-07-16 09:00:21", operator: "Tech-01", operating: "Start Repair", operatingUnit: "RMA-202407-001", manipulateObjects: "SN20240001", description: "Began diagnostics." },
    { time: "2024-07-15 11:45:03", operator: "John Doe", operating: "Create RMA", operatingUnit: "RMA-202407-001", manipulateObjects: "", description: "RMA created for customer ACME Corp." },
];

export function BusinessLogTab() {
  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <GroupBox title="Business Log" contentClassName="p-0">
            <div className="border-t">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Time</TableHead>
                          <TableHead>Operator</TableHead>
                          <TableHead>Operating</TableHead>
                          <TableHead>Operating Unit</TableHead>
                          <TableHead>Manipulate Objects</TableHead>
                          <TableHead>Description</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {logData.map((log, index) => (
                          <TableRow key={index}>
                              <TableCell>{log.time}</TableCell>
                              <TableCell>
                                  <Button variant="link" className="p-0 text-primary">{log.operator}</Button>
                              </TableCell>
                              <TableCell>{log.operating}</TableCell>
                              <TableCell>{log.operatingUnit}</TableCell>
                              <TableCell>{log.manipulateObjects}</TableCell>
                              <TableCell>{log.description}</TableCell>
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
