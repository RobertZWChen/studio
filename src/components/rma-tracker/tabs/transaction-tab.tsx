"use client";
import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RmaData, Product } from "@/lib/rma-data";

interface TransactionTabProps {
  rmaData: RmaData;
  selectedProduct: Product;
}

const TransactionHeaderField = ({ label, value }: { label: string; value: string }) => (
  <div className="space-y-1">
    <Label className="font-bold text-black">{label}</Label>
    <Input
      readOnly
      value={value}
      className="border-muted bg-secondary opacity-70 text-black h-10"
    />
  </div>
);

export function TransactionTab({ rmaData, selectedProduct }: TransactionTabProps) {
    const { headerStatusData, quotationTransData, messageTransData, memoTransData } = rmaData;
    const { itemStatusData } = selectedProduct;

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Header Fields Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 mb-6">
          <TransactionHeaderField label="Seq No" value="1" />
          <TransactionHeaderField label="Apply No" value="7856360" />
          <TransactionHeaderField label="RMA No" value="USBVT81287" />
          <TransactionHeaderField label="Header Status" value="PENDING" />
          <TransactionHeaderField label="Tran Memo" value="repair-rest" />
          <TransactionHeaderField label="Create Date" value="2025-08-22 07:34:40" />
          <TransactionHeaderField label="Creator" value="Raheim R." />
        </div>

        <GroupBox title="Header Status" contentClassName="p-0" collapsible={true}>
              <ScrollArea className="h-60 border-t">
                  <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead className="w-[50px] text-center"><Checkbox /></TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Tran Memo</TableHead>
                          <TableHead>Entry Date</TableHead>
                          <TableHead>Entry User</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {headerStatusData.map(row => (
                      <TableRow key={row.id}>
                          <TableCell className="text-center"><Checkbox /></TableCell>
                          <TableCell>{row.status}</TableCell>
                          <TableCell>{row.tranMemo}</TableCell>
                          <TableCell>{row.entryDate}</TableCell>
                          <TableCell>{row.entryUser}</TableCell>
                      </TableRow>
                      ))}
                  </TableBody>
                  </Table>
              </ScrollArea>
          </GroupBox>

        <GroupBox title="Item Status" contentClassName="p-0" collapsible={true}>
            <ScrollArea className="h-60 border-t">
                <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[50px] text-center"><Checkbox /></TableHead>
                        <TableHead>S/N</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Repair Result</TableHead>
                        <TableHead>Entry Date</TableHead>
                        <TableHead>Entry User</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {itemStatusData.map((row) => (
                    <TableRow key={row.id}>
                        <TableCell className="text-center"><Checkbox /></TableCell>
                        <TableCell>{row.sn}</TableCell>
                        <TableCell>{row.status}</TableCell>
                        <TableCell>{row.repairResult}</TableCell>
                        <TableCell>{row.entryDate}</TableCell>
                        <TableCell>{row.entryUser}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </ScrollArea>
        </GroupBox>
        
        <GroupBox title="Quotation Trans" contentClassName="p-0" collapsible={true}>
            <ScrollArea className="h-60 border-t">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Create Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Create User</TableHead>
                            <TableHead>Memo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {quotationTransData.map(row => (
                            <TableRow key={row.id}>
                                <TableCell>{row.createDate}</TableCell>
                                <TableCell>{row.status}</TableCell>
                                <TableCell>{row.createUser}</TableCell>
                                <TableCell>{row.memo}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </GroupBox>

        <GroupBox title="Message Trans" contentClassName="p-0" collapsible={true}>
            <ScrollArea className="h-60 border-t">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Create Date</TableHead>
                            <TableHead>Message Type</TableHead>
                            <TableHead>Create User</TableHead>
                            <TableHead>Trans Result</TableHead>
                            <TableHead>Auto/Manual</TableHead>
                            <TableHead>Resend</TableHead>
                            <TableHead>Transfer Rma Center</TableHead>
                            <TableHead>Memo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {messageTransData.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell>{row.createDate}</TableCell>
                                <TableCell>{row.messageType}</TableCell>
                                <TableCell>{row.createUser}</TableCell>
                                <TableCell>{row.transResult}</TableCell>
                                <TableCell>{row.autoManual}</TableCell>
                                <TableCell>{row.resend}</TableCell>
                                <TableCell>{row.transferRmaCenter}</TableCell>
                                <TableCell>{row.memo}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </GroupBox>
        
        <GroupBox title="Memo Trans" contentClassName="p-0" collapsible={true}>
            <ScrollArea className="h-60 border-t">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Memo Type</TableHead>
                            <TableHead>Source Seq</TableHead>
                            <TableHead>Modify Date</TableHead>
                            <TableHead>Modify User</TableHead>
                            <TableHead>Memo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {memoTransData.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell>{row.memoType}</TableCell>
                                <TableCell>{row.sourceSeq}</TableCell>
                                <TableCell>{row.modifyDate}</TableCell>
                                <TableCell>{row.modifyUser}</TableCell>
                                <TableCell>{row.memo}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </GroupBox>
      </div>
    </ScrollArea>
  );
}
