"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

interface FinalTestProps {
  product: Product;
}

const InfoField = ({ label, value }: { label: string; value?: string | number }) => (
  <div className="space-y-1">
    <Label>{label}</Label>
    <Input disabled value={value || 'N/A'} />
  </div>
);


export function FinalTest({ product }: FinalTestProps) {
  const test = product.finalTest[0];
  if (!test) return null;
  
  return (
    <GroupBox title="Final Test">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoField label="Task" value={test.task} />
        <InfoField label="Task Result" value={test.taskResult} />
        <InfoField label="Task Result Description" value={test.taskResultDescription} />
        <InfoField label="Upload Date" value={test.uploadDate} />
        <InfoField label="System Check" value={test.systemCheck} />
        <InfoField label="Bypass Reason" value={test.bypassReason} />
        <InfoField label="Action" value={test.action} />
      </div>
    </GroupBox>
  );
}
