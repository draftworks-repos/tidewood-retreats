'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, X } from 'lucide-react';
import { ASSETS } from '@/lib/resorts';
import { isValidEmail, submitToWeb3Forms } from '@/lib/booking';
import { SafeImage } from './SafeImage';

export function GuestListSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredRegion, setPreferredRegion] = useState('Coastal & Islands');
  const [botcheck, setBotcheck] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFeedback('');

    if (fullName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    const result = await submitToWeb3Forms({
      subject: `Tidewood Guest List Signup — ${fullName.trim()}`,
      botcheck,
      fields: {
        form_type: 'Guest List',
        full_name: fullName.trim(),
        email: email.trim(),
        preferred_region: preferredRegion,
      },
    });

    if (result.ok) {
      setStatus('success');
      setFeedback(result.message);
      setFullName('');
      setEmail('');
    } else {
      setStatus('error');
      setFeedback(result.message);
    }
  };

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-7">
        <div className="lg:col-span-7">
          <p className="text-[14px] font-medium text-[#B39272]">Guest list</p>
          <h2 className="mt-2 tw-section-title text-[#132230]">
            Join the guest list
          </h2>
        </div>
        <div className="lg:col-span-5 lg:text-right">
          <p className="tw-body text-[#66717A] lg:ml-auto max-w-[440px]">
            Receive seasonal notes, quiet opening windows, and subscriber-only retreat rates across all eight homes.
          </p>
        </div>
      </div>

      <div className="relative aspect-[16/10] sm:aspect-[16/8.2] lg:aspect-[16/6.8] w-full overflow-hidden rounded-xl bg-[#F2ECE3]">
        <SafeImage
          src={ASSETS.cta_pool}
          alt="Tidewood evening infinity pool illuminated by warm lantern light"
          fallbackLabel="cta_pool"
          sizes="(max-width: 1680px) 100vw, 1600px"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-[#132230]/32"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setError('');
              setFeedback('');
              setModalOpen(true);
            }}
            className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#FCFAF7] px-8 py-3 text-[15px] font-medium text-[#132230] shadow-lg transition-colors duration-200 hover:bg-[#132230] hover:text-[#FCFAF7]"
          >
            <span>Join the guest list</span>
            <span className="tw-btn-arrow" aria-hidden="true">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close guest list modal"
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-[#132230]/55 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="guest-list-title"
            className="relative z-10 w-full max-w-[480px] rounded-xl bg-[#FCFAF7] p-6 sm:p-8 shadow-2xl border border-[#E5DED4]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[13px] font-medium text-[#B39272]">Tidewood Dispatch</p>
                <h3 id="guest-list-title" className="mt-1 text-[26px] font-medium tracking-[-0.02em] text-[#132230]">
                  Join the guest list
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DED4] text-[#132230] hover:bg-[#F2ECE3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {status === 'success' ? (
              <div className="mt-6 rounded-xl bg-[#F2ECE3] p-5 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#132230] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[15px] font-medium text-[#132230]">You are on the list</p>
                  <p className="mt-1 text-[14px] text-[#66717A]">{feedback}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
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
                  <label htmlFor="gl-name" className="block text-[13px] font-medium text-[#132230] mb-1.5">
                    Full name
                  </label>
                  <input
                    id="gl-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Rao"
                    className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-white px-4 text-[15px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gl-email" className="block text-[13px] font-medium text-[#132230] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="gl-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-white px-4 text-[15px] text-[#132230] placeholder:text-[#66717A]/60 focus:border-[#132230] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gl-region" className="block text-[13px] font-medium text-[#132230] mb-1.5">
                    Preferred landscape
                  </label>
                  <select
                    id="gl-region"
                    value={preferredRegion}
                    onChange={(e) => setPreferredRegion(e.target.value)}
                    className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-white px-4 text-[15px] text-[#132230] focus:border-[#132230] focus:outline-none"
                  >
                    <option value="Coastal & Islands">Coastal &amp; Islands (Goa, Andaman)</option>
                    <option value="Backwater & Forest">Backwater &amp; Forest (Kerala, Coorg)</option>
                    <option value="Mountains & River">Mountains &amp; River (Manali, Rishikesh)</option>
                    <option value="Heritage & Desert">Heritage &amp; Desert (Udaipur, Jaisalmer)</option>
                  </select>
                </div>

                {error && (
                  <p role="alert" className="flex items-center gap-2 text-[14px] text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                {status === 'error' && feedback && (
                  <p role="alert" className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-[13px] text-red-800 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{feedback}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="mt-1 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#132230] px-6 text-[15px] font-medium text-[#FCFAF7] transition-colors hover:bg-[#B39272] hover:text-[#132230] disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending request...</span>
                    </>
                  ) : (
                    <>
                      <span>Join the guest list</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
