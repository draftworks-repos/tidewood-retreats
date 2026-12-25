import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ALL_EXPERIENCES } from '@/lib/resorts';
import { SafeImage } from '@/components/SafeImage';
import { Reveal } from '@/components/Reveal';
import { GuestListSection } from '@/components/GuestListSection';

export const metadata: Metadata = {
  title: 'Experiences — Tidewood Retreats',
  description:
    'Thermal bathhouses, regional open-fire dining, guided forest walks, mangrove kayaking, and craft studio visits across all 8 Tidewood retreats.',
};

const CATEGORIES: {
  id: string;
  key: 'Spa' | 'Dining' | 'Activities';
  title: string;
  intro: string;
}[] = [
  {
    id: 'spa',
    key: 'Spa',
    title: 'Spa & thermal bathhouses',
    intro:
      'Rooted in warm water, quiet stone architecture, and regional botanical oils compounded in small batches at each property.',
  },
  {
    id: 'dining',
    key: 'Dining',
    title: 'Open-fire coastal & ridge dining',
    intro:
      'Unrushed regional menus shaped by fishermen, spice collectives, and heirloom grain farmers within forty kilometres of every kitchen.',
  },
  {
    id: 'activities',
    key: 'Activities',
    title: 'Guided nature, water & craft',
    intro:
      'Small-group outings led by local naturalists, boat captains, and artisan families who know the tides, trails, and traditions intimately.',
  },
];

export default function ExperiencesPage() {
  return (
    <div className="w-full pb-20 md:pb-24">
      <section className="tw-container pt-10 md:pt-14 pb-8 md:pb-12">
        <p className="text-[14px] font-medium text-[#B39272]">Experiences</p>
        <h1 className="mt-2 tw-section-title md:text-[clamp(2.4rem,4vw,3.75rem)] text-[#132230] max-w-[780px]">
          Days paced by tide, table, and trail
        </h1>
        <p className="mt-4 tw-body text-[#66717A] max-w-[650px]">
          Every Tidewood retreat offers quiet wellness, seasonal kitchens, and thoughtful excursions tailored to its surrounding landscape.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="inline-flex min-h-[42px] items-center rounded-full border border-[#E5DED4] bg-white px-5 text-[14px] font-medium text-[#132230] hover:bg-[#132230] hover:text-[#FCFAF7] hover:border-[#132230] transition-colors"
            >
              {cat.key}
            </a>
          ))}
        </div>
      </section>

      {/* Stacked sections for Spa, Dining, Activities */}
      <div className="tw-container flex flex-col gap-20 md:gap-24">
        {CATEGORIES.map((cat) => {
          const items = ALL_EXPERIENCES.filter((e) => e.category === cat.key);
          return (
            <section
              key={cat.id}
              id={cat.id}
              className="scroll-mt-24 pt-10 border-t border-[#E5DED4]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
                <div className="lg:col-span-6">
                  <p className="text-[14px] font-medium text-[#B39272]">{cat.key}</p>
                  <h2 className="mt-1.5 tw-section-title text-[#132230]">{cat.title}</h2>
                </div>
                <div className="lg:col-span-6 lg:text-right">
                  <p className="tw-body text-[#66717A] lg:ml-auto max-w-[520px]">
                    {cat.intro}
                  </p>
                </div>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                } gap-7`}
              >
                {items.map((item, idx) => (
                  <Reveal key={item.id} delayMs={idx * 80}>
                    <article className="flex flex-col h-full rounded-xl border border-[#E5DED4] bg-white overflow-hidden">
                      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#F2ECE3]">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          fallbackLabel={item.imageKey}
                          sizes={
                            items.length === 2
                              ? '(max-width: 768px) 100vw, 50vw'
                              : '(max-width: 768px) 100vw, 33vw'
                          }
                          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <p className="text-[13px] font-medium text-[#66717A]">
                          {item.resortNote}
                          <span className="mx-2" aria-hidden="true">·</span>
                          {item.duration}
                        </p>
                        <h3 className="mt-2 text-[22px] font-medium tracking-[-0.02em] text-[#132230]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[#66717A]">
                          {item.summary}
                        </p>
                        <p className="mt-3 text-[14px] leading-relaxed text-[#66717A]/90 flex-1">
                          {item.details}
                        </p>
                        <div className="mt-5 pt-4 border-t border-[#E5DED4]">
                          <Link
                            href="/contact"
                            className="group inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-medium text-[#132230] hover:text-[#B39272] transition-colors"
                          >
                            <span>Enquire for your stay</span>
                            <span className="tw-btn-arrow" aria-hidden="true">
                              <ArrowRight className="h-4 w-4" />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <section className="tw-container mt-24">
        <GuestListSection />
      </section>
    </div>
  );
}
