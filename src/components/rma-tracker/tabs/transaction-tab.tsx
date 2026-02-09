"use client";
import { GroupBox } from "../group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";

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
)


export function TransactionTab() {
  return (
    <div className="p-4 space-y-4">
      <SimpleTable 
        title="Header Status" 
        headers={["Date", "Status", "User", "Notes"]}
        data={[
            ["2024-07-15", "OPEN", "John Doe", "Initial creation"],
            ["2024-07-16", "IN_PROGRESS", "Tech-01", "Repair started"],
        ]}
      />
      <SimpleTable 
        title="Item Status" 
        headers={["SN", "Date", "Status", "User", "Details"]}
        data={[
            ["SN20240001", "2024-07-16", "IN_REPAIR", "Tech-01", "Mainboard diagnostics"],
            ["SN20240002", "2024-07-17", "PENDING", "Tech-01", "Waiting for part"],
        ]}
      />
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
