'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { SPA_SLIDES } from '@/lib/resorts';
import { formatINR } from '@/lib/booking';
import { SafeImage } from './SafeImage';

export function SpaPanel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SPA_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SPA_SLIDES.length) % SPA_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SPA_SLIDES.length);
  };

  return (
    <section
      aria-label="Tidewood Spa and Wellness"
      className="w-full rounded-xl bg-[#132230] text-[#FCFAF7] p-4 sm:p-6 md:p-7"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-stretch">
        <div className="lg:col-span-6 relative aspect-[16/11] lg:aspect-auto lg:min-h-[420px] overflow-hidden rounded-xl bg-[#1E3142]">
          <SafeImage
            key={current.id}
            src={current.image}
            alt={current.title}
            fallbackLabel={current.imageKey}
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#132230]/60 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute left-5 bottom-5 right-5 flex items-end justify-between gap-4">
            <span className="text-[13px] font-medium text-[#FCFAF7]/90">
              {current.duration} · From {formatINR(current.priceINR)}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:pr-2">
          <div>
            <p className="text-[13px] font-medium text-[#B39272] tracking-[0.01em]">
              Spa &amp; Wellness
            </p>
            <h2 className="mt-2 tw-section-title text-[#FCFAF7]">{current.title}</h2>
            <p className="mt-2 text-[15px] text-[#FCFAF7]/70">{current.subtitle}</p>
            <p className="mt-5 tw-body text-[#FCFAF7]/80 max-w-[540px]">
              {current.description}
            </p>
            <div className="mt-6">
              <Link
                href="/experiences#spa"
                className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#FCFAF7] border-b border-[#B39272] pb-1 hover:text-[#B39272] transition-colors"
              >
                <span>Explore spa rituals</span>
                <span className="tw-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-6 flex flex-wrap items-end justify-between gap-5">
            <div className="flex items-center gap-3">
              {SPA_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View spa ritual: ${slide.title}`}
                    aria-pressed={isSelected}
                    className={`relative h-[74px] w-[74px] sm:h-[88px] sm:w-[96px] overflow-hidden rounded-xl transition-all duration-200 ${
                      isSelected
                        ? 'ring-2 ring-[#B39272] ring-offset-2 ring-offset-[#132230] opacity-100'
                        : 'opacity-55 hover:opacity-90'
                    }`}
                  >
                    <SafeImage
                      src={slide.image}
                      alt={slide.title}
                      fallbackLabel={slide.imageKey}
                      sizes="100px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous spa treatment"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#FCFAF7]/30 text-[#FCFAF7] transition-colors hover:border-[#FCFAF7] hover:bg-[#FCFAF7] hover:text-[#132230]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next spa treatment"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#FCFAF7]/30 text-[#FCFAF7] transition-colors hover:border-[#FCFAF7] hover:bg-[#FCFAF7] hover:text-[#132230]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
