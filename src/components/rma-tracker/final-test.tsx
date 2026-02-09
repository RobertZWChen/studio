"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface FinalTestProps {
  product: Product;
}

export function FinalTest({ product }: FinalTestProps) {
  return (
    <GroupBox title="Final Test">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Result</TableHead>
            <TableHead>Upload Date</TableHead>
            <TableHead>System Check</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {product.finalTest.map((test, index) => (
            <TableRow key={index}>
              <TableCell>{test.task}</TableCell>
              <TableCell>{test.result}</TableCell>
              <TableCell>{test.uploadDate}</TableCell>
              <TableCell>{test.systemCheck}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </GroupBox>
  );
}
