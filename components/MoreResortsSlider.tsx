'use client';

import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Resort } from '@/lib/resorts';
import { ResortCard } from './ResortCard';

interface MoreResortsSliderProps {
  resorts: Resort[];
}

export function MoreResortsSlider({ resorts }: MoreResortsSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const slideBy = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section className="w-full">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[14px] font-medium text-[#B39272]">Keep exploring</p>
          <h2 className="mt-1.5 tw-section-title text-[#132230]">
            Explore more retreats
          </h2>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => slideBy('prev')}
            aria-label="Scroll to previous resorts"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E5DED4] bg-[#FCFAF7] text-[#132230] transition-colors hover:border-[#132230] hover:bg-[#132230] hover:text-[#FCFAF7]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => slideBy('next')}
            aria-label="Scroll to next resorts"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E5DED4] bg-[#FCFAF7] text-[#132230] transition-colors hover:border-[#132230] hover:bg-[#132230] hover:text-[#FCFAF7]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="tw-no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2"
      >
        {resorts.map((resort) => (
          <div
            key={resort.slug}
            className="w-[84%] sm:w-[46%] lg:w-[calc((100%-72px)/4)] shrink-0 snap-start"
          >
            <ResortCard resort={resort} />
          </div>
        ))}
      </div>
    </section>
  );
}
