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
            <TableHead>Test Name</TableHead>
            <TableHead>Result</TableHead>
            <TableHead>Tester</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {product.finalTest.map((test, index) => (
            <TableRow key={index}>
              <TableCell>{test.testName}</TableCell>
              <TableCell>{test.result}</TableCell>
              <TableCell>{test.tester}</TableCell>
              <TableCell>{test.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </GroupBox>
  );
}
