export interface RmaInfo {
  rmaNo: string;
  rmaCenter: string;
  preSaleFlag: string;
  issueDate2: Date;
  reasonLean: string;
  clientLean: string;
  headerStatus: string;
  applyNo: string;
  issuer: string;
  repairTypeLean: string;
  custType: string;
  customerDOA: "Y" | "N";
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
  address: string;
  city: string;
  state: string;
  country: string;
  zip: string;
  pickupDateTime?: string;
  deliveredDateTime?: string;
  forwarder: string;
  trackingNo: string;
  mailInOut?: string;
}

export interface KboItem {
  id: string;
  repairDetailSeq: string;
  kboSeq: string;
  requestType: string;
  kboStatus: string;
  kboAction: string;
  kboCharge: string;
  orderType: string;
  partDescr: string;
  orgPartN: string;
  brandOrgN: string;
  orgPNDesc: string;
  newPartN: string;
  brandNewN: string;
  newPNDesc: string;
  applyUser: string;
  warrantedUser: string;
  bookedUser: string;
  readyUser: string;
  dropUser: string;
  submitUser: string;
  applyDate: string;
  warrantedDate: string;
  bookDate: string;
  readyDate: string;
  dropDate: string;
  submitDate: string;
  kboNo: string;
  cslNo: string;
  orderT: string;
  partNCode: string;
  cancelReason: string;
  allocationReason: string;
  allocationCompany: string;
  allocatedWarehouse: string;
  allocatedLocation: string;
  allocatedLot: string;
  allocationRealLocation: string;
  ecr: string;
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
  seqNo: string;
  aiFlag: string;
  claimType: string;
  claimGroup: string;
  claimCode: string;
  frequency: string;
  connectivity: string;
  scenario: string;
  confirmation: string;
  preOrderProblem: string;
}

export interface QuotationItem {
  id: string;
  serialNo: string;
  partNo: string;
  partDescription: string;
  warrantyType: string;
  qty: number;
  unitPrice: number;
  subtotal: number;
  discount: number;
  total: number;
}

export interface RepairQuotation {
  quotationInvoice: string;
  quotationInvoiceDate: string;
  itemTotal: number;
  eWasteFee: number;
  salesTax: number;
  balanceDue: number;
  items: QuotationItem[];
}

export interface FinalTestItem {
  task: string;
  taskResult: 'PASS' | 'FAIL' | 'N/A';
  taskResultDescription: string;
  uploadDate: string;
  systemCheck: string;
  bypassReason: string;
  action: string;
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
  quotation: RepairQuotation;
  finalTest: FinalTestItem[];
}

const generateKboData = (index: number): KboItem[] => Array.from({ length: 10 }, (_, i) => ({
    id: `${index}-${i}`,
    repairDetailSeq: `${i + 2}`,
    kboSeq: `${i + 1}`,
    requestType: i % 2 === 0 ? 'WEB_REPLACE' : 'RMA_REPLACE',
    kboStatus: 'CLOSED',
    kboAction: 'REPLACED',
    kboCharge: i % 3 === 0 ? 'CID' : 'IW',
    orderType: i % 2 === 0 ? 'Manually' : 'SN',
    partDescr: ['LCD PANEL', 'ADHESIVE', 'TWEEZER', 'LED COVER', 'GASKET'][i % 5],
    orgPartN: `180K-002800${i}M`,
    brandOrgN: '',
    orgPNDesc: `DESC FOR 180K-002800${i}M`,
    newPartN: `120K-002800${i}M`,
    brandNewN: '',
    newPNDesc: `NEW DESC FOR 120K-002800${i}M`,
    applyUser: 'LancyChu',
    warrantedUser: 'SYSTEM ADMIN',
    bookedUser: 'sys.faci',
    readyUser: 'sys.faci',
    dropUser: '',
    submitUser: '',
    applyDate: `2025-08-${10 + i} 09:37:40`,
    warrantedDate: `2025-10-${10 + i} 00:52:08`,
    bookDate: `2025-05-${10 + i} 17:28:47`,
    readyDate: `2025-05-${10 + i} 17:29:41`,
    dropDate: '',
    submitDate: '',
    kboNo: `CHMUSA-221-7502540${i}`,
    cslNo: `SCN${1000 + i}`,
    orderT: '',
    partNCode: '',
    cancelReason: '',
    allocationReason: '',
    allocationCompany: 'C',
    allocatedWarehouse: i % 2 === 0 ? 'A0' : 'B1',
    allocatedLocation: 'CORRIDO',
    allocatedLot: `S/N:J9NXXXX${i}`,
    allocationRealLocation: '',
    ecr: '',
  }));

export const rmaData: RmaData = {
  rmaInfo: {
    rmaNo: "USBVT81287",
    rmaCenter: "ChemUSA",
    preSaleFlag: "N",
    issueDate2: new Date("2025-08-21"),
    reasonLean: "None",
    clientLean: "Brayan Chavez",
    headerStatus: "CLOSED",
    applyNo: "7856360",
    issuer: "Raheim R.",
    repairTypeLean: "(New)Repair",
    custType: "ASUS-End-user",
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
    callCase: "N2508024988-0001",
    createDate: new Date("2025-08-22T16:34:40Z"),
    lastModifyDept: "STARTEK_JM",
    lastModifyDate: new Date("2025-08-22T16:34:40Z"),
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
    ...Array.from({ length: 20 }, (_, i) => {
      const statuses: ("CLOSED" | "FINALTEST" | "IN_REPAIR" | "PENDING")[] = ["CLOSED", "FINALTEST", "IN_REPAIR", "PENDING"];
      const sn = i % 2 === 0 ? `N6NXCV018${100000 + i * 11}D` : `N6NXCV018${100000 + i * 11}G`;
      return {
        id: i + 1,
        sn: sn,
        status: statuses[i % statuses.length],
        productType: "GAMING NOTEBOOK (System)",
        productSN: "SCNRKD00036950A",
        model: "G614JIR-XS96",
        partNo: "90NR0IG5-M000S0",
        warranty: "IW (2026-05-21)",
        eta: new Date("2026-01-01"),
        modifyUser: "Robert Chen",
        modifyDate: "Robert Chen",
        memo: "",
        problemDescription: `WARRANTY STATUS: IW
PRODUCT ISSUE: Device dropped - Screen bent with chips.`,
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
          shippingTypeDesc: 'Mail in/Out',
          forwarder: 'FEDEX_US',
          trackingNo: '791905862250',
          city: 'SANTA FE',
          state: 'NM',
  country: 'US',
          zip: '87507',
          address: '45 Los Pinos Rd #13\nSANTA FE NM 87507, USA',
        },
        shipOutInfo: {
          shippingTypeDesc: 'Mail Out',
          mailInOut: 'Mail Out',
          forwarder: 'FEDEX_US',
          trackingNo: '884310251916',
          pickupDateTime: '2025-09-13 05:01:00',
          deliveredDateTime: '2025-09-16 06:26:00',
          address: '45 Los Pinos Rd #13\nSANTA FE NM 87507, USA',
          city: 'SANTA FE',
          state: 'NM',
          country: 'US',
          zip: '87507',
        },
        claimCodeList: Array.from({ length: 11 }, (__, j) => ({
          id: `${i + 1}-${j + 1}`,
          seqNo: `00${j + 1}`.slice(-3),
          aiFlag: j % 2 === 0 ? 'N' : 'Y',
          claimType: 'Hardware',
          claimGroup: `CG0${(j % 3) + 1}`,
          claimCode: `[CODE-${j + 1}] Generic cosmetic or functional issue description that is long enough to wrap or require scrolling.`,
          frequency: 'Sometimes',
          connectivity: 'N/A',
          scenario: 'During General Use',
          confirmation: j > 5 ? 'Confirmed' : 'Pending',
          preOrderProblem: `[NOM0${(j % 5) + 15}] Pre-order problem description goes here which can also be quite long.`
        })),
        quotation: {
          quotationInvoice: 'REP-USBVT81287',
          quotationInvoiceDate: '2026-02-01 22:23:30',
          itemTotal: 604.16,
          eWasteFee: 0.00,
          salesTax: 49.48,
          balanceDue: 653.64,
          items: [
            { id: '1', serialNo: 'SCNRKD00036950A', partNo: '18010-16023300', partDescription: "LCD 16.0' WQXGA WV", warrantyType: 'IW/CID', qty: 1, unitPrice: 322.12, subtotal: 322.12, discount: 0.00, total: 322.12 },
            { id: '2', serialNo: 'SCNRKD00036950A', partNo: '90NR0II5-R7AM10', partDescription: 'G614JVR-3C LCD COV', warrantyType: 'IW/CID', qty: 1, unitPrice: 48.65, subtotal: 48.65, discount: 0.00, total: 48.65 },
            { id: '3', serialNo: 'SCNRKD00036950A', partNo: '90NR0D82-R7B011', partDescription: 'G614JY-2G LCD BEZEL', warrantyType: 'IW/CID', qty: 1, unitPrice: 8.17, subtotal: 8.17, discount: 0.00, total: 8.17 },
            { id: '4', serialNo: 'SCNRKD00036950A', partNo: '90NR0II5-R31US1', partDescription: 'G614JVR-3C K/B_(US)', warrantyType: 'IW/CID', qty: 1, unitPrice: 145.22, subtotal: 145.22, discount: 0.00, total: 145.22 },
            { id: '5', serialNo: 'SCNRKD00036950A', partNo: 'ACX01-000300NR', partDescription: 'CSC LABOR FEE', warrantyType: 'IW/CID', qty: 1, unitPrice: 60.00, subtotal: 60.00, discount: 0.00, total: 60.00 },
            { id: '6', serialNo: 'SCNRKD00036950A', partNo: 'ACX01-000200NR', partDescription: 'CSC SHIPPING FEE', warrantyType: 'IW/CID', qty: 1, unitPrice: 20.00, subtotal: 20.00, discount: 0.00, total: 20.00 },
          ]
        },
        kboData: generateKboData(i),
        repairDetailData: Array.from({ length: 11 }, (__, j) => ({
          id: `${i}-${j}`,
          seqNo: `00${j+1}`,
          claimGroup: `CG0${(j % 3) + 1}`,
          claimCode: `CC${(j % 5) + 1}-Damaged`,
          problemGroup: `PG0${(j % 2) + 1}`,
          problemCode: `PC${(j % 4) + 1}-Screen`
        })),
        finalTest: [
          { task: 'WTP', taskResult: 'PASS', taskResultDescription: 'WTP task is DONE.', uploadDate: '2025-09-12 07:07:29', systemCheck: 'Finished', bypassReason: '', action: '' },
        ],
      };
    }),
  ],
};
