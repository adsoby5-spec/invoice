import type { CompanyInfo } from '../types';

export interface DocumentSettingsData {
  docNumber: string;
  docDate: string;
  clientName: string;
  clientId: string;
  deliveryAddress: string;
  company: CompanyInfo;
}

interface ExportEnvelope extends DocumentSettingsData {
  version: 1;
}

const COMPANY_FIELDS: (keyof CompanyInfo)[] = [
  'name',
  'tagline',
  'phone',
  'email',
  'address',
  'website',
  'watermark',
];

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Serialize document, client, and company details (excluding product lists) to JSON. */
export function serializeDocumentSettings(data: DocumentSettingsData): string {
  const envelope: ExportEnvelope = {
    version: 1,
    docNumber: data.docNumber,
    docDate: data.docDate,
    clientName: data.clientName,
    clientId: data.clientId,
    deliveryAddress: data.deliveryAddress,
    company: {
      name: data.company.name,
      tagline: data.company.tagline,
      phone: data.company.phone,
      email: data.company.email,
      address: data.company.address,
      website: data.company.website,
      watermark: data.company.watermark,
    },
  };
  return JSON.stringify(envelope, null, 2);
}

/** Build a safe download filename for exported settings. */
export function buildSettingsFilename(clientName: string, companyName: string): string {
  const rawBase = (clientName || companyName || 'document')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${rawBase || 'document'}-details.json`;
}

/** Parse and validate imported settings JSON without touching item/product lists. */
export function parseImportedSettings(
  rawText: string,
): Partial<Omit<DocumentSettingsData, 'company'>> & { company?: Partial<CompanyInfo> } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Invalid JSON file. Please choose a valid exported settings file.');
  }

  if (!isPlainRecord(parsed)) {
    throw new Error('Invalid settings format.');
  }

  const result: Partial<Omit<DocumentSettingsData, 'company'>> & { company?: Partial<CompanyInfo> } =
    {};
  let recognizedCount = 0;

  const stringKeys = ['docNumber', 'docDate', 'clientName', 'clientId', 'deliveryAddress'] as const;
  for (const key of stringKeys) {
    if (typeof parsed[key] === 'string') {
      result[key] = parsed[key];
      recognizedCount += 1;
    }
  }

  if (isPlainRecord(parsed.company)) {
    const companyPatch: Partial<CompanyInfo> = {};
    for (const field of COMPANY_FIELDS) {
      if (typeof parsed.company[field] === 'string') {
        companyPatch[field] = parsed.company[field];
        recognizedCount += 1;
      }
    }
    if (Object.keys(companyPatch).length > 0) {
      result.company = companyPatch;
    }
  }

  if (recognizedCount === 0) {
    throw new Error('No document or company settings found in this file.');
  }

  return result;
}
