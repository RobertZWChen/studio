"use client";
import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";

const headerStatusData = [
    { id: 1, status: 'PENDING', tranMemo: 'repair-rest', entryDate: '2025-08-21 21:34:40', entryUser: 'Raheim R.' },
    { id: 2, status: 'APPLY', tranMemo: 'repair-rest', entryDate: '2025-08-21 21:34:40', entryUser: 'Raheim R.' },
    { id: 3, status: 'ACCEPT', tranMemo: 'repair-rest', entryDate: '2025-08-21 21:34:40', entryUser: 'Raheim R.' },
    { id: 4, status: 'RECEIVE', tranMemo: '', entryDate: '2025-08-28 14:28:32', entryUser: 'JimmyYan' },
    { id: 5, status: 'KEYIN', tranMemo: '', entryDate: '2025-08-28 14:28:32', entryUser: 'JimmyYan' },
    { id: 6, status: 'REPAIR', tranMemo: 'repair-web submitToRepair', entryDate: '2025-08-28 14:28:32', entryUser: 'JimmyYan' },
    { id: 7, status: 'SHIP', tranMemo: '', entryDate: '2025-09-11 14:31:45', entryUser: 'Huy Ngo' },
    { id: 8, status: 'CLOSED', tranMemo: '', entryDate: '2025-09-11 14:31:45', entryUser: 'Huy Ngo' },
];

const itemStatusData = [
    { id: 1, sn: 'SCNRKD0036950A', status: 'KEYIN', repairResult: '90NROIG5-M000SO', entryDate: '2025-08-28 14:28:32', entryUser: 'JimmyYan' },
    { id: 2, sn: 'SCNRKD0036950A', status: 'PRETEST', repairResult: '', entryDate: '2025-08-28 14:28:32', entryUser: 'JimmyYan' },
    { id: 3, sn: 'SCNRKD0036950A', status: 'REPAIR', repairResult: 'Pretest To Repair', entryDate: '2025-09-02 07:07:29', entryUser: 'Laney Chiu' },
    { id: 4, sn: 'SCNRKD0036950A', status: 'WAIT', repairResult: '[WB16][WB16] Wait for quotation review', entryDate: '2025-09-02 07:07:29', entryUser: 'Laney Chiu' },
    { id: 5, sn: 'SCNRKD0036950A', status: 'REPAIR', repairResult: 'RESUME', entryDate: '2025-09-03 05:39:04', entryUser: 'Brenda Chao' },
    { id: 6, sn: 'SCNRKD0036950A', status: 'WAIT', repairResult: '[WF8][WF8] Wait for Customer Confirmation-Quote', entryDate: '2025-09-03 05:39:04', entryUser: 'Brenda Chao' },
    { id: 7, sn: 'SCNRKD0036950A', status: 'REPAIR', repairResult: 'RESUME', entryDate: '2025-9-04 17:16:05', entryUser: 'CHARGE_PAYPAL' },
    { id: 8, sn: 'SCNRKD0036950A', status: 'FINALTEST', repairResult: 'PASS', entryDate: '2025-09-11 14:08:44', entryUser: 'Huy Ngo' },
    { id: 9, sn: 'SCNRKD0036950A', status: 'SHIP', repairResult: '', entryDate: '2025-09-11 14:31:45', entryUser: 'Huy Ngo' },
    { id: 10, sn: 'SCNRKD0036950A', status: 'CLOSED', repairResult: '', entryDate: '2025-09-11 14:31:45', entryUser: 'Huy Ngo' },
];

const quotationTransData = [
  { id: 1, createDate: '2025-09-03 05:38:47', status: 'PENDING', createUser: 'Laney Chiu', memo: 'Create Quotation(QUSBVT90024)' },
  { id: 2, createDate: '2025-09-03 05:39:04', status: 'PROCESSING', createUser: 'Laney Chiu', memo: 'Save Quotation(QUSBVT90024_1)' },
  { id: 3, createDate: '2025-09-04 05:32:30', status: 'SUBMITTING', createUser: 'Brenda Chao', memo: 'Notify(QUSBVT90024_1)(Mail to brayanchavez69351416@icloud.com)' },
  { id: 4, createDate: '2025-09-05 10:15:17', status: 'CHECK_OUT', createUser: 'CHARGE_PAYPAL', memo: 'Amount paid' },
  { id: 5, createDate: '2025-09-05 10:16:05', status: 'CHECK_OUT', createUser: 'CHARGE_PAYPAL', memo: 'Amount paid' },
  { id: 6, createDate: '2025-09-12 07:30:32', status: 'INV_PRINTED', createUser: 'Huy Ngo', memo: 'Invoice(QUSBVT90024_1)' },
];

const messageTransData = [
  { id: 1, createDate: '2025-08-29 07:28:32', messageType: 'EMAIL_en-US_RECEIVE', createUser: 'JimmyYan', transResult: 'SUCCESS', autoManual: 'AUTO', resend: '', transferRmaCenter: '', memo: '45 Los Pinos Rd #13 SANTA FE NM 87507, USA brayanchavez69351416@icloud.com' },
  { id: 2, createDate: '2025-09-04 05:32:30', messageType: 'Quotation mail by Notify', createUser: 'Brenda Chao', transResult: 'SUCCESS', autoManual: 'MANUAL', resend: '', transferRmaCenter: '', memo: 'brayanchavez69351416@icloud.com' },
  { id: 3, createDate: '2025-09-12 07:31:45', messageType: 'EMAIL_en-US_SHIP2', createUser: 'Huy Ngo', transResult: 'SUCCESS', autoManual: 'AUTO', resend: '', transferRmaCenter: '', memo: '45 Los Pinos Rd #13 SANTA FE NM 87507, USA brayanchavez69351416@icloud.com' },
];

const memoTransData = [
  { id: 1, memoType: 'Customer Memo', sourceSeq: 1, modifyDate: '2025-08-22 07:34:40', modifyUser: 'Raheim R.', memo: '2026-05-21 USBVT81285:Deleted RMA: Email Issue Would like to Utilize ADP? Not Eligible' },
  { id: 2, memoType: 'Problem Description', sourceSeq: 1, modifyDate: '2025-08-29 07:28:06', modifyUser: 'JimmyYan', memo: 'WARRANTY STATUS:IW PRODUCT ISSUE: Device dropped-Screen bent with chips.' },
  { id: 3, memoType: 'Repair Solution', sourceSeq: 1, modifyDate: '2025-09-12 07:28:06', modifyUser: 'Huy Ngo', memo: '1. Tech name: Tech 2 2. Tech Diagnosis Steps: CID: case bent, replace LCD, LCD cover, LCD bezel. CID: ...' },
  { id: 4, memoType: 'repair report note', sourceSeq: 1, modifyDate: '2025-09-12 07:28:06', modifyUser: 'Huy Ngo', memo: 'Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed.' },
  { id: 5, memoType: 'repair report note', sourceSeq: 1, modifyDate: '2025-09-12 07:30:03', modifyUser: 'Huy Ngo', memo: 'Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed.' },
];

export function TransactionTab() {
  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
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
