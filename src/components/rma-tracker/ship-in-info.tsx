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
    <Input disabled value={value || ''} />
  </div>
);

export function ShipInInfo({ shippingInfo }: ShipInInfoProps) {
  return (
    <GroupBox title="Ship In Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Row 1 */}
        <InfoField label="First Name" value={shippingInfo.firstName} />
        <InfoField label="Shipping Type Desc" value={shippingInfo.shippingTypeDesc} />
        
        {/* Row 2 */}
        <InfoField label="Incoming Forwarder" value={shippingInfo.forwarder} />
        <InfoField label="Tracking No" value={shippingInfo.trackingNo} />
        
        {/* Row 3 */}
        <InfoField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <InfoField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        
        {/* Row 4 */}
        <InfoField label="City" value={shippingInfo.city} />
        <InfoField label="State" value={shippingInfo.state} />
        
        {/* Row 5 */}
        <InfoField label="Country (Region)" value={shippingInfo.country} />
        <InfoField label="ZIP" value={shippingInfo.zip} />
        
        {/* Row 6 */}
        <InfoField label="Address" value={shippingInfo.address} />
        <InfoField label="Full Addr" value={shippingInfo.fullAddr} />
        
        {/* Row 7 */}
        <InfoField label="On site distance" value={shippingInfo.onSiteDistance} />
      </div>
    </GroupBox>
  );
}
