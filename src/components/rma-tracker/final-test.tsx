"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "./group-box";
import { CheckCircle2 } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { ScrollArea } from "../ui/scroll-area";


export function FinalTest({ product }: FinalTestProps) {
  const test = product.finalTest[0];
  if (!test) return null;
  
  return (
    <GroupBox title="Final Test">
        <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <p className="font-bold">Status: {test.systemCheck}</p>
        </div>
        <ScrollArea className="w-full">
          <div className="overflow-x-auto">
            <Table className="min-w-[800px]">
                <TableHeader>
                    <TableRow>
                        <TableHead>Task</TableHead>
                        <TableHead>Task Result</TableHead>
                        <TableHead>Task Result Description</TableHead>
                        <TableHead>Upload Date</TableHead>
                        <TableHead>Bypass Reason</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell>{test.task}</TableCell>
                        <TableCell>{test.taskResult}</TableCell>
                        <TableCell>{test.taskResultDescription}</TableCell>
                        <TableCell>{test.uploadDate}</TableCell>
                        <TableCell>{test.bypassReason}</TableCell>
                        <TableCell>{test.action}</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
          </div>
        </ScrollArea>
    </GroupBox>
  );
}

interface FinalTestProps {
  product: Product;
}
