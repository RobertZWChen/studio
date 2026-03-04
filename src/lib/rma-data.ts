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
  firstName: string;
  lastName: string;
  member: string;
  companyName: string;
  phoneLean: string;
  mobileLean: string;
  email: string;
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
  seqNo: string;
  orderId: string;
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
  orgSn: string;
  kboNo: string;
  claimGroup: string;
  claimCode: string;
  biosKey: string;
  csn: string;
  kpType: string;
  cidOowMbRepair: string;
  orderFrom: string;
  group: string;
  cancelReason: string;
}

export interface RepairDetailItem {
  id: string;
  seqNo: string;
  claimGroup: string;
  claimCode: string;
  problemGroup: string;
  problemCode: string;
  subReasonCode: string;
  actionGroup: string;
  actionCode: string;
  orgSn: string;
  orgPn: string;
  newSn: string;
  newPn: string;
  initialSN: string;
  loc: string;
  memo: string;
  action: string;
  source: string;
  engineer: string;
  createDate: string;
  modifyDate: string;
  ecnRcnNo: string;
  technician: string;
  equipmentNo: string;
  atpErrorCode: string;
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

export interface ItemStatus {
  id: number;
  sn: string;
  status: string;
  repairResult: string;
  entryDate: string;
  entryUser: string;
}

export interface BusinessLogItem {
    id: string;
    time: string;
    operator: string;
    operating: string;
    operatingUnit: string;
    manipulateObjects: string;
    description: string;
}

export interface Product {
  id: number;
  sn: string;
  status: string;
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
  accessory: string;
  chargeFee: number;
  shipInInfo: ShippingInfo;
  shipOutInfo: ShippingInfo;
  kboData: KboItem[];
  repairDetailData: RepairDetailItem[];
  claimCodeList: ClaimCodeItem[];
  quotation: RepairQuotation;
  finalTest: FinalTestItem[];
  itemStatusData: ItemStatus[];
  businessLogData: BusinessLogItem[];
}

export interface HeaderStatus { id: number; status: string; tranMemo: string; entryDate: string; entryUser: string; }
export interface QuotationTrans { id: number; createDate: string; status: string; createUser: string; memo: string; }
export interface MessageTrans { id: number; createDate: string; messageType: string; createUser: string; transResult: string; autoManual: string; resend: string; transferRmaCenter: string; memo: string; }
export interface HeaderMemoTrans { id: number; memoType: string; sourceSeq: number; modifyDate: string; modifyUser: string; memo: string; }

export interface RmaData {
  rmaInfo: RmaInfo;
  customerInfo: CustomerInfo;
  products: Product[];
  headerStatusData: HeaderStatus[];
  itemStatusData: ItemStatus[];
  quotationTransData: QuotationTrans[];
  messageTransData: MessageTrans[];
  memoTransData: HeaderMemoTrans[];
}

const generateKboData = (productId: number, sn: string): KboItem[] => {
    const kboBaseData = [
        { status: 'CLOSED', reqType: 'WEB_REPLACE', charge: 'Y', kboCharge: 'Y', orderType: 'Manually', newPn: '18010-16023300', newPnDesc: 'LCD 16.0" WQXGA WV EDP', orgPn: '18010-16023300', orgPnDesc: 'LCD 16.0" WQXGA WV EDP', orgSn: `18010-${productId}AB4036TM`, claimGroup: '', claimCode: '', biosKey: '', csn: '', kpType: '', cidOowMbRepair: '', orderFrom: '', group: 'A', cancelReason: ''},
        { status: 'OPEN', reqType: 'WEB_REPLACE', charge: 'N', kboCharge: 'N', orderType: 'SYS', newPn: '13NR0D90L02011', newPnDesc: 'G634JY LCD ADHESIVE PAN', orgPn: '13NR0D90L02011', orgPnDesc: 'G634JY LCD ADHESIVE PAN', orgSn: sn, claimGroup: 'A31B32', claimCode: 'B02', biosKey: 'Y', csn: '', kpType: 'BIOS', cidOowMbRepair: '', orderFrom: '', group: 'B', cancelReason: 'Out of stock'},
    ];
  
    const items: KboItem[] = [];
    for (let i = 0; i < 20; i++) {
        const baseItem = kboBaseData[i % kboBaseData.length];
        items.push({
            ...baseItem,
            id: `${productId}-${i}`,
            seqNo: `${i + 1}`,
            newSn: i % 3 === 0 ? `NEWSN${productId}-${i}` : '',
            orgSn: i % 2 === 0 ? sn : `OLDSN-${productId}-${i}`,
            kboNo: `CHEMUSA-2212-T90${208434 + productId + i}`,
            orderId: `T90${208434 + productId + i}`,
            status: i % 4 === 0 ? 'CANCELED' : baseItem.status,
            group: i % 3 === 0 ? 'A' : i % 3 === 1 ? 'B' : 'C',
            cancelReason: i % 4 === 0 ? 'Customer request' : baseItem.cancelReason
        });
    }
    return items;
};
  
const generateRepairDetailData = (productId: number, sn: string): RepairDetailItem[] => {
    const baseData = [
      { claimGroup: '[MBP1005] External mechanism parts and appearance problem', claimCode: '[MBP1005] Comments/poems on Keycap from user\'s side', problemGroup: '[PVL0006] Scratch, Crack, Dent, Bump, Dim...', problemCode: '[PVL0006-2] Internal broken/leakage in the cover/case', subReasonCode: '[R00-1] Replace new parts to solve the problem', actionGroup: '[R] Repair Operation', actionCode: '[R14] Add or replace new parts can solve the problem', orgPn: '18010-16023300', newPn: '18010-16023300', initialSN: sn, engineer: 'Huy Ngo' },
      { claimGroup: '[RLF901] Related Parts Code', claimCode: '[RLF901] Related Parts Code', problemGroup: '[PUB001] Related Parts', problemCode: '[PUB001] Related Parts', subReasonCode: '[R00-2] Replace new parts to solve the problem', actionGroup: '[R] Repair Operation', actionCode: '[R14] Add or replace new parts can solve the problem', orgPn: '13NR0D90L02011', newPn: '13NR0D90L02011', initialSN: '', engineer: 'Laney Chiu' },
    ];
  
    const items: RepairDetailItem[] = [];
    for (let i = 0; i < 20; i++) {
        const baseItem = baseData[i % baseData.length];
        const engineers = ['Huy Ngo', 'Laney Chiu', 'JimmyYan', 'Robert Chen', 'Jane Doe'];
        items.push({
            ...baseItem,
            id: `${productId}-${i}`,
            seqNo: `${i + 1}`,
            orgSn: sn,
            newSn: i % 2 === 0 ? `NEWSN-RP-${productId}-${i}`: '',
            loc: `LOC${productId}-${i}`,
            memo: `Repair memo for ${sn}, item ${i+1}`,
            action: i % 3 === 0 ? 'KBO' : 'REPAIR',
            source: 'REPAIR',
            createDate: `2025-09-${(12 + i % 15) + 1} 07:28:27`,
            modifyDate: `2025-09-${(12 + i % 15) + 1} 07:29:50`,
            ecnRcnNo: `ECN-${productId}-${i}`,
            technician: `Tech ${i + 1}`,
            equipmentNo: i % 2 === 0 ? 'WISTRON' : 'PEGATRON',
            atpErrorCode: i % 5 === 0 ? `E${100+i}` : '',
            engineer: engineers[i % engineers.length]
        });
    }
    return items;
};

const generateBusinessLogData = (productId: number, sn: string): BusinessLogItem[] => {
    const operators = ["Agent-Smith", "Tech-01", "Tech-02", "John Doe", "Jane Doe", "Robert Chen", "JimmyYan", "Huy Ngo"];
    
    const logs = [];
    logs.push({
        id: `${productId}-1`,
        time: `2024-07-15 11:45:03`,
        operator: operators[productId % 4],
        operating: 'Create RMA',
        operatingUnit: `RMA-202407-00${productId}`,
        manipulateObjects: sn,
        description: `RMA created for customer for SN ${sn}.`
    });
    logs.push({
        id: `${productId}-2`,
        time: `2024-07-16 09:00:21`,
        operator: operators[((productId + 1) % 4) + 4],
        operating: 'Start Repair',
        operatingUnit: `RMA-202407-00${productId}`,
        manipulateObjects: sn,
        description: 'Began diagnostics.'
    });
     logs.push({
        id: `${productId}-3`,
        time: `2024-07-21 15:30:12`,
        operator: operators[((productId + 2) % 4) + 4],
        operating: 'Final Test',
        operatingUnit: `RMA-202407-00${productId}`,
        manipulateObjects: sn,
        description: 'All tests passed.'
    });
    logs.push({
        id: `${productId}-4`,
        time: `2024-07-22 10:05:00`,
        operator: operators[(productId + 3) % 4],
        operating: 'Update Status',
        operatingUnit: `RMA-202407-00${productId}`,
        manipulateObjects: sn,
        description: 'Status changed to Case Closed'
    });
    return logs;
};

const headerStatusData: HeaderStatus[] = [
    { id: 1, status: 'PENDING', tranMemo: 'repair-rest', entryDate: '2025-08-21 21:34:40', entryUser: 'Raheim R.' },
    { id: 2, status: 'APPLY', tranMemo: 'repair-rest', entryDate: '2025-08-21 21:34:40', entryUser: 'Raheim R.' },
    { id: 3, status: 'ACCEPT', tranMemo: 'repair-rest', entryDate: '2025-08-21 21:34:40', entryUser: 'Raheim R.' },
    { id: 4, status: 'RECEIVE', tranMemo: '', entryDate: '2025-08-28 14:28:32', entryUser: 'JimmyYan' },
    { id: 5, status: 'KEYIN', tranMemo: '', entryDate: '2025-08-28 14:28:32', entryUser: 'JimmyYan' },
    { id: 6, status: 'REPAIR', tranMemo: 'repair-web submitToRepair', entryDate: '2025-08-28 14:28:32', entryUser: 'JimmyYan' },
    { id: 7, status: 'SHIP', tranMemo: '', entryDate: '2025-09-11 14:31:45', entryUser: 'Huy Ngo' },
    { id: 8, status: 'CLOSED', tranMemo: '', entryDate: '2025-09-11 14:31:45', entryUser: 'Huy Ngo' },
];

const quotationTransData: QuotationTrans[] = [
  { id: 1, createDate: '2025-09-03 05:38:47', status: 'PENDING', createUser: 'Laney Chiu', memo: 'Create Quotation(QUSBVT90024)' },
  { id: 2, createDate: '2025-09-03 05:39:04', status: 'PROCESSING', createUser: 'Laney Chiu', memo: 'Save Quotation(QUSBVT90024_1)' },
  { id: 3, createDate: '2025-09-04 05:32:30', status: 'SUBMITTING', createUser: 'Brenda Chao', memo: 'Notify(QUSBVT90024_1)(Mail to brayanchavez69351416@icloud.com)' },
  { id: 4, createDate: '2025-09-05 10:15:17', status: 'CHECK_OUT', createUser: 'CHARGE_PAYPAL', memo: 'Amount paid' },
  { id: 5, createDate: '2025-09-05 10:16:05', status: 'CHECK_OUT', createUser: 'CHARGE_PAYPAL', memo: 'Amount paid' },
  { id: 6, createDate: '2025-09-12 07:30:32', status: 'INV_PRINTED', createUser: 'Huy Ngo', memo: 'Invoice(QUSBVT90024_1)' },
];

const messageTransData: MessageTrans[] = [
  { id: 1, createDate: '2025-08-29 07:28:32', messageType: 'EMAIL_en-US_RECEIVE', createUser: 'JimmyYan', transResult: 'SUCCESS', autoManual: 'AUTO', resend: '', transferRmaCenter: '', memo: '45 Los Pinos Rd #13 SANTA FE NM 87507, USA brayanchavez69351416@icloud.com' },
  { id: 2, createDate: '2025-09-04 05:32:30', messageType: 'Quotation mail by Notify', createUser: 'Brenda Chao', transResult: 'SUCCESS', autoManual: 'MANUAL', resend: '', transferRmaCenter: '', memo: 'brayanchavez69351416@icloud.com' },
  { id: 3, createDate: '2025-09-12 07:31:45', messageType: 'EMAIL_en-US_SHIP2', createUser: 'Huy Ngo', transResult: 'SUCCESS', autoManual: 'AUTO', resend: '', transferRmaCenter: '', memo: '45 Los Pinos Rd #13 SANTA FE NM 87507, USA brayanchavez69351416@icloud.com' },
];

const memoTransData: HeaderMemoTrans[] = [
  { id: 1, memoType: 'Customer Memo', sourceSeq: 1, modifyDate: '2025-08-22 07:34:40', modifyUser: 'Raheim R.', memo: '2026-05-21 USBVT81285:Deleted RMA: Email Issue Would like to Utilize ADP? Not Eligible' },
  { id: 2, memoType: 'Problem Description', sourceSeq: 1, modifyDate: '2025-08-29 07:28:06', modifyUser: 'JimmyYan', memo: 'WARRANTY STATUS:IW PRODUCT ISSUE: Device dropped-Screen bent with chips.' },
  { id: 3, memoType: 'Repair Solution', sourceSeq: 1, modifyDate: '2025-09-12 07:28:06', modifyUser: 'Huy Ngo', memo: '1. Tech name: Tech 2 2. Tech Diagnosis Steps: CID: case bent, replace LCD, LCD cover, LCD bezel. CID: ...' },
  { id: 4, memoType: 'repair report note', sourceSeq: 1, modifyDate: '2025-09-12 07:28:06', modifyUser: 'Huy Ngo', memo: 'Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed.' },
  { id: 5, memoType: 'repair report note', sourceSeq: 1, modifyDate: '2025-09-12 07:30:03', modifyUser: 'Huy Ngo', memo: 'Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed.' },
];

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
    firstName: "Brayan Chavez",
    lastName: "",
    member: "REGULAR",
    companyName: "ASUS US",
    phoneLean: "5052040948",
    mobileLean: "5059990000",
    email: "brayanchavez69351416@icloud.com",
    privacyPolicyClause: "Y",
    customerMemo: `2026-05-21
USBVT81285: Deleted RMA: Email Issue`,
  },
  products: [
    ...Array.from({ length: 20 }, (_, i) => {
      const productId = i + 1;
      const sn = i % 2 === 0 ? `N6NXCV018${100000 + i * 11}D` : `SCNRKD003${6950 + i}A`;
      
      const summaryStatuses: ("CLOSED" | "FINALTEST" | "IN_REPAIR" | "PENDING")[] = ["CLOSED", "FINALTEST", "IN_REPAIR", "PENDING"];
      const summaryStatus = summaryStatuses[i % summaryStatuses.length];

      const allItemStatusSteps = ['KEYIN', 'PRETEST', 'REPAIR', 'WAIT', 'REPAIR', 'FINALTEST', 'SHIP', 'CLOSED'];
      
      let sliceEndIndex = 0;
      switch(summaryStatus) {
        case 'PENDING':
            sliceEndIndex = 1; // KEYIN
            break;
        case 'IN_REPAIR':
            sliceEndIndex = 5; // to second REPAIR
            break;
        case 'FINALTEST':
            sliceEndIndex = 6; // to FINALTEST
            break;
        case 'CLOSED':
            sliceEndIndex = 8; // full list
            break;
      }
      
      const itemStatusHistory = allItemStatusSteps.slice(0, sliceEndIndex).map((status, j) => ({
        id: (productId - 1) * allItemStatusSteps.length + j + 1,
        sn: sn,
        status: status,
        repairResult: j === 2 ? 'Pretest To Repair' : j === 3 ? '[WB16] Wait for quotation review' : '',
        entryDate: `2025-08-${28 + j} 14:28:32`,
        entryUser: j % 2 === 0 ? 'JimmyYan' : 'Laney Chiu',
      }));

      const latestStatus = itemStatusHistory.length > 0 ? itemStatusHistory[itemStatusHistory.length - 1].status : 'PENDING';

      const problemDescriptions = [
        `WARRANTY STATUS: IW\nPRODUCT ISSUE: Device dropped - Screen bent with chips.`,
        `WARRANTY STATUS: OW\nPRODUCT ISSUE: Unit does not power on. Liquid damage suspected.`,
        `WARRANTY STATUS: IW\nPRODUCT ISSUE: Keyboard not responding. Several keys are stuck.`,
        `WARRANTY STATUS: IW\nPRODUCT ISSUE: Battery drains very quickly and overheats during charging.`
      ];
      const repairSolutions = [
          `1. Tech name: Tech ${productId}\n2. Tech Diagnosis Steps:\n   CID: case bent, replace LCD, LCD cover, LCD bezel.\n   Replaced keyboard assembly.\n3. Aging Test (Y/NA): Y\n4. Jig board (Y/NA): N\n5. EC Reset (Y/N/NA): Y\n6. RE-OS (Y/NA): Y`,
          `1. Tech name: Tech ${productId}\n2. Tech Diagnosis Steps:\n   Liquid damage confirmed on motherboard. Replaced motherboard.\n   Cleaned all internal components.\n3. Aging Test (Y/NA): Y\n4. Jig board (Y/NA): N\n5. EC Reset (Y/N/NA): Y\n6. RE-OS (Y/NA): Y`,
      ];
      const accessoryValues = [
        "Power Adapter, Power Cord",
        "Original Box, User Manual",
        "Stylus Pen",
        "No accessories provided"
      ];
      const newPartNo = `90NR0II5-M00${100 + i}`;

      return {
        id: productId,
        sn: sn,
        status: latestStatus,
        productType: "GAMING NOTEBOOK (System)",
        productSN: sn,
        model: `G${614 + (i%5)}JIR-XS${96 - (i%5)}`,
        partNo: `90NR0IG5-M000S${i}`,
        warranty: `IW (2026-05-${21 + (i % 5)})`,
        eta: new Date(`2026-01-${1 + i}`),
        modifyUser: i % 2 === 0 ? "Robert Chen" : "Jane Doe",
        modifyDate: `2025-11-${1 + i}`,
        memo: i % 3 === 0 ? `Memo for SN ${sn}` : "",
        problemDescription: problemDescriptions[i % problemDescriptions.length],
        repairSolution: repairSolutions[i % repairSolutions.length],
        accessory: accessoryValues[i % accessoryValues.length],
        chargeFee: 500.00 + (productId * 25.5),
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
          trackingNo: `8843102519${16 + i}`,
          pickupDateTime: `2025-09-${13 + (i%3)} 05:01:00`,
          deliveredDateTime: `2025-09-${16 + (i%3)} 06:26:00`,
          address: '45 Los Pinos Rd #13\nSANTA FE NM 87507, USA',
          city: 'SANTA FE',
          state: 'NM',
          country: 'US',
          zip: '87507',
        },
        claimCodeList: Array.from({ length: 5 }, (__, j) => ({
          id: `${productId}-${j + 1}`,
          seqNo: `00${j + 1}`.slice(-3),
          aiFlag: j % 2 === 0 ? 'N' : 'Y',
          claimType: 'Hardware',
          claimGroup: `CG0${(j % 3) + 1}`,
          claimCode: `[CODE-${productId}-${j + 1}] Generic cosmetic or functional issue description.`,
          frequency: 'Sometimes',
          connectivity: 'N/A',
          scenario: 'During General Use',
          confirmation: j > 2 ? 'Confirmed' : 'Pending',
          preOrderProblem: `[NOM0${(j % 5) + 15}] Pre-order problem description for product ${productId}.`
        })),
        quotation: {
          quotationInvoice: `REP-USBVT81287-${productId}`,
          quotationInvoiceDate: `2026-02-01 22:23:30`,
          itemTotal: 604.16 + (i * 10),
          eWasteFee: 0.00,
          salesTax: 49.48 + (i * 0.5),
          balanceDue: 653.64 + (i * 10.5),
          items: [
            { id: '1', serialNo: sn, partNo: '18010-16023300', partDescription: "LCD 16.0' WQXGA WV", warrantyType: 'IW/CID', qty: 1, unitPrice: 322.12, subtotal: 322.12, discount: 0.00, total: 322.12 },
            { id: '2', serialNo: sn, partNo: newPartNo, partDescription: 'G614JVR-3C LCD COV', warrantyType: 'IW/CID', qty: 1, unitPrice: 48.65, subtotal: 48.65, discount: 0.00, total: 48.65 },
            { id: '3', serialNo: sn, partNo: 'ACX01-000300NR', partDescription: 'CSC LABOR FEE', warrantyType: 'IW/CID', qty: 1, unitPrice: 60.00 + i, subtotal: 60.00 + i, discount: 0.00, total: 60.00 + i },
          ]
        },
        kboData: generateKboData(productId, sn),
        repairDetailData: generateRepairDetailData(productId, sn),
        finalTest: [
          { task: 'WTP', taskResult: i % 3 === 0 ? 'FAIL' : 'PASS', taskResultDescription: i % 3 === 0 ? 'WTP task FAILED at step 3.' : 'WTP task is DONE.', uploadDate: `2025-09-12 07:07:29`, systemCheck: 'Finished', bypassReason: '', action: '' },
        ],
        itemStatusData: itemStatusHistory,
        businessLogData: generateBusinessLogData(productId, sn),
      };
    }),
  ],
  headerStatusData,
  itemStatusData: [], // This will be populated by the selected product
  quotationTransData,
  messageTransData,
  memoTransData,
};
