"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ShipOutInfoProps {
  shippingInfo: ShippingInfo;
}

const InfoField = ({ label, value, disabled = false }: { label: string; value?: string; disabled?: boolean }) => (
  <div className="space-y-1">
    <Label>{label}</Label>
    <Input defaultValue={value || ''} disabled={disabled} className="text-left bg-card h-10 border-muted" />
  </div>
);

export function ShipOutInfo({ shippingInfo }: ShipOutInfoProps) {
  return (
    <GroupBox title="Ship Out Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Row 1 */}
        <InfoField label="Shipout Method" value={shippingInfo.shipoutMethod} />
        <InfoField label="Shipout Forwarder" value={shippingInfo.shipoutForwarder} />
        
        {/* Row 2 */}
        <InfoField label="Shipout Tracking No" value={shippingInfo.shipoutTrackingNo} />
        <InfoField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        
        {/* Row 3 */}
        <InfoField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        <InfoField label="City (Lean)" value={shippingInfo.city} />
        
        {/* Row 4 */}
        <InfoField label="State (Lean)" value={shippingInfo.state} />
        <InfoField label="Country (Region)(Lean)" value={shippingInfo.country} />
        
        {/* Row 5 */}
        <InfoField label="Zip (Lean)" value={shippingInfo.zip} />
        <InfoField label="Address (Lean)" value={shippingInfo.address} />
        
        {/* Row 6 */}
        <InfoField label="Full Addr" value={shippingInfo.fullAddr} disabled={true} />
        <InfoField label="On site distance" value={shippingInfo.onSiteDistance} disabled={true} />
      </div>
    </GroupBox>
  );
}
