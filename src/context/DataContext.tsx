import React, { createContext, useContext } from "react";
import type { CompanyData } from "../types/dataTypes";
import type { PurchaseOrderForm } from "../types/dataTypes";
import type { Agreement } from "../types/dataTypes";
import type { AgreementRuleTradeIn } from "../types/dataTypes";
import companyData from "../data/companyDetails.json";
import purchaseOrderDetails from "../data/purchaseOrderDetails.json";
import purchaseAgreement from "../data/aggrement.json";
import purchaseAgreementTradeIn from "../data/agreementTradeIn.json";

interface ProviderProps {
  children: React.ReactNode;
}

interface AppData {
  company: CompanyData;
  purchaseOrder: PurchaseOrderForm;
  aggrement:Agreement;
  agreementTradeIn:AgreementRuleTradeIn;
}

const PdfDataProvider = createContext<AppData | undefined>(undefined);

export const DataContext: React.FC<ProviderProps> = ({ children }) => {
  const value = {
    company: companyData as CompanyData,
    purchaseOrder: purchaseOrderDetails as PurchaseOrderForm,
    aggrement:purchaseAgreement as Agreement,
    agreementTradeIn:purchaseAgreementTradeIn as AgreementRuleTradeIn,
  };
  return (
    <PdfDataProvider.Provider value={value}>
      {children}
    </PdfDataProvider.Provider>
  );
};

export const useData = () => {
  const context = useContext(PdfDataProvider);
  if (context === undefined) {
    throw new Error("useData must be within the PdfDataProvider");
  }
  return context;
};
