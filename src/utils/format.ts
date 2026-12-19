/**
 * Formatting and validation utilities following Indian conventions.
 * - Currency: Indian Rupees (₹) with en-IN digit grouping
 * - Dates: DD/MM/YYYY
 * - Phone: +91 Indian mobile validation
 */

export function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  return `₹${rounded.toLocaleString('en-IN')}`;
}

export function formatDateIN(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateDaysBetween(startIso: string, endIso: string): number {
  if (!startIso || !endIso) return 1;
  const start = new Date(`${startIso}T00:00:00`);
  const end = new Date(`${endIso}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, diffDays);
}

/**
 * Validates an Indian mobile number (10 digits starting 6-9, optionally prefixed with +91 or 0).
 */
export function isValidIndianPhone(input: string): boolean {
  const cleaned = input.replace(/[\s\-()]/g, '');
  if (/^[6-9]\d{9}$/.test(cleaned)) return true;
  if (/^\+91[6-9]\d{9}$/.test(cleaned)) return true;
  if (/^91[6-9]\d{9}$/.test(cleaned)) return true;
  if (/^0[6-9]\d{9}$/.test(cleaned)) return true;
  return false;
}

export function formatIndianPhoneDisplay(input: string): string {
  const digits = input.replace(/\D/g, '');
  const last10 = digits.slice(-10);
  if (last10.length !== 10) return input;
  return `+91 ${last10.slice(0, 5)} ${last10.slice(5)}`;
}

export function formatTime12h(time24: string): string {
  if (!time24) return '';
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr ?? 0);
  if (Number.isNaN(h)) return time24;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function isValidEmail(email: string): boolean {
  if (!email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
