'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface GalleryItem {
  key: string;
  url: string;
  alt: string;
}

interface ResortGalleryProps {
  items: GalleryItem[];
}

export function ResortGallery({ items }: ResortGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const mainItem = items[0];
  const sideItems = items.slice(1, 3);

  const scrollToSlide = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const bounded = Math.max(0, Math.min(items.length - 1, index));
    el.scrollTo({ left: el.clientWidth * bounded, behavior: 'smooth' });
    setActiveSlide(bounded);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeSlide) setActiveSlide(idx);
  };

  return (
    <div>
      {/* Desktop exact CSS grid: 2fr 1fr, 1 large image spanning 2 equal rows beside 2 smaller */}
      <div className="hidden md:block">
        <div className="tw-detail-gallery">
          <div className="tw-detail-gallery-main relative overflow-hidden rounded-xl bg-[#F2ECE3]">
            <SafeImage
              src={mainItem.url}
              alt={mainItem.alt}
              fallbackLabel={mainItem.key}
              sizes="(max-width: 1680px) 62vw, 1080px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
            />
          </div>
          {sideItems.map((item) => (
            <div
              key={item.key}
              className="relative overflow-hidden rounded-xl bg-[#F2ECE3]"
            >
              <SafeImage
                src={item.url}
                alt={item.alt}
                fallbackLabel={item.key}
                sizes="(max-width: 1680px) 32vw, 540px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile swipeable scroll-snap gallery */}
      <div className="md:hidden relative">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="tw-no-scrollbar flex overflow-x-auto snap-x snap-mandatory rounded-xl"
        >
          {items.map((item) => (
            <div
              key={item.key}
              className="relative aspect-[4/3] w-full shrink-0 snap-center overflow-hidden bg-[#F2ECE3]"
            >
              <SafeImage
                src={item.url}
                alt={item.alt}
                fallbackLabel={item.key}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSlide(activeSlide - 1)}
          disabled={activeSlide === 0}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FCFAF7]/90 text-[#132230] shadow-sm disabled:opacity-35"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollToSlide(activeSlide + 1)}
          disabled={activeSlide === items.length - 1}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FCFAF7]/90 text-[#132230] shadow-sm disabled:opacity-35"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="mt-3 flex items-center justify-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.key}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`View photo ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeSlide ? 'w-6 bg-[#132230]' : 'w-2 bg-[#E5DED4]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
