"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface HeaderTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

export function HeaderTabs({ activeTab, onTabChange }: HeaderTabsProps) {
  const tabs = ["RMA Status", "Transaction", "Repair Doc.", "Support Site", "Business Log"];

  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="shrink-0 w-full">
      <TabsList className="bg-card p-0 gap-0 h-auto rounded-none border-b-2 border-black w-full">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab}
            value={tab}
            className="flex-1 border-r-2 border-black last:border-r-0 rounded-none px-6 py-2 bg-card font-bold text-lg text-foreground data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
          >
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
