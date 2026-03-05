"use client";

import { useState } from "react";
import { RmaStatusTab } from "@/components/rma-tracker/tabs/rma-status-tab";
import { TransactionTab } from "@/components/rma-tracker/tabs/transaction-tab";
import { RepairDocTab } from "@/components/rma-tracker/tabs/repair-doc-tab";
import { SupportSiteTab } from "@/components/rma-tracker/tabs/support-site-tab";
import { BusinessLogTab } from "@/components/rma-tracker/tabs/business-log-tab";
import { HeaderTabs } from "@/components/rma-tracker/header-tabs";
import { DetailsModal } from "@/components/rma-tracker/details-modal";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SerialNumberList } from "@/components/rma-tracker/serial-number-list";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { RmaData, Product } from "@/lib/rma-data";
import { rmaData } from "@/lib/rma-data";

export default function RmaTrackerPage() {
  const [data] = useState<RmaData>(rmaData);
  const [activeTab, setActiveTab] = useState("RMA Status");
  const [selectedProduct, setSelectedProduct] = useState<Product>(data.products[0]);
  const [isSerialPanelCollapsed, setIsSerialPanelCollapsed] = useState(false);
  
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    content: React.ReactNode;
    className?: string;
  }>({ isOpen: false, title: "", content: null });

  const handleOpenModal = (title: string, content: React.ReactNode, className?: string) => {
    setModalState({ isOpen: true, title, content, className });
  };
  
  const textModalContent = (content: string) => (
    <ScrollArea className="max-h-[60vh] pr-4">
        <p className="text-sm text-foreground whitespace-pre-wrap">
          {content}
        </p>
    </ScrollArea>
  );

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "RMA Status":
        return (
          <RmaStatusTab
            data={data}
            selectedProduct={selectedProduct}
            onOpenModal={handleOpenModal}
            textModalContent={textModalContent}
          />
        );
      case "Transaction":
        return <TransactionTab rmaData={data} selectedProduct={selectedProduct} />;
      case "Repair Doc.":
        return <RepairDocTab selectedProduct={selectedProduct} />;
      case "Support Site":
        return (
          <SupportSiteTab 
            rmaData={data} 
            selectedProduct={selectedProduct} 
            onOpenModal={handleOpenModal}
            textModalContent={textModalContent}
          />
        );
      case "Business Log":
        return (
          <BusinessLogTab 
            selectedProduct={selectedProduct} 
            onOpenModal={handleOpenModal}
            textModalContent={textModalContent}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body">
      <HeaderTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 overflow-hidden flex min-w-0">
        {/* Persistent Side Panel */}
        <aside className={cn(
            "bg-card transition-all duration-300 h-full flex flex-col shrink-0", 
            isSerialPanelCollapsed ? "w-0 overflow-hidden" : "w-[280px]"
        )}>
            {!isSerialPanelCollapsed && (
                <SerialNumberList
                    products={data.products}
                    onSelectProduct={handleSelectProduct}
                    selectedProductId={selectedProduct.id.toString()}
                />
            )}
        </aside>
        
        {/* Collapse Handle */}
        <div 
            onClick={() => setIsSerialPanelCollapsed(!isSerialPanelCollapsed)} 
            className="shrink-0 h-full w-4 flex items-center justify-center bg-muted hover:bg-accent cursor-pointer transition-colors group border-r-2 border-black"
        >
            {isSerialPanelCollapsed ? 
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-accent-foreground" /> : 
                <ChevronLeft className="h-5 w-5 text-muted-foreground group-hover:text-accent-foreground" /> 
            }
        </div>

        <div className="flex-1 overflow-hidden min-w-0 flex flex-col">
          {renderTabContent()}
        </div>
      </div>
      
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
