"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export function RepairReportLink() {
  return (
    <div className="pt-4 flex justify-center">
      <Button asChild variant="link" className="text-primary text-base font-bold">
        <Link href="/repair-report-placeholder" target="_blank" rel="noopener noreferrer">
          Repair Report
          <ExternalLink className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
