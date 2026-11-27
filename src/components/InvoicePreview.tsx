import habibaLogo from '../assets/habiba-fashion-logo.png';
import { CompanyInfo, InvoiceItem } from '../types';
import { formatNumber } from '../utils/amountToWords';

interface InvoicePreviewProps {
  docNumber: string;
  docDate: string;
  clientName: string;
  clientId: string;
  company: CompanyInfo;
  items: InvoiceItem[];
  formattedTotal: string;
  totalInWords: string;
}

const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-white"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-white"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-white"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/** Renders the Habiba Fashion Invoice sheet layout (unchanged). */
export function InvoicePreview({
  docNumber,
  docDate,
  clientName,
  clientId,
  company,
  items,
  formattedTotal,
  totalInWords,
}: InvoicePreviewProps) {
  return (
    <div className="lg:col-span-8 relative bg-white shadow-lg overflow-hidden flex flex-col min-h-[1040px] print:shadow-none print:w-full print:min-h-[295mm] print:col-span-12">
      {/* Watermark */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.035] select-none -rotate-[32deg] z-0">
        <span className="text-[68px] sm:text-[84px] font-black tracking-[0.18em] text-gray-900 whitespace-nowrap uppercase">
          {company.watermark}
        </span>
      </div>

      <div className="p-10 md:p-12 flex-1 relative z-10 w-full max-w-[820px] mx-auto flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start gap-6 mb-10">
          <div className="pt-1">
            <img
              src={habibaLogo}
              alt={company.name}
              className="h-16 sm:h-[72px] w-auto object-contain"
            />
          </div>

          <div className="text-right shrink-0">
            <h1 className="text-4xl font-black text-brand-orange uppercase tracking-tight leading-none">
              INVOICE
            </h1>
            {/* Dark + Orange split underline bar */}
            <div className="flex items-center justify-end mt-2 mb-3">
              <div
                className="w-40 h-[5px] bg-brand-dark"
                style={{ clipPath: 'polygon(3% 0, 100% 0, 97% 100%, 0% 100%)' }}
              />
              <div
                className="w-12 h-[5px] bg-brand-orange ml-1"
                style={{ clipPath: 'polygon(8% 0, 100% 0, 92% 100%, 0% 100%)' }}
              />
            </div>

            <div className="flex flex-col items-end gap-1.5 text-[11px] text-gray-600 font-medium">
              <div className="flex items-center gap-2">
                <span>{company.phone}</span>
                <span className="bg-brand-orange text-white p-1 rounded-full">
                  <PhoneIcon />
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span>{company.email}</span>
                <span className="bg-brand-orange text-white p-1 rounded-full">
                  <MailIcon />
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span>{company.address}</span>
                <span className="bg-brand-orange text-white p-1 rounded-full">
                  <MapPinIcon />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Client Info & Meta */}
        <div className="flex justify-between items-start mb-10">
          <div>
            <p className="text-xs font-bold text-gray-500 mb-1.5">Invoice to</p>
            <div className="h-[3px] w-14 bg-brand-orange mb-3" />
            <h2 className="text-xl font-bold text-gray-900">{clientName || 'Client Name'}</h2>
            <p className="text-sm text-gray-500 mt-0.5">{clientId}</p>
          </div>
          <div className="text-sm mt-6">
            <div className="flex gap-4 mb-1">
              <span className="font-bold text-gray-800 w-24">Invoice #</span>
              <span className="text-gray-600">: {docNumber}</span>
            </div>
            <div className="flex gap-4">
              <span className="font-bold text-gray-800 w-24">Invoice Date</span>
              <span className="text-gray-600">: {docDate}</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mb-8">
          <div
            className="flex bg-gray-200 text-sm font-bold items-stretch"
            style={{ clipPath: 'polygon(1.5% 0, 100% 0, 98.5% 100%, 0% 100%)' }}
          >
            <div
              className="flex-1 bg-brand-orange text-white px-6 py-2.5"
              style={{ clipPath: 'polygon(0 0, 100% 0, 94% 100%, 0% 100%)' }}
            >
              Description
            </div>
            <div className="w-28 text-gray-800 px-4 py-2.5 text-right">Price</div>
            <div className="w-20 text-gray-800 px-3 py-2.5 text-center">Qty</div>
            <div className="w-32 text-gray-800 px-6 py-2.5 text-right">Total</div>
          </div>

          <div className="flex flex-col">
            {items.map((item, index) => (
              <div
                key={item.id}
                className={`flex items-center text-sm border-b border-gray-200 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'
                }`}
              >
                <div className="flex-1 px-6 py-3.5 text-gray-800">
                  {item.description || 'Item Description'}
                </div>
                <div className="w-28 px-4 py-3.5 text-right text-gray-700">
                  TK {formatNumber(item.unitPrice)}
                </div>
                <div className="w-20 px-3 py-3.5 text-center text-gray-700">
                  {formatNumber(item.qty)}
                </div>
                <div className="w-32 px-6 py-3.5 text-right font-medium text-gray-800">
                  TK {formatNumber(item.unitPrice * item.qty)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="flex flex-col items-end pt-2">
          <div className="flex justify-between w-full max-w-[320px] px-4 py-1.5 text-sm text-gray-600">
            <span>Sub Total</span>
            <span className="font-medium text-gray-800">TK {formattedTotal}</span>
          </div>
          <div
            className="flex justify-between items-center w-full max-w-[350px] mt-3 bg-brand-orange text-white font-bold text-lg px-8 py-2.5"
            style={{ clipPath: 'polygon(4% 0, 100% 0, 96% 100%, 0% 100%)' }}
          >
            <span className="pl-2">TOTAL</span>
            <span>TK {formattedTotal}</span>
          </div>
          <p className="mt-3 text-xs text-gray-600 text-right max-w-[420px] leading-relaxed">
            <span className="font-semibold text-gray-800">Total:</span> {totalInWords}
          </p>
        </div>

        {/* Signature Area */}
        <div className="mt-auto pt-16 pb-6 px-2 flex justify-between items-start gap-8">
          <div className="text-center">
            <div className="w-56 border-t-[1.5px] border-gray-900 mb-2" />
            <p className="text-xs font-bold text-gray-900">Received By Customer.</p>
          </div>
          <div className="text-center">
            <div className="w-60 border-t-[1.5px] border-gray-900 mb-2" />
            <p className="text-xs font-bold text-gray-900">For: {company.name}</p>
          </div>
        </div>
      </div>

      {/* Footer Banner */}
      <div className="relative mt-auto w-full h-[96px]">
        <svg
          viewBox="0 0 1000 110"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full block"
        >
          <path
            d="M 0 0 L 420 0 C 505 0, 565 30, 680 110 L 0 110 Z"
            fill="#f97316"
          />
          <path
            d="M 600 22 C 655 24, 690 54, 752 110 L 1000 110 L 1000 22 Z"
            fill="#26292c"
          />
        </svg>

        <div className="relative z-10 h-full w-full max-w-[820px] mx-auto px-10 md:px-12 flex flex-col justify-center text-white">
          <div className="max-w-[60%]">
            <p className="text-xs sm:text-[13px] font-bold tracking-wide leading-snug">
              {company.name} | {company.tagline}
            </p>
            <p className="text-[11px] text-white/90 mt-1.5 leading-snug">
              Thank you for your business! | {company.website} | {company.phone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
