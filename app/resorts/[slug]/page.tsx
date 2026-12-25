import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  Bath,
  BedDouble,
  CalendarClock,
  Car,
  Clock,
  Coffee,
  LogOut,
  MapPin,
  Star,
  Sun,
  Trees,
  UserCheck,
  Utensils,
  Waves,
  Wifi,
  Wind,
} from 'lucide-react';
import { RESORTS, getResortBySlug, type ResortAmenity, type ResortInfoItem } from '@/lib/resorts';
import { ResortShareBar } from '@/components/ResortShareBar';
import { ResortGallery } from '@/components/ResortGallery';
import { ResortDescription } from '@/components/ResortDescription';
import { ResortBookingCard } from '@/components/ResortBookingCard';
import { SpaPanel } from '@/components/SpaPanel';
import { MoreResortsSlider } from '@/components/MoreResortsSlider';
import { GuestListSection } from '@/components/GuestListSection';

export function generateStaticParams() {
  return RESORTS.map((resort) => ({ slug: resort.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resort = getResortBySlug(slug);
  if (!resort) {
    return { title: 'Resort Not Found — Tidewood Retreats' };
  }
  return {
    title: `${resort.name}, ${resort.destination} — Tidewood Retreats`,
    description: resort.tagline,
  };
}

function renderAmenityIcon(icon: ResortAmenity['icon']) {
  const cls = 'h-4 w-4 text-[#66717A] shrink-0';
  switch (icon) {
    case 'bed':
      return <BedDouble className={cls} aria-hidden="true" />;
    case 'bath':
      return <Bath className={cls} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'pool':
      return <Waves className={cls} aria-hidden="true" />;
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'trees':
      return <Trees className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
  }
}

function renderInfoIcon(icon: ResortInfoItem['icon']) {
  const cls = 'h-4 w-4 text-[#66717A] shrink-0';
  switch (icon) {
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'logout':
      return <LogOut className={cls} aria-hidden="true" />;
    case 'user':
      return <UserCheck className={cls} aria-hidden="true" />;
    case 'car':
      return <Car className={cls} aria-hidden="true" />;
    case 'calendar':
      return <CalendarClock className={cls} aria-hidden="true" />;
  }
}

export default async function ResortDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resort = getResortBySlug(slug);

  if (!resort) {
    notFound();
  }

  const otherResorts = RESORTS.filter((r) => r.slug !== resort.slug);

  return (
    <div className="w-full pb-28 lg:pb-24">
      <section className="tw-container pt-6 md:pt-8">
        <ResortShareBar resortName={resort.name} />
        <ResortGallery items={resort.gallery} />
      </section>

      {/* Main content + sticky right booking card */}
      <section className="tw-container mt-8 md:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8 flex flex-col gap-7">
            <div>
              <h1 className="text-[clamp(2.1rem,3.4vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#132230]">
                {resort.name}
              </h1>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[#66717A]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#B39272]" aria-hidden="true" />
                  <span>{resort.region}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#132230] font-medium tabular-nums">
                  <Star className="h-4 w-4 fill-[#B39272] text-[#B39272]" aria-hidden="true" />
                  <span>{resort.rating.toFixed(1)}</span>
                  <span className="font-normal text-[#66717A]">
                    ({resort.reviewCount} reviews)
                  </span>
                </span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span>{resort.stayType} Retreat</span>
              </div>

              <ResortDescription
                shortText={resort.description}
                extendedText={resort.extendedDescription}
              />

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#132230]">
                {resort.highlights.map((highlight) => (
                  <span key={highlight} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B39272]" aria-hidden="true" />
                    <span>{highlight}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Light bordered Amenities card (matching screenshot) */}
            <div className="rounded-xl border border-[#E5DED4] bg-white p-6">
              <h2 className="text-[20px] font-medium tracking-[-0.015em] text-[#132230] mb-5">
                Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
                {resort.amenities.map((amenity) => (
                  <div
                    key={amenity.label}
                    className="flex items-center gap-2.5 text-[15px] text-[#132230]"
                  >
                    {renderAmenityIcon(amenity.icon)}
                    <span>
                      {amenity.label} :{' '}
                      <span className="text-[#66717A] tabular-nums">{amenity.count}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Light bordered Stay Information card (matching screenshot) */}
            <div className="rounded-xl border border-[#E5DED4] bg-white p-6">
              <h2 className="text-[20px] font-medium tracking-[-0.015em] text-[#132230] mb-5">
                Stay Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {resort.stayInfo.map((info) => (
                  <div
                    key={info.label}
                    className="flex items-center gap-2.5 text-[15px] text-[#132230]"
                  >
                    {renderInfoIcon(info.icon)}
                    <span>{info.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <ResortBookingCard resort={resort} />
          </div>
        </div>
      </section>

      {/* Dark Spa panel */}
      <section className="tw-container mt-16 md:mt-24">
        <SpaPanel />
      </section>

      {/* More resorts slider */}
      <section className="tw-container mt-16 md:mt-24">
        <MoreResortsSlider resorts={otherResorts} />
      </section>

      {/* Join the guest list */}
      <section className="tw-container mt-16 md:mt-24">
        <GuestListSection />
      </section>
    </div>
  );
}
