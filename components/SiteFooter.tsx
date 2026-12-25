import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

export function SiteFooter() {
  return (
    <footer className="w-full bg-[#132230] text-[#FCFAF7] mt-auto">
      <div className="tw-container pt-16 pb-12 md:pt-20 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <Link
              href="/"
              className="text-[28px] font-semibold tracking-[-0.03em] text-[#FCFAF7] w-fit"
            >
              {SITE_CONFIG.shortBrand}
            </Link>
            <div className="flex flex-wrap gap-2.5">
              {SITE_CONFIG.social.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[#FCFAF7]/25 px-5 py-1.5 text-[13px] font-medium text-[#FCFAF7]/90 transition-colors hover:border-[#B39272] hover:bg-[#B39272] hover:text-[#132230]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#FCFAF7]/70 pt-2">
              <Link href="/resorts" className="hover:text-[#FCFAF7] transition-colors">
                Resorts
              </Link>
              <Link href="/experiences" className="hover:text-[#FCFAF7] transition-colors">
                Experiences
              </Link>
              <Link href="/about" className="hover:text-[#FCFAF7] transition-colors">
                About
              </Link>
              <Link href="/contact" className="hover:text-[#FCFAF7] transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-12 flex flex-col items-start gap-7">
            <p className="text-[clamp(1.25rem,1.9vw,1.75rem)] leading-[1.35] font-normal text-[#FCFAF7] max-w-[540px]">
              At Tidewood, every retreat is built to feel grounded in its landscape.{' '}
              <span className="text-[#FCFAF7]/65">
                Eight quiet addresses shaped by sea breeze, forest mist, sandstone, and unhurried hospitality.
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#offers"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FCFAF7] px-6 py-2.5 text-[14px] font-medium text-[#132230] transition-colors hover:bg-[#B39272] hover:text-[#132230]"
              >
                <span>See seasonal offers</span>
                <span className="tw-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <a
                href={SITE_CONFIG.emailHref}
                className="inline-flex min-h-[46px] items-center rounded-full border border-[#FCFAF7]/25 px-5 py-2.5 text-[14px] font-medium text-[#FCFAF7] transition-colors hover:border-[#FCFAF7]/60"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FCFAF7]/12">
        <div className="tw-container py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#FCFAF7]/65">
          <Link href="/contact" className="hover:text-[#FCFAF7] transition-colors">
            Terms &amp; Booking Policy
          </Link>
          <p>Copyright 2026 {SITE_CONFIG.brandName}. All Rights Reserved.</p>
          <Link href="/about" className="hover:text-[#FCFAF7] transition-colors">
            Privacy Notice
          </Link>
        </div>
      </div>
    </footer>
  );
}
