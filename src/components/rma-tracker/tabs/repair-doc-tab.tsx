"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { GroupBox } from "../group-box";

export function RepairDocTab() {
  return (
    <GroupBox title="Repair Report">
        <div className="p-6 text-center">
            <Button asChild variant="link" className="text-primary text-lg font-bold">
                <Link href="/repair-report-placeholder" target="_blank" rel="noopener noreferrer">
                View Report
                <ExternalLink className="ml-2 h-5 w-5" />
                </Link>
            </Button>
            <p className="text-muted-foreground mt-2">Click the link above to open the PDF Repair Report in a new tab.</p>
        </div>
    </GroupBox>
  );
}
