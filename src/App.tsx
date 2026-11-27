import { ChangeEvent, useRef, useState } from 'react';
import { ChallanPreview } from './components/ChallanPreview';
import { InvoicePreview } from './components/InvoicePreview';
import { CompanyInfo, DocumentType, InvoiceItem } from './types';
import { amountToWords, formatNumber } from './utils/amountToWords';
import { formatDateForDocument, parseDocumentDateToIso } from './utils/dateFormat';
import {
  buildSettingsFilename,
  parseImportedSettings,
  serializeDocumentSettings,
} from './utils/documentSettings';

const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ExportIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const ImportIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const INITIAL_ITEMS: InvoiceItem[] = [
  {
    id: '1',
    description: 'Embroidered Three-Piece Collection (Premium Cotton)',
    unitPrice: 2500,
    qty: 20,
    orderNo: 'HF-101',
    ply: '-',
    packages: '-',
    remarks: '',
  },
  {
    id: '2',
    description: 'Festive Woven Kurti (Assorted Sizes)',
    unitPrice: 1450,
    qty: 15,
    orderNo: 'HF-102',
    ply: '-',
    packages: '-',
    remarks: '',
  },
];

export default function App() {
  // --- Document State ---
  const [docType, setDocType] = useState<DocumentType>('INVOICE');
  const [docNumber, setDocNumber] = useState('HF-1001');
  const [docDate, setDocDate] = useState('27 November, 2026');
  const [dateInputValue, setDateInputValue] = useState('2026-11-27');
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [clientName, setClientName] = useState('RJ Development');
  const [clientId, setClientId] = useState('056000');
  const [deliveryAddress, setDeliveryAddress] = useState('Dhaka, Bangladesh');

  // --- Editable Company Contact Placeholders ---
  const [company, setCompany] = useState<CompanyInfo>({
    name: 'Habiba Fashion',
    tagline: 'Destination to Your Fashion Solution',
    phone: '+880 1700-000000',
    email: 'info@habibafashion.com',
    address: 'Dhaka, Bangladesh',
    website: 'www.habibafashion.com',
    watermark: 'HABIBA FASHION',
  });
  const [showCompanySettings, setShowCompanySettings] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);
  const [transferNotice, setTransferNotice] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // --- Line Items (Independent per document type) ---
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>(() =>
    INITIAL_ITEMS.map((item) => ({ ...item })),
  );
  const [challanItems, setChallanItems] = useState<InvoiceItem[]>(() =>
    INITIAL_ITEMS.map((item) => ({ ...item })),
  );

  const activeItems = docType === 'INVOICE' ? invoiceItems : challanItems;
  const setActiveItems = docType === 'INVOICE' ? setInvoiceItems : setChallanItems;

  // --- Handlers ---
  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: '',
      unitPrice: 0,
      qty: 1,
      orderNo: '',
      ply: '-',
      packages: '-',
      remarks: '',
    };
    setActiveItems((prev) => [...prev, newItem]);
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setActiveItems((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const removeItem = (id: string) => {
    setActiveItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateCompany = (field: keyof CompanyInfo, value: string) => {
    setCompany((prev) => ({ ...prev, [field]: value }));
  };

  const handleExportSettings = () => {
    const json = serializeDocumentSettings({
      docNumber,
      docDate,
      clientName,
      clientId,
      deliveryAddress,
      company,
    });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = buildSettingsFilename(clientName, company.name);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setTransferNotice({
      type: 'success',
      message: 'Exported details (item list excluded).',
    });
  };

  const handleImportSettings = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const content = await file.text();
      const imported = parseImportedSettings(content);

      if (imported.docNumber !== undefined) setDocNumber(imported.docNumber);
      if (imported.docDate !== undefined) {
        setDocDate(imported.docDate);
        const parsedIso = parseDocumentDateToIso(imported.docDate);
        if (parsedIso) setDateInputValue(parsedIso);
      }
      if (imported.clientName !== undefined) setClientName(imported.clientName);
      if (imported.clientId !== undefined) setClientId(imported.clientId);
      if (imported.deliveryAddress !== undefined) setDeliveryAddress(imported.deliveryAddress);
      if (imported.company) {
        setCompany((prev) => ({ ...prev, ...imported.company }));
      }

      setTransferNotice({
        type: 'success',
        message: 'Imported details (item list unchanged).',
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to import settings file.';
      setTransferNotice({ type: 'error', message });
    }
  };

  // --- Calculations ---
  const subTotal = invoiceItems.reduce((acc, item) => acc + item.unitPrice * item.qty, 0);
  const totalQty = challanItems.reduce((acc, item) => acc + item.qty, 0);
  const formattedTotal = formatNumber(subTotal);
  const totalInWords = amountToWords(subTotal);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans print:p-0 print:bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 print:block print:max-w-none">

        {/* LEFT COLUMN: FORM CONTROL */}
        <div className="lg:col-span-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit lg:sticky lg:top-8 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Document Generator</h2>
              <p className="text-xs text-gray-500 mt-0.5">{company.name}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleExportSettings}
                title="Export details without item list"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md border border-gray-200 transition-colors"
              >
                <ExportIcon />
                <span>Export</span>
              </button>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                title="Import details without changing item list"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md border border-gray-200 transition-colors"
              >
                <ImportIcon />
                <span>Import</span>
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept=".json,application/json"
                aria-label="Import document settings JSON"
                onChange={handleImportSettings}
                className="hidden"
              />
            </div>
          </div>

          {transferNotice && (
            <div
              className={`mb-4 px-3 py-2 rounded-md text-xs flex items-center justify-between gap-2 ${
                transferNotice.type === 'success'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              <span>{transferNotice.message}</span>
              <button
                type="button"
                onClick={() => setTransferNotice(null)}
                aria-label="Dismiss notice"
                className="font-bold opacity-70 hover:opacity-100"
              >
                ✕
              </button>
            </div>
          )}

          {/* Toggle Invoice / Challan */}
          <div className="mb-6 bg-gray-50 p-1 rounded-lg flex">
            <button
              type="button"
              onClick={() => setDocType('INVOICE')}
              className={`flex-1 py-2 text-center text-sm font-semibold rounded-md transition-all ${
                docType === 'INVOICE'
                  ? 'bg-brand-orange text-white shadow'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Invoice
            </button>
            <button
              type="button"
              onClick={() => setDocType('CHALLAN')}
              className={`flex-1 py-2 text-center text-sm font-semibold rounded-md transition-all ${
                docType === 'CHALLAN'
                  ? 'bg-brand-orange text-white shadow'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Challan
            </button>
          </div>

          {/* Document & Client Fields */}
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {docType === 'CHALLAN' ? 'Challan No' : 'Document Number'}
              </label>
              <input
                type="text"
                value={docNumber}
                onChange={(e) => setDocNumber(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Date</label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={docDate}
                  onChange={(e) => {
                    const nextText = e.target.value;
                    setDocDate(nextText);
                    const parsed = parseDocumentDateToIso(nextText);
                    if (parsed) setDateInputValue(parsed);
                  }}
                  className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent text-sm"
                />
                <div
                  title="Choose date"
                  className="absolute right-1.5 w-7 h-7 flex items-center justify-center rounded text-gray-500 hover:text-brand-orange hover:bg-orange-50 transition-colors"
                >
                  <CalendarIcon />
                  <input
                    ref={dateInputRef}
                    type="date"
                    aria-label="Choose date"
                    value={dateInputValue}
                    onClick={() => {
                      try {
                        dateInputRef.current?.showPicker?.();
                      } catch {
                        // Native picker indicator handles click if showPicker throws.
                      }
                    }}
                    onChange={(e) => {
                      const iso = e.target.value;
                      if (!iso) return;
                      setDateInputValue(iso);
                      setDocDate(formatDateForDocument(iso));
                    }}
                    className="date-picker-input absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {docType === 'CHALLAN' ? 'Delivery To (Client Name)' : 'Client Name'}
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent text-sm"
              />
            </div>
            {docType === 'INVOICE' ? (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Client ID / Phone</label>
                <input
                  type="text"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent text-sm"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Delivery Address</label>
                <textarea
                  rows={2}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent text-sm"
                />
              </div>
            )}
          </div>

          {/* Collapsible Company Details */}
          <div className="border-t border-gray-200 pt-4 mb-6">
            <button
              type="button"
              onClick={() => setShowCompanySettings((prev) => !prev)}
              className="w-full flex items-center justify-between text-xs font-semibold text-gray-600 hover:text-gray-900 py-1"
            >
              <span>Company Contact Details (Editable)</span>
              <span>{showCompanySettings ? '▲' : '▼'}</span>
            </button>
            {showCompanySettings && (
              <div className="space-y-3 mt-3 bg-gray-50 p-3 rounded-md border border-gray-200">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={company.name}
                    onChange={(e) => updateCompany('name', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Tagline (Invoice Footer)</label>
                  <input
                    type="text"
                    value={company.tagline}
                    onChange={(e) => updateCompany('tagline', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Phone</label>
                  <input
                    type="text"
                    value={company.phone}
                    onChange={(e) => updateCompany('phone', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Email</label>
                  <input
                    type="text"
                    value={company.email}
                    onChange={(e) => updateCompany('email', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Address</label>
                  <input
                    type="text"
                    value={company.address}
                    onChange={(e) => updateCompany('address', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Website</label>
                  <input
                    type="text"
                    value={company.website}
                    onChange={(e) => updateCompany('website', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Watermark Text (Invoice)</label>
                  <input
                    type="text"
                    value={company.watermark}
                    onChange={(e) => updateCompany('watermark', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded bg-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Line Items */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-md font-bold text-gray-800">Line Items</h3>
              <button
                type="button"
                onClick={addItem}
                className="text-xs bg-gray-800 text-white px-3 py-1.5 rounded hover:bg-gray-700 transition-colors"
              >
                + Add Item
              </button>
            </div>

            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
              {activeItems.map((item) => (
                <div key={item.id} className="bg-gray-50 p-3 rounded-md border border-gray-200 relative group">
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="absolute top-2 right-2 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>

                  {docType === 'CHALLAN' && (
                    <div className="grid grid-cols-2 gap-2 mb-2 pr-5">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Order No.</label>
                        <input
                          type="text"
                          value={item.orderNo}
                          onChange={(e) => updateItem(item.id, 'orderNo', e.target.value)}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-brand-orange"
                          placeholder="P294305"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Ply</label>
                        <input
                          type="text"
                          value={item.ply}
                          onChange={(e) => updateItem(item.id, 'ply', e.target.value)}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-brand-orange"
                          placeholder="3"
                        />
                      </div>
                    </div>
                  )}

                  <div className="mb-2">
                    <label className="block text-xs text-gray-500 mb-1">Description</label>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-brand-orange"
                      placeholder="Item name..."
                    />
                  </div>

                  {docType === 'INVOICE' ? (
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Unit Price (TK)</label>
                        <input
                          type="number"
                          min={0}
                          value={item.unitPrice || ''}
                          onChange={(e) => updateItem(item.id, 'unitPrice', Number(e.target.value))}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-brand-orange"
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Qty</label>
                        <input
                          type="number"
                          min={0}
                          value={item.qty || ''}
                          onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value))}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-brand-orange"
                          placeholder="0"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Qty (Pcs.)</label>
                        <input
                          type="number"
                          min={0}
                          value={item.qty || ''}
                          onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value))}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-brand-orange"
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Packages</label>
                        <input
                          type="text"
                          value={item.packages}
                          onChange={(e) => updateItem(item.id, 'packages', e.target.value)}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-brand-orange"
                          placeholder="-"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Remarks</label>
                        <input
                          type="text"
                          value={item.remarks}
                          onChange={(e) => updateItem(item.id, 'remarks', e.target.value)}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-brand-orange"
                          placeholder="Note"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-200">
            {docType === 'INVOICE' ? (
              <>
                <div className="flex justify-between items-center text-lg font-bold text-gray-800">
                  <span>Total:</span>
                  <span>TK {formattedTotal}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-right">{totalInWords}</p>
              </>
            ) : (
              <div className="flex justify-between items-center text-lg font-bold text-gray-800">
                <span>Total Quantity:</span>
                <span>{formatNumber(totalQty)} Pcs.</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full mt-6 bg-brand-orange text-white py-2.5 rounded-md font-semibold hover:bg-orange-600 transition-colors print:hidden"
          >
            Print {docType}
          </button>
        </div>

        {/* RIGHT COLUMN: PREVIEW */}
        {docType === 'INVOICE' ? (
          <InvoicePreview
            docNumber={docNumber}
            docDate={docDate}
            clientName={clientName}
            clientId={clientId}
            company={company}
            items={invoiceItems}
            formattedTotal={formattedTotal}
            totalInWords={totalInWords}
          />
        ) : (
          <ChallanPreview
            docNumber={docNumber}
            docDate={docDate}
            clientName={clientName}
            deliveryAddress={deliveryAddress}
            company={company}
            items={challanItems}
            totalQty={totalQty}
          />
        )}
      </div>
    </div>
  );
}
