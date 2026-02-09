"use client";

import type { Product } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface CaseClosedProps {
  product: Product;
}

export function CaseClosed({ product }: CaseClosedProps) {
  return (
    <GroupBox title="Case Closed">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label>Reason</Label>
          <Input disabled value={product.caseClosed.reason} />
        </div>
        <div className="space-y-1">
          <Label>Closed By</Label>
          <Input disabled value={product.caseClosed.closedBy} />
        </div>
        <div className="space-y-1">
          <Label>Date</Label>
          <Input disabled value={product.caseClosed.date} />
        </div>
        <div className="space-y-1 md:col-span-2">
          <Label>Notes</Label>
          <Input disabled value={product.caseClosed.notes} />
        </div>
      </div>
    </GroupBox>
  );
}
