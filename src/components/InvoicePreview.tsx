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
  compact?: boolean;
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

/** Renders the Habiba Fashion Invoice sheet layout (supports A4 and responsive mobile modes). */
export function InvoicePreview({
  docNumber,
  docDate,
  clientName,
  clientId,
  company,
  items,
  formattedTotal,
  totalInWords,
  compact = false,
}: InvoicePreviewProps) {
  return (
    <div
      className={`relative bg-white shadow-lg overflow-hidden flex flex-col print:shadow-none print:w-full print:min-h-[295mm] print:rounded-none ${
        compact ? 'min-h-0 rounded-xl' : 'min-h-[1040px]'
      }`}
    >
      {/* Watermark */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.035] select-none -rotate-[32deg] z-0">
        <span
          className={`font-black text-gray-900 whitespace-nowrap uppercase print:text-[84px] print:tracking-[0.18em] ${
            compact ? 'text-[36px] tracking-[0.12em]' : 'text-[84px] tracking-[0.18em]'
          }`}
        >
          {company.watermark}
        </span>
      </div>

      <div
        className={`flex-1 relative z-10 w-full max-w-[820px] mx-auto flex flex-col print:p-12 ${
          compact ? 'p-4' : 'p-12'
        }`}
      >
        {/* Header */}
        <div
          className={`flex justify-between items-start print:flex-row print:gap-6 print:mb-10 ${
            compact ? 'flex-col gap-4 mb-6' : 'flex-row gap-6 mb-10'
          }`}
        >
          <div className="pt-1 shrink-0">
            <img
              src={habibaLogo}
              alt={company.name}
              className={`w-auto object-contain print:h-[72px] ${
                compact ? 'h-12' : 'h-[72px]'
              }`}
            />
          </div>

          <div
            className={`print:w-auto print:text-right print:border-t-0 print:pt-0 ${
              compact
                ? 'w-full text-left border-t border-gray-100 pt-3'
                : 'shrink-0 text-right'
            }`}
          >
            <h1
              className={`font-black text-brand-orange uppercase tracking-tight leading-none print:text-4xl ${
                compact ? 'text-3xl' : 'text-4xl'
              }`}
            >
              INVOICE
            </h1>
            {/* Dark + Orange split underline bar */}
            <div
              className={`flex items-center mt-2 mb-3 print:justify-end ${
                compact ? 'justify-start' : 'justify-end'
              }`}
            >
              <div
                className={`h-[5px] bg-brand-dark print:w-40 ${
                  compact ? 'w-32' : 'w-40'
                }`}
                style={{ clipPath: 'polygon(3% 0, 100% 0, 97% 100%, 0% 100%)' }}
              />
              <div
                className={`h-[5px] bg-brand-orange ml-1 print:w-12 ${
                  compact ? 'w-10' : 'w-12'
                }`}
                style={{ clipPath: 'polygon(8% 0, 100% 0, 92% 100%, 0% 100%)' }}
              />
            </div>

            <div
              className={`flex flex-col gap-1.5 text-[11px] text-gray-600 font-medium print:items-end ${
                compact ? 'items-start' : 'items-end'
              }`}
            >
              <div
                className={`flex items-center gap-2 print:flex-row ${
                  compact ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <span className="break-all">{company.phone}</span>
                <span className="bg-brand-orange text-white p-1 rounded-full shrink-0">
                  <PhoneIcon />
                </span>
              </div>
              <div
                className={`flex items-center gap-2 print:flex-row ${
                  compact ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <span className="break-all">{company.email}</span>
                <span className="bg-brand-orange text-white p-1 rounded-full shrink-0">
                  <MailIcon />
                </span>
              </div>
              <div
                className={`flex items-center gap-2 print:flex-row ${
                  compact ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <span>{company.address}</span>
                <span className="bg-brand-orange text-white p-1 rounded-full shrink-0">
                  <MapPinIcon />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Client Info & Meta */}
        <div
          className={`flex justify-between items-start print:flex-row print:gap-6 print:mb-10 ${
            compact ? 'flex-col gap-4 mb-6' : 'flex-row gap-6 mb-10'
          }`}
        >
          <div className="min-w-0">
            <p className="text-xs font-bold text-gray-500 mb-1.5">Invoice to</p>
            <div className="h-[3px] w-14 bg-brand-orange mb-3" />
            <h2
              className={`font-bold text-gray-900 break-words print:text-xl ${
                compact ? 'text-lg' : 'text-xl'
              }`}
            >
              {clientName || 'Client Name'}
            </h2>
            <p className="text-sm text-gray-500 mt-0.5 break-words">{clientId}</p>
          </div>
          <div className={`text-sm print:mt-6 ${compact ? 'mt-0 w-full' : 'mt-6 shrink-0'}`}>
            <div className="flex gap-3 mb-1">
              <span className="font-bold text-gray-800 w-24 shrink-0">Invoice #</span>
              <span className="text-gray-600 break-all">: {docNumber}</span>
            </div>
            <div className="flex gap-3">
              <span className="font-bold text-gray-800 w-24 shrink-0">Invoice Date</span>
              <span className="text-gray-600">: {docDate}</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className={compact ? 'mb-6' : 'mb-8'}>
          <div
            className={`flex bg-gray-200 font-bold items-stretch print:text-sm ${
              compact ? 'text-[11px]' : 'text-sm'
            }`}
            style={{ clipPath: 'polygon(1.5% 0, 100% 0, 98.5% 100%, 0% 100%)' }}
          >
            <div
              className={`flex-1 min-w-0 bg-brand-orange text-white print:px-6 print:py-2.5 ${
                compact ? 'px-3 py-2' : 'px-6 py-2.5'
              }`}
              style={{ clipPath: 'polygon(0 0, 100% 0, 94% 100%, 0% 100%)' }}
            >
              Description
            </div>
            <div
              className={`text-gray-800 text-right shrink-0 print:w-28 print:px-4 print:py-2.5 ${
                compact ? 'w-[66px] px-1.5 py-2' : 'w-28 px-4 py-2.5'
              }`}
            >
              Price
            </div>
            <div
              className={`text-gray-800 text-center shrink-0 print:w-20 print:px-3 print:py-2.5 ${
                compact ? 'w-[36px] px-1 py-2' : 'w-20 px-3 py-2.5'
              }`}
            >
              Qty
            </div>
            <div
              className={`text-gray-800 text-right shrink-0 print:w-32 print:px-6 print:py-2.5 ${
                compact ? 'w-[78px] px-1.5 py-2' : 'w-32 px-6 py-2.5'
              }`}
            >
              Total
            </div>
          </div>

          <div className="flex flex-col">
            {items.map((item, index) => (
              <div
                key={item.id}
                className={`flex items-center border-b border-gray-200 print:text-sm ${
                  compact ? 'text-xs' : 'text-sm'
                } ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
              >
                <div
                  className={`flex-1 min-w-0 text-gray-800 break-words print:px-6 print:py-3.5 ${
                    compact ? 'px-2.5 py-2.5' : 'px-6 py-3.5'
                  }`}
                >
                  {item.description || 'Item Description'}
                </div>
                <div
                  className={`text-right text-gray-700 shrink-0 tabular-nums print:w-28 print:px-4 print:py-3.5 ${
                    compact ? 'w-[66px] px-1.5 py-2.5 text-[11px]' : 'w-28 px-4 py-3.5'
                  }`}
                >
                  TK {formatNumber(item.unitPrice)}
                </div>
                <div
                  className={`text-center text-gray-700 shrink-0 tabular-nums print:w-20 print:px-3 print:py-3.5 ${
                    compact ? 'w-[36px] px-1 py-2.5 text-[11px]' : 'w-20 px-3 py-3.5'
                  }`}
                >
                  {formatNumber(item.qty)}
                </div>
                <div
                  className={`text-right font-medium text-gray-800 shrink-0 tabular-nums print:w-32 print:px-6 print:py-3.5 ${
                    compact ? 'w-[78px] px-1.5 py-2.5 text-[11px]' : 'w-32 px-6 py-3.5'
                  }`}
                >
                  TK {formatNumber(item.unitPrice * item.qty)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="flex flex-col items-end pt-2">
          <div
            className={`flex justify-between w-full px-4 py-1.5 text-sm text-gray-600 print:max-w-[320px] ${
              compact ? 'max-w-full' : 'max-w-[320px]'
            }`}
          >
            <span>Sub Total</span>
            <span className="font-medium text-gray-800">TK {formattedTotal}</span>
          </div>
          <div
            className={`flex justify-between items-center w-full mt-3 bg-brand-orange text-white font-bold print:max-w-[350px] print:text-lg print:px-8 print:py-2.5 ${
              compact ? 'max-w-full text-base px-6 py-2' : 'max-w-[350px] text-lg px-8 py-2.5'
            }`}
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
        <div
          className={`mt-auto flex justify-between items-start print:flex-row print:pt-16 print:pb-6 print:px-2 print:gap-8 ${
            compact ? 'flex-col items-center pt-10 pb-5 gap-6' : 'flex-row pt-16 pb-6 px-2 gap-8'
          }`}
        >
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
      <div
        className={`relative mt-auto w-full print:h-[96px] print:py-0 ${
          compact ? 'min-h-[112px] py-3.5' : 'h-[96px]'
        }`}
      >
        <svg
          viewBox="0 0 1000 110"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full block"
        >
          <path
            d={
              compact
                ? 'M 0 0 L 590 0 C 655 0, 705 32, 780 110 L 0 110 Z'
                : 'M 0 0 L 420 0 C 505 0, 565 30, 680 110 L 0 110 Z'
            }
            fill="#f97316"
          />
          <path
            d={
              compact
                ? 'M 720 22 C 765 24, 800 56, 852 110 L 1000 110 L 1000 22 Z'
                : 'M 600 22 C 655 24, 690 54, 752 110 L 1000 110 L 1000 22 Z'
            }
            fill="#26292c"
          />
        </svg>

        <div
          className={`relative z-10 h-full w-full max-w-[820px] mx-auto flex flex-col justify-center text-white print:px-12 ${
            compact ? 'px-4' : 'px-12'
          }`}
        >
          <div className={compact ? 'max-w-[64%]' : 'max-w-[60%]'}>
            <p
              className={`font-bold tracking-wide leading-snug print:text-[13px] ${
                compact ? 'text-[11px]' : 'text-[13px]'
              }`}
            >
              {company.name} | {company.tagline}
            </p>
            <p
              className={`text-white/90 mt-1.5 leading-snug print:text-[11px] ${
                compact ? 'text-[10px]' : 'text-[11px]'
              }`}
            >
              Thank you for your business! | {company.website} | {company.phone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
