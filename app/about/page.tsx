import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ASSETS, RESORTS } from '@/lib/resorts';
import { SafeImage } from '@/components/SafeImage';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'About — Tidewood Retreats',
  description:
    'The story and philosophy behind Tidewood Retreats, a family of eight small coastal, forest, mountain, lake, and desert properties across India.',
};

const PRINCIPLES = [
  {
    number: '01',
    title: 'Built with local hands',
    body: 'Laterite in Goa, reclaimed rosewood in Kerala, lime-washed sandstone in Udaipur, and kath-kuni masonry in Manali. Each house is designed to weather naturally alongside its climate.',
  },
  {
    number: '02',
    title: 'Small enough to stay quiet',
    body: 'Every property holds between eight and fourteen suites. No banquet halls, no loud pool decks, and enough breathing room between verandahs that mornings belong entirely to you.',
  },
  {
    number: '03',
    title: 'Direct regional stewardship',
    body: 'Kitchens source produce, catch, and coffee from neighbouring growers. Over eighty percent of our hosts, guides, and therapists live within the district surrounding each retreat.',
  },
];

export default function AboutPage() {
  return (
    <div className="w-full pb-20 md:pb-24">
      <section className="tw-container pt-10 md:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8 md:mb-10">
          <div className="lg:col-span-7">
            <p className="text-[14px] font-medium text-[#B39272]">About Tidewood</p>
            <h1 className="mt-2 tw-section-title md:text-[clamp(2.4rem,4.4vw,4rem)] text-[#132230]">
              Eight small places built for unhurried travel
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="tw-body text-[#66717A]">
              Founded in 2019 by architects and coastal innkeepers, Tidewood Retreats gathers eight landscape-first homes across India—united by calm proportion, honest materials, and direct warmth.
            </p>
          </div>
        </div>

        <div className="relative aspect-[16/9] lg:aspect-[16/6.6] w-full overflow-hidden rounded-xl bg-[#F2ECE3]">
          <SafeImage
            src={ASSETS.about_wide}
            alt="Calm architectural courtyard and shaded horizon at Tidewood Retreats"
            fallbackLabel="about_wide"
            sizes="(max-width: 1680px) 100vw, 1600px"
            className="object-cover"
          />
        </div>
      </section>

      <section className="tw-container mt-20 md:mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRINCIPLES.map((item, idx) => (
            <Reveal key={item.number} delayMs={idx * 80}>
              <div className="rounded-xl border border-[#E5DED4] bg-white p-7 h-full">
                <p className="text-[14px] font-medium text-[#B39272] tabular-nums">
                  {item.number}
                </p>
                <h2 className="mt-3 text-[24px] font-medium tracking-[-0.02em] text-[#132230]">
                  {item.title}
                </h2>
                <p className="mt-3 tw-body text-[#66717A]">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="tw-container mt-20 md:mt-24">
        <div className="rounded-xl bg-[#132230] text-[#FCFAF7] p-7 sm:p-10 md:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-[14px] font-medium text-[#B39272]">Across the map</p>
              <h2 className="mt-2 tw-section-title text-[#FCFAF7]">
                From the Thar to the Andaman reef
              </h2>
              <p className="mt-4 tw-body text-[#FCFAF7]/78">
                Every Tidewood destination sits close to natural water or forest cover while remaining easy to reach for long weekend stays or twin-landscape journeys.
              </p>
              <Link
                href="/resorts"
                className="group mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FCFAF7] px-7 text-[15px] font-medium text-[#132230] transition-colors hover:bg-[#B39272]"
              >
                <span>Explore all 8 resorts</span>
                <span className="tw-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESORTS.map((resort) => (
                <Link
                  key={resort.slug}
                  href={`/resorts/${resort.slug}`}
                  className="group rounded-xl border border-[#FCFAF7]/15 bg-[#FCFAF7]/5 px-5 py-4 hover:border-[#B39272] transition-colors"
                >
                  <p className="text-[17px] font-medium text-[#FCFAF7] group-hover:text-[#B39272] transition-colors">
                    {resort.name}
                  </p>
                  <p className="mt-1 text-[14px] text-[#FCFAF7]/65">
                    {resort.region} · {resort.stayType}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
