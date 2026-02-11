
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
import { EtaBlock } from "../eta-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { TimelineNav } from "../timeline-nav";

interface RmaStatusTabProps {
    data: RmaData;
    selectedProduct: Product;
    onSelectProduct: (product: Product) => void;
    onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
    textModalContent: (content: string) => React.ReactNode;
}

export function RmaStatusTab({ data, selectedProduct, onSelectProduct, onOpenModal, textModalContent }: RmaStatusTabProps) {
    const [isSerialPanelCollapsed, setIsSerialPanelCollapsed] = useState(false);
    const [isInfoSectionOpen, setIsInfoSectionOpen] = useState(true);
    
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
                        onSelectProduct={onSelectProduct}
                        selectedProductId={selectedProduct.id.toString()}
                    />
                 )}
            </aside>
            <CollapseHandle isCollapsed={isSerialPanelCollapsed} onClick={() => setIsSerialPanelCollapsed(!isSerialPanelCollapsed)} />
            
            <main className="flex-1 overflow-y-auto scroll-smooth">
                {/* Timeline Navigation - Fixed/Sticky at the absolute top of the scroll container */}
                <div className="sticky top-0 z-30 bg-background border-b-2 border-black px-4 py-2 shadow-md">
                    <TimelineNav />
                </div>

                <div className="p-4">
                    <Collapsible 
                        id="section-rma-info"
                        open={isInfoSectionOpen} 
                        onOpenChange={setIsInfoSectionOpen} 
                        className="border-heavy rounded-lg bg-card shadow mb-4 scroll-mt-32"
                    >
                        <CollapsibleTrigger 
                            className="flex w-full items-center justify-between bg-muted rounded-t-md border-b-2 border-black p-2 font-bold cursor-pointer" 
                            onClick={() => setIsInfoSectionOpen((prev) => !prev)}
                        >
                            <h3 className="text-lg pl-2">RMA Info</h3>
                            <div className="flex items-center">
                                {isInfoSectionOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </div>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                                <RmaInfoGroup rmaInfo={data.rmaInfo} onOpenModal={onOpenModal} />
                                <CustomerInfoGroup customerInfo={data.customerInfo} />
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                    
                    <EtaBlock product={selectedProduct} />

                    <div className="flex flex-col gap-4 mt-4">
                        <div id="section-repair-info" className="scroll-mt-32">
                            <RepairInfoSection 
                                product={selectedProduct} 
                                onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} 
                            />
                        </div>
                        <div id="section-claim-code" className="scroll-mt-32">
                            <ClaimCodeList product={selectedProduct} />
                        </div>
                        <div id="section-ship-in" className="scroll-mt-32">
                            <ShipInInfo shippingInfo={selectedProduct.shipInInfo} />
                        </div>
                        <div id="section-quotation" className="scroll-mt-32">
                            <RepairQuotation product={selectedProduct} onOpenModal={onOpenModal} />
                        </div>
                        <div id="section-kbo" className="scroll-mt-32">
                            <KboTable product={selectedProduct} />
                        </div>
                        <div id="section-repair-detail" className="scroll-mt-32">
                            <RepairDetailTable product={selectedProduct} />
                        </div>
                        <div id="section-final-test" className="scroll-mt-32">
                            <FinalTest product={selectedProduct} />
                        </div>
                        <div id="section-ship-out" className="scroll-mt-32">
                            <ShipOutInfo shippingInfo={selectedProduct.shipOutInfo} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
