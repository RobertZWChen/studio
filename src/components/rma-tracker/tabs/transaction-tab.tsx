"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import type { RmaData } from "@/lib/rma-data";

interface TransactionTabProps {
  rmaData: RmaData;
  selectedProduct: any;
}

export function TransactionTab({ rmaData }: TransactionTabProps) {
    const { quotationTransData, messageTransData, memoTransData } = rmaData;

    const headerStatusRows = [
        { seqNo: "1", applyNo: "7856360", rmaNo: "USBVT81287", status: "CLOSED", memo: "RMA closed successfully", date: "2025-09-11 10:00:00", user: "System" },
    ];

    const itemStatusRows = [
        { sn: "N6NXCV018100000D", status: "WAIT", memo: "[WB16] Wait for quotation review", date: "2025-08-31 14:28:32", user: "Laney Chiu" },
        { sn: "N6NXCV018100000D", status: "REPAIR", memo: "", date: "2025-08-32 14:28:32", user: "JimmyYan" },
        { sn: "N6NXCV018100000D", status: "FINALTEST", memo: "", date: "2025-08-33 14:28:32", user: "Laney Chiu" },
        { sn: "N6NXCV018100000D", status: "SHIP", memo: "", date: "2025-08-34 14:28:32", user: "JimmyYan" },
    ];

    return (
        <div className="flex-1 min-w-0 overflow-hidden flex flex-col">
            <ScrollArea className="flex-1 w-full">
                <div className="p-4 space-y-4 w-full min-w-0">
                    {/* Header Status - Matches Image 1 */}
                    <GroupBox title="Header Status" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-48 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[800px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="w-12 px-4"><Checkbox disabled /></TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Status</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Tran Memo</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Entry Date</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Entry User</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {headerStatusRows.map((row, idx) => (
                                        <TableRow key={idx} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                            <TableCell className="px-4"><Checkbox disabled checked={row.status === 'CLOSED'} /></TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.status}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.memo}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.date}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.user}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    </GroupBox>

                    {/* Item Status - Matches Image 1 */}
                    <GroupBox title="Item Status" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-64 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[1000px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="w-12 px-4"><Checkbox disabled /></TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">SN</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Status</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Memo</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Entry Date</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Entry User</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {itemStatusRows.map((row, index) => (
                                        <TableRow key={index} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                            <TableCell className="px-4"><Checkbox disabled /></TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.sn}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.status}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.memo}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.date}</TableCell>
                                            <TableCell className="p-2 text-xs text-black truncate">{row.user}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    </GroupBox>

                    <GroupBox title="Quotation Trans" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-48 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[800px]">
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
                        <ScrollArea className="h-48 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[1200px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Create Date</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Message Type</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Create User</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Trans Result</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Auto/Manual</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Resend</TableHead>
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
                                            <TableCell className="p-2 text-xs text-black truncate">{row.memo}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>
                    </GroupBox>

                    <GroupBox title="Memo Trans" contentClassName="p-0" collapsible={true}>
                        <ScrollArea className="h-48 w-full">
                            <Table className="table-fixed w-full border-collapse min-w-[800px]">
                                <TableHeader className="bg-muted sticky top-0 z-10">
                                    <TableRow className="border-b border-black hover:bg-muted">
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Memo Type</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Modify Date</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Modify User</TableHead>
                                        <TableHead className="text-left font-bold h-10 px-2 text-xs text-black">Memo</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {memoTransData.map((row) => (
                                        <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                            <TableCell className="p-2 text-xs text-black truncate">{row.memoType}</TableCell>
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
