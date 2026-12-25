'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { RESORTS } from '@/lib/resorts';
import { submitToWeb3Forms, validateContactInput } from '@/lib/booking';

export function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [resort, setResort] = useState('Not decided yet');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    const validationErrors = validateContactInput({ fullName, email, message });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('loading');
    const result = await submitToWeb3Forms({
      subject: `Tidewood Enquiry — ${resort} (${fullName.trim()})`,
      botcheck,
      fields: {
        form_type: 'Contact Enquiry',
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || 'Not provided',
        resort_interest: resort,
        message: message.trim(),
      },
    });

    if (result.ok) {
      setStatus('success');
      setFeedback(result.message);
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } else {
      setStatus('error');
      setFeedback(result.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E5DED4] bg-white p-6 sm:p-8 flex flex-col gap-5"
    >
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

      <div>
        <h2 className="text-[24px] font-medium tracking-[-0.02em] text-[#132230]">
          Send an enquiry
        </h2>
        <p className="mt-1 text-[15px] text-[#66717A]">
          Our reservations desk responds personally within a few hours.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ct-name" className="block text-[13px] font-medium text-[#132230] mb-1.5">
            Full name
          </label>
          <input
            id="ct-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Rohan Kulkarni"
            className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-4 text-[15px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none"
          />
          {errors.fullName && (
            <p role="alert" className="mt-1 text-[13px] text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="ct-email" className="block text-[13px] font-medium text-[#132230] mb-1.5">
            Email address
          </label>
          <input
            id="ct-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rohan@example.com"
            className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-4 text-[15px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none"
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-[13px] text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ct-phone" className="block text-[13px] font-medium text-[#132230] mb-1.5">
            Phone (optional)
          </label>
          <input
            id="ct-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98200 00000"
            className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-4 text-[15px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="ct-resort" className="block text-[13px] font-medium text-[#132230] mb-1.5">
            Resort of interest
          </label>
          <select
            id="ct-resort"
            value={resort}
            onChange={(e) => setResort(e.target.value)}
            className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-4 text-[15px] text-[#132230] focus:border-[#132230] focus:outline-none"
          >
            <option value="Not decided yet">Not decided yet</option>
            {RESORTS.map((r) => (
              <option key={r.slug} value={`${r.name} (${r.destination})`}>
                {r.name} ({r.destination})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="ct-message" className="block text-[13px] font-medium text-[#132230] mb-1.5">
          Message
        </label>
        <textarea
          id="ct-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your preferred dates, group size, or any plans such as transfers or private dinners."
          className="w-full rounded-lg border border-[#E5DED4] bg-[#FCFAF7] px-4 py-3 text-[15px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none resize-y"
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-[13px] text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'success' && (
        <div className="rounded-lg bg-[#F2ECE3] border border-[#B39272]/50 p-4 text-[14px] text-[#132230] flex items-start gap-2.5">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === 'error' && feedback && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 border border-red-200 p-4 text-[14px] text-red-800 flex items-start gap-2.5"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="min-h-[48px] w-full sm:w-fit inline-flex items-center justify-center gap-2 rounded-full bg-[#132230] px-8 text-[15px] font-medium text-[#FCFAF7] transition-colors hover:bg-[#B39272] hover:text-[#132230] disabled:opacity-60"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending enquiry...</span>
          </>
        ) : (
          <span>Send enquiry</span>
        )}
      </button>
    </form>
  );
}
