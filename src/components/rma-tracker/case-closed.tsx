"use client";

import { GroupBox } from "@/components/rma-tracker/group-box";

export function CaseClosed() {
  return (
    <GroupBox title="Case Closed" contentClassName="text-center py-4">
      <p className="font-bold text-muted-foreground">Case Closed</p>
    </GroupBox>
  );
}
