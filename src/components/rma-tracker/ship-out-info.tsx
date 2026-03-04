"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ShipOutInfoProps {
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

export function ShipOutInfo({ shippingInfo }: ShipOutInfoProps) {
  return (
    <GroupBox title="Ship Out Info" collapsible={true}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        
        <div className="space-y-1">
          <Label>On site distance</Label>
          <Select defaultValue={shippingInfo.onSiteDistance || ""}>
            <SelectTrigger className="bg-card border-muted h-10 w-full text-left">
              <SelectValue placeholder="Select distance..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-10">0 - 10 km</SelectItem>
              <SelectItem value="10-30">10 - 30 km</SelectItem>
              <SelectItem value="30-50">30 - 50 km</SelectItem>
              <SelectItem value="50-100">50 - 100 km</SelectItem>
              <SelectItem value="100+">100+ km</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </GroupBox>
  );
}
