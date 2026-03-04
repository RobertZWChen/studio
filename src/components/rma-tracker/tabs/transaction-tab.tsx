"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { RmaData, Product } from "@/lib/rma-data";

interface TransactionTabProps {
  rmaData: RmaData;
  selectedProduct: Product;
}

export function TransactionTab({ rmaData, selectedProduct }: TransactionTabProps) {
    const { quotationTransData, messageTransData, memoTransData } = rmaData;
    const { itemStatusData } = selectedProduct;

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        <GroupBox title="Header Status" contentClassName="p-0" collapsible={true}>
            <div className="border-t">
              <Table className="table-fixed w-full border-collapse">
                <TableHeader className="bg-muted">
                  <TableRow className="border-b-2 border-black hover:bg-muted">
                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Seq No</TableHead>
                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Apply No</TableHead>
                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">RMA No</TableHead>
                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Header Status</TableHead>
                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Tran Memo</TableHead>
                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Create Date</TableHead>
                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Creator</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-b border-muted-foreground/20 hover:bg-muted/30">
                    <TableCell className="text-center p-2 text-xs text-black">1</TableCell>
                    <TableCell className="text-center p-2 text-xs text-black">7856360</TableCell>
                    <TableCell className="text-center p-2 text-xs text-black">USBVT81287</TableCell>
                    <TableCell className="text-center p-2 text-xs text-black font-bold">PENDING</TableCell>
                    <TableCell className="text-center p-2 text-xs text-black">repair-rest</TableCell>
                    <TableCell className="text-center p-2 text-xs text-black">2025-08-22 07:34:40</TableCell>
                    <TableCell className="text-center p-2 text-xs text-black">Raheim R.</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
        </GroupBox>

        <GroupBox title="Item Status" contentClassName="p-0" collapsible={true}>
            <ScrollArea className="h-60 border-t">
                <Table>
                <TableHeader className="bg-muted sticky top-0 z-10">
                    <TableRow className="border-b-2 border-black">
                        <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">S/N</TableHead>
                        <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Status</TableHead>
                        <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Repair Result</TableHead>
                        <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Entry Date</TableHead>
                        <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Entry User</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {itemStatusData.map((row) => (
                    <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                        <TableCell className="text-center p-2 text-xs text-black">{row.sn}</TableCell>
                        <TableCell className="text-center p-2 text-xs text-black">{row.status}</TableCell>
                        <TableCell className="text-center p-2 text-xs text-black">{row.repairResult}</TableCell>
                        <TableCell className="text-center p-2 text-xs text-black">{row.entryDate}</TableCell>
                        <TableCell className="text-center p-2 text-xs text-black">{row.entryUser}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </ScrollArea>
        </GroupBox>
        
        <GroupBox title="Quotation Trans" contentClassName="p-0" collapsible={true}>
            <ScrollArea className="h-60 border-t">
                <Table>
                    <TableHeader className="bg-muted sticky top-0 z-10">
                        <TableRow className="border-b-2 border-black">
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Create Date</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Status</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Create User</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Memo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {quotationTransData.map(row => (
                            <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                <TableCell className="text-center p-2 text-xs text-black">{row.createDate}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.status}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.createUser}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.memo}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </GroupBox>

        <GroupBox title="Message Trans" contentClassName="p-0" collapsible={true}>
            <ScrollArea className="h-60 border-t">
                <Table>
                    <TableHeader className="bg-muted sticky top-0 z-10">
                        <TableRow className="border-b-2 border-black">
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Create Date</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Message Type</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Create User</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Trans Result</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Auto/Manual</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Resend</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Transfer Rma Center</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Memo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {messageTransData.map((row) => (
                            <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                <TableCell className="text-center p-2 text-xs text-black">{row.createDate}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.messageType}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.createUser}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.transResult}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.autoManual}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.resend}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.transferRmaCenter}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.memo}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ScrollArea>
        </GroupBox>
        
        <GroupBox title="Memo Trans" contentClassName="p-0" collapsible={true}>
            <ScrollArea className="h-60 border-t">
                <Table>
                    <TableHeader className="bg-muted sticky top-0 z-10">
                        <TableRow className="border-b-2 border-black">
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Memo Type</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Source Seq</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Modify Date</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Modify User</TableHead>
                            <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Memo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {memoTransData.map((row) => (
                            <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                <TableCell className="text-center p-2 text-xs text-black">{row.memoType}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.sourceSeq}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.modifyDate}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.modifyUser}</TableCell>
                                <TableCell className="text-center p-2 text-xs text-black">{row.memo}</TableCell>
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
