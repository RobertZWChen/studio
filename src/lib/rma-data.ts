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
  firstName?: string;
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
  fullAddr?: string;
  onSiteDistance?: string;
  shipoutMethod?: string;
  shipoutForwarder?: string;
  shipoutTrackingNo?: string;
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
  partGroup: string;
  brandOrgSn: string;
  orgPn: string;
  orgPnDesc: string;
  brandNewSn: string;
  newPn: string;
  newPnDesc: string;
  applyDate: string;
  allocatedDate: string;
  bookDate: string;
  readyDate: string;
  kboNo: string;
  ecd: string;
}

export interface RepairDetailItem {
  id: string;
  repairDetailSeq: string;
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
  exceptionCode: string;
  exceptionSubReasonCode: string;
  repairEng: string;
  modifyDate: string;
}

export interface ClaimCodeItem {
  id: string;
  seqNo: string;
  claimType: string;
  claimGroup: string;
  claimCode: string;
  frequency: string;
  connectivity: string;
  scenario: string;
  callCase: string;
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
  id: string;
  testResult: 'PASS' | 'FAIL' | 'N/A';
  serialNo: string;
  rmaNo: string;
  testId: string;
  toolVersion: string;
  testType: string;
  uploadDate: string;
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

export interface AttachmentItem {
  id: string;
  fileName: string;
  type: string;
  comment: string;
  createDate: string;
}

export interface OnSiteHistoryItem {
  id: string;
  seqNo: string;
  type: string;
  orgAppliedSn: string;
  contactDateTime: string;
  contactResult: string;
  appointmentDateTime: string;
  onSiteDistance: string;
  appointmentTimes: string;
  postponeReason: string;
  reScheduleReason: string;
  onSiteDateTime: string;
  arriveDateTime: string;
  finishedDateTime: string;
  onSiteResult: string;
  onSiteTimes: string;
  engineer: string;
  approvalStatus: string;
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
  cid: boolean;
  cidReasonCode?: string;
  cidReasonMemo?: string;
  cidNoChargeReason?: string;
  shipInInfo: ShippingInfo;
  shipOutInfo: ShippingInfo;
  kboData: KboItem[];
  repairDetailData: RepairDetailItem[];
  claimCodeList: ClaimCodeItem[];
  quotation: RepairQuotation;
  finalTest: FinalTestItem[];
  itemStatusData: ItemStatus[];
  businessLogData: BusinessLogItem[];
  attachmentList: AttachmentItem[];
  onSiteHistory: OnSiteHistoryItem[];
}

export interface HeaderStatus { id: number; seqNo: string; applyNo: string; rmaNo: string; status: string; tranMemo: string; entryDate: string; entryUser: string; }
export interface QuotationTrans { id: number; createDate: string; status: string; createUser: string; memo: string; }
export interface MessageTrans { id: number; createDate: string; messageType: string; createUser: string; transResult: string; autoManual: string; resend: string; transferRmaCenter: string; memo: string; }
export interface HeaderMemoTrans { id: number; memoType: string; sourceSeq: number; modifyDate: string; modifyUser: string; memo: string; }

const headerStatusData: HeaderStatus[] = [
  { id: 1, seqNo: "1", applyNo: "7856360", rmaNo: "USBVT81287", status: "PENDING", tranMemo: "repair-rest", entryDate: "2025-08-22 07:34:40", entryUser: "Raheim R." },
  { id: 2, seqNo: "2", applyNo: "7856360", rmaNo: "USBVT81287", status: "APPLY", tranMemo: "repair-rest", entryDate: "2025-08-22 07:34:40", entryUser: "Raheim R." },
  { id: 3, seqNo: "3", applyNo: "7856360", rmaNo: "USBVT81287", status: "ACCEPT", tranMemo: "repair-rest", entryDate: "2025-08-22 07:34:40", entryUser: "Raheim R." },
  { id: 4, seqNo: "4", applyNo: "7856360", rmaNo: "USBVT81287", status: "RECEIVE", tranMemo: "", entryDate: "2025-08-29 07:26:15", entryUser: "JimmyYan" },
  { id: 5, seqNo: "5", applyNo: "7856360", rmaNo: "USBVT81287", status: "KEYIN", tranMemo: "", entryDate: "2025-08-29 07:28:06", entryUser: "JimmyYan" },
  { id: 6, seqNo: "6", applyNo: "7856360", rmaNo: "USBVT81287", status: "REPAIR", tranMemo: "repair-web submitToRepair", entryDate: "2025-08-29 07:28:32", entryUser: "JimmyYan" },
  { id: 7, seqNo: "7", applyNo: "7856360", rmaNo: "USBVT81287", status: "SHIP", tranMemo: "", entryDate: "2025-09-12 07:29:56", entryUser: "Huy Ngo" },
  { id: 8, seqNo: "8", applyNo: "7856360", rmaNo: "USBVT81287", status: "CLOSED", tranMemo: "", entryDate: "2025-09-12 07:31:44", entryUser: "Huy Ngo" },
];

const quotationTransData: QuotationTrans[] = [
  { id: 1, createDate: "2025-09-03 05:38:47", status: "PENDING", createUser: "Laney Chiu", memo: "Create Quotation(QUSBVT90024)" },
  { id: 2, createDate: "2025-09-03 05:39:04", status: "PROCESSING", createUser: "Laney Chiu", memo: "Save Quotation(QUSBVT90024_1)" },
  { id: 3, createDate: "2025-09-04 05:32:30", status: "SUBMITTING", createUser: "Brenda Chao", memo: "Notify(QUSBVT90024_1)(Mail to brayanchavez69351416@icloud.com)" },
  { id: 4, createDate: "2025-09-05 10:15:17", status: "CHECK_OUT", createUser: "CHARGE_PAYPAL", memo: "Amount paid" },
  { id: 5, createDate: "2025-09-05 10:16:05", status: "CHECK_OUT", createUser: "CHARGE_PAYPAL", memo: "Amount paid" },
  { id: 6, createDate: "2025-09-12 07:30:32", status: "INV_PRINTED", createUser: "Huy Ngo", memo: "Invoice(QUSBVT90024_1)" },
];

const messageTransData: MessageTrans[] = [
  { id: 1, createDate: "2025-08-22 16:34:40", messageType: "EMAIL_en-US_RECEIVE", createUser: "System", transResult: "SUCCESS", autoManual: "AUTO", resend: "N", transferRmaCenter: "", memo: "Receive confirmation sent" },
  { id: 2, createDate: "2025-09-04 05:32:30", messageType: "Quotation mail by Notify", createUser: "Brenda Chao", transResult: "SUCCESS", autoManual: "MANUAL", resend: "", transferRmaCenter: "", memo: "" },
  { id: 3, createDate: "2025-09-12 07:31:45", messageType: "EMAIL_en-US_SHIP2", createUser: "Huy Ngo", transResult: "SUCCESS", autoManual: "AUTO", resend: "", transferRmaCenter: "", memo: "" },
];

const memoTransData: HeaderMemoTrans[] = [
  { id: 1, memoType: "General", sourceSeq: 1, modifyDate: "2025-08-22 16:34:40", modifyUser: "Raheim R.", memo: "Customer requested expedited shipping if possible." },
  { id: 2, memoType: "Problem Description", sourceSeq: 1, modifyDate: "2025-08-29 07:28:06", modifyUser: "JimmyYan", memo: "WARRANTY STATUS:IW PRODUCT ISSUE: Device dropped-Screen bent with chips." },
  { id: 3, memoType: "Repair Solution", sourceSeq: 1, modifyDate: "2025-09-12 07:28:06", modifyUser: "Huy Ngo", memo: "1. Tech name: Tech 2.2 Tech Diagnosis Steps: CID case bent, replace LCD, LCD cover, LCD bezel." },
  { id: 4, memoType: "repair report note", sourceSeq: 1, modifyDate: "2025-09-12 07:30:03", modifyUser: "Huy Ngo", memo: "Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed." },
  { id: 5, memoType: "repair report note", sourceSeq: 1, modifyDate: "2025-11-10 00:36:42", modifyUser: "陳予文", memo: "Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed." },
  { id: 6, memoType: "repair report note", sourceSeq: 1, modifyDate: "2025-12-08 13:33:59", modifyUser: "陳予文", memo: "Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed." },
  { id: 7, memoType: "repair report note", sourceSeq: 1, modifyDate: "2025-12-30 17:06:42", modifyUser: "陳予文", memo: "Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed." },
  { id: 8, memoType: "repair report note", sourceSeq: 1, modifyDate: "2026-01-25 21:12:26", modifyUser: "陳予文", memo: "Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed." },
  { id: 9, memoType: "repair report note", sourceSeq: 1, modifyDate: "2026-01-30 15:23:49", modifyUser: "陳予文", memo: "Device dropped (CID). Replaced LCD-LCD cover and bezel. Keyboard. All function tests passed." },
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
      const isCid = i % 3 === 0;

      // Special case for demonstrate scrolling: product index 1 has 10 claim items
      const claimCount = i === 1 ? 10 : (i === 0 ? 1 : 5);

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
        memo: "*****",
        problemDescription: problemDescriptions[i % problemDescriptions.length],
        repairSolution: repairSolutions[i % repairSolutions.length],
        accessory: accessoryValues[i % accessoryValues.length],
        chargeFee: 500.00 + (productId * 25.5),
        cid: isCid,
        cidReasonCode: isCid ? `CID-RC-${productId}` : "",
        cidReasonMemo: i % 3 === 0 ? `Full CID reason memo for product ${productId}. This provides additional context on the physical damage observed.` : "",
        cidNoChargeReason: isCid ? "Management approval for first-time exception" : "",
        shipInInfo: {
          firstName: "Brayan Chavez",
          shippingTypeDesc: 'Mail In/Out',
          forwarder: 'FEDEX_US',
          trackingNo: '791905862250',
          pickupDateTime: '',
          deliveredDateTime: '2025-08-29 01:51:00',
          city: 'SANTA FE',
          state: 'NM',
          country: 'US',
          zip: '87507',
          address: '45 Los Pinos Rd #13 SANTA FE NM 87507, USA',
          fullAddr: '45 Los Pinos Rd #13 SANTA FE NM 87507, USA,USA',
          onSiteDistance: '',
        },
        shipOutInfo: {
          firstName: "Brayan Chavez",
          shippingTypeDesc: "Mail In/Out",
          shipoutForwarder: "FEDEX_US",
          shipoutTrackingNo: "884310251916",
          pickupDateTime: "2025-09-13 05:01:00",
          deliveredDateTime: "2025-09-16 06:26:00",
          city: "SANTA FE",
          state: "NM",
          country: "US",
          zip: "87507",
          address: "45 Los Pinos Rd #13 SANTA FE NM 87507, USA",
          fullAddr: "45 Los Pinos Rd #13 SANTA FE NM 87507, USA,USA",
          onSiteDistance: "",
          // Compatibility fallbacks
          forwarder: "FEDEX_US",
          trackingNo: "884310251916",
        },
        claimCodeList: Array.from({ length: claimCount }, (__, j) => ({
          id: `${productId}-${j + 1}`,
          seqNo: `${j + 1}`,
          claimType: i === 0 && j === 0 ? 'Customer' : 'Hardware',
          claimGroup: i === 0 && j === 0 ? 'External mechanism parts and appearance problem' : `CG0${(j % 3) + 1}`,
          claimCode: i === 0 && j === 0 ? 'Cosmetic parts or Keycap has (Scratch, Crack, Dent, Bump, Dirty, Paint peeling off) or Loose / missing screws' : `[CODE-${productId}-${j + 1}] Generic cosmetic or functional issue description.`,
          frequency: 'Always',
          connectivity: 'N/A',
          scenario: 'During General Use',
          callCase: i === 0 && j === 0 ? 'N2508024898-0001' : `N250802${4000 + productId}-${j}`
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
          { 
            id: `${productId}-1`,
            testResult: 'PASS', 
            serialNo: sn, 
            rmaNo: 'USBVT81287', 
            testId: 'ShiBin', 
            toolVersion: '1.2.5.B_exeversion_1.2.5.0', 
            testType: 'WTP', 
            uploadDate: `2025/9/12  07:07:29` 
          },
        ],
        itemStatusData: itemStatusHistory,
        businessLogData: generateBusinessLogData(productId, sn),
        attachmentList: [
          {
            id: `${productId}-1`,
            fileName: 'USBVT81287.jpg',
            type: 'CID',
            comment: '',
            createDate: '45903.2260416667'
          },
          {
            id: `${productId}-2`,
            fileName: 'SCNRKD00036950A.jpg',
            type: 'CID',
            comment: '',
            createDate: '2025-09-03 05:25:30'
          },
          {
            id: `${productId}-3`,
            fileName: '81287.jpg',
            type: 'CID',
            comment: '',
            createDate: '2025-09-03 05:25:30'
          }
        ],
        onSiteHistory: [
          {
            id: `${productId}-1`,
            seqNo: '1',
            type: 'Appointment',
            orgAppliedSn: 'SAMPMV009916',
            contactDateTime: '2025-12-25 13:07:10',
            contactResult: '[CR01] Success, schedule time confirmed',
            appointmentDateTime: '2025-12-01 16:00:00',
            onSiteDistance: 'ZONE1',
            appointmentTimes: '1',
            postponeReason: '',
            reScheduleReason: '[C02] Customer requested another date',
            onSiteDateTime: '',
            arriveDateTime: '',
            finishedDateTime: '',
            onSiteResult: '',
            onSiteTimes: '',
            engineer: '工程师2',
            approvalStatus: ''
          },
          {
            id: `${productId}-2`,
            seqNo: '2',
            type: 'Appointment',
            orgAppliedSn: 'SAMPMV009916',
            contactDateTime: '2025-12-26 11:55:41',
            contactResult: '[CR01] Success, schedule time confirmed',
            appointmentDateTime: '2025-12-27 13:00:00',
            onSiteDistance: 'ZONE1',
            appointmentTimes: '2',
            postponeReason: '',
            reScheduleReason: '',
            onSiteDateTime: '',
            arriveDateTime: '',
            finishedDateTime: '',
            onSiteResult: '',
            onSiteTimes: '',
            engineer: '雷萍',
            approvalStatus: ''
          },
          {
            id: `${productId}-3`,
            seqNo: '3',
            type: 'On Site',
            orgAppliedSn: 'SAMPMV009916',
            contactDateTime: '',
            contactResult: '',
            appointmentDateTime: '',
            onSiteDistance: '',
            appointmentTimes: '',
            postponeReason: '',
            reScheduleReason: '',
            onSiteDateTime: '2025-12-26 11:55:43',
            arriveDateTime: '2025-12-26 11:55:45',
            finishedDateTime: '2025-12-26 11:55:47',
            onSiteResult: '[D01] Success, repair done.',
            onSiteTimes: '1',
            engineer: '雷萍',
            approvalStatus: ''
          }
        ]
      };
    }),
  ],
  headerStatusData,
  itemStatusData: [], 
  quotationTransData,
  messageTransData,
  memoTransData,
};

function generateKboData(productId: number, sn: string): KboItem[] {
    const items: KboItem[] = [];
    for (let i = 0; i < 20; i++) {
        items.push({
            id: `${productId}-${i}`,
            repairDetailSeq: '2',
            kboSeq: '1',
            requestType: 'WEB_REPLACE',
            kboStatus: 'CLOSED',
            kboAction: 'REPLACED',
            kboCharge: 'CID',
            orderType: 'Manually',
            partGroup: 'LCD PANEL',
            brandOrgSn: '18010-1606020064BJ036TM',
            orgPn: '18010-16040200',
            orgPnDesc: "LCD 16.0' WQXGA WV EDP 240HZ",
            brandNewSn: '',
            newPn: '18010-16023300',
            newPnDesc: "LCD 16.0' WQXGA WV EDP 240HZ",
            applyDate: '2025/9/3 05:31',
            allocatedDate: '2025/9/3 05:32',
            bookDate: '2025/9/9 01:20',
            readyDate: '2025/9/9 01:20',
            kboNo: 'CHEMUSA-2212-T90208434',
            ecd: ''
        });
    }
    return items;
};
  
function generateRepairDetailData(productId: number, sn: string): RepairDetailItem[] {
    const items: RepairDetailItem[] = [];
    for (let i = 0; i < 20; i++) {
        items.push({
            id: `${productId}-${i}`,
            repairDetailSeq: '2',
            kboSeq: '',
            claimCode: 'Cosmetic parts or Keycap has (Scratch, Crack, Dent, Bump, Dirty, Paint peeling off) or Loose / missing screws',
            problemGroup: 'Mechanical Error',
            problemCode: 'Panel Broken/leakage in the inner layer',
            actionGroup: 'Repair OK',
            actionCode: 'Add or replace new parts can solve the problem',
            actionSubReasonCode: 'Replace new parts to solve the problem',
            orgSn: '18010-1606020064BJ036TM',
            orgPartSn: '18010-16040200',
            orgPartDesc: "LCD 16.0' WQXGA WV EDP 240HZ",
            newSn: '',
            newPartSn: '18010-16023300',
            newPartDesc: "LCD 16.0' WQXGA WV EDP 240HZ",
            exceptionCode: '',
            exceptionSubReasonCode: '',
            repairEng: 'Huy Ngo',
            modifyDate: '2025/9/11'
        });
    }
    return items;
};

function generateBusinessLogData(productId: number, sn: string): BusinessLogItem[] {
    const operators = ["Agent-Smith", "Tech-01", "Tech-02", "John Doe", "Jane Doe", "Robert Chen", "JimmyYan", "Huy Ngo"];
    
    const logs: BusinessLogItem[] = [];
    
    // Original initial logs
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

    // Appended logs from user task
    const newLogs: Omit<BusinessLogItem, 'id'>[] = [
        {
          "time":"2025-11-05 15:54:07",
          "operator":"RobertZW Chen(陳子文)",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-11-05 06:38:31",
          "operator":"RobertZW Chen(陳子文)",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-11-05 05:55:33",
          "operator":"RobertZW Chen(陳子文)",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-11-05 05:50:54",
          "operator":"RobertZW Chen(陳子文)",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-09-29 12:10:23",
          "operator":"Lemar T.",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-09-11 11:27:53",
          "operator":"Jeffrey G.",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-09-01 11:17:01",
          "operator":"Lemar T.",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-08-21 16:35:00",
          "operator":"Raheim R.",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-08-21 16:35:00",
          "operator":"Raheim R.",
          "operating":"Fedex",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-08-21 16:35:00",
          "operator":"Raheim R.",
          "operating":"Create FedEx Label",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":"The Rma Create FedEx Success."
        },
        {
          "time":"2025-08-21 16:34:51",
          "operator":"Raheim R.",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-08-21 16:34:48",
          "operator":"Raheim R.",
          "operating":"view",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-08-21 16:34:40",
          "operator":"Raheim R.",
          "operating":"auto create RMA",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":"ClaimGroup = External mechanism parts and appearance problem\nClaimCode = Cosmetic parts or Keycap has (Scratch, Crack, Dent, Bump, Dirty, Paint peeling off) or Loose / missing screws\nFrequency = null\nConnectivity = null\nScenario = null\nAccessory = null"
        },
        {
          "time":"2025-08-21 16:34:40",
          "operator":"Raheim R.",
          "operating":"add",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":""
        },
        {
          "time":"2025-08-21 16:33:34",
          "operator":"Raheim R.",
          "operating":"Claim Code Get Api Info",
          "operatingUnit":"RMA",
          "manipulateObjects":"USBVT81287",
          "description":"request = {\"serialNo\":\"SCNRKD00036950A\",\"country\":\"US\",\"description\":\"WARRANTY STATUS:IW PRODUCT ISSUE: Device dropped-Screen bent with chips\"}\n\nresponse = {\"code\":\"success\",\"message\":\"Success\",\"data\":{\"claimInfoResponse\":[{\"group\":\"NBEG00\",\"code\":\"NBEG01\",\"claimFrequency\":{\"necessary\":0}},{\"group\":\"NBEG00\",\"code\":\"NBEG02\",\"claimFrequency\":{\"necessary\":0}},{\"group\":\"NBEG00\",\"code\":\"NBEG05\",\"claimFrequency\":{\"necessary\":0}},{\"group\":\"NBEG00\",\"code\":\"NBEG06\",\"claimFrequency\":{\"necessary\":0}}]}}\n\nCost 882 milliseconds"
        }
    ];

    newLogs.forEach((item, idx) => {
        logs.push({
            id: `${productId}-append-${idx}`,
            ...item
        });
    });

    return logs;
};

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
