import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  HOME_DINING_EXPERIENCES,
  OFFERS,
  RESORTS,
} from '@/lib/resorts';
import { SafeImage } from '@/components/SafeImage';
import { HeroSection } from '@/components/HeroSection';
import { ResortCard } from '@/components/ResortCard';
import { Reveal } from '@/components/Reveal';
import { SpaPanel } from '@/components/SpaPanel';
import { GuestListSection } from '@/components/GuestListSection';

export default function HomePage() {
  return (
    <div className="w-full pb-20 md:pb-24">
      {/* 1. Large rounded hero (80vh on desktop, auto-height on mobile so booking bar never clips) */}
      <HeroSection />

      {/* 2. Eight resort cards (4-column desktop grid, staggered 80ms) */}
      <section className="tw-container mt-20 md:mt-28">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-[14px] font-medium text-[#B39272]">Our Collection</p>
              <h2 className="mt-1.5 tw-section-title text-[#132230]">
                Eight retreats to unwind
              </h2>
            </div>
            <Link
              href="/resorts"
              className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#132230] border-b border-[#132230]/35 hover:border-[#B39272] hover:text-[#B39272] transition-colors w-fit"
            >
              <span>Filter all 8 resorts</span>
              <span className="tw-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {RESORTS.map((resort, index) => (
            <Reveal key={resort.slug} delayMs={(index % 4) * 80}>
              <ResortCard resort={resort} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Dark spa panel */}
      <section className="tw-container mt-20 md:mt-28">
        <Reveal>
          <SpaPanel />
        </Reveal>
      </section>

      {/* 4. Dining & experiences as 3 equal cards */}
      <section className="tw-container mt-20 md:mt-28">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-[14px] font-medium text-[#B39272]">Life at Tidewood</p>
              <h2 className="mt-1.5 tw-section-title text-[#132230]">
                Dining &amp; experiences
              </h2>
            </div>
            <Link
              href="/experiences"
              className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#132230] border-b border-[#132230]/35 hover:border-[#B39272] hover:text-[#B39272] transition-colors w-fit"
            >
              <span>View all experiences</span>
              <span className="tw-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {HOME_DINING_EXPERIENCES.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80}>
              <Link
                href={`/experiences#${item.category.toLowerCase()}`}
                className="group flex flex-col h-full rounded-xl border border-[#E5DED4] bg-white overflow-hidden transition-colors hover:border-[#B39272]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#F2ECE3]">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    fallbackLabel={item.imageKey}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[13px] font-medium text-[#66717A]">
                    {item.category}
                    <span className="mx-2" aria-hidden="true">·</span>
                    {item.duration}
                  </p>
                  <h3 className="mt-2 text-[22px] font-medium leading-snug tracking-[-0.02em] text-[#132230] group-hover:text-[#B39272] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#66717A] flex-1">
                    {item.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#132230]">
                    <span>Discover</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Seasonal offers */}
      <section id="offers" className="tw-container mt-20 md:mt-28 scroll-mt-24">
        <Reveal>
          <div className="rounded-xl bg-[#F2ECE3] border border-[#E5DED4] p-6 sm:p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[14px] font-medium text-[#B39272]">Direct Offers</p>
                <h2 className="mt-1.5 tw-section-title text-[#132230]">
                  Seasonal stay privileges
                </h2>
              </div>
              <p className="text-[15px] text-[#66717A] max-w-[400px]">
                Reserve directly with our desk for flexible dates, regional breakfasts, and paired transfers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {OFFERS.map((offer) => (
                <div
                  key={offer.id}
                  className="flex flex-col justify-between rounded-xl bg-[#FCFAF7] border border-[#E5DED4] p-6"
                >
                  <div>
                    <p className="text-[13px] font-medium text-[#66717A]">
                      {offer.label}
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span className="text-[#132230]">{offer.discountText}</span>
                    </p>
                    <h3 className="mt-3 text-[23px] font-medium tracking-[-0.02em] text-[#132230]">
                      {offer.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#66717A]">
                      {offer.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5DED4] flex items-center justify-between gap-3">
                    <span className="text-[13px] text-[#66717A]">{offer.validity}</span>
                    <Link
                      href={`/resorts/${offer.applicableSlug}`}
                      className="group inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-medium text-[#132230] hover:text-[#B39272] transition-colors shrink-0"
                    >
                      <span>View stay</span>
                      <span className="tw-btn-arrow" aria-hidden="true">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. Join the guest list with wide cta_pool image */}
      <section className="tw-container mt-20 md:mt-28">
        <Reveal>
          <GuestListSection />
        </Reveal>
      </section>
    </div>
  );
}
