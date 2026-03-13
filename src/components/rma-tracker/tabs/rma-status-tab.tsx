"use client";

import { useState } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
import { ChevronUp, ChevronDown } from "lucide-react";
import { RmaInfoGroup } from "@/components/rma-tracker/rma-info-group";
import { CustomerInfoGroup } from "@/components/rma-tracker/customer-info-group";
import { RepairInfoSection } from "@/components/rma-tracker/repair-details";
import { ShipInInfo } from "../ship-in-info";
import { ShipOutInfo } from "../ship-out-info";
import { KboTable } from "../kbo-table";
import { ClaimCodeList } from "../claim-code-list";
import { RepairQuotation } from "../repair-quotation";
import { RepairDetailTable } from "../repair-detail-table";
import { FinalTest } from "../final-test";
import { EtaBlock } from "../eta-block";
import { LatestItemStatus } from "../latest-item-status";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { TimelineNav } from "../timeline-nav";
import { QuotationInvoiceModal } from "../quotation-invoice-modal";
import { Separator } from "@/components/ui/separator";

interface RmaStatusTabProps {
    data: RmaData;
    selectedProduct: Product;
    onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
    textModalContent: (content: string) => React.ReactNode;
}

export function RmaStatusTab({ data, selectedProduct, onOpenModal, textModalContent }: RmaStatusTabProps) {
    const [isInfoSectionOpen, setIsInfoSectionOpen] = useState(true);

    const handleOpenQuotation = () => {
        onOpenModal(
            `Quotation Invoice: ${selectedProduct.quotation.quotationInvoice}`,
            <QuotationInvoiceModal quotation={selectedProduct.quotation} />,
            "sm:max-w-5xl"
        );
    };

    return (
        <main className="h-full overflow-y-auto scroll-smooth">
            <div className="sticky top-0 z-30 bg-background border-b-2 border-black px-4 py-2 shadow-md">
                <TimelineNav />
            </div>

            <div className="p-4 space-y-4">
                <Collapsible 
                    id="section-rma-info"
                    open={isInfoSectionOpen} 
                    onOpenChange={setIsInfoSectionOpen} 
                    className="border-heavy rounded-lg bg-card shadow scroll-mt-32"
                >
                    <CollapsibleTrigger 
                        className="flex w-full items-center justify-between bg-muted rounded-t-md border-b-2 border-black p-2 cursor-pointer" 
                    >
                        <h3 className="text-lg font-bold text-black pl-2">RMA Info</h3>
                        <div className="flex items-center text-black">
                            {isInfoSectionOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                        </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                            <RmaInfoGroup 
                              rmaInfo={data.rmaInfo} 
                              selectedProduct={selectedProduct}
                              onOpenModal={onOpenModal} 
                            />
                            <CustomerInfoGroup customerInfo={data.customerInfo} />
                        </div>
                    </CollapsibleContent>
                </Collapsible>
                
                <div className="pt-2 pb-4">
                    <EtaBlock 
                        product={selectedProduct} 
                        rmaNo={data.rmaInfo.rmaNo}
                        onOpenModal={(title, content) => onOpenModal(title, textModalContent(content), "sm:max-w-[960px]")}
                    />
                    
                    <div className="py-6 px-8">
                        <Separator className="bg-black/10" />
                    </div>

                    <LatestItemStatus 
                        itemStatusData={selectedProduct.itemStatusData}
                        onOpenModal={(title, content) => onOpenModal(title, textModalContent(content as string))}
                    />
                </div>

                <div id="section-repair-info" className="scroll-mt-32">
                    <RepairInfoSection 
                        product={selectedProduct} 
                        onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} 
                    />
                </div>
                
                <div id="section-claim-code" className="scroll-mt-32">
                    <ClaimCodeList 
                        product={selectedProduct} 
                        onOpenModal={onOpenModal}
                        textModalContent={textModalContent}
                    />
                </div>

                <div id="section-ship-in" className="scroll-mt-32">
                    <ShipInInfo shippingInfo={selectedProduct.shipInInfo} />
                </div>

                <div id="section-quotation" className="scroll-mt-32">
                    <RepairQuotation product={selectedProduct} onOpenDetails={handleOpenQuotation} />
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
        </main>
    );
}
