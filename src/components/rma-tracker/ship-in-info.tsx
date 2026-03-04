
"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ShipInInfoProps {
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

export function ShipInInfo({ shippingInfo }: ShipInInfoProps) {
  return (
    <GroupBox title="Ship In Info" collapsible={true} className="text-black">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
        <ReadOnlyField label="First Name" value={shippingInfo.firstName} />
        <ReadOnlyField label="Shipping Type Desc" value={shippingInfo.shippingTypeDesc} />
        <ReadOnlyField label="Shipout Forwarder" value={shippingInfo.forwarder} />
        <ReadOnlyField label="Shipin Tracking No" value={shippingInfo.trackingNo} />
        <ReadOnlyField label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <ReadOnlyField label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        <ReadOnlyField label="City (Lean)" value={shippingInfo.city} />
        <ReadOnlyField label="State (Lean)" value={shippingInfo.state} />
        <ReadOnlyField label="Country (Region)(Lean)" value={shippingInfo.country} />
        <ReadOnlyField label="Zip (Lean)" value={shippingInfo.zip} />
        <ReadOnlyField label="Address (Lean)" value={shippingInfo.address} />
        <ReadOnlyField label="Full Addr" value={shippingInfo.fullAddr} />
        
        <div className="space-y-1">
          <Label className="font-bold text-black">On site distance</Label>
          <Select defaultValue={shippingInfo.onSiteDistance || ""}>
            <SelectTrigger className="bg-card border-muted h-10 w-full text-left text-black">
              <SelectValue placeholder=" " />
            </SelectTrigger>
            <SelectContent>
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
