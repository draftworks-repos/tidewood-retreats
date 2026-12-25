'use client';

import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  DESTINATIONS,
  MAX_PRICE,
  MIN_PRICE,
  RESORTS,
  STAY_TYPES,
  type StayType,
} from '@/lib/resorts';
import {
  countActiveFilters,
  filterResorts,
  formatINR,
  type ResortFilterState,
} from '@/lib/booking';
import { ResortCard } from './ResortCard';

const ROUNDED_MAX = Math.ceil(MAX_PRICE / 1000) * 1000;
const ROUNDED_MIN = Math.floor(MIN_PRICE / 1000) * 1000;

export function ResortsExplorer() {
  const searchParams = useSearchParams();
  const initialDest = searchParams.get('destination') || 'All';
  const validInitialDest = DESTINATIONS.includes(initialDest) ? initialDest : 'All';

  const [filters, setFilters] = useState<ResortFilterState>({
    destination: validInitialDest,
    stayType: 'All',
    maxPrice: ROUNDED_MAX,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const filtered = useMemo(() => filterResorts(RESORTS, filters), [filters]);
  const activeCount = useMemo(
    () => countActiveFilters(filters, ROUNDED_MAX),
    [filters]
  );

  const clearFilters = () => {
    setFilters({ destination: 'All', stayType: 'All', maxPrice: ROUNDED_MAX });
  };

  const renderFilterFields = (idPrefix: string) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      <div className="lg:col-span-3">
        <label
          htmlFor={`${idPrefix}-dest`}
          className="block text-[13px] font-medium text-[#66717A] mb-2"
        >
          Destination
        </label>
        <select
          id={`${idPrefix}-dest`}
          value={filters.destination}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, destination: e.target.value }))
          }
          className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-white px-4 text-[15px] font-medium text-[#132230] focus:border-[#132230] focus:outline-none"
        >
          <option value="All">All destinations</option>
          {DESTINATIONS.map((dest) => (
            <option key={dest} value={dest}>
              {dest}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-2 lg:col-span-5 md:order-3 lg:order-2">
        <span className="block text-[13px] font-medium text-[#66717A] mb-2">
          Stay type
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilters((prev) => ({ ...prev, stayType: 'All' }))}
            aria-pressed={filters.stayType === 'All'}
            className={`min-h-[40px] rounded-full px-4 text-[14px] font-medium border transition-colors ${
              filters.stayType === 'All'
                ? 'bg-[#132230] border-[#132230] text-[#FCFAF7]'
                : 'bg-white border-[#E5DED4] text-[#132230] hover:border-[#132230]/40'
            }`}
          >
            All
          </button>
          {STAY_TYPES.map((type: StayType) => {
            const active = filters.stayType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, stayType: type }))}
                aria-pressed={active}
                className={`min-h-[40px] rounded-full px-4 text-[14px] font-medium border transition-colors ${
                  active
                    ? 'bg-[#132230] border-[#132230] text-[#FCFAF7]'
                    : 'bg-white border-[#E5DED4] text-[#132230] hover:border-[#132230]/40'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-4 md:order-2 lg:order-3">
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor={`${idPrefix}-price`}
            className="text-[13px] font-medium text-[#66717A]"
          >
            Max price per night
          </label>
          <span className="text-[15px] font-semibold text-[#132230] tabular-nums">
            {formatINR(filters.maxPrice)}
          </span>
        </div>
        <div className="flex items-center gap-3 min-h-[40px]">
          <span className="text-[12px] text-[#66717A] tabular-nums shrink-0">
            {formatINR(ROUNDED_MIN)}
          </span>
          <input
            id={`${idPrefix}-price`}
            type="range"
            min={ROUNDED_MIN}
            max={ROUNDED_MAX}
            step={500}
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
            }
            className="tw-range w-full h-2 rounded-lg bg-[#E5DED4]"
          />
          <span className="text-[12px] text-[#66717A] tabular-nums shrink-0">
            {formatINR(ROUNDED_MAX)}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Desktop filter bar */}
      <div className="hidden md:block rounded-xl border border-[#E5DED4] bg-[#F2ECE3]/55 p-6 mb-8">
        {renderFilterFields('desktop')}
        <div className="mt-5 pt-4 border-t border-[#E5DED4] flex items-center justify-between gap-4">
          <p className="text-[15px] text-[#132230]" aria-live="polite">
            <span className="font-semibold tabular-nums">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'resort' : 'resorts'} matching your selection
          </p>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[40px] px-4 rounded-full border border-[#132230]/20 text-[14px] font-medium text-[#132230] hover:bg-[#132230] hover:text-[#FCFAF7] transition-colors"
            >
              Clear filters ({activeCount})
            </button>
          )}
        </div>
      </div>

      {/* Mobile compact filter trigger */}
      <div className="md:hidden flex items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E5DED4]">
        <p className="text-[15px] text-[#132230]" aria-live="polite">
          <span className="font-semibold tabular-nums">{filtered.length}</span>{' '}
          {filtered.length === 1 ? 'resort' : 'resorts'}
        </p>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#132230] bg-[#FCFAF7] px-5 text-[14px] font-medium text-[#132230] hover:bg-[#F2ECE3]"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>Filters ({activeCount})</span>
        </button>
      </div>

      {/* Results grid or empty state */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {filtered.map((resort) => (
            <ResortCard key={resort.slug} resort={resort} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#E5DED4] bg-[#F2ECE3]/60 px-6 py-16 text-center">
          <h2 className="text-[24px] font-medium tracking-[-0.02em] text-[#132230]">
            No resorts match those filters
          </h2>
          <p className="mt-2 tw-body text-[#66717A] max-w-[440px] mx-auto">
            Try raising your nightly budget, selecting a different stay type, or resetting all filters to view all 8 properties.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#132230] px-7 text-[15px] font-medium text-[#FCFAF7] hover:bg-[#B39272] hover:text-[#132230] transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Mobile bottom drawer for filters */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-250 ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <button
          type="button"
          aria-label="Close filters"
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-[#132230]/50 backdrop-blur-[2px]"
          tabIndex={drawerOpen ? 0 : -1}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter resorts"
          className={`fixed left-0 right-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-[#FCFAF7] border-t border-[#E5DED4] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            drawerOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-[#FCFAF7] border-b border-[#E5DED4]">
            <h2 className="text-[19px] font-semibold text-[#132230]">
              Filters {activeCount > 0 ? `(${activeCount})` : ''}
            </h2>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close filter drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DED4] text-[#132230]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-5">{renderFilterFields('mobile')}</div>

          <div className="sticky bottom-0 flex items-center gap-3 px-5 py-4 bg-[#FCFAF7] border-t border-[#E5DED4]">
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[48px] flex-1 rounded-full border border-[#132230]/25 text-[15px] font-medium text-[#132230]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="min-h-[48px] flex-[2] rounded-full bg-[#132230] text-[15px] font-medium text-[#FCFAF7]"
            >
              Show results ({filtered.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
