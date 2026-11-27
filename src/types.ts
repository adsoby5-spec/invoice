export type DocumentType = 'INVOICE' | 'CHALLAN';

export interface InvoiceItem {
  id: string;
  description: string;
  unitPrice: number;
  qty: number;
  orderNo: string;
  ply: string;
  packages: string;
  remarks: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  website: string;
  watermark: string;
}
