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

export interface KboItem {
  id: string;
  group: string;
  seqNo: string;
  status: string;
  reqType: string;
  charge: string;
  kboCharge: string;
  orderType: string;
  newPn: string;
  newPnDesc: string;
  newSn: string;
  orgPn: string;
  orgPnDesc: string;
}

export interface RepairDetailItem {
  id: string;
  seqNo: string;
  claimGroup: string;
  claimCode: string;
  problemGroup: string;
  problemCode: string;
}

export interface ClaimCodeItem {
  id: string;
  claimCode: string;
  confirmation: string;
  preOrderProblem: string;
}

export interface RepairQuotationItem {
  item: string;
  amount: number;
  currency: string;
}

export interface FinalTestItem {
  task: string;
  result: 'PASS' | 'FAIL' | 'N/A';
  uploadDate: string;
  systemCheck: string;
}

export interface CaseClosed {
  reason: string;
  notes: string;
  closedBy: string;
  date: string;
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
  kboData: KboItem[];
  repairDetailData: RepairDetailItem[];
  claimCodeList: ClaimCodeItem[];
  repairQuotation: RepairQuotationItem[];
  finalTest: FinalTestItem[];
  caseClosed: CaseClosed;
}

export interface RmaData {
  rmaInfo: RmaInfo;
  customerInfo: CustomerInfo;
  products: Product[];
}

export const rmaData: RmaData = {
  rmaInfo: {
    rmaNo: "USBVT81287",
    rmaCenter: "ChemUSA",
    preSaleFlag: "N",
    issueDate2: new Date("2025-08-21"),
    reasonLean: "None",
    clientLean: "Brayan Chavez",
    otherDetails: "Click to see details",
    headerStatus: "OPEN",
    applyNo: "APP-12345",
    issuer: "John Doe",
    repairTypeLean: "Standard Repair",
    custType: "Enterprise",
    customerDOA: "N",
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
    createDept: "STARTEK_JM",
    callCase: "N2508024898-0001",
    lastModifyDate: new Date("2025-08-21T16:34:40Z"),
    createDate: new Date("2025-08-21T16:34:40Z"),
    lastModifyDept: "STARTEK_JM",
  },
  customerInfo: {
    contact: "Brayan Chavez",
    contactName: "Brayan Chavez",
    phoneLean: "5052040948",
    mobileLean: "",
    email: "brayanchavez69351416@icloud.com",
    faxLean: "",
    privacyPolicyClause: "Y",
    customerMemo: `2026-05-21
USBVT81285: Deleted RMA: Email Issue`,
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
        eta: new Date("2026-01-01"),
        modifyUser: "Robert Chen",
        modifyDate: "2025-09-11",
        memo: i % 10 === 0 ? "Customer Follow-up Required" : "",
        problemDescription: `WARRANTY STATUS:IW
PRODUCT ISSUE: Device dropped-Screen bent with chips.`,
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
9. Partial Repair (Y/N): N`,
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
          pickupDateTime: '2025-09-13 17:00:00',
          deliveredDateTime: 'N/A',
          forwarder: 'FedEx',
          trackingNo: '884310251916'
        },
        claimCodeList: [
          { id: '1', claimCode: '[NBFG01] Cosmetic parts or Keycap has (Scratch, Crack, Dent, Bump, Dirty, Paint peeling off / Loose / missing screws)', confirmation: 'Confirmed', preOrderProblem: '[NOM016] Cosmetic damage on the mechanical parts' },
          { id: '2', claimCode: '[ABFG02] Cannot Power On', confirmation: 'Pending', preOrderProblem: '[POW001] No Power' },
        ],
        repairQuotation: [
          { item: 'Screen Replacement', amount: 250, currency: 'USD' },
          { item: 'Labor', amount: 80, currency: 'USD' },
        ],
        kboData: [
          { id: '1', group: '1', seqNo: '1', status: 'CLOSED', reqType: 'WEB_REPLACE', charge: 'Y', kboCharge: 'CID', orderType: 'Manually', newPn: '18010-16023300', newPnDesc: 'LCD 16.0 WXGA', newSn: 'SN-NEW-001', orgPn: '18010-16040200', orgPnDesc: 'Old LCD screen' },
        ],
        repairDetailData: [
          { id: '1', seqNo: '001', claimGroup: "CG01", claimCode: 'CC01-Damaged', problemGroup: 'PG01', problemCode: 'PC01-Screen' },
          { id: '2', seqNo: '002', claimGroup: "CG02", claimCode: 'CC02-Power', problemGroup: 'PG02', problemCode: 'PC02-Board' },
        ],
        finalTest: [
          { task: 'WTP', result: 'PASS', uploadDate: '2025-09-12 07:07:29', systemCheck: 'Finished' },
        ],
        caseClosed: {
          reason: 'Repair Completed',
          notes: 'Customer notified. Awaiting shipment.',
          closedBy: 'Agent-Smith',
          date: '2025-09-12'
        }
      };
    }),
  ],
};
