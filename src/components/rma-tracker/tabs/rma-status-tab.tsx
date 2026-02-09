"use client";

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
import { ScrollArea } from "@/components/ui/scroll-area";
import { GroupBox } from "../group-box";

interface RmaStatusTabProps {
    data: RmaData;
    selectedProduct: Product;
    onSelectProduct: (product: Product) => void;
    onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
    textModalContent: (content: string) => React.ReactNode;
}

const Timeline = ({ children }: { children: React.ReactNode }) => (
  <div className="relative pl-8">
    <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-border -z-1" />
    <div className="flex flex-col gap-4">{children}</div>
  </div>
);

const TimelineNode = ({ title, children, isLast = false }: { title?: string, children: React.ReactNode, isLast?: boolean }) => (
  <div className="relative">
    <div className="absolute left-[-22px] top-4 h-3 w-3 rounded-full bg-primary" />
    {title ? (
      <GroupBox title={title} contentClassName="p-4">
        {children}
      </GroupBox>
    ) : (
      children
    )}
  </div>
);

export function RmaStatusTab({ data, selectedProduct, onSelectProduct, onOpenModal, textModalContent }: RmaStatusTabProps) {
    return (
        <div className="border-heavy rounded-lg rounded-tl-none bg-card p-4 flex flex-col gap-4">
            {/* Top Fixed Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <RmaInfoGroup rmaInfo={data.rmaInfo} onOpenModal={onOpenModal} />
                <CustomerInfoGroup customerInfo={data.customerInfo} onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} />
            </div>

            {/* Scrollable Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(300px,_1fr)_minmax(0,_2.5fr)] gap-4 items-start">
                <SerialNumberList
                    products={data.products}
                    onSelectProduct={onSelectProduct}
                    selectedProductId={selectedProduct.id.toString()}
                />
                
                <ScrollArea className="h-[75vh] pr-3">
                    <div className="flex flex-col gap-4">
                        <EtaBlock product={selectedProduct} />
                        <Timeline>
                            <TimelineNode title="Repair Info">
                                <RepairInfoSection product={selectedProduct} onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} />
                            </TimelineNode>
                            <TimelineNode title="Claim Code List">
                                <ClaimCodeList product={selectedProduct} />
                            </TimelineNode>
                            <TimelineNode title="Ship In Info">
                                <ShipInInfo shippingInfo={selectedProduct.shipInInfo} />
                            </TimelineNode>
                            <TimelineNode title="Repair Quotation">
                                <RepairQuotation product={selectedProduct} />
                            </TimelineNode>
                            <TimelineNode title="KBO">
                                <KboTable product={selectedProduct} />
                            </TimelineNode>
                            <TimelineNode title="Repair Detail">
                                <RepairDetailTable product={selectedProduct} />
                            </TimelineNode>
                            <TimelineNode title="Final Test">
                                <FinalTest product={selectedProduct} />
                            </TimelineNode>
                             <TimelineNode title="Ship Out Info">
                                <ShipOutInfo shippingInfo={selectedProduct.shipOutInfo} />
                            </TimelineNode>
                            <TimelineNode isLast>
                                <CaseClosed />
                            </TimelineNode>
                        </Timeline>
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
}
