"use client";

import { useState } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
import { rmaData } from "@/lib/rma-data";
import { HeaderTabs } from "@/components/rma-tracker/header-tabs";
import { RmaInfoGroup } from "@/components/rma-tracker/rma-info-group";
import { CustomerInfoGroup } from "@/components/rma-tracker/customer-info-group";
import { SerialNumberList } from "@/components/rma-tracker/serial-number-list";
import { RepairDetails } from "@/components/rma-tracker/repair-details";
import { DetailsModal } from "@/components/rma-tracker/details-modal";
import { CollapsibleGroup } from "@/components/rma-tracker/collapsible-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export default function RmaTrackerPage() {
  const [data] = useState<RmaData>(rmaData);
  const [selectedProduct, setSelectedProduct] = useState<Product>(data.products[0]);
  const [isSnListCollapsed, setIsSnListCollapsed] = useState(false);
  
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

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <main className="p-4 lg:p-6">
        <div className="flex flex-col gap-4">
          <HeaderTabs />

          <CollapsibleGroup title="RMA & Customer Info">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
              <RmaInfoGroup rmaInfo={data.rmaInfo} onOpenModal={handleOpenModal} />
              <CustomerInfoGroup customerInfo={data.customerInfo} onOpenModal={(title, content) => handleOpenModal(title, textModalContent(content))} />
            </div>
          </CollapsibleGroup>

          <div className={cn(
            "grid grid-cols-1 lg:grid-cols-[minmax(0,_1fr)_minmax(0,_2.5fr)] gap-4",
            isSnListCollapsed && "lg:grid-cols-[auto_1fr]"
          )}>
            <SerialNumberList 
              products={data.products}
              onSelectProduct={handleSelectProduct}
              selectedProductId={selectedProduct.productSN}
              isCollapsed={isSnListCollapsed}
              onToggleCollapse={() => setIsSnListCollapsed(!isSnListCollapsed)}
            />
            <RepairDetails product={selectedProduct} onOpenModal={(title, content) => handleOpenModal(title, textModalContent(content))} />
          </div>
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
