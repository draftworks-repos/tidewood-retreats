import { SITE_CONFIG } from './config';
import type { Resort, StayType } from './resorts';

export interface ResortFilterState {
  destination: string;
  stayType: StayType | 'All';
  maxPrice: number;
}

export interface BookingValidationInput {
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface ContactValidationInput {
  fullName: string;
  email: string;
  message: string;
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
}

export function calculateStayEstimate(
  basePricePerNight: number,
  multiplier: number,
  nights: number,
  rooms = 1
): {
  nightlyRate: number;
  subtotal: number;
  taxes: number;
  total: number;
} {
  const safeNights = Math.max(0, nights);
  const safeRooms = Math.max(1, rooms);
  const nightlyRate = Math.round(basePricePerNight * multiplier);
  const subtotal = nightlyRate * safeNights * safeRooms;
  const taxes = Math.round(subtotal * 0.18);
  return {
    nightlyRate,
    subtotal,
    taxes,
    total: subtotal + taxes,
  };
}

export function filterResorts(resorts: Resort[], filters: ResortFilterState): Resort[] {
  return resorts.filter((resort) => {
    if (
      filters.destination &&
      filters.destination !== 'All' &&
      resort.destination.toLowerCase() !== filters.destination.toLowerCase()
    ) {
      return false;
    }
    if (filters.stayType !== 'All' && resort.stayType !== filters.stayType) {
      return false;
    }
    if (resort.pricePerNight > filters.maxPrice) {
      return false;
    }
    return true;
  });
}

export function countActiveFilters(
  filters: ResortFilterState,
  defaultMaxPrice: number
): number {
  let count = 0;
  if (filters.destination && filters.destination !== 'All') count += 1;
  if (filters.stayType !== 'All') count += 1;
  if (filters.maxPrice < defaultMaxPrice) count += 1;
  return count;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateBookingInput(input: BookingValidationInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 8) {
    errors.phone = 'Please enter a reachable phone number.';
  }
  const nights = calculateNights(input.checkIn, input.checkOut);
  if (!input.checkIn || !input.checkOut || nights <= 0) {
    errors.dates = 'Check-out date must be after check-in.';
  }
  if (input.guests < 1 || input.guests > 12) {
    errors.guests = 'Select between 1 and 12 guests.';
  }
  return errors;
}

export function validateContactInput(input: ContactValidationInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please add a short note (at least 10 characters).';
  }
  return errors;
}

export function buildChatHref(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function getDefaultDates(offsetStartDays = 14, stayNights = 2): {
  checkIn: string;
  checkOut: string;
} {
  const start = new Date();
  start.setDate(start.getDate() + offsetStartDays);
  const end = new Date(start);
  end.setDate(end.getDate() + stayNights);

  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return {
    checkIn: fmt(start),
    checkOut: fmt(end),
  };
}

export async function submitToWeb3Forms(payload: {
  subject: string;
  botcheck?: string;
  fields: Record<string, string | number | boolean | undefined>;
}): Promise<{ ok: boolean; message: string }> {
  // Honeypot trap: never send spam, silently stop without claiming live API success if empty
  if (payload.botcheck && payload.botcheck.trim().length > 0) {
    return { ok: false, message: 'Submission rejected. Please refresh and try again.' };
  }

  const accessKey = SITE_CONFIG.web3FormsAccessKey;
  if (!accessKey || accessKey.startsWith('REPLACE_WITH_')) {
    return {
      ok: false,
      message:
        'Form endpoint is awaiting a live Web3Forms access key in lib/config.ts. Please call or chat with us directly.',
    };
  }

  try {
    const response = await fetch(SITE_CONFIG.web3FormsEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: payload.subject,
        from_name: SITE_CONFIG.brandName,
        botcheck: '',
        ...payload.fields,
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (response.ok && data && data.success === true) {
      return {
        ok: true,
        message:
          data.message ||
          'Thank you — our reservations desk received your request and will reply shortly.',
      };
    }

    return {
      ok: false,
      message:
        data?.message ||
        'We could not confirm your submission right now. Please try again or call us directly.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Unable to reach the booking service. Please check your connection, call us, or use Chat.',
    };
  }
}
