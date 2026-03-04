
"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ShipOutInfoProps {
  shippingInfo: ShippingInfo;
}

const ReadOnlyField = ({ label, value }: { label: string; value?: string }) => (
  <div className="space-y-1">
    <Label className="font-bold text-black">{label}</Label>
    <Input 
      readOnly 
      disabled
      value={value || ''} 
      className="text-left h-10 border-muted focus-visible:ring-0 focus-visible:ring-offset-0 text-black" 
    />
  </div>
);

export function ShipOutInfo({ shippingInfo }: ShipOutInfoProps) {
  return (
    <GroupBox title="Ship Out Info" collapsible={true} className="text-black">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
        <ReadOnlyField label="First Name" value={shippingInfo.firstName} />
        <ReadOnlyField label="Shipping Type Desc" value={shippingInfo.shippingTypeDesc} />
        <ReadOnlyField label="Shipout Forwarder" value={shippingInfo.shipoutForwarder} />
        <ReadOnlyField label="Shipout Tracking No" value={shippingInfo.shipoutTrackingNo} />
        <ReadOnlyField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <ReadOnlyField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        <ReadOnlyField label="City (Lean)" value={shippingInfo.city} />
        <ReadOnlyField label="State (Lean)" value={shippingInfo.state} />
        <ReadOnlyField label="Country (Region)(Lean)" value={shippingInfo.country} />
        <ReadOnlyField label="Zip (Lean)" value={shippingInfo.zip} />
        <ReadOnlyField label="Address (Lean)" value={shippingInfo.address} />
        <ReadOnlyField label="Full Addr" value={shippingInfo.fullAddr} />
      </div>
    </GroupBox>
  );
}
