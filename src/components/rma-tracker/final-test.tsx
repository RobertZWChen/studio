"use client";

import type { Product } from "@/lib/rma-data";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { CheckCircle2 } from "lucide-react";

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
    <div className="space-y-4">
        <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <p className="font-bold">Status: {test.systemCheck}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoField label="Task" value={test.task} />
            <InfoField label="Task Result" value={test.taskResult} />
            <InfoField label="Task Result Description" value={test.taskResultDescription} />
            <InfoField label="Upload Date" value={test.uploadDate} />
            <InfoField label="Bypass Reason" value={test.bypassReason} />
            <InfoField label="Action" value={test.action} />
        </div>
    </div>
  );
}

interface FinalTestProps {
  product: Product;
}
