export interface RmaInfo {
  rmaNo: string;
  rmaCenter: string;
  preSaleFlag: string;
  issueDate2: Date;
  reasonLean: string;
  clientLean: string;
  otherDetails: string;
  headerStatus: string;
  applyNo: string;
  issuer: string;
  repairTypeLean: string;
  custType: string;
  customerDOA: "Y" | "N";
  // New fields for 'Details' modal
  customerPN?: string;
  closedDate?: Date;
  destPort?: string;
  shTransactionID?: string;
  applyQty?: number;
  transferRmaNumber?: string;
  transactionID?: string;
  cid?: boolean;
  serviceType?: string;
  fedexNo?: string;
  fedexUrl?: string;
  fedexMessage?: string;
  signatureOption?: string;
  reasonCode?: string;
  createDept?: string;
  callCase?: string;
  lastModifyDate?: Date;
  createDate?: Date;
  lastModifyDept?: string;
}

export interface CustomerInfo {
  contact: string;
  contactName: string;
  phoneLean: string;
  mobileLean: string;
  email: string;
  faxLean: string;
  privacyPolicyClause: "Y" | "N";
  customerMemo: string;
}

export interface ShippingInfo {
  shippingTypeDesc: string;
  mailInOut: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zip: string;
  pickupDateTime: string;
  deliveredDateTime: string;
  forwarder: string;
  trackingNo: string;
}

export interface Product {
  id: number;
  sn: string;
  status: "CLOSED" | "FINALTEST" | "IN_REPAIR" | "PENDING";
  productType: string;
  productSN: string;
  model: string;
  partNo: string;
  warranty: string;
  eta: Date;
  modifyUser: string;
  modifyDate: string;
  memo: string;
  problemDescription: string;
  repairSolution: string;
  shipInInfo: ShippingInfo;
  shipOutInfo: ShippingInfo;
}

export interface RmaData {
  rmaInfo: RmaInfo;
  customerInfo: CustomerInfo;
  products: Product[];
}

export const rmaData: RmaData = {
  rmaInfo: {
    rmaNo: "RMA-202407-001",
    rmaCenter: "TAIPEI-HQ",
    preSaleFlag: "N",
    issueDate2: new Date("2024-07-15"),
    reasonLean: "Functional Issue",
    clientLean: "ACME Corp",
    otherDetails: "This is a long text detailing other aspects of the RMA. It can contain multiple lines and special characters. The user needs to be able to see this full text in a modal window.",
    headerStatus: "OPEN",
    applyNo: "APP-12345",
    issuer: "John Doe",
    repairTypeLean: "Standard Repair",
    custType: "Enterprise",
    customerDOA: "N",
    // New fields data
    customerPN: "CPN-456",
    closedDate: new Date("2025-09-11"),
    destPort: "LAX",
    shTransactionID: "SH-TR-987",
    applyQty: 1,
    transferRmaNumber: "TR-RMA-555",
    transactionID: "TID-XYZ",
    cid: true,
    serviceType: "FEDEX_GROUND",
    fedexNo: "791905862250",
    fedexUrl: "https://www.fedex.com/fedextrack/?trknbr=791905862250",
    fedexMessage: "Success",
    signatureOption: "INDIRECT",
    reasonCode: "PUR",
    createDept: "Sales Dept",
    callCase: "Case-9876",
    lastModifyDate: new Date("2025-08-21T16:34:40Z"),
    createDate: new Date("2025-08-21T16:34:40Z"),
    lastModifyDept: "Engineering",
  },
  customerInfo: {
    contact: "C-00123",
    contactName: "Jane Smith",
    phoneLean: "02-1234-5678",
    mobileLean: "0912-345-678",
    email: "jane.smith@example.com",
    faxLean: "02-1234-5679",
    privacyPolicyClause: "Y",
    customerMemo: `2026-05-21

USBVT81285:Deleted RMA: Email Issue
Would like to Utilize ADP?
Not Eligible`,
  },
  products: [
    ...Array.from({ length: 200 }, (_, i) => {
      const statuses: ("CLOSED" | "FINALTEST" | "IN_REPAIR" | "PENDING")[] = ["CLOSED", "FINALTEST", "IN_REPAIR", "PENDING"];
      const status = statuses[i % statuses.length];
      const sn = `SN${(20240000 + i + 1).toString()}`;
      return {
        id: i + 1,
        sn: sn,
        status: status,
        productType: "Server Motherboard",
        productSN: sn,
        model: `MB-X${1000 + i}`,
        partNo: `PN-00${100 + i}`,
        warranty: i % 5 === 0 ? "Expired" : "Active",
        eta: new Date(new Date().setDate(new Date().getDate() + (i % 10))),
        modifyUser: "Tech-01",
        modifyDate: "2024-07-20",
        memo: i % 10 === 0 ? "Replaced capacitor C25." : "",
        problemDescription: `WARRANTY STATUS:IW
PRODUCT ISSUE: Device dropped-Screen bent with chips.
This can be a very long text describing the issue in detail, reported by the customer for ${sn}.`,
        repairSolution: `1. Tech name: Tech 2
2. Tech Diagnosis Steps: 
CID: case bent, replace LCD, LCD cover, LCD bezel.
CID: KB case has a dent on the left corner, replace keyboard.
cosmetic issue, bottom case scratched, no replace.
3. Aging Test (Y/NA): Y
4. Jig board (Y/NA): N 
5. EC Reset (Y/N/NA): Y
6. RE-OS (Y/NA): Y
7. RMA SHIM (Y/N/NA): N
8. CX complaint resolved (Y/N): Y-Replaced all CID parts.
9. Partial Repair (Y/N): N
This text describes what was done to fix the item for ${sn}.`,
        shipInInfo: {
          shippingTypeDesc: 'Standard Ground',
          mailInOut: 'Mail In',
          address: '123 Customer St, Suite 100',
          city: 'Anytown',
          state: 'CA',
          country: 'USA',
          zip: '98765',
          pickupDateTime: '2024-07-10 10:00:00',
          deliveredDateTime: '2024-07-15 14:30:00',
          forwarder: 'UPS',
          trackingNo: `1Z${(9999999999999999 + i).toString().slice(-16)}`
        },
        shipOutInfo: {
          shippingTypeDesc: 'FedEx Priority',
          mailInOut: 'Mail Out',
          address: '123 Customer St, Suite 100',
          city: 'Anytown',
          state: 'CA',
          country: 'USA',
          zip: '98765',
          pickupDateTime: '2024-07-25 17:00:00',
          deliveredDateTime: 'N/A',
          forwarder: 'FedEx',
          trackingNo: `98765432101${i}`
        }
      };
    }),
  ],
};
