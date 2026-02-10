"use client";
import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";

const headerStatusData = [
    { id: 1, status: 'PENDING', tranMemo: 'repair-rest', entryDate: '2025-08-21', entryUser: 'Raheim R.' },
    { id: 2, status: 'APPLY', tranMemo: 'repair-rest', entryDate: '2025-08-21', entryUser: 'Raheim R.' },
    { id: 3, status: 'ACCEPT', tranMemo: 'repair-rest', entryDate: '2025-08-21', entryUser: 'Raheim R.' },
    { id: 4, status: 'RECEIVE', tranMemo: '', entryDate: '2025-08-28', entryUser: 'JimmyYan' },
    { id: 5, status: 'KEYIN', tranMemo: '', entryDate: '2025-08-28', entryUser: 'JimmyYan' },
    { id: 6, status: 'REPAIR', tranMemo: 'repair-web submitToRepair', entryDate: '2025-08-28', entryUser: 'JimmyYan' },
    { id: 7, status: 'SHIP', tranMemo: '', entryDate: '2025-09-11', entryUser: 'Huy Ngo' },
    { id: 8, status: 'CLOSED', tranMemo: '', entryDate: '2025-09-11', entryUser: 'Huy Ngo' },
];

const itemStatusData = [
    { id: 1, status: 'KEYIN', repairResult: '90NROIG5-M000SO', entryDate: '2025-08-28', entryUser: 'JimmyYan' },
    { id: 2, status: 'PRETEST', repairResult: '', entryDate: '2025-08-28', entryUser: 'JimmyYan' },
    { id: 3, status: 'REPAIR', repairResult: 'Pretest To Repair', entryDate: '2025-09-02', entryUser: 'Laney Chiu' },
    { id: 4, status: 'WAIT', repairResult: '[WB16][WB16] Wait for quotation review', entryDate: '2025-09-02', entryUser: 'Laney Chiu' },
    { id: 5, status: 'REPAIR', repairResult: 'RESUME', entryDate: '2025-09-03', entryUser: 'Brenda Chao' },
    { id: 6, status: 'WAIT', repairResult: '[WF8][WF8] Wait for Customer Confirmation-Quote', entryDate: '2025-09-03', entryUser: 'Brenda Chao' },
    { id: 7, status: 'REPAIR', repairResult: 'RESUME', entryDate: '2025-9-04', entryUser: 'CHARGE_PAYPAL' },
    { id: 8, status: 'FINALTEST', repairResult: 'PASS', entryDate: '2025-09-11', entryUser: 'Huy Ngo' },
    { id: 9, status: 'SHIP', repairResult: '', entryDate: '2025-09-11', entryUser: 'Huy Ngo' },
    { id: 10, status: 'CLOSED', repairResult: '', entryDate: '2025-09-11', entryUser: 'Huy Ngo' },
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
  { id: 1, createDate: '2025-08-29 07:28:32', messageType: 'EMAIL_en-US_RECEIVE', createUser: 'JimmyYan', transResult: 'SUCCESS', autoManual: 'AUTO', resend: '', transferRmaCenter: '', memo: '' },
  { id: 2, createDate: '2025-09-04 05:32:30', messageType: 'Quotation mail by Notify', createUser: 'Brenda Chao', transResult: 'SUCCESS', autoManual: 'MANUAL', resend: '', transferRmaCenter: '', memo: '' },
  { id: 3, createDate: '2025-09-12 07:31:45', messageType: 'EMAIL_en-US_SHIP2', createUser: 'Huy Ngo', transResult: 'SUCCESS', autoManual: 'AUTO', resend: '', transferRmaCenter: '', memo: '' },
];

const memoTransData = [
  { id: 1, date: "2024-07-21", user: "Tech-01", memo: "Replaced capacitor C25." },
];

export function TransactionTab() {
  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        <GroupBox title="Header Status" contentClassName="p-0">
              <ScrollArea className="h-60 border-t">
                  <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead className="w-[50px] text-center"><Checkbox /></TableHead>
                          <TableHead className="w-[50px] text-center">#</TableHead>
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
                          <TableCell className="text-center">{row.id}</TableCell>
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

        <GroupBox title="Item Status" contentClassName="p-0">
            <ScrollArea className="h-60 border-t">
                <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[50px] text-center"><Checkbox /></TableHead>
                        <TableHead className="w-[50px] text-center">#</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Repair Result</TableHead>
                        <TableHead>Entry Date</TableHead>
                        <TableHead>Entry User</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {itemStatusData.map((row, index) => (
                    <TableRow key={row.id}>
                        <TableCell className="text-center"><Checkbox /></TableCell>
                        <TableCell className="text-center">{index + 1}</TableCell>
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
        
        <GroupBox title="Quotation Trans" contentClassName="p-0">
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

        <GroupBox title="Message Trans" contentClassName="p-0">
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
        
        <GroupBox title="Memo Trans" contentClassName="p-0">
            <ScrollArea className="h-60 border-t">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Memo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {memoTransData.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell>{row.date}</TableCell>
                                <TableCell>{row.user}</TableCell>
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
