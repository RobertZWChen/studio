
"use client";

import { useState } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
import { ChevronUp, ChevronDown, ExternalLink } from "lucide-react";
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { TimelineNav } from "../timeline-nav";
import { GroupBox } from "../group-box";
import { Button } from "@/components/ui/button";
import { QuotationInvoiceModal } from "../quotation-invoice-modal";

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
                            <RmaInfoGroup 
                              rmaInfo={data.rmaInfo} 
                              selectedProduct={selectedProduct}
                              onOpenModal={onOpenModal} 
                            />
                            <div className="w-[5cm]">
                                <CustomerInfoGroup customerInfo={data.customerInfo} />
                            </div>
                        </div>
                    </CollapsibleContent>
                </Collapsible>
                
                <EtaBlock 
                    product={selectedProduct} 
                    rmaNo={data.rmaInfo.rmaNo}
                    onOpenModal={(title, content) => onOpenModal(title, textModalContent(content), "sm:max-w-[960px]")}
                />

                <div id="section-repair-info" className="scroll-mt-32 w-[5cm]">
                    <RepairInfoSection 
                        product={selectedProduct} 
                        onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} 
                    />
                </div>
                
                <div id="section-claim-code" className="scroll-mt-32 w-[5cm]">
                    <ClaimCodeList 
                        product={selectedProduct} 
                        onOpenModal={onOpenModal}
                        textModalContent={textModalContent}
                    />
                </div>

                <div id="section-ship-in" className="scroll-mt-32 w-[5cm]">
                    <ShipInInfo shippingInfo={selectedProduct.shipInInfo} />
                </div>

                <div id="section-quotation" className="scroll-mt-32 flex justify-between items-start">
                    <div className="w-[5cm]">
                        <RepairQuotation product={selectedProduct} />
                    </div>
                    <div className="w-[3cm] flex justify-end">
                        <GroupBox title="Actions" className="w-full">
                            <Button
                                variant="link"
                                className="w-full text-primary font-bold flex items-center justify-center p-0 h-auto"
                                onClick={handleOpenQuotation}
                            >
                                <ExternalLink className="h-4 w-4 mr-1" />
                                Open
                            </Button>
                        </GroupBox>
                    </div>
                </div>

                <div id="section-kbo" className="scroll-mt-32 w-[5cm]">
                    <KboTable product={selectedProduct} />
                </div>

                <div id="section-repair-detail" className="scroll-mt-32 w-[5cm]">
                    <RepairDetailTable product={selectedProduct} />
                </div>

                <div id="section-final-test" className="scroll-mt-32 w-[5cm]">
                    <FinalTest product={selectedProduct} />
                </div>

                <div id="section-ship-out" className="scroll-mt-32 w-[5cm]">
                    <ShipOutInfo shippingInfo={selectedProduct.shipOutInfo} />
                </div>
            </div>
        </main>
    );
}
