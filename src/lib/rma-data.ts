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
  kboNo: string;
  status: string;
  orderId: string;
  reqType: string;
  charge: string;
  kboCharge: string;
  orderType: string;
  newPn: string;
  newPnDesc: string;
  newSn: string;
  orgPn: string;
  orgPnDesc: string;
  orgSn: string;
  claimGroup: string;
  claimCode: string;
}

export interface RepairDetailItem {
  id: string;
  repairDetailSeq: number;
  kboSeq: string;
  claimCode: string;
  problemGroup: string;
  problemCode: string;
  actionGroup: string;
  actionCode: string;
  actionSubReasonCode: string;
  orgSn: string;
  orgPartSn: string;
  orgPartDesc: string;
  newSn: string;
  newPartSn: string;
  newPartDesc: string;
  technician: string;
  equipmentNo: string;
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

const generateKboData = (index: number): KboItem[] => {
  const data: Omit<KboItem, 'id'>[] = [
    { kboNo: 'CHEMUSA-2212-T90208434', status: 'CLOSED', orderId: '', reqType: 'WEB_REPLACE', charge: 'Y', kboCharge: 'ODD', orderType: 'Manually', newPn: '18010-16023300', newPnDesc: 'LCD 16.0" WQXGA WV EDP...', newSn: '', orgPn: '18010-16040200', orgPnDesc: 'LCD 16.0" WQXGA WV EDP...', orgSn: '18010-1606023300AB4036TM', claimGroup: '[NBPG00] External mechanism pa...', claimCode: '[NBPF01] Cosmetic parts or Keys...'},
    { kboNo: 'CHEMUSA-2212-T90208433', status: 'CLOSED', orderId: '', reqType: 'WEB_REPLACE', charge: 'Y', kboCharge: 'ODD', orderType: 'SYS', newPn: '13NR0D90L02011', newPnDesc: 'G634JY LCD ADHESIVE PAN...', newSn: '', orgPn: '13NR0D90L02011', orgPnDesc: 'G634JY LCD ADHESIVE PAN...', orgSn: 'SCNRKD0036950A', claimGroup: '[RLTP01] Related Parts Code', claimCode: ''},
    { kboNo: 'CHEMUSA-2212-T90208432', status: 'CLOSED', orderId: '', reqType: 'WEB_REPLACE', charge: 'Y', kboCharge: 'ODD', orderType: 'SYS', newPn: '13NR0C90L04011', newPnDesc: 'G634JY LCD ADHESIVE PAN...', newSn: '', orgPn: '13NR0C90L04011', orgPnDesc: 'G634JY LCD ADHESIVE PAN...', orgSn: 'SCNRKD0036950A', claimGroup: '[RLTP01] Related Parts Code', claimCode: ''},
    { kboNo: 'CHEMUSA-2212-T90208431', status: 'CLOSED', orderId: '', reqType: 'WEB_REPLACE', charge: 'Y', kboCharge: 'ODD', orderType: 'SYS', newPn: '13NR0CDL06011', newPnDesc: 'G634JZR LCD BEZEL ADHES...', newSn: '', orgPn: '13NR0CDL06011', orgPnDesc: 'G634JZR LCD BEZEL ADHES...', orgSn: 'SCNRKD0036950A', claimGroup: '[RLTP01] Related Parts Code', claimCode: ''},
  ];

  return data.map((item, i) => ({
    ...item,
    id: `${index}-${i}`,
  }));
};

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
        claimCodeList: Array.from({ length: 25 }, (__, j) => ({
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
        repairDetailData: [
          { id: '2-1', repairDetailSeq: 2, kboSeq: '', claimCode: '[NBFG01] Cosmetic parts or Keycap has [Scratch, Crack, Dent, Bump, Dirt...]', problemGroup: '[NG2004] Mechanical Error', problemCode: '[NDM041] Panel Broken/leakage in the inner layer', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: '18010-16023300ABUD67M', orgPartSn: '18010-16040200', orgPartDesc: 'LCD 16.0" WQXGA WV EDP 240HZ', newSn: '', newPartSn: '18010-16023300', newPartDesc: 'LCD 16.0" WQXGA WV EDP 240HZ', technician: '', equipmentNo: '' },
          { id: '3-1', repairDetailSeq: 3, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0D90L02011', orgPartDesc: 'G634JY LCD ADHESIVE PANEL H2.6 L', newSn: '', newPartSn: '13NR0D90L02011', newPartDesc: 'G634JY LCD ADHESIVE PANEL H2.6 L', technician: '', equipmentNo: '' },
          { id: '4-1', repairDetailSeq: 4, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0C90L04011', orgPartDesc: 'G634JY LCD ADHESIVE PANEL H2.6 R', newSn: '', newPartSn: '13NR0C90L04011', newPartDesc: 'G634JY LCD ADHESIVE PANEL H2.6 R', technician: '', equipmentNo: '' },
          { id: '5-1', repairDetailSeq: 5, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0CDL06011', orgPartDesc: 'G634JZR LCD BEZEL ADHESIVE DOWN', newSn: '', newPartSn: '13NR0CDL06011', newPartDesc: 'G634JZR LCD BEZEL ADHESIVE DOWN', technician: '', equipmentNo: '' },
          { id: '6-1', repairDetailSeq: 6, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0CDL07011', orgPartDesc: 'G634JZR LCD BEZEL ADHESIVE UP', newSn: '', newPartSn: '13NR0CDL07011', newPartDesc: 'G634JZR LCD BEZEL ADHESIVE UP', technician: '', equipmentNo: '' },
          { id: '7-1', repairDetailSeq: 7, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0CDL08011', orgPartDesc: 'G634JZR LCD BEZEL ADHESIVE SIDE', newSn: '', newPartSn: '13NR0CDL08011', newPartDesc: 'G634JZR LCD BEZEL ADHESIVE SIDE', technician: '', equipmentNo: '' },
          { id: '8-1', repairDetailSeq: 8, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0CDL08011', orgPartDesc: 'G634JZR LCD BEZEL ADHESIVE SIDE', newSn: '', newPartSn: '13NR0CDL08011', newPartDesc: 'G634JZR LCD BEZEL ADHESIVE SIDE', technician: '', equipmentNo: '' },
          { id: '9-1', repairDetailSeq: 9, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0COL14011', orgPartDesc: 'G634JZR PANEL CONDUCTIVE TAPE', newSn: '', newPartSn: '13NR0COL14011', newPartDesc: 'G634JZR PANEL CONDUCTIVE TAPE', technician: '', equipmentNo: '' },
          { id: '10-1', repairDetailSeq: 10, kboSeq: '', claimCode: '[NBFG01] Cosmetic parts or Keycap has [Scratch, Crack, Dent, Bump, Dirt...]', problemGroup: '[NG2004] Mechanical Error', problemCode: '[NDM016] Cosmetic damage on the mechanical parts (deformation/scrat...)', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: '13NR0ISAM0211100A1RCS01ABC', orgPartSn: '90NR0II5-R7AM10', orgPartDesc: 'G614JVR-3C LCD COVER ASSY(H2.6)', newSn: '', newPartSn: '90NR0II5-R7AM10', newPartDesc: 'G614JVR-3C LCD COVER ASSY(H2.6)', technician: '', equipmentNo: '' },
          { id: '11-1', repairDetailSeq: 11, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0D90L47011', orgPartDesc: 'G634JY LCD CAMERA GASKET', newSn: '', newPartSn: '13NR0D90L47011', newPartDesc: 'G634JY LCD CAMERA GASKET', technician: '', equipmentNo: '' },
          { id: '12-1', repairDetailSeq: 12, kboSeq: '', claimCode: '[NBFG01] Cosmetic parts or Keycap has [Scratch, Crack, Dent, Bump, Dirt...]', problemGroup: '[NG2004] Mechanical Error', problemCode: '[NDM016] Cosmetic damage on the mechanical parts (deformation/scrat...)', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: '13NR0D82AP01110DCREY020VG', orgPartSn: '90NR0D82-R7B011', orgPartDesc: 'G614JY-2G LCD BEZEL ASSY', newSn: '', newPartSn: '90NR0D82-R7B011', newPartDesc: 'G614JY-2G LCD BEZEL ASSY', technician: '', equipmentNo: '' },
          { id: '13-1', repairDetailSeq: 13, kboSeq: '', claimCode: '[NBFG01] Cosmetic parts or Keycap has [Scratch, Crack, Dent, Bump, Dirt...]', problemGroup: '[NG2004] Mechanical Error', problemCode: '[NDM016] Cosmetic damage on the mechanical parts (deformation/scrat...)', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'N/A', orgPartSn: '90NR0II5-R31US1', orgPartDesc: 'G614JVR-3C K/B_(US)_MODULE', newSn: '', newPartSn: '90NR0II5-R31US1', newPartDesc: 'G614JVR-3C K/B_(US)_MODULE', technician: '', equipmentNo: '' },
          { id: '14-1', repairDetailSeq: 14, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0I50L37011', orgPartDesc: 'G614JIV TP MODULE GND CONDUCTIVE TAPE', newSn: '', newPartSn: '13NR0I50L37011', newPartDesc: 'G614JIV TP MODULE GND CONDUCTIVE TAPE', technician: '', equipmentNo: '' },
          { id: '15-1', repairDetailSeq: 15, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0SS0L20011', orgPartDesc: 'G533QS KB GASKET', newSn: '', newPartSn: '13NR0SS0L20011', newPartDesc: 'G533QS KB GASKET', technician: '', equipmentNo: '' },
          { id: '16-1', repairDetailSeq: 16, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0SS0L20011', orgPartDesc: 'G533QS KB GASKET', newSn: '', newPartSn: '13NR0SS0L20011', newPartDesc: 'G533QS KB GASKET', technician: '', equipmentNo: '' },
          { id: '17-1', repairDetailSeq: 17, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0S10L06011', orgPartDesc: 'G513QC MB GASKET', newSn: '', newPartSn: '13NR0S10L06011', newPartDesc: 'G513QC MB GASKET', technician: '', equipmentNo: '' },
          { id: '18-1', repairDetailSeq: 18, kboSeq: '', claimCode: '[RLTP01] Related Parts Code', problemGroup: '[PUB000] Related Parts', problemCode: '[PUB000] Related Parts', actionGroup: '[R] Repair OK', actionCode: '[R10] Add or replace new parts can solve the problem', actionSubReasonCode: '[R10-2] Replace new parts to solve the problem', orgSn: 'SCNRKD00036950A', orgPartSn: '13NR0D90L39011', orgPartDesc: 'G634JY INDICATOR GND CONDUCTIVE TAPE', newSn: '', newPartSn: '13NR0D90L39011', newPartDesc: 'G634JY INDICATOR GND CONDUCTIVE TAPE', technician: '', equipmentNo: '' },
        ],
        finalTest: [
          { task: 'WTP', taskResult: 'PASS', taskResultDescription: 'WTP task is DONE.', uploadDate: '2025-09-12 07:07:29', systemCheck: 'Finished', bypassReason: '', action: '' },
        ],
      };
    }),
  ],
};

export type RmaData = typeof rmaData;
