import type { Metadata } from 'next';
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { buildChatHref } from '@/lib/booking';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact — Tidewood Retreats',
  description:
    'Speak with the Tidewood Retreats reservations desk by enquiry form, phone call, chat, or email.',
};

export default function ContactPage() {
  const chatHref = buildChatHref(
    'Hello Tidewood Retreats, I have an enquiry about planning a stay.'
  );

  return (
    <div className="w-full pb-20 md:pb-24">
      <section className="tw-container pt-10 md:pt-14 pb-8 md:pb-12">
        <p className="text-[14px] font-medium text-[#B39272]">Contact</p>
        <h1 className="mt-2 tw-section-title md:text-[clamp(2.4rem,4vw,3.75rem)] text-[#132230]">
          Speak with our reservations desk
        </h1>
        <p className="mt-3 tw-body text-[#66717A] max-w-[620px]">
          Plan a single stay, pair two landscapes, or ask about transfers and private dining. Every message is handled directly by our Mumbai desk.
        </p>
      </section>

      <section className="tw-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <a
              href={SITE_CONFIG.phoneHref}
              className="group rounded-xl border border-[#E5DED4] bg-white p-6 flex items-start justify-between gap-4 hover:border-[#132230] transition-colors"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2ECE3] text-[#132230] shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[18px] font-medium text-[#132230]">Call us</h2>
                  <p className="mt-1 text-[16px] font-medium text-[#132230] tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#66717A]">{SITE_CONFIG.hours}</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-[#66717A] group-hover:text-[#132230] group-hover:translate-x-1 transition-all shrink-0 mt-1" aria-hidden="true" />
            </a>

            <a
              href={chatHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-[#E5DED4] bg-white p-6 flex items-start justify-between gap-4 hover:border-[#132230] transition-colors"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2ECE3] text-[#132230] shrink-0">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[18px] font-medium text-[#132230]">Chat with us</h2>
                  <p className="mt-1 text-[15px] text-[#66717A]">
                    Start a prefilled conversation for quick date and rate checks.
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-[#66717A] group-hover:text-[#132230] group-hover:translate-x-1 transition-all shrink-0 mt-1" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.emailHref}
              className="group rounded-xl border border-[#E5DED4] bg-white p-6 flex items-start justify-between gap-4 hover:border-[#132230] transition-colors"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2ECE3] text-[#132230] shrink-0">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[18px] font-medium text-[#132230]">Email</h2>
                  <p className="mt-1 text-[15px] font-medium text-[#132230] break-all">
                    {SITE_CONFIG.email}
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#66717A]">
                    For multi-suite bookings and private retreats.
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-[#66717A] group-hover:text-[#132230] group-hover:translate-x-1 transition-all shrink-0 mt-1" aria-hidden="true" />
            </a>

            <div className="rounded-xl bg-[#F2ECE3] border border-[#E5DED4] p-6 flex flex-col gap-3">
              <div className="flex items-start gap-3 text-[15px] text-[#132230]">
                <MapPin className="h-4 w-4 text-[#B39272] shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.officeAddress}</span>
              </div>
              <div className="flex items-start gap-3 text-[15px] text-[#66717A]">
                <Clock className="h-4 w-4 text-[#B39272] shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.hours}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
