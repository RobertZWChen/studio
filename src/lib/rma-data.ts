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
  { id: 1, seqNo: "1", applyNo: "9912084", rmaNo: "RMA-77429-X", status: "PENDING", tranMemo: "initial-log", entryDate: "2025-08-22 07:34:40", entryUser: "Alex Morgan" },
  { id: 2, seqNo: "2", applyNo: "9912084", rmaNo: "RMA-77429-X", status: "APPLY", tranMemo: "web-request", entryDate: "2025-08-22 07:35:10", entryUser: "Alex Morgan" },
  { id: 3, seqNo: "3", applyNo: "9912084", rmaNo: "RMA-77429-X", status: "ACCEPT", tranMemo: "confirmed", entryDate: "2025-08-22 08:12:40", entryUser: "Alex Morgan" },
  { id: 4, seqNo: "4", applyNo: "9912084", rmaNo: "RMA-77429-X", status: "RECEIVE", tranMemo: "facility-in", entryDate: "2025-08-29 07:26:15", entryUser: "Taylor Reed" },
  { id: 5, seqNo: "5", applyNo: "9912084", rmaNo: "RMA-77429-X", status: "KEYIN", tranMemo: "data-entry", entryDate: "2025-08-29 07:28:06", entryUser: "Taylor Reed" },
  { id: 6, seqNo: "6", applyNo: "9912084", rmaNo: "RMA-77429-X", status: "REPAIR", tranMemo: "technician-assigned", entryDate: "2025-08-29 07:28:32", entryUser: "Taylor Reed" },
  { id: 7, seqNo: "7", applyNo: "9912084", rmaNo: "RMA-77429-X", status: "SHIP", tranMemo: "outbound-ready", entryDate: "2025-09-12 07:29:56", entryUser: "Jordan Smith" },
  { id: 8, seqNo: "8", applyNo: "9912084", rmaNo: "RMA-77429-X", status: "CLOSED", tranMemo: "completed", entryDate: "2025-09-12 07:31:44", entryUser: "Jordan Smith" },
];

const quotationTransData: QuotationTrans[] = [
  { id: 1, createDate: "2025-09-03 05:38:47", status: "PENDING", createUser: "Casey Lane", memo: "New Quotation Generated (Q-ID-55821)" },
  { id: 2, createDate: "2025-09-03 05:39:04", status: "PROCESSING", createUser: "Casey Lane", memo: "Saved Draft (Q-ID-55821_v1)" },
  { id: 3, createDate: "2025-09-04 05:32:30", status: "SUBMITTING", createUser: "Riley Brooks", memo: "Email sent to customer for review" },
  { id: 4, createDate: "2025-09-05 10:15:17", status: "CHECK_OUT", createUser: "PAYMENT_PROCESSOR", memo: "Transaction successful" },
  { id: 5, createDate: "2025-09-05 10:16:05", status: "CHECK_OUT", createUser: "PAYMENT_PROCESSOR", memo: "Invoice updated" },
  { id: 6, createDate: "2025-09-12 07:30:32", status: "INV_PRINTED", createUser: "Jordan Smith", memo: "Packing slip generated" },
];

const messageTransData: MessageTrans[] = [
  { id: 1, createDate: "2025-08-22 16:34:40", messageType: "SYS_NOTIF_EN_RCV", createUser: "System_Auto", transResult: "SUCCESS", autoManual: "AUTO", resend: "N", transferRmaCenter: "", memo: "Auto-reply sent" },
  { id: 2, createDate: "2025-09-04 05:32:30", messageType: "QUOTE_REVIEW_REQ", createUser: "Riley Brooks", transResult: "SUCCESS", autoManual: "MANUAL", resend: "", transferRmaCenter: "", memo: "Direct link shared" },
  { id: 3, createDate: "2025-09-12 07:31:45", messageType: "SHIP_CONFIRM_EN", createUser: "Jordan Smith", transResult: "SUCCESS", autoManual: "AUTO", resend: "", transferRmaCenter: "", memo: "Tracking link shared" },
];

const memoTransData: HeaderMemoTrans[] = [
  { id: 1, memoType: "General", sourceSeq: 1, modifyDate: "2025-08-22 16:34:40", modifyUser: "Alex Morgan", memo: "Note: Standard shipping requested by user." },
  { id: 2, memoType: "Problem Summary", sourceSeq: 1, modifyDate: "2025-08-29 07:28:06", modifyUser: "Taylor Reed", memo: "DIAGNOSIS: External impact noted on chassis; potential internal stress." },
  { id: 3, memoType: "Repair Actions", sourceSeq: 1, modifyDate: "2025-09-12 07:28:06", modifyUser: "Jordan Smith", memo: "Verified: Housing replacement completed; stress test passed." },
  { id: 4, memoType: "Final Report", sourceSeq: 1, modifyDate: "2025-09-12 07:30:03", modifyUser: "Jordan Smith", memo: "Cosmetic parts replaced. System functionality restored to factory specs." },
];

export const rmaData: RmaData = {
  rmaInfo: {
    rmaNo: "RMA-77429-X",
    rmaCenter: "Central_Hub_East",
    preSaleFlag: "N",
    issueDate2: new Date("2025-08-21"),
    reasonLean: "Functional_Issue",
    clientLean: "Jordan Smith",
    headerStatus: "CLOSED",
    applyNo: "9912084",
    issuer: "Alex Morgan",
    repairTypeLean: "Standard_Repair",
    custType: "Partner-Retail",
    customerDOA: "N",
    customerPN: "X-PN-00921",
    closedDate: new Date("2025-09-11"),
    destPort: "SEA",
    shTransactionID: "TRX-ID-5512",
    applyQty: 1,
    transferRmaNumber: "X-TR-8812",
    transactionID: "TID-ABC-992",
    serviceType: "GROUND_PRIORITY",
    fedexNo: "900188277312",
    fedexUrl: "https://www.track-service.com/id=900188277312",
    fedexMessage: "Delivered_To_Front_Desk",
    signatureOption: "REQUIRED_ADULT",
    reasonCode: "WARR_VAL",
    createDept: "LOG_SUPPORT_01",
    callCase: "CASE-992812-A",
    createDate: new Date("2025-08-22T16:34:40Z"),
    lastModifyDept: "LOG_SUPPORT_01",
    lastModifyDate: new Date("2025-08-22T16:34:40Z"),
  },
  customerInfo: {
    contact: "Jordan Smith",
    firstName: "Jordan",
    lastName: "Smith",
    member: "VIP_CLIENT",
    companyName: "Global Tech Solutions",
    phoneLean: "5125550199",
    mobileLean: "5125550244",
    email: "j.smith@sample-corp.org",
    privacyPolicyClause: "Y",
    customerMemo: `2026-06-12
Update: System profile verified. Preferred contact via email only.`,
  },
  products: [
    ...Array.from({ length: 20 }, (_, i) => {
      const productId = i + 1;
      const sn = i % 2 === 0 ? `X9YZAA${200000 + i * 22}S` : `Y8TRQQ${7712 + i}K`;
      
      const summaryStatuses: ("CLOSED" | "FINALTEST" | "IN_REPAIR" | "PENDING")[] = ["CLOSED", "FINALTEST", "IN_REPAIR", "PENDING"];
      const summaryStatus = summaryStatuses[i % summaryStatuses.length];

      const allItemStatusSteps = ['KEYIN', 'PRETEST', 'REPAIR', 'WAIT', 'REPAIR', 'FINALTEST', 'SHIP', 'CLOSED'];
      
      let sliceEndIndex = 0;
      switch(summaryStatus) {
        case 'PENDING':
            sliceEndIndex = 1;
            break;
        case 'IN_REPAIR':
            sliceEndIndex = 5;
            break;
        case 'FINALTEST':
            sliceEndIndex = 6;
            break;
        case 'CLOSED':
            sliceEndIndex = 8;
            break;
      }
      
      const itemStatusHistory = allItemStatusSteps.slice(0, sliceEndIndex).map((status, j) => ({
        id: (productId - 1) * allItemStatusSteps.length + j + 1,
        sn: sn,
        status: status,
        repairResult: j === 2 ? 'Assigned to Lab' : j === 3 ? 'Awaiting Quote Approval' : '',
        entryDate: `2025-08-${28 + j} 10:12:44`,
        entryUser: j % 2 === 0 ? 'Taylor Reed' : 'Casey Lane',
      }));

      const latestStatus = itemStatusHistory.length > 0 ? itemStatusHistory[itemStatusHistory.length - 1].status : 'PENDING';

      const problemDescriptions = [
        `SYMPTOM: Intermittent power loss. Chassis shows minor distortion on right bezel.`,
        `SYMPTOM: Display artifacts on startup. System shuts down unexpectedly under load.`,
        `SYMPTOM: Primary input method unresponsive. Several tactile elements feel obstructed.`,
        `SYMPTOM: Thermal regulation issues. Fans running at max RPM with high idle temperatures.`
      ];
      const repairSolutions = [
          `DIAGNOSIS: Thermal paste degradation and hinge misalignment. Cleaned internals, re-applied cooling solution, and recalibrated mechanical parts. All stress tests passed.`,
          `DIAGNOSIS: Faulty GPU voltage regulator found on mainboard. Swapped defective components, updated firmware to latest stable version. Full system validation successful.`,
      ];
      const accessoryValues = [
        "Universal AC Adapter, Cable Bundle",
        "Original Packaging, Quick Start Guide",
        "Stylus, Travel Sleeve",
        "Unit only"
      ];
      const newPartNo = `PN-PART-X${500 + i}-REV2`;
      const isCid = i % 3 === 0;

      const claimCount = i === 1 ? 10 : (i === 0 ? 1 : 5);

      return {
        id: productId,
        sn: sn,
        status: latestStatus,
        productType: "Advanced Computing Station",
        productSN: sn,
        model: `X-Station-${100 + (i%5)}-Pro`,
        partNo: `PN-CORE-ABC-${i}00`,
        warranty: `Standard_Cover (Valid: 2026-12-${10 + (i % 5)})`,
        eta: new Date(`2026-02-${5 + i}`),
        modifyUser: i % 2 === 0 ? "Morgan Chen" : "Pat Walker",
        modifyDate: `2025-11-${10 + i}`,
        memo: "*****",
        problemDescription: problemDescriptions[i % problemDescriptions.length],
        repairSolution: repairSolutions[i % repairSolutions.length],
        accessory: accessoryValues[i % accessoryValues.length],
        chargeFee: 450.00 + (productId * 12.0),
        cid: isCid,
        cidReasonCode: isCid ? `R-CODE-99-${productId}` : "",
        cidReasonMemo: i % 3 === 0 ? `Detailed investigation note for product ${productId}. Verified external impact indicators on the main frame.` : "",
        cidNoChargeReason: isCid ? "Exception granted per regional policy" : "",
        shipInInfo: {
          firstName: "Jordan Smith",
          shippingTypeDesc: 'Inbound_Logistics',
          forwarder: 'UPS_LOGISTICS',
          trackingNo: '1Z992A881273',
          pickupDateTime: '',
          deliveredDateTime: '2025-08-29 09:30:00',
          city: 'AUSTIN',
          state: 'TX',
          country: 'US',
          zip: '78701',
          address: '100 Congress Ave, Austin, TX 78701',
          fullAddr: '100 Congress Ave, Austin, TX 78701, USA',
          onSiteDistance: '',
        },
        shipOutInfo: {
          firstName: "Jordan Smith",
          shippingTypeDesc: "Outbound_Logistics",
          shipoutForwarder: "UPS_LOGISTICS",
          shipoutTrackingNo: '1Z992B229100',
          pickupDateTime: "2025-09-13 14:00:00",
          deliveredDateTime: "2025-09-16 11:45:00",
          city: "AUSTIN",
          state: "TX",
          country: "US",
          zip: "78701",
          address: "100 Congress Ave, Austin, TX 78701",
          fullAddr: "100 Congress Ave, Austin, TX 78701, USA",
          onSiteDistance: "",
          forwarder: "UPS_LOGISTICS",
          trackingNo: '1Z992B229100',
        },
        claimCodeList: Array.from({ length: claimCount }, (__, j) => ({
          id: `${productId}-${j + 1}`,
          seqNo: `${j + 1}`,
          claimType: i === 0 && j === 0 ? 'Mechanical' : 'Electronic',
          claimGroup: i === 0 && j === 0 ? 'External Chassis / Cosmetic issues' : `GRP-X${(j % 3) + 1}`,
          claimCode: i === 0 && j === 0 ? 'Minor surface abrasion on top cover or palm rest' : `[ERR-${productId}-${j + 1}] Component validation error or functional drift.`,
          frequency: 'Constant',
          connectivity: 'Offline_Mode',
          scenario: 'During heavy computational tasks',
          callCase: i === 0 && j === 0 ? 'CASE-992122-Z' : `CASE-900${8000 + productId}-${j}`
        })),
        quotation: {
          quotationInvoice: `INV-X-9921-${productId}`,
          quotationInvoiceDate: `2026-03-01 10:15:22`,
          itemTotal: 580.00 + (i * 5),
          eWasteFee: 2.50,
          salesTax: 42.12 + (i * 0.25),
          balanceDue: 624.62 + (i * 5.25),
          items: [
            { id: '1', serialNo: sn, partNo: 'PN-MOD-99218', partDescription: 'OLED Display Module 15.6', warrantyType: 'OUT_OF_WARR', qty: 1, unitPrice: 310.00, subtotal: 310.00, discount: 0.00, total: 310.00 },
            { id: '2', serialNo: sn, partNo: newPartNo, partDescription: 'Aluminum Chassis Shell', warrantyType: 'OUT_OF_WARR', qty: 1, unitPrice: 85.00, subtotal: 85.00, discount: 0.00, total: 85.00 },
            { id: '3', serialNo: sn, partNo: 'PN-LABOR-01', partDescription: 'Professional Technical Service', warrantyType: 'OUT_OF_WARR', qty: 1, unitPrice: 75.00 + i, subtotal: 75.00 + i, discount: 0.00, total: 75.00 + i },
          ]
        },
        kboData: generateKboData(productId, sn),
        repairDetailData: generateRepairDetailData(productId, sn),
        finalTest: [
          { 
            id: `${productId}-1`,
            testResult: 'PASS', 
            serialNo: sn, 
            rmaNo: 'RMA-77429-X', 
            testId: 'LAB-STATION-X', 
            toolVersion: 'v2.8.1_Build_2025', 
            testType: 'FUNC_VAL', 
            uploadDate: `2025/09/12 07:07:29` 
          },
        ],
        itemStatusData: itemStatusHistory,
        businessLogData: generateBusinessLogData(productId, sn),
        attachmentList: [
          {
            id: `${productId}-1`,
            fileName: 'LOG_99281.jpg',
            type: 'VISUAL_PROOF',
            comment: '',
            createDate: '45903.5512'
          }
        ],
        onSiteHistory: [
          {
            id: `${productId}-1`,
            seqNo: '1',
            type: 'Scheduled_Service',
            orgAppliedSn: 'X-9928-SAMP',
            contactDateTime: '2025-12-20 10:00:00',
            contactResult: 'Confirmed by user',
            appointmentDateTime: '2025-12-22 14:00:00',
            onSiteDistance: 'REG_01',
            appointmentTimes: '1',
            postponeReason: '',
            reScheduleReason: '',
            onSiteDateTime: '',
            arriveDateTime: '',
            finishedDateTime: '',
            onSiteResult: '',
            onSiteTimes: '',
            engineer: 'Lee P.',
            approvalStatus: 'VERIFIED'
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
    for (let i = 0; i < 5; i++) {
        items.push({
            id: `${productId}-${i}`,
            repairDetailSeq: '1',
            kboSeq: '1',
            requestType: 'PART_EXCHANGE',
            kboStatus: 'CLOSED',
            kboAction: 'SWAPPED',
            kboCharge: 'PAID',
            orderType: 'Auto_Process',
            partGroup: 'DISPLAY_UNIT',
            brandOrgSn: `SN-OLD-${productId}-${i}`,
            orgPn: 'PN-992-001',
            orgPnDesc: "Hi-Res Display Panel 240Hz",
            brandNewSn: `SN-NEW-${productId}-${i}`,
            newPn: 'PN-992-001-REV',
            newPnDesc: "Hi-Res Display Panel 240Hz",
            applyDate: '2025/9/3 08:30',
            allocatedDate: '2025/9/3 08:35',
            bookDate: '2025/9/9 10:20',
            readyDate: '2025/9/9 10:20',
            kboNo: 'ORDER-992812-X',
            ecd: ''
        });
    }
    return items;
};
  
function generateRepairDetailData(productId: number, sn: string): RepairDetailItem[] {
    const items: RepairDetailItem[] = [];
    for (let i = 0; i < 5; i++) {
        items.push({
            id: `${productId}-${i}`,
            repairDetailSeq: '1',
            kboSeq: '',
            claimCode: 'Component failure / structural stress noted during inspection',
            problemGroup: 'Functional Analysis',
            problemCode: 'Surface damage to internal connective elements',
            actionGroup: 'Standard Fix',
            actionCode: 'Replacement of identified non-conforming part',
            actionSubReasonCode: 'Modular swap completed',
            orgSn: `SAMP-ORG-${i}`,
            orgPartSn: 'PART-ABC-1',
            orgPartDesc: "Secondary logic board assembly",
            newSn: `SAMP-NEW-${i}`,
            newPartSn: 'PART-ABC-1-V2',
            newPartDesc: "Secondary logic board assembly",
            exceptionCode: '',
            exceptionSubReasonCode: '',
            repairEng: 'Jordan Smith',
            modifyDate: '2025/9/11'
        });
    }
    return items;
};

function generateBusinessLogData(productId: number, sn: string): BusinessLogItem[] {
    const operators = ["Operator-A", "Operator-B", "Tech-X", "Jordan Smith", "Taylor Reed", "Casey Lane", "Riley Brooks"];
    
    const logs: BusinessLogItem[] = [];
    
    logs.push({
        id: `${productId}-1`,
        time: `2025-08-21 11:00:00`,
        operator: operators[productId % 7],
        operating: 'Initialize RMA',
        operatingUnit: `RMA-UNIT-992`,
        manipulateObjects: sn,
        description: `Synthetic system entry for SN ${sn}.`
    });
    logs.push({
        id: `${productId}-2`,
        time: `2025-08-22 09:30:00`,
        operator: operators[(productId + 1) % 7],
        operating: 'Logistics Assigned',
        operatingUnit: `RMA-UNIT-992`,
        manipulateObjects: sn,
        description: 'Tracking label generated for inbound shipment.'
    });

    const newLogs: Omit<BusinessLogItem, 'id'>[] = [
        {
          "time":"2025-11-05 15:54:07",
          "operator":"Pat Walker",
          "operating":"Access_View",
          "operatingUnit":"SYS_RMA",
          "manipulateObjects":"RMA-77429-X",
          "description":""
        },
        {
          "time":"2025-09-29 12:10:23",
          "operator":"Riley Brooks",
          "operating":"Status_Check",
          "operatingUnit":"SYS_RMA",
          "manipulateObjects":"RMA-77429-X",
          "description":""
        },
        {
          "time":"2025-08-21 16:34:40",
          "operator":"Alex Morgan",
          "operating":"Automatic_Draft_RMA",
          "operatingUnit":"SYS_RMA",
          "manipulateObjects":"RMA-77429-X",
          "description":"Synthetic generated: Claim category = Structural / Cosmetic; Details = Surface wear identified during intake."
        }
    ];

    newLogs.forEach((item, idx) => {
        logs.push({
            id: `${productId}-log-${idx}`,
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
