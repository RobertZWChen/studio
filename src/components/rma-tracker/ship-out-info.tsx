"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ShipOutInfoProps {
  shippingInfo: ShippingInfo;
}

const InfoField = ({ label, value }: { label: string; value?: string }) => (
  <div className="space-y-1">
    <Label>{label}</Label>
    <Input readOnly value={value || ''} className="text-left bg-card h-10 border-muted" />
  </div>
);

export function ShipOutInfo({ shippingInfo }: ShipOutInfoProps) {
  return (
    <GroupBox title="Ship Out Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoField label="Shipout Method" value={shippingInfo.shipoutMethod} />
        <InfoField label="Shipout Forwarder" value={shippingInfo.shipoutForwarder} />
        <InfoField label="Shipout Tracking No" value={shippingInfo.shipoutTrackingNo} />
        <InfoField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <InfoField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        <InfoField label="City (Lean)" value={shippingInfo.city} />
        <InfoField label="State (Lean)" value={shippingInfo.state} />
        <InfoField label="Country (Region)(Lean)" value={shippingInfo.country} />
        <InfoField label="Zip (Lean)" value={shippingInfo.zip} />
        <InfoField label="Address (Lean)" value={shippingInfo.address} />
        <InfoField label="Full Addr" value={shippingInfo.fullAddr} />
        <InfoField label="On site distance" value={shippingInfo.onSiteDistance} />
      </div>
    </GroupBox>
  );
}
