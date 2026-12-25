'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import { DESTINATIONS } from '@/lib/resorts';
import { getDefaultDates } from '@/lib/booking';

export function BookingBar() {
  const router = useRouter();
  const defaults = getDefaultDates(14, 2);
  const [destination, setDestination] = useState('All');
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination && destination !== 'All') params.set('destination', destination);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);
    const query = params.toString();
    router.push(query ? `/resorts?${query}` : '/resorts');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-xl bg-[#FCFAF7] p-3 sm:p-4 shadow-[0_18px_50px_rgba(19,34,48,0.18)] border border-[#E5DED4]/80"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 lg:gap-4 items-end">
        <div className="lg:col-span-3">
          <label
            htmlFor="hero-destination"
            className="flex items-center gap-1.5 text-[12px] font-medium text-[#66717A] mb-1.5 px-1"
          >
            <MapPin className="h-3.5 w-3.5 text-[#B39272]" aria-hidden="true" />
            <span>Destination</span>
          </label>
          <select
            id="hero-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-white px-3.5 text-[15px] font-medium text-[#132230] focus:border-[#132230] focus:outline-none"
          >
            <option value="All">All 8 destinations</option>
            {DESTINATIONS.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="hero-checkin"
            className="flex items-center gap-1.5 text-[12px] font-medium text-[#66717A] mb-1.5 px-1"
          >
            <Calendar className="h-3.5 w-3.5 text-[#B39272]" aria-hidden="true" />
            <span>Check in</span>
          </label>
          <input
            id="hero-checkin"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-white px-3 text-[14px] font-medium text-[#132230] focus:border-[#132230] focus:outline-none tabular-nums"
          />
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="hero-checkout"
            className="flex items-center gap-1.5 text-[12px] font-medium text-[#66717A] mb-1.5 px-1"
          >
            <Calendar className="h-3.5 w-3.5 text-[#B39272]" aria-hidden="true" />
            <span>Check out</span>
          </label>
          <input
            id="hero-checkout"
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-white px-3 text-[14px] font-medium text-[#132230] focus:border-[#132230] focus:outline-none tabular-nums"
          />
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="hero-guests"
            className="flex items-center gap-1.5 text-[12px] font-medium text-[#66717A] mb-1.5 px-1"
          >
            <Users className="h-3.5 w-3.5 text-[#B39272]" aria-hidden="true" />
            <span>Guests</span>
          </label>
          <select
            id="hero-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full min-h-[46px] rounded-lg border border-[#E5DED4] bg-white px-3.5 text-[15px] font-medium text-[#132230] focus:border-[#132230] focus:outline-none"
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="6">6 Guests</option>
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <button
            type="submit"
            className="group w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#132230] px-5 text-[15px] font-medium text-[#FCFAF7] transition-colors duration-200 hover:bg-[#B39272] hover:text-[#132230]"
          >
            <span>Explore stays</span>
            <span className="tw-btn-arrow" aria-hidden="true">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}
