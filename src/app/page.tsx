"use client";

import { useState, useMemo } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
import { rmaData } from "@/lib/rma-data";
import { HeaderTabs } from "@/components/rma-tracker/header-tabs";
import { RmaInfoGroup } from "@/components/rma-tracker/rma-info-group";
import { CustomerInfoGroup } from "@/components/rma-tracker/customer-info-group";
import { SerialNumberList } from "@/components/rma-tracker/serial-number-list";
import { RepairDetails } from "@/components/rma-tracker/repair-details";
import { DetailsModal } from "@/components/rma-tracker/details-modal";

export default function RmaTrackerPage() {
  const [data] = useState<RmaData>(rmaData);
  const [selectedProduct, setSelectedProduct] = useState<Product>(data.products[0]);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    content: string;
  }>({ isOpen: false, title: "", content: "" });

  const handleOpenModal = (title: string, content: string) => {
    setModalState({ isOpen: true, title, content });
  };
  
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <main className="p-4 lg:p-6">
        <div className="flex flex-col gap-4">
          <HeaderTabs />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <RmaInfoGroup rmaInfo={data.rmaInfo} onOpenModal={handleOpenModal} />
            <CustomerInfoGroup customerInfo={data.customerInfo} onOpenModal={handleOpenModal} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,_1fr)_minmax(0,_2.5fr)] gap-4">
            <SerialNumberList 
              products={data.products}
              onSelectProduct={handleSelectProduct}
              selectedProductId={selectedProduct.productSN}
            />
            <RepairDetails product={selectedProduct} onOpenModal={handleOpenModal} />
          </div>
        </div>
      </main>
      <DetailsModal
        isOpen={modalState.isOpen}
        setIsOpen={(isOpen) => setModalState({ ...modalState, isOpen })}
        title={modalState.title}
      >
        <p className="text-sm text-foreground whitespace-pre-wrap">
          {modalState.content}
        </p>
      </DetailsModal>
    </div>
  );
}
