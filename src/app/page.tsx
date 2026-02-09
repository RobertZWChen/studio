"use client";

import { useState } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
import { rmaData } from "@/lib/rma-data";
import { HeaderTabs } from "@/components/rma-tracker/header-tabs";
import { DetailsModal } from "@/components/rma-tracker/details-modal";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RmaStatusTab } from "@/components/rma-tracker/tabs/rma-status-tab";
import { TransactionTab } from "@/components/rma-tracker/tabs/transaction-tab";
import { RepairDocTab } from "@/components/rma-tracker/tabs/repair-doc-tab";
import { SupportSiteTab } from "@/components/rma-tracker/tabs/support-site-tab";
import { BusinessLogTab } from "@/components/rma-tracker/tabs/business-log-tab";

export default function RmaTrackerPage() {
  const [data] = useState<RmaData>(rmaData);
  const [activeTab, setActiveTab] = useState("RMA Status");
  const [selectedProduct, setSelectedProduct] = useState<Product>(data.products[0]);
  
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    content: React.ReactNode;
    className?: string;
  }>({ isOpen: false, title: "", content: null });

  const handleOpenModal = (title: string, content: React.ReactNode, className?: string) => {
    setModalState({ isOpen: true, title, content, className });
  };
  
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };
  
  const textModalContent = (content: string) => (
    <ScrollArea className="max-h-[60vh] pr-4">
        <p className="text-sm text-foreground whitespace-pre-wrap">
          {content}
        </p>
    </ScrollArea>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "RMA Status":
        return (
          <RmaStatusTab
            data={data}
            selectedProduct={selectedProduct}
            onSelectProduct={handleSelectProduct}
            onOpenModal={handleOpenModal}
            textModalContent={textModalContent}
          />
        );
      case "Transaction":
        return <TransactionTab />;
      case "Repair Doc.":
        return <RepairDocTab />;
      case "Support Site":
        return <SupportSiteTab />;
      case "Business Log":
        return <BusinessLogTab />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <main className="p-4 lg:p-6">
        <div className="flex flex-col gap-4">
          <HeaderTabs activeTab={activeTab} onTabChange={setActiveTab} />
          <div className="mt-[-2px]">{renderTabContent()}</div>
        </div>
      </main>
      <DetailsModal
        isOpen={modalState.isOpen}
        setIsOpen={(isOpen) => setModalState({ ...modalState, isOpen })}
        title={modalState.title}
        className={modalState.className}
      >
        {modalState.content}
      </DetailsModal>
    </div>
  );
}
