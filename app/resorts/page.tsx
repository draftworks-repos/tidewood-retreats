import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ResortsExplorer } from '@/components/ResortsExplorer';
import { GuestListSection } from '@/components/GuestListSection';

export const metadata: Metadata = {
  title: 'All 8 Resorts — Tidewood Retreats',
  description:
    'Browse and filter Tidewood Retreats by destination, stay type, and nightly price across Goa, Kerala, Udaipur, Coorg, Andaman, Manali, Rishikesh, and Jaisalmer.',
};

export default function ResortsPage() {
  return (
    <div className="w-full pb-20 md:pb-24">
      <section className="tw-container pt-10 md:pt-14 pb-8 md:pb-10">
        <p className="text-[14px] font-medium text-[#B39272]">The Collection</p>
        <h1 className="mt-2 tw-section-title md:text-[clamp(2.4rem,4vw,3.75rem)] text-[#132230]">
          Eight retreats across India
        </h1>
        <p className="mt-3 tw-body text-[#66717A] max-w-[660px]">
          Filter by landscape, destination, or nightly rate to find your right pace—from quiet Arabian Sea coves to cedar ridges and desert dunes.
        </p>
      </section>

      <section className="tw-container">
        <Suspense
          fallback={
            <div className="rounded-xl border border-[#E5DED4] bg-[#F2ECE3]/50 p-10 text-[15px] text-[#66717A]">
              Loading resorts...
            </div>
          }
        >
          <ResortsExplorer />
        </Suspense>
      </section>

      <section className="tw-container mt-24">
        <GuestListSection />
      </section>
    </div>
  );
}
