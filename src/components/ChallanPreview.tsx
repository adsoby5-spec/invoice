import habibaLogo from '../assets/habiba-fashion-logo.png';
import { CompanyInfo, InvoiceItem } from '../types';
import { formatNumber } from '../utils/amountToWords';

interface ChallanPreviewProps {
  docNumber: string;
  docDate: string;
  clientName: string;
  deliveryAddress: string;
  company: CompanyInfo;
  items: InvoiceItem[];
  totalQty: number;
  compact?: boolean;
}

/** Renders the Delivery Challan sheet (supports A4 and responsive mobile modes). */
export function ChallanPreview({
  docNumber,
  docDate,
  clientName,
  deliveryAddress,
  company,
  items,
  totalQty,
  compact = false,
}: ChallanPreviewProps) {
  return (
    <div
      className={`relative bg-white shadow-lg overflow-hidden flex flex-col print:shadow-none print:w-full print:min-h-[295mm] print:rounded-none ${
        compact ? 'min-h-0 rounded-xl' : 'min-h-[1040px]'
      }`}
    >
      <div
        className={`flex-1 relative z-10 w-full max-w-[820px] mx-auto flex flex-col print:px-12 print:py-11 ${
          compact ? 'px-4 py-6' : 'px-12 py-11'
        }`}
      >
        {/* Header: Centered boxed title + Top-Right Logo */}
        {compact ? (
          <div className="flex flex-col items-center gap-3 mb-6">
            <img
              src={habibaLogo}
              alt={company.name}
              className="h-10 w-auto object-contain"
            />
            <div className="border-[1.5px] border-black bg-[#f3f6fa] px-6 py-1.5 text-center">
              <h1 className="text-lg font-bold tracking-wide text-black uppercase whitespace-nowrap">
                DELIVERY CHALLAN
              </h1>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 mb-12">
            <div />
            <div className="flex justify-center pt-1">
              <div className="border-[1.5px] border-black bg-[#f3f6fa] px-7 py-1.5 text-center">
                <h1 className="text-2xl font-bold tracking-wide text-black uppercase whitespace-nowrap">
                  DELIVERY CHALLAN
                </h1>
              </div>
            </div>
            <div className="flex justify-end items-start">
              <img
                src={habibaLogo}
                alt={company.name}
                className="h-11 w-auto object-contain"
              />
            </div>
          </div>
        )}

        {/* Metadata & Delivery Recipient */}
        <div
          className={`flex justify-between items-start print:flex-row print:gap-8 print:mb-14 print:px-2 ${
            compact ? 'flex-col gap-5 mb-6 px-0' : 'flex-row gap-8 mb-14 px-2'
          }`}
        >
          <div className="space-y-2 text-sm">
            <div className="flex items-baseline">
              <span className="font-bold text-black w-28 shrink-0">Challan No:</span>
              <span className="font-bold text-brand-orange break-all">{docNumber}</span>
            </div>
            <div className="flex items-baseline">
              <span className="font-bold text-black w-28 shrink-0">Date:</span>
              <span className="text-gray-600">{docDate}</span>
            </div>
          </div>

          <div className={`text-sm print:w-[260px] ${compact ? 'w-full' : 'w-[260px]'}`}>
            <p className="font-bold text-black mb-1.5">Delivery To:</p>
            <p className="font-bold text-black mb-2 break-words">{clientName || 'Client Name'}</p>
            <p className="font-bold text-xs text-gray-800 mb-0.5">Delivery Address:</p>
            <p className="text-xs text-gray-600 whitespace-pre-line leading-relaxed break-words">
              {deliveryAddress || '—'}
            </p>
          </div>
        </div>

        {/* Bordered Delivery Challan Table */}
        <div className={compact ? 'mb-3 overflow-x-auto pb-1' : 'mb-3'}>
          <table
            className={`w-full border-collapse border-[1.5px] border-black text-xs ${
              compact ? 'min-w-[540px]' : ''
            }`}
          >
            <thead>
              <tr className="bg-[#b5b5b5] text-black font-bold uppercase text-center">
                <th className="border border-black px-2 py-2.5 w-10">NO.</th>
                <th className="border border-black px-2 py-2.5 w-24">ORDER NO.</th>
                <th className="border border-black px-3 py-2.5">DESCRIPTION</th>
                <th className="border border-black px-2 py-2.5 w-14">PLY</th>
                <th className="border border-black px-2 py-2.5 w-28">QUANTITY</th>
                <th className="border border-black px-2 py-2.5 w-28 leading-tight">
                  NO. OF
                  <br />
                  PACKAGES
                </th>
                <th className="border border-black px-2 py-2.5 w-24">REMARKS</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr
                  key={item.id}
                  className={index % 2 === 0 ? 'bg-[#f4efe6]' : 'bg-white'}
                >
                  <td className="border border-black px-2 py-2.5 text-center text-gray-700">
                    {index + 1}
                  </td>
                  <td className="border border-black px-2 py-2.5 text-center font-bold text-black">
                    {item.orderNo || '-'}
                  </td>
                  <td className="border border-black px-3 py-2.5 text-left text-gray-700">
                    {item.description || 'Item Description'}
                  </td>
                  <td className="border border-black px-2 py-2.5 text-center text-gray-700">
                    {item.ply || '-'}
                  </td>
                  <td className="border border-black px-2 py-2.5 text-center font-bold text-black">
                    {formatNumber(item.qty)} Pcs.
                  </td>
                  <td className="border border-black px-2 py-2.5 text-center text-gray-700">
                    {item.packages || '-'}
                  </td>
                  <td className="border border-black px-2 py-2.5 text-left text-gray-700">
                    {item.remarks}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Total Quantity & Receipt Note */}
        <div className={`flex justify-end mt-3 ${compact ? 'pr-0' : 'pr-6'}`}>
          <p className="text-sm font-bold text-black">
            Total Quantity = {formatNumber(totalQty)} Pcs.
          </p>
        </div>
        <p className={`mt-2 text-xs italic text-gray-800 ${compact ? 'px-0' : 'px-4'}`}>
          Received the above goods in order and good conditions.
        </p>

        {/* Signature Row */}
        <div
          className={`mt-auto flex justify-between items-start print:flex-row print:pt-24 print:pb-10 print:px-4 print:gap-8 ${
            compact ? 'flex-col items-center pt-10 pb-6 px-0 gap-7' : 'flex-row pt-24 pb-10 px-4 gap-8'
          }`}
        >
          <div className="w-52 border-t-[1.5px] border-black" />
          <div className="text-center">
            <div className="w-56 border-t-[1.5px] border-black mb-1.5" />
            <p className="text-xs font-bold text-black">For: {company.name}</p>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`text-center font-bold text-black leading-relaxed pt-2 break-words print:text-[11px] ${
            compact ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          <p>
            Office &amp; Factory: {company.address} | Website: {company.website}
          </p>
          <p>
            Mobile Number: {company.phone}, E-mail: {company.email}
          </p>
        </div>
      </div>
    </div>
  );
}
