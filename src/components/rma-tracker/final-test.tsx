
"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "./group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface FinalTestProps {
  product: Product;
}

export function FinalTest({ product }: FinalTestProps) {
  const headers = [
    "Test Result",
    "Serial No",
    "RMA No",
    "Test ID",
    "Tool Version",
    "Test Type",
    "Upload Date"
  ];

  return (
    <GroupBox title="Final Test" contentClassName="p-0" collapsible={true} className="text-black">
      <ScrollArea className="w-full border-t border-b border-black">
        <Table className={cn("table-fixed w-full caption-bottom text-sm min-w-[1400px] border-collapse")}>
          <TableHeader className="sticky top-0 z-10 bg-muted">
            <TableRow className="hover:bg-muted border-b-2 border-black">
              {headers.map((header) => (
                <TableHead key={header} className="text-center font-bold h-10 px-2 text-xs border-none text-black">
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {product.finalTest.map((test) => (
              <TableRow key={test.id} className="border-b border-muted-foreground/20 hover:bg-muted/30">
                <TableCell className="p-1 border-none">
                  <Input readOnly value={test.testResult} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={test.serialNo} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={test.rmaNo} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={test.testId} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={test.toolVersion} className="text-left bg-card h-8 border-muted text-black" title={test.toolVersion} />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={test.testType} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
                <TableCell className="p-1 border-none">
                  <Input readOnly value={test.uploadDate} className="text-left bg-card h-8 border-muted text-black" />
                </TableCell>
              </TableRow>
            ))}
            {product.finalTest.length === 0 && (
              <TableRow>
                <TableCell colSpan={headers.length} className="h-24 text-center text-muted-foreground border-none">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </GroupBox>
  );
}
