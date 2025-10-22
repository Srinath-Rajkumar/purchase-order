export interface Address {
  line1: string;
  line2: string;
  state: string;
  pincode: string;
}

export interface CompanyData {
  companyName: string;
  logo: string;
  address: Address;
}
export interface description {
  modelName: string;
  paint: string;
  engine: string;
}
export interface ProductDetail {
  productId: string;
  description: description;
  quantity: number;
  unitPrice: number;
  year: number;
  deliveryAddress: Address;
  expectedDeliveryDate: string;
}
export interface PurchaseOrderForm {
  poNumber: number;
  poData: string;
  senderName: string;
  fromAddress: Address;
  receiverName: string;
  toAddress: Address;
  productDetails: ProductDetail[];
}

export interface AgreementRule {
  ruleNumber: number;
  title: string;
  ruleDescription: string;
}

export interface Agreement {
  agreementRules: AgreementRule[];
}

export interface AgreementRuleTradeIn {
  agreementRules: AgreementRule[];
}
