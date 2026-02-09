"use client";
import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";

const SimpleTable = ({ title, headers, data }: {title: string, headers: string[], data: string[][]}) => (
    <GroupBox title={title} contentClassName="p-0">
        <ScrollArea className="h-60 border-t">
            <Table>
                <TableHeader>
                    <TableRow>
                        {headers.map(h => <TableHead key={h}>{h}</TableHead>)}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((row, i) => (
                        <TableRow key={i}>
                            {row.map((cell, j) => <TableCell key={j}>{cell}</TableCell>)}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </ScrollArea>
    </GroupBox>
);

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
    { id: 1, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'KEYIN', repairResult: '90NROIG5-M000SO', entryDate: '2025-08-28', entryUser: 'JimmyYan' },
    { id: 2, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'PRETEST', repairResult: '', entryDate: '2025-08-28', entryUser: 'JimmyYan' },
    { id: 3, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'REPAIR', repairResult: 'Pretest To Repair', entryDate: '2025-09-02', entryUser: 'Laney Chiu' },
    { id: 4, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'WAIT', repairResult: '[WB16][WB16] Wait for quotation review', entryDate: '2025-09-02', entryUser: 'Laney Chiu' },
    { id: 5, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'REPAIR', repairResult: 'RESUME', entryDate: '2025-09-03', entryUser: 'Brenda Chao' },
    { id: 6, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'WAIT', repairResult: '[WF8][WF8] Wait for Customer Confirmation-Quote', entryDate: '2025-09-03', entryUser: 'Brenda Chao' },
    { id: 7, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'REPAIR', repairResult: 'RESUME', entryDate: '2025-09-04', entryUser: 'CHARGE_PAYPAL' },
    { id: 8, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'FINALTEST', repairResult: 'PASS', entryDate: '2025-09-11', entryUser: 'Huy Ngo' },
    { id: 9, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'SHIP', repairResult: '', entryDate: '2025-09-11', entryUser: 'Huy Ngo' },
    { id: 10, rmaNo: 'USBVT81287', productSn: 'SCNRKD00036950A', status: 'CLOSED', repairResult: '', entryDate: '2025-09-11', entryUser: 'Huy Ngo' },
];

export function TransactionTab() {
  return (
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
                      <TableHead>RMA No.</TableHead>
                      <TableHead>Product SN</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Repair Result</TableHead>
                      <TableHead>Entry Date</TableHead>
                      <TableHead>Entry User</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {itemStatusData.map(row => (
                  <TableRow key={row.id}>
                      <TableCell className="text-center"><Checkbox /></TableCell>
                      <TableCell className="text-center">{row.id}</TableCell>
                      <TableCell>{row.rmaNo}</TableCell>
                      <TableCell>{row.productSn}</TableCell>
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
      
      <SimpleTable 
        title="Quotation Trans" 
        headers={["Date", "Action", "Amount", "User"]}
        data={[
            ["2024-07-18", "Generated", "330.00 USD", "System"],
            ["2024-07-19", "Approved", "330.00 USD", "Customer"],
        ]}
      />
       <SimpleTable 
        title="Message Trans" 
        headers={["Date", "From", "To", "Message"]}
        data={[
            ["2024-07-19", "Agent", "Customer", "Quotation sent."],
            ["2024-07-20", "Customer", "Agent", "Approved, please proceed."],
        ]}
      />
       <SimpleTable 
        title="Memo Trans" 
        headers={["Date", "User", "Memo"]}
        data={[
            ["2024-07-21", "Tech-01", "Replaced capacitor C25."],
        ]}
      />
    </div>
  );
}
