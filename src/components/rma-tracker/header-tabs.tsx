"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function HeaderTabs() {
  const tabs = ["RMA Status", "Transaction", "Repair Doc.", "Support Site", "Business Log"];

  return (
    <Tabs defaultValue="RMA Status">
      <TabsList className="bg-transparent p-0 gap-1 h-auto">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab}
            value={tab}
            className="border-heavy rounded-t-md rounded-b-none px-6 py-2 bg-card font-bold text-lg text-foreground data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:border-b-accent"
          >
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
