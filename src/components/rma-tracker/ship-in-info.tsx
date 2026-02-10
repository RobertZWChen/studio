"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ShipInInfoProps {
  shippingInfo: ShippingInfo;
}

const InfoField = ({ label, value }: { label: string; value?: string }) => (
  <div className="space-y-1">
    <Label>{label}</Label>
    <Input disabled value={value || 'N/A'} />
  </div>
);

export function ShipInInfo({ shippingInfo }: ShipInInfoProps) {
  return (
    <GroupBox title="Ship In Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoField label="Shipping Type Desc" value={shippingInfo.shippingTypeDesc} />
        <InfoField label="Incoming Forwarder" value={shippingInfo.forwarder} />
        <InfoField label="Shipping Tracking No" value={shippingInfo.trackingNo} />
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
