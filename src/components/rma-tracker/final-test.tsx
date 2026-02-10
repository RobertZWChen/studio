"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "./group-box";
import { CheckCircle2 } from "lucide-react";
import { TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { TableBody } from "@/components/ui/table";

interface FinalTestProps {
  product: Product;
}

export function FinalTest({ product }: FinalTestProps) {
  const test = product.finalTest[0];
  if (!test) return null;
  
  return (
    <GroupBox title="Final Test" contentClassName="p-0" collapsible={true}>
        <ScrollArea className="w-full border-t">
          <div className="overflow-x-auto">
            <table className={cn("w-full caption-bottom text-sm min-w-[1200px] whitespace-nowrap")}>
                <TableHeader className="sticky top-0 z-10 bg-muted">
                    <TableRow className="hover:bg-muted">
                        <TableHead className="w-[50px]"><Checkbox /></TableHead>
                        <TableHead>Task</TableHead>
                        <TableHead>Task Result</TableHead>
                        <TableHead>Task Result Description</TableHead>
                        <TableHead>Upload Date</TableHead>
                        <TableHead>System Check</TableHead>
                        <TableHead>Bypass Reason</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell><Checkbox defaultChecked/></TableCell>
                        <TableCell>{test.task}</TableCell>
                        <TableCell>{test.taskResult}</TableCell>
                        <TableCell>{test.taskResultDescription}</TableCell>
                        <TableCell>{test.uploadDate}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle2 className="h-5 w-5" />
                                <span className="font-medium">{test.systemCheck}</span>
                            </div>
                        </TableCell>
                        <TableCell>
                            <Select>
                                <SelectTrigger className="w-[200px] bg-card">
                                    <SelectValue placeholder="" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="reason1">Customer Request</SelectItem>
                                    <SelectItem value="reason2">Technical Limitation</SelectItem>
                                </SelectContent>
                            </Select>
                        </TableCell>
                        <TableCell>
                            <Select>
                                <SelectTrigger className="w-[180px] bg-card">
                                <SelectValue placeholder="" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="action1">Re-test</SelectItem>
                                    <SelectItem value="action2">Proceed</SelectItem>
                                </SelectContent>
                            </Select>
                        </TableCell>
                    </TableRow>
                </TableBody>
            </table>
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
    </GroupBox>
  );
}
