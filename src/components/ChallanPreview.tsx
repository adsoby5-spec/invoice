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
}

/** Renders the Delivery Challan sheet matching the boxed-title & bordered-grid layout. */
export function ChallanPreview({
  docNumber,
  docDate,
  clientName,
  deliveryAddress,
  company,
  items,
  totalQty,
}: ChallanPreviewProps) {
  return (
    <div className="lg:col-span-8 relative bg-white shadow-lg overflow-hidden flex flex-col min-h-[1040px] print:shadow-none print:w-full print:min-h-[295mm] print:col-span-12">
      <div className="px-10 py-10 md:px-12 md:py-11 flex-1 relative z-10 w-full max-w-[820px] mx-auto flex flex-col">
        {/* Header: Centered boxed title + Top-Right Logo */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 mb-12">
          <div />
          <div className="flex justify-center pt-1">
            <div className="border-[1.5px] border-black bg-[#f3f6fa] px-7 py-1.5 text-center">
              <h1 className="text-xl sm:text-2xl font-bold tracking-wide text-black uppercase whitespace-nowrap">
                DELIVERY CHALLAN
              </h1>
            </div>
          </div>
          <div className="flex justify-end items-start">
            <img
              src={habibaLogo}
              alt={company.name}
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </div>
        </div>

        {/* Metadata & Delivery Recipient */}
        <div className="flex justify-between items-start gap-8 mb-14 px-2">
          <div className="space-y-2 text-sm">
            <div className="flex items-baseline">
              <span className="font-bold text-black w-28">Challan No:</span>
              <span className="font-bold text-brand-orange">{docNumber}</span>
            </div>
            <div className="flex items-baseline">
              <span className="font-bold text-black w-28">Date:</span>
              <span className="text-gray-600">{docDate}</span>
            </div>
          </div>

          <div className="w-[260px] text-sm">
            <p className="font-bold text-black mb-1.5">Delivery To:</p>
            <p className="font-bold text-black mb-2">{clientName || 'Client Name'}</p>
            <p className="font-bold text-xs text-gray-800 mb-0.5">Delivery Address:</p>
            <p className="text-xs text-gray-600 whitespace-pre-line leading-relaxed">
              {deliveryAddress || '—'}
            </p>
          </div>
        </div>

        {/* Bordered Delivery Challan Table */}
        <div className="mb-3">
          <table className="w-full border-collapse border-[1.5px] border-black text-xs">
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
        <div className="flex justify-end pr-6 mt-3">
          <p className="text-sm font-bold text-black">
            Total Quantity = {formatNumber(totalQty)} Pcs.
          </p>
        </div>
        <p className="mt-2 px-4 text-xs italic text-gray-800">
          Received the above goods in order and good conditions.
        </p>

        {/* Signature Row */}
        <div className="mt-auto pt-24 pb-10 px-4 flex justify-between items-start gap-8">
          <div className="w-52 border-t-[1.5px] border-black" />
          <div className="text-center">
            <div className="w-56 border-t-[1.5px] border-black mb-1.5" />
            <p className="text-xs font-bold text-black">For: {company.name}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-[11px] font-bold text-black leading-relaxed pt-2">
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
