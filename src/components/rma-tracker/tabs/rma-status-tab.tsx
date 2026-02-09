"use client";

import { useState } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { RmaInfoGroup } from "@/components/rma-tracker/rma-info-group";
import { CustomerInfoGroup } from "@/components/rma-tracker/customer-info-group";
import { SerialNumberList } from "@/components/rma-tracker/serial-number-list";
import { RepairInfoSection } from "@/components/rma-tracker/repair-details";
import { ShipInInfo } from "../ship-in-info";
import { ShipOutInfo } from "../ship-out-info";
import { KboTable } from "../kbo-table";
import { ClaimCodeList } from "../claim-code-list";
import { RepairQuotation } from "../repair-quotation";
import { RepairDetailTable } from "../repair-detail-table";
import { FinalTest } from "../final-test";
import { CaseClosed } from "../case-closed";
import { EtaBlock } from "../eta-block";
import { CollapsibleGroupBox } from "../collapsible-group-box";

interface RmaStatusTabProps {
    data: RmaData;
    onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
    textModalContent: (content: string) => React.ReactNode;
}

export function RmaStatusTab({ data, onOpenModal, textModalContent }: RmaStatusTabProps) {
    const [selectedProduct, setSelectedProduct] = useState<Product>(data.products[0]);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    
    const handleSelectProduct = (product: Product) => {
        setSelectedProduct(product);
    };

    return (
        <div className="flex h-full">
            <aside className={cn("transition-all duration-300", isSidebarCollapsed ? "w-0" : "w-[280px]")}>
                 {!isSidebarCollapsed && (
                    <SerialNumberList
                        products={data.products}
                        onSelectProduct={handleSelectProduct}
                        selectedProductId={selectedProduct.id.toString()}
                    />
                 )}
            </aside>
             <div className="shrink-0 border-l-2 border-black h-full">
                <Button variant="ghost" size="icon" onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className="h-full rounded-none">
                    {isSidebarCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
                </Button>
            </div>
            <main className="flex-1 overflow-y-auto p-4">
                <CollapsibleGroupBox>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                        <RmaInfoGroup rmaInfo={data.rmaInfo} onOpenModal={onOpenModal} />
                        <CustomerInfoGroup customerInfo={data.customerInfo} />
                    </div>
                </CollapsibleGroupBox>
                
                <EtaBlock product={selectedProduct} />

                <div className="flex flex-col gap-4 mt-4">
                    <RepairInfoSection product={selectedProduct} onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} />
                    <ClaimCodeList product={selectedProduct} />
                    <ShipInInfo shippingInfo={selectedProduct.shipInInfo} />
                    <RepairQuotation product={selectedProduct} />
                    <KboTable product={selectedProduct} />
                    <RepairDetailTable product={selectedProduct} />
                    <FinalTest product={selectedProduct} />
                    <ShipOutInfo shippingInfo={selectedProduct.shipOutInfo} />
                    <CaseClosed />
                </div>
            </main>
        </div>
    );
}
