"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface HeaderTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

export function HeaderTabs({ activeTab, onTabChange }: HeaderTabsProps) {
  const tabs = ["RMA Status", "Transaction", "Repair Doc.", "Support Site", "Business Log"];

  return (
    <Tabs value={activeTab} onValueChange={onTabChange}>
      <TabsList className="bg-transparent p-0 gap-1 h-auto">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab}
            value={tab}
            className="border-heavy rounded-t-lg rounded-b-none px-6 py-2 bg-card font-bold text-lg text-foreground data-[state=active]:bg-blue-300 data-[state=active]:text-primary-foreground data-[state=active]:border-b-transparent"
          >
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
