'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '@/lib/resorts';
import { SafeImage } from './SafeImage';
import { BookingBar } from './BookingBar';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="tw-container pt-4 md:pt-6">
      <div
        className={`relative w-full min-h-[600px] lg:h-[80vh] lg:max-h-[860px] overflow-hidden rounded-xl border ${
          imageFailed
            ? 'bg-[#F2ECE3] border-[#E5DED4]'
            : 'bg-[#132230] border-transparent'
        }`}
      >
        <SafeImage
          src={ASSETS.hero_main}
          alt="Aerial view of Tidewood Retreats terracotta villas, palm gardens, and turquoise pool"
          fallbackLabel="hero_main"
          sizes="(max-width: 1680px) 100vw, 1600px"
          priority
          hideFallbackLabel
          onLoadError={() => setImageFailed(true)}
          className="object-cover tw-hero-media"
        />

        {!imageFailed && (
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#132230]/82 via-[#132230]/28 to-[#132230]/22"
            aria-hidden="true"
          />
        )}

        <div className="relative z-10 flex h-full min-h-[600px] lg:min-h-0 flex-col justify-between gap-12 lg:gap-0 p-5 sm:p-8 md:p-12 lg:p-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p
              className={`text-[14px] font-medium ${
                imageFailed ? 'text-[#66717A]' : 'text-[#FCFAF7]/90'
              }`}
            >
              Eight retreats across India
            </p>
            <div className="flex items-center gap-4">
              {imageFailed && (
                <span className="text-[13px] font-medium text-[#66717A]">
                  hero_main
                </span>
              )}
              <Link
                href="/resorts"
                className={`hidden sm:inline-flex items-center gap-2 text-[14px] font-medium border-b pb-0.5 transition-colors ${
                  imageFailed
                    ? 'text-[#132230] border-[#132230]/40 hover:border-[#B39272] hover:text-[#B39272]'
                    : 'text-[#FCFAF7] border-[#FCFAF7]/50 hover:border-[#B39272] hover:text-[#B39272]'
                }`}
              >
                <span>Browse collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="tw-hero-content flex flex-col gap-6 md:gap-8">
            <div className="max-w-[920px]">
              <h1
                className={`tw-hero-title ${
                  imageFailed ? 'text-[#132230]' : 'text-[#FCFAF7]'
                }`}
              >
                Quiet stays shaped by water, forest, and light.
              </h1>
              <p
                className={`mt-4 tw-body max-w-[580px] ${
                  imageFailed ? 'text-[#66717A]' : 'text-[#FCFAF7]/85'
                }`}
              >
                Handpicked coastal villas, backwater pavilions, alpine lodges, and desert houses built for slower days and direct hospitality.
              </p>
            </div>

            <BookingBar />
          </div>
        </div>
      </div>
    </section>
  );
}
