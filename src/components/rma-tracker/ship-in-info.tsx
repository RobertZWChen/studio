"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ShipInInfoProps {
  shippingInfo: ShippingInfo;
}

const ReadOnlyField = ({ label, value }: { label: string; value?: string }) => (
  <div className="space-y-1">
    <Label>{label}</Label>
    <Input 
      readOnly 
      value={value || ''} 
      className="text-left bg-card h-10 border-muted focus-visible:ring-0 focus-visible:ring-offset-0" 
    />
  </div>
);

export function ShipInInfo({ shippingInfo }: ShipInInfoProps) {
  return (
    <GroupBox title="Ship In Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Row 1 */}
        <ReadOnlyField label="First Name" value={shippingInfo.firstName} />
        <ReadOnlyField label="Shipping Type Desc" value={shippingInfo.shippingTypeDesc} />
        
        {/* Row 2 */}
        <ReadOnlyField label="Shipout Forwarder" value={shippingInfo.forwarder} />
        <ReadOnlyField label="Shipin Tracking No" value={shippingInfo.trackingNo} />
        
        {/* Row 3 */}
        <ReadOnlyField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <ReadOnlyField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        
        {/* Row 4 */}
        <ReadOnlyField label="City (Lean)" value={shippingInfo.city} />
        <ReadOnlyField label="State (Lean)" value={shippingInfo.state} />
        
        {/* Row 5 */}
        <ReadOnlyField label="Country (Region)(Lean)" value={shippingInfo.country} />
        <ReadOnlyField label="Zip (Lean)" value={shippingInfo.zip} />
        
        {/* Row 6 */}
        <ReadOnlyField label="Address (Lean)" value={shippingInfo.address} />
        <ReadOnlyField label="Full Addr" value={shippingInfo.fullAddr} />
        
        {/* Row 7 */}
        <ReadOnlyField label="On site distance" value={shippingInfo.onSiteDistance} />
      </div>
    </GroupBox>
  );
}
