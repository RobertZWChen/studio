
"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import type { RmaData, Product } from "@/lib/rma-data";

interface TransactionTabProps {
  rmaData: RmaData;
  selectedProduct: Product;
}

export function TransactionTab({ rmaData, selectedProduct }: TransactionTabProps) {
    const { quotationTransData, messageTransData, memoTransData, headerStatusData } = rmaData;
    const itemStatusRows = selectedProduct.itemStatusData;

    return (
        <div className="flex-1 min-w-0 overflow-hidden flex flex-col">
            <ScrollArea className="flex-1 w-full">
                <div className="p-4 space-y-4 w-full min-w-0">
                    <GroupBox title="Header Status" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-60 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[1200px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Seq No</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Apply No</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">RMA No</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Header Status</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Tran Memo</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Create Date</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Creator</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {headerStatusData.map((row, idx) => (
                                        <TableRow key={idx} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.seqNo} className="text-left bg-card h-8 border-muted text-black" title={row.seqNo} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.applyNo} className="text-left bg-card h-8 border-muted text-black" title={row.applyNo} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.rmaNo} className="text-left bg-card h-8 border-muted text-black" title={row.rmaNo} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.status} className="text-left bg-card h-8 border-muted text-black" title={row.status} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.tranMemo} className="text-left bg-card h-8 border-muted text-black" title={row.tranMemo} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.entryDate} className="text-left bg-card h-8 border-muted text-black" title={row.entryDate} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.entryUser} className="text-left bg-card h-8 border-muted text-black" title={row.entryUser} />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    </GroupBox>

                    <GroupBox title="Item Status" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-60 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[1200px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">RMA No</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Product SN</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Item Status</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Repair Result/Memo</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Create Date</TableHead>
                                        <TableHead className="text-center font-bold h-10 px-2 text-xs text-black">Creator</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {itemStatusRows.map((row, index) => (
                                        <TableRow key={index} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={rmaData.rmaInfo.rmaNo} className="text-left bg-card h-8 border-muted text-black" title={rmaData.rmaInfo.rmaNo} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.sn} className="text-left bg-card h-8 border-muted text-black" title={row.sn} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.status} className="text-left bg-card h-8 border-muted text-black" title={row.status} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.repairResult} className="text-left bg-card h-8 border-muted text-black" title={row.repairResult} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.entryDate} className="text-left bg-card h-8 border-muted text-black" title={row.entryDate} />
                                            </TableCell>
                                            <TableCell className="p-1 border-none">
                                                <Input readOnly value={row.entryUser} className="text-left bg-card h-8 border-muted text-black" title={row.entryUser} />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    </GroupBox>

                    <GroupBox title="Quotation Trans" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-60 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[1000px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Create Date</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Status</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Create User</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Memo</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {quotationTransData.map(row => (
                                        <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                            <TableCell className="p-2 text-xs text-black truncate">{row.createDate}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.status}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.createUser}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.memo}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    </GroupBox>

                    <GroupBox title="Message Trans" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-60 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[1200px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Create Date</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Message Type</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Create User</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Trans Result</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Auto/Manual</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Resend</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Transfer Rma Center</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Memo</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {messageTransData.map((row) => (
                                        <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                            <TableCell className="p-2 text-xs text-black truncate">{row.createDate}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.messageType}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.createUser}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.transResult}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.autoManual}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.resend}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.transferRmaCenter}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.memo}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    </GroupBox>

                    <GroupBox title="Memo Trans" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-60 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[1000px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Memo Type</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Source Seq</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Modify Date</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Modify User</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Memo</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {memoTransData.map((row) => (
                                        <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                            <TableCell className="p-2 text-xs text-black truncate">{row.memoType}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.sourceSeq}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.modifyDate}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.modifyUser}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.memo}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    </GroupBox>
                </div>
            </ScrollArea>
        </div>
    );
}
