const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
const SCALES = ['', 'Thousand', 'Million', 'Billion', 'Trillion'];

function convertHundreds(num: number): string {
  const parts: string[] = [];
  const hundreds = Math.floor(num / 100);
  const remainder = num % 100;

  if (hundreds > 0) {
    parts.push(`${ONES[hundreds]} Hundred`);
  }

  if (remainder > 0) {
    if (remainder < 20) {
      parts.push(ONES[remainder]);
    } else {
      const tensPart = TENS[Math.floor(remainder / 10)];
      const onesPart = ONES[remainder % 10];
      parts.push(onesPart ? `${tensPart}-${onesPart}` : tensPart);
    }
  }

  return parts.join(' ');
}

function integerToWords(num: number): string {
  if (num === 0) return 'Zero';

  const groups: string[] = [];
  let remaining = num;
  let scaleIndex = 0;

  while (remaining > 0) {
    const chunk = remaining % 1000;
    if (chunk > 0) {
      const chunkWords = convertHundreds(chunk);
      const scale = SCALES[scaleIndex];
      groups.unshift(scale ? `${chunkWords} ${scale}` : chunkWords);
    }
    remaining = Math.floor(remaining / 1000);
    scaleIndex += 1;
  }

  return groups.join(' ');
}

/** Format a numeric amount using US grouping. */
export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 0 }).format(amount);
}

/** Format a numeric TK amount as English currency words. */
export function amountToWords(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Zero Taka Only';
  }

  const totalPaisa = Math.round(amount * 100);
  const whole = Math.floor(totalPaisa / 100);
  const paisa = totalPaisa % 100;

  if (whole === 0) {
    return `${integerToWords(paisa)} Paisa Only`;
  }
  if (paisa === 0) {
    return `${integerToWords(whole)} Taka Only`;
  }
  return `${integerToWords(whole)} Taka and ${integerToWords(paisa)} Paisa Only`;
}
