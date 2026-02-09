"use client";

import { useState } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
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

interface RmaStatusTabProps {
    data: RmaData;
    onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
    textModalContent: (content: string) => React.ReactNode;
}

const Timeline = ({ children }: { children: React.ReactNode }) => (
    <div className="relative pl-8">
        <div className="absolute left-[7px] top-4 bottom-4 w-0.5 bg-primary" />
        <div className="flex flex-col gap-4">{children}</div>
    </div>
);

const TimelineNode = ({ children }: { children: React.ReactNode }) => (
    <div className="relative">
        <div className="absolute left-0 top-4 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
        {children}
    </div>
);

export function RmaStatusTab({ data, onOpenModal, textModalContent }: RmaStatusTabProps) {
    const [selectedProduct, setSelectedProduct] = useState<Product>(data.products[0]);
    
    const handleSelectProduct = (product: Product) => {
        setSelectedProduct(product);
    };

    return (
        <div className="flex h-full">
            <aside className="w-[260px] shrink-0 border-r-2 border-black">
                <SerialNumberList
                    products={data.products}
                    onSelectProduct={handleSelectProduct}
                    selectedProductId={selectedProduct.id.toString()}
                />
            </aside>
            <main className="flex-1 overflow-y-auto p-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                    <RmaInfoGroup rmaInfo={data.rmaInfo} onOpenModal={onOpenModal} />
                    <CustomerInfoGroup customerInfo={data.customerInfo} />
                </div>
                
                <div className="mt-6">
                    <Timeline>
                        <TimelineNode>
                            <EtaBlock product={selectedProduct} />
                        </TimelineNode>
                        <TimelineNode>
                            <RepairInfoSection product={selectedProduct} onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} />
                        </TimelineNode>
                        <TimelineNode>
                            <ClaimCodeList product={selectedProduct} />
                        </TimelineNode>
                         <TimelineNode>
                            <ShipInInfo shippingInfo={selectedProduct.shipInInfo} />
                        </TimelineNode>
                        <TimelineNode>
                            <RepairQuotation product={selectedProduct} />
                        </TimelineNode>
                        <TimelineNode>
                            <KboTable product={selectedProduct} />
                        </TimelineNode>
                        <TimelineNode>
                            <RepairDetailTable product={selectedProduct} />
                        </TimelineNode>
                        <TimelineNode>
                            <FinalTest product={selectedProduct} />
                        </TimelineNode>
                        <TimelineNode>
                            <ShipOutInfo shippingInfo={selectedProduct.shipOutInfo} />
                        </TimelineNode>
                        <TimelineNode>
                            <CaseClosed />
                        </TimelineNode>
                    </Timeline>
                </div>
            </main>
        </div>
    );
}
