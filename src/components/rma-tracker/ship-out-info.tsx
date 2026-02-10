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
    <Input disabled value={value || 'N/A'} />
  </div>
);

export function ShipOutInfo({ shippingInfo }: ShipOutInfoProps) {
  return (
    <GroupBox title="Ship Out Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoField label="Shipout Method" value={shippingInfo.shippingTypeDesc} />
        <InfoField label="Shipout Forwarder" value={shippingInfo.forwarder} />
        <InfoField label="Shipout Tracking No" value={shippingInfo.trackingNo} />
        <InfoField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <InfoField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        <InfoField label="City" value={shippingInfo.city} />
        <InfoField label="State" value={shippingInfo.state} />
        <InfoField label="Country (Region)" value={shippingInfo.country} />
        <InfoField label="ZIP" value={shippingInfo.zip} />
        <div className="md:col-span-2">
            <InfoField label="Address" value={shippingInfo.address} />
        </div>
      </div>
    </GroupBox>
  );
}
