"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ShipOutInfoProps {
  shippingInfo: ShippingInfo;
}

const EditableField = ({ label, value, disabled = false }: { label: string; value?: string; disabled?: boolean }) => (
  <div className="space-y-1">
    <Label>{label}</Label>
    <Input readOnly defaultValue={value || ''} disabled={disabled} className="text-left bg-card h-10 border-muted" />
  </div>
);

export function ShipOutInfo({ shippingInfo }: ShipOutInfoProps) {
  return (
    <GroupBox title="Ship Out Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Row 1 */}
        <EditableField label="First Name" value={shippingInfo.firstName} />
        <EditableField label="Shipping Type Desc" value={shippingInfo.shippingTypeDesc} />
        
        {/* Row 2 */}
        <EditableField label="Shipout Forwarder" value={shippingInfo.shipoutForwarder} />
        <EditableField label="Shipout Tracking No" value={shippingInfo.shipoutTrackingNo} />
        
        {/* Row 3 */}
        <EditableField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <EditableField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        
        {/* Row 4 */}
        <EditableField label="City (Lean)" value={shippingInfo.city} />
        <EditableField label="State (Lean)" value={shippingInfo.state} />
        
        {/* Row 5 */}
        <EditableField label="Country (Region)(Lean)" value={shippingInfo.country} />
        <EditableField label="Zip (Lean)" value={shippingInfo.zip} />
        
        {/* Row 6 */}
        <EditableField label="Address (Lean)" value={shippingInfo.address} />
        <EditableField label="Full Addr" value={shippingInfo.fullAddr} disabled={true} />
        
        {/* Row 7 */}
        <EditableField label="On site distance" value={shippingInfo.onSiteDistance} />
      </div>
    </GroupBox>
  );
}
