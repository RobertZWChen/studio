"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ShipInInfoProps {
  shippingInfo: ShippingInfo;
}

const EditableField = ({ label, value, disabled = false }: { label: string; value?: string; disabled?: boolean }) => (
  <div className="space-y-1">
    <Label>{label}</Label>
    <Input defaultValue={value || ''} disabled={disabled} />
  </div>
);

export function ShipInInfo({ shippingInfo }: ShipInInfoProps) {
  return (
    <GroupBox title="Ship In Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Row 1 */}
        <EditableField label="First Name" value={shippingInfo.firstName} />
        <EditableField label="Shipping Type Desc" value={shippingInfo.shippingTypeDesc} />
        
        {/* Row 2 */}
        <EditableField label="Incoming Forwarder" value={shippingInfo.forwarder} />
        <EditableField label="Tracking No" value={shippingInfo.trackingNo} />
        
        {/* Row 3 */}
        <EditableField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <EditableField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        
        {/* Row 4 */}
        <EditableField label="City" value={shippingInfo.city} />
        <EditableField label="State" value={shippingInfo.state} />
        
        {/* Row 5 */}
        <EditableField label="Country (Region)" value={shippingInfo.country} />
        <EditableField label="Zip" value={shippingInfo.zip} />
        
        {/* Row 6: Gray/Disabled fields */}
        <EditableField label="Address (Lean)" value={shippingInfo.address} disabled={true} />
        <EditableField label="Full Addr" value={shippingInfo.fullAddr} disabled={true} />
        
        {/* Row 7: Dropdown for On site distance */}
        <div className="space-y-1">
          <Label>On site distance</Label>
          <Select defaultValue={shippingInfo.onSiteDistance || ""}>
            <SelectTrigger className="bg-card">
              <SelectValue placeholder=" " />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none"> </SelectItem>
              <SelectItem value="Zone 1">Zone 1</SelectItem>
              <SelectItem value="Zone 2">Zone 2</SelectItem>
              <SelectItem value="Zone 3">Zone 3</SelectItem>
              <SelectItem value="Zone 4">Zone 4</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </GroupBox>
  );
}
