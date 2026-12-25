'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { RATE_PLANS, type Resort } from '@/lib/resorts';
import { SITE_CONFIG } from '@/lib/config';
import {
  buildChatHref,
  calculateNights,
  calculateStayEstimate,
  formatINR,
  getDefaultDates,
  submitToWeb3Forms,
  validateBookingInput,
} from '@/lib/booking';

interface ResortBookingCardProps {
  resort: Resort;
}

export function ResortBookingCard({ resort }: ResortBookingCardProps) {
  const defaults = useMemo(() => getDefaultDates(14, 2), []);
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(Math.min(2, resort.maxGuests));
  const [ratePlanId, setRatePlanId] = useState<'regular' | 'breakfast' | 'retreat'>('regular');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const selectedPlan = RATE_PLANS.find((p) => p.id === ratePlanId) || RATE_PLANS[0];
  const nights = calculateNights(checkIn, checkOut);
  const estimate = calculateStayEstimate(
    resort.pricePerNight,
    selectedPlan.multiplier,
    Math.max(1, nights),
    1
  );

  const chatHref = buildChatHref(
    `Hello Tidewood Retreats, I would like to enquire about ${resort.name} (${resort.region}) from ${checkIn} to ${checkOut} for ${guests} guests.`
  );

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    const validationErrors = validateBookingInput({
      fullName,
      email,
      phone,
      checkIn,
      checkOut,
      guests,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('loading');
    const result = await submitToWeb3Forms({
      subject: `Booking Request: ${resort.name} (${checkIn} to ${checkOut})`,
      botcheck,
      fields: {
        form_type: 'Booking Request',
        resort_name: resort.name,
        resort_region: resort.region,
        check_in: checkIn,
        check_out: checkOut,
        nights,
        guests,
        rate_plan: selectedPlan.label,
        estimated_total_inr: formatINR(estimate.total),
        guest_name: fullName.trim(),
        guest_email: email.trim(),
        guest_phone: phone.trim(),
        special_notes: notes.trim() || 'None',
      },
    });

    if (result.ok) {
      setStatus('success');
      setFeedback(result.message);
      setNotes('');
    } else {
      setStatus('error');
      setFeedback(result.message);
    }
  };

  const renderFormBody = (prefix: string) => (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
      <input
        type="text"
        name="botcheck"
        value={botcheck}
        onChange={(e) => setBotcheck(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="rounded-xl border border-[#E5DED4] bg-white p-3.5 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor={`${prefix}-checkin`}
              className="flex items-center gap-1.5 text-[12px] font-medium text-[#66717A] mb-1"
            >
              <Calendar className="h-3.5 w-3.5 text-[#B39272]" aria-hidden="true" />
              <span>Check in</span>
            </label>
            <input
              id={`${prefix}-checkin`}
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full min-h-[42px] rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-2.5 text-[13px] font-medium text-[#132230] tabular-nums focus:border-[#132230] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor={`${prefix}-checkout`}
              className="flex items-center gap-1.5 text-[12px] font-medium text-[#66717A] mb-1"
            >
              <Calendar className="h-3.5 w-3.5 text-[#B39272]" aria-hidden="true" />
              <span>Check out</span>
            </label>
            <input
              id={`${prefix}-checkout`}
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full min-h-[42px] rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-2.5 text-[13px] font-medium text-[#132230] tabular-nums focus:border-[#132230] focus:outline-none"
            />
          </div>
        </div>
        {errors.dates && (
          <p role="alert" className="text-[12px] text-red-700">
            {errors.dates}
          </p>
        )}

        <div className="pt-2 border-t border-[#E5DED4]/80">
          <label
            htmlFor={`${prefix}-guests`}
            className="flex items-center gap-1.5 text-[12px] font-medium text-[#66717A] mb-1"
          >
            <Users className="h-3.5 w-3.5 text-[#B39272]" aria-hidden="true" />
            <span>Guests</span>
          </label>
          <select
            id={`${prefix}-guests`}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full min-h-[42px] rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-3 text-[14px] font-medium text-[#132230] focus:border-[#132230] focus:outline-none"
          >
            {Array.from({ length: resort.maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                1 Suite, {n} {n === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>

        <div className="pt-2 border-t border-[#E5DED4]/80">
          <label
            htmlFor={`${prefix}-rate`}
            className="flex items-center gap-1.5 text-[12px] font-medium text-[#66717A] mb-1"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#B39272]" aria-hidden="true" />
            <span>Rate option</span>
          </label>
          <select
            id={`${prefix}-rate`}
            value={ratePlanId}
            onChange={(e) =>
              setRatePlanId(e.target.value as 'regular' | 'breakfast' | 'retreat')
            }
            className="w-full min-h-[42px] rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-3 text-[14px] font-medium text-[#132230] focus:border-[#132230] focus:outline-none"
          >
            {RATE_PLANS.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-[12px] text-[#66717A]">{selectedPlan.description}</p>
        </div>
      </div>

      {/* Contact fields */}
      <div className="flex flex-col gap-2.5">
        <div>
          <label htmlFor={`${prefix}-name`} className="block text-[12px] font-medium text-[#66717A] mb-1">
            Full name
          </label>
          <input
            id={`${prefix}-name`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full min-h-[44px] rounded-lg border border-[#E5DED4] bg-white px-3.5 text-[14px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none"
          />
          {errors.fullName && (
            <p role="alert" className="mt-1 text-[12px] text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label htmlFor={`${prefix}-email`} className="block text-[12px] font-medium text-[#66717A] mb-1">
              Email
            </label>
            <input
              id={`${prefix}-email`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full min-h-[44px] rounded-lg border border-[#E5DED4] bg-white px-3 text-[14px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none"
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-[12px] text-red-700">
                {errors.email}
              </p>
            )}
          </div>
          <div>
            <label htmlFor={`${prefix}-phone`} className="block text-[12px] font-medium text-[#66717A] mb-1">
              Phone
            </label>
            <input
              id={`${prefix}-phone`}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98..."
              className="w-full min-h-[44px] rounded-lg border border-[#E5DED4] bg-white px-3 text-[14px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none"
            />
            {errors.phone && (
              <p role="alert" className="mt-1 text-[12px] text-red-700">
                {errors.phone}
              </p>
            )}
          </div>
        </div>
        <div>
          <label htmlFor={`${prefix}-notes`} className="block text-[12px] font-medium text-[#66717A] mb-1">
            Special requests (optional)
          </label>
          <textarea
            id={`${prefix}-notes`}
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Airport transfer, celebration, dietary notes..."
            className="w-full rounded-lg border border-[#E5DED4] bg-white px-3.5 py-2.5 text-[14px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none resize-none"
          />
        </div>
      </div>

      {/* Pricing summary */}
      <div className="pt-2 border-t border-[#E5DED4] flex flex-col gap-1.5 text-[14px]">
        <div className="flex items-center justify-between text-[#66717A]">
          <span>
            {formatINR(estimate.nightlyRate)} × {Math.max(1, nights)}{' '}
            {nights === 1 ? 'night' : 'nights'}
          </span>
          <span className="tabular-nums text-[#132230]">{formatINR(estimate.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-[#66717A]">
          <span>Estimated GST (18%)</span>
          <span className="tabular-nums text-[#132230]">{formatINR(estimate.taxes)}</span>
        </div>
        <div className="mt-1.5 pt-2 border-t border-[#E5DED4] flex items-center justify-between">
          <span className="text-[15px] font-medium text-[#132230]">Estimated total</span>
          <span className="text-[20px] font-semibold text-[#132230] tabular-nums">
            {formatINR(estimate.total)}
          </span>
        </div>
      </div>

      {status === 'success' && (
        <div className="rounded-lg bg-[#F2ECE3] border border-[#B39272]/50 px-3.5 py-3 text-[13px] text-[#132230] flex items-start gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#132230] shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === 'error' && feedback && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-3 text-[13px] text-red-800 flex items-start gap-2"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Primary actions: Send booking request + Call to book */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#132230] px-5 text-[15px] font-medium text-[#FCFAF7] transition-colors hover:bg-[#B39272] hover:text-[#132230] disabled:opacity-60"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending request...</span>
          </>
        ) : (
          <span>Send booking request</span>
        )}
      </button>

      <a
        href={SITE_CONFIG.phoneHref}
        className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg border border-[#132230] bg-transparent px-5 text-[14px] font-medium text-[#132230] transition-colors hover:bg-[#F2ECE3]"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span>Call to book</span>
      </a>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <a
          href={chatHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DED4] bg-white px-3 text-[13px] font-medium text-[#132230] hover:bg-[#F2ECE3] transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#B39272]" aria-hidden="true" />
          <span>Chat with us</span>
        </a>
        <a
          href={`${SITE_CONFIG.emailHref}?subject=${encodeURIComponent(`Booking enquiry: ${resort.name}`)}`}
          className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DED4] bg-white px-3 text-[13px] font-medium text-[#132230] hover:bg-[#F2ECE3] transition-colors"
        >
          <Mail className="h-4 w-4 text-[#B39272]" aria-hidden="true" />
          <span>Email us</span>
        </a>
      </div>
    </form>
  );

  return (
    <>
      {/* Desktop sticky booking card */}
      <aside
        aria-label="Booking details"
        className="hidden lg:block sticky top-[96px] rounded-xl border border-[#E5DED4] bg-[#FCFAF7] p-6"
      >
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#132230]">
            Details
          </h2>
          <p className="text-[14px] text-[#66717A] tabular-nums">
            <span className="text-[18px] font-semibold text-[#132230]">
              {formatINR(resort.pricePerNight)}
            </span>{' '}
            / night
          </p>
        </div>
        {renderFormBody('desktop-book')}
      </aside>

      {/* Mobile sticky bottom Book bar (compact <= 15% height) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[#E5DED4] bg-[#FCFAF7]/98 backdrop-blur-md px-5 py-3 flex items-center justify-between gap-4 shadow-[0_-8px_24px_rgba(19,34,48,0.08)]">
        <div>
          <p className="text-[18px] font-semibold text-[#132230] leading-tight tabular-nums">
            {formatINR(resort.pricePerNight)}{' '}
            <span className="text-[13px] font-normal text-[#66717A]">/ night</span>
          </p>
          <p className="text-[12px] text-[#66717A] truncate">{resort.name}</p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="min-h-[46px] rounded-full bg-[#132230] px-7 text-[15px] font-medium text-[#FCFAF7] hover:bg-[#B39272] hover:text-[#132230] transition-colors shrink-0"
        >
          Book
        </button>
      </div>

      {/* Mobile bottom drawer booking form */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-250 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <button
          type="button"
          aria-label="Close booking drawer"
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-[#132230]/50 backdrop-blur-[2px]"
          tabIndex={mobileOpen ? 0 : -1}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Book ${resort.name}`}
          className={`fixed left-0 right-0 bottom-0 max-h-[90vh] overflow-y-auto rounded-t-2xl bg-[#FCFAF7] border-t border-[#E5DED4] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-[#FCFAF7] border-b border-[#E5DED4]">
            <div>
              <h2 className="text-[18px] font-semibold text-[#132230]">
                Book {resort.name}
              </h2>
              <p className="text-[12px] text-[#66717A]">
                {formatINR(estimate.nightlyRate)} / night · {resort.region}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close booking panel"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DED4] text-[#132230]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-5 pb-8">{renderFormBody('mobile-book')}</div>
        </div>
      </div>
    </>
  );
}
