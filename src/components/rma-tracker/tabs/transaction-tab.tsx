"use client";

import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { RmaData } from "@/lib/rma-data";

interface TransactionTabProps {
  rmaData: RmaData;
  selectedProduct: any;
}

export function TransactionTab({ rmaData }: TransactionTabProps) {
    const { quotationTransData, messageTransData, memoTransData } = rmaData;

    const headerStatusRows = [
        { seqNo: "1", applyNo: "7856360", rmaNo: "USBVT81287", headerStatus: "PENDING", tranMemo: "repair-rest", createDate: "2025-08-22 07:34:40", creator: "Raheim R." },
        { seqNo: "2", applyNo: "7856360", rmaNo: "USBVT81287", headerStatus: "APPLY", tranMemo: "repair-rest", createDate: "2025-08-22 07:34:40", creator: "Raheim R." },
        { seqNo: "3", applyNo: "7856360", rmaNo: "USBVT81287", headerStatus: "ACCEPT", tranMemo: "repair-rest", createDate: "2025-08-22 07:34:40", creator: "Raheim R." },
        { seqNo: "4", applyNo: "7856360", rmaNo: "USBVT81287", headerStatus: "RECEIVE", tranMemo: "", createDate: "2025-08-29 07:26:15", creator: "JimmyYan" },
        { seqNo: "5", applyNo: "7856360", rmaNo: "USBVT81287", headerStatus: "KEYIN", tranMemo: "", createDate: "2025-08-29 07:28:06", creator: "JimmyYan" },
        { seqNo: "6", applyNo: "7856360", rmaNo: "USBVT81287", headerStatus: "REPAIR", tranMemo: "repair-web submitToRepair", createDate: "2025-08-29 07:28:32", creator: "JimmyYan" },
        { seqNo: "7", applyNo: "7856360", rmaNo: "USBVT81287", headerStatus: "SHIP", tranMemo: "", createDate: "2025-09-12 07:29:56", creator: "Huy Ngo" },
        { seqNo: "8", applyNo: "7856360", rmaNo: "USBVT81287", headerStatus: "CLOSED", tranMemo: "", createDate: "2025-09-12 07:31:44", creator: "Huy Ngo" },
    ];

    const itemStatusRows = [
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "KEYIN", memo: "90NR0IG5-M000S0", date: "2025-08-29 07:28:06", creator: "JimmyYan" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "PRETEST", memo: "", date: "2025-08-29 07:28:32", creator: "JimmyYan" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "REPAIR", memo: "Pretest To Repair", date: "2025-09-03 05:28:15", creator: "Laney Chiu" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "WAIT", memo: "[WB16] Wait for quotation review", date: "2025-09-03 05:38:47", creator: "Laney Chiu" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "REPAIR", memo: "RESUME", date: "2025-09-04 05:32:29", creator: "Brenda Chao" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "WAIT", memo: "[WF8] Wait for Customer Confirmation-Charge", date: "2025-09-04 05:32:29", creator: "Brenda Chao" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "REPAIR", memo: "RESUME", date: "2025-09-05 10:15:17", creator: "CHARGE_PAYPAL" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "FINALTEST", memo: "PASS", date: "2025-09-12 07:29:50", creator: "Huy Ngo" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "SHIP", memo: "", date: "2025-09-12 07:29:56", creator: "Huy Ngo" },
        { rmaNo: "USBVT81287", sn: "SCNRKD00036950A", status: "CLOSED", memo: "O-CID;", date: "2025-09-12 07:31:44", creator: "Huy Ngo" },
    ];

    const ValueCell = ({ children }: { children: React.ReactNode }) => (
        <div className="whitespace-nowrap overflow-x-auto overflow-y-hidden max-w-full text-center scrollbar-hide">
            {children}
        </div>
    );

    return (
        <ScrollArea className="h-full">
            <div className="p-4 space-y-4">
                <GroupBox title="Header Status" contentClassName="p-0" collapsible={true}>
                    <ScrollArea className="h-60 border-t">
                        <Table className="table-fixed w-full border-collapse">
                            <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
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
                                {headerStatusRows.map((row) => (
                                    <TableRow key={row.seqNo} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.seqNo}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.applyNo}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.rmaNo}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black font-bold"><ValueCell>{row.headerStatus}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.tranMemo}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.createDate}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.creator}</ValueCell></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </GroupBox>

                <GroupBox title="Item Status" contentClassName="p-0" collapsible={true}>
                    <ScrollArea className="h-60 border-t">
                        <Table className="table-fixed w-full border-collapse">
                            <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
                                <TableRow className="border-b-2 border-black hover:bg-muted">
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">RMA No</TableHead>
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Product SN</TableHead>
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Item Status</TableHead>
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Repair Result/Memo</TableHead>
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Create Date</TableHead>
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Creator</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {itemStatusRows.map((row, index) => (
                                    <TableRow key={index} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.rmaNo}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.sn}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black font-bold"><ValueCell>{row.status}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.memo}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.date}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.creator}</ValueCell></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </GroupBox>

                <GroupBox title="Quotation Trans" contentClassName="p-0" collapsible={true}>
                    <ScrollArea className="h-60 border-t">
                        <Table className="table-fixed w-full border-collapse">
                            <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
                                <TableRow className="border-b-2 border-black hover:bg-muted">
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Create Date</TableHead>
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Status</TableHead>
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Create User</TableHead>
                                    <TableHead className="text-center font-bold h-10 px-1 text-xs text-black">Memo</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {quotationTransData.map(row => (
                                    <TableRow key={row.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.createDate}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.status}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.createUser}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.memo}</ValueCell></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </GroupBox>

                <GroupBox title="Message Trans" contentClassName="p-0" collapsible={true}>
                    <ScrollArea className="h-60 border-t">
                        <Table className="table-fixed w-full border-collapse">
                            <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
                                <TableRow className="border-b-2 border-black hover:bg-muted">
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
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.createDate}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.messageType}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.createUser}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.transResult}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.autoManual}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.resend}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.transferRmaCenter}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.memo}</ValueCell></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </GroupBox>

                <GroupBox title="Memo Trans" contentClassName="p-0" collapsible={true}>
                    <ScrollArea className="h-60 border-t">
                        <Table className="table-fixed w-full border-collapse">
                            <TableHeader className="bg-muted sticky top-0 z-10 shadow-sm">
                                <TableRow className="border-b-2 border-black hover:bg-muted">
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
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.memoType}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.sourceSeq}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.modifyDate}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.modifyUser}</ValueCell></TableCell>
                                        <TableCell className="p-2 text-xs text-black"><ValueCell>{row.memo}</ValueCell></TableCell>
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