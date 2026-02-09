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
  },
  customerInfo: {
    contact: "C-00123",
    contactName: "Jane Smith",
    phoneLean: "02-1234-5678",
    mobileLean: "0912-345-678",
    email: "jane.smith@example.com",
    faxLean: "02-1234-5679",
    privacyPolicyClause: "Y",
    customerMemo: "Customer mentioned that the issue is intermittent. Please check carefully. They also requested a follow-up call after the repair is complete. This memo can be quite long, so it needs a modal to display fully.",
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
        modifyDate: "",
        memo: i % 10 === 0 ? "Replaced capacitor C25." : "",
        problemDescription: `Unit does not power on. No visual signs of damage. BIOS does not post. Power supply has been tested and is functional. Problem description for ${sn}. This can be a very long text describing the issue in detail, reported by the customer.`,
        repairSolution: `Initial inspection found a short on the 12V rail. Traced short to a faulty MOSFET (Q32). Replaced Q32 and tested. System now powers on and posts correctly. Running stress tests. Repair solution for ${sn}. This text describes what was done to fix the item.`,
      };
    }),
  ],
};
