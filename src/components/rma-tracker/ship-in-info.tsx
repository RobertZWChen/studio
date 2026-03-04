
"use client";

import type { ShippingInfo } from "@/lib/rma-data";
import { GroupBox } from "@/components/rma-tracker/group-box";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ShipInInfoProps {
  shippingInfo: ShippingInfo;
}

const Field = ({ label, value, readOnly = false }: { label: string; value?: string; readOnly?: boolean }) => (
  <div className="space-y-1">
    <Label className="font-bold text-black">{label}</Label>
    <Input 
      readOnly={readOnly} 
      disabled={readOnly}
      defaultValue={value || ''} 
      className="text-left h-10 border-muted focus-visible:ring-0 focus-visible:ring-offset-0 text-black" 
    />
  </div>
);

export function ShipInInfo({ shippingInfo }: ShipInInfoProps) {
  return (
    <GroupBox title="Ship In Info" collapsible={true} className="text-black">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
        <Field label="First Name" value={shippingInfo.firstName} />
        <Field label="Shipping Type Desc" value={shippingInfo.shippingTypeDesc} />
        <Field label="Shipout Forwarder" value={shippingInfo.forwarder} />
        <Field label="Shipin Tracking No" value={shippingInfo.trackingNo} />
        <Field label="Pick Up Date / Time" value={shippingInfo.pickupDateTime} />
        <Field label="Delivered Date / Time" value={shippingInfo.deliveredDateTime} />
        <Field label="City (Lean)" value={shippingInfo.city} />
        <Field label="State (Lean)" value={shippingInfo.state} />
        <Field label="Country (Region)(Lean)" value={shippingInfo.country} />
        <Field label="Zip (Lean)" value={shippingInfo.zip} />
        <Field label="Address (Lean)" value={shippingInfo.address} readOnly={true} />
        <Field label="Full Addr" value={shippingInfo.fullAddr} readOnly={true} />
        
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
