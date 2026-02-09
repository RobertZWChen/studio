"use client";

import { useState } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from "lucide-react";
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface RmaStatusTabProps {
    data: RmaData;
    onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
    textModalContent: (content: string) => React.ReactNode;
}

export function RmaStatusTab({ data, onOpenModal, textModalContent }: RmaStatusTabProps) {
    const [selectedProduct, setSelectedProduct] = useState<Product>(data.products[0]);
    const [isSerialPanelCollapsed, setIsSerialPanelCollapsed] = useState(false);
    const [isInfoSectionOpen, setIsInfoSectionOpen] = useState(true);
    
    const handleSelectProduct = (product: Product) => {
        setSelectedProduct(product);
    };

    const CollapseHandle = ({ isCollapsed, onClick }: { isCollapsed: boolean, onClick: () => void}) => (
        <div 
            onClick={onClick} 
            className="shrink-0 h-full w-4 flex items-center justify-center bg-muted hover:bg-accent cursor-pointer transition-colors group border-r-2 border-black"
        >
            { isCollapsed ? 
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-accent-foreground" /> : 
                <ChevronLeft className="h-5 w-5 text-muted-foreground group-hover:text-accent-foreground" /> 
            }
        </div>
    );

    return (
        <div className="flex h-full">
            <aside className={cn(
                "bg-card transition-all duration-300 h-full flex flex-col", 
                isSerialPanelCollapsed ? "w-0" : "w-[280px]"
            )}>
                 {!isSerialPanelCollapsed && (
                    <SerialNumberList
                        products={data.products}
                        onSelectProduct={handleSelectProduct}
                        selectedProductId={selectedProduct.id.toString()}
                    />
                 )}
            </aside>
            <CollapseHandle isCollapsed={isSerialPanelCollapsed} onClick={() => setIsSerialPanelCollapsed(!isSerialPanelCollapsed)} />
            
            <main className="flex-1 overflow-y-auto p-4">
                <Collapsible open={isInfoSectionOpen} onOpenChange={setIsInfoSectionOpen} className="border-heavy rounded-lg bg-card shadow mb-4">
                    <div className="flex items-center justify-between bg-muted rounded-t-md border-b-2 border-black p-2 font-bold">
                        <h3 className="text-lg pl-2">RMA & Customer Info</h3>
                        <CollapsibleTrigger asChild>
                            <button className="p-1">
                                {isInfoSectionOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                                <span className="sr-only">Toggle Info</span>
                            </button>
                        </CollapsibleTrigger>
                    </div>
                    <CollapsibleContent>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                            <RmaInfoGroup rmaInfo={data.rmaInfo} onOpenModal={onOpenModal} />
                            <CustomerInfoGroup customerInfo={data.customerInfo} />
                        </div>
                    </CollapsibleContent>
                </Collapsible>
                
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
