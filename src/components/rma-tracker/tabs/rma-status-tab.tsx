"use client";

import { useState } from "react";
import type { RmaData, Product } from "@/lib/rma-data";
import { RmaInfoGroup } from "@/components/rma-tracker/rma-info-group";
import { CustomerInfoGroup } from "@/components/rma-tracker/customer-info-group";
import { SerialNumberList } from "@/components/rma-tracker/serial-number-list";
import { RepairDetails } from "@/components/rma-tracker/repair-details";
import { CollapsibleGroup } from "@/components/rma-tracker/collapsible-group";
import { cn } from "@/lib/utils";
import { ShipInInfo } from "../ship-in-info";
import { ShipOutInfo } from "../ship-out-info";
import { RepairReportLink } from "../repair-report-link";
import { KboTable } from "../kbo-table";
import { ClaimCodeList } from "../claim-code-list";
import { RepairQuotation } from "../repair-quotation";
import { RepairDetailTable } from "../repair-detail-table";
import { FinalTest } from "../final-test";
import { CaseClosed } from "../case-closed";

interface RmaStatusTabProps {
    data: RmaData;
    selectedProduct: Product;
    onSelectProduct: (product: Product) => void;
    onOpenModal: (title: string, content: React.ReactNode, className?: string) => void;
    textModalContent: (content: string) => React.ReactNode;
}

export function RmaStatusTab({ data, selectedProduct, onSelectProduct, onOpenModal, textModalContent }: RmaStatusTabProps) {
    const [isSnListCollapsed, setIsSnListCollapsed] = useState(false);

    return (
        <div className="flex flex-col gap-4">
            <CollapsibleGroup title="RMA & Customer Info">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                    <RmaInfoGroup rmaInfo={data.rmaInfo} onOpenModal={onOpenModal} />
                    <CustomerInfoGroup customerInfo={data.customerInfo} onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} />
                </div>
            </CollapsibleGroup>

            <div className={cn(
                "grid grid-cols-1 lg:grid-cols-[minmax(0,_1fr)_minmax(0,_2.5fr)] gap-4 items-start",
                isSnListCollapsed && "lg:grid-cols-[auto_1fr]"
            )}>
                <SerialNumberList
                    products={data.products}
                    onSelectProduct={onSelectProduct}
                    selectedProductId={selectedProduct.productSN}
                    isCollapsed={isSnListCollapsed}
                    onToggleCollapse={() => setIsSnListCollapsed(!isSnListCollapsed)}
                />
                <div className="flex flex-col gap-4">
                    <RepairDetails product={selectedProduct} onOpenModal={(title, content) => onOpenModal(title, textModalContent(content))} />
                    <ClaimCodeList product={selectedProduct} />
                    <ShipInInfo shippingInfo={selectedProduct.shipInInfo} />
                    <RepairQuotation product={selectedProduct} />
                    <KboTable product={selectedProduct} />
                    <RepairDetailTable product={selectedProduct} />
                    <FinalTest product={selectedProduct} />
                    <ShipOutInfo shippingInfo={selectedProduct.shipOutInfo} />
                    <CaseClosed product={selectedProduct} />
                    <RepairReportLink />
                </div>
            </div>
        </div>
    );
}
