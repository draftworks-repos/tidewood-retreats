import Link from 'next/link';
import { ArrowRight, MapPin, Star } from 'lucide-react';
import type { Resort } from '@/lib/resorts';
import { formatINR } from '@/lib/booking';
import { SafeImage } from './SafeImage';

interface ResortCardProps {
  resort: Resort;
  sizes?: string;
}

export function ResortCard({
  resort,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw',
}: ResortCardProps) {
  return (
    <Link
      href={`/resorts/${resort.slug}`}
      className="group flex flex-col focus-visible:outline-[#B39272] rounded-xl"
    >
      <div className="relative aspect-[4/3.65] w-full overflow-hidden rounded-xl bg-[#F2ECE3]">
        <SafeImage
          src={resort.image}
          alt={`${resort.name} in ${resort.region}`}
          fallbackLabel={resort.imageKey}
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#132230]/55 via-transparent to-[#132230]/20 opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        {resort.discountLabel && (
          <span className="absolute left-3 top-3 rounded-full bg-[#132230]/82 px-3 py-1 text-[12px] font-medium text-[#FCFAF7] backdrop-blur-xs">
            {resort.discountLabel}
          </span>
        )}

        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FCFAF7] translate-x-2 opacity-85 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100">
          <span>View details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>

      <div className="pt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[19px] font-medium leading-tight tracking-[-0.015em] text-[#132230] group-hover:text-[#B39272] transition-colors truncate">
            {resort.name}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-[14px] text-[#66717A] truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B39272]" aria-hidden="true" />
            <span className="truncate">{resort.region}</span>
          </p>
        </div>

        <div className="shrink-0 text-right">
          <p className="text-[16px] font-semibold text-[#132230] tabular-nums">
            {formatINR(resort.pricePerNight)}
          </p>
          <p className="mt-0.5 flex items-center justify-end gap-1 text-[12px] text-[#66717A] tabular-nums">
            <Star className="h-3 w-3 fill-[#B39272] text-[#B39272]" aria-hidden="true" />
            <span>{resort.rating.toFixed(1)}</span>
            <span aria-hidden="true">·</span>
            <span>night</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
