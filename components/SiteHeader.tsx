'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

const NAV_LINKS = [
  { href: '/resorts', label: 'Resorts' },
  { href: '/experiences', label: 'Experiences' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FCFAF7]/95 backdrop-blur-md border-b border-[#E5DED4]">
        <div className="tw-container flex h-[68px] md:h-[76px] items-center justify-between gap-8">
          <Link
            href="/"
            className="text-[22px] font-semibold tracking-[-0.03em] text-[#132230] whitespace-nowrap shrink-0"
          >
            {SITE_CONFIG.shortBrand}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#132230]"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-active={isActive(link.href) ? 'true' : 'false'}
                className="tw-nav-link whitespace-nowrap shrink-0 text-[#132230] hover:text-[#132230]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/resorts"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#132230] px-5 py-2.5 text-[14px] font-medium text-[#FCFAF7] transition-colors duration-200 hover:bg-[#B39272] hover:text-[#132230] whitespace-nowrap shrink-0"
            >
              <span>Book a stay</span>
              <span className="tw-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DED4] bg-[#FCFAF7] text-[#132230] transition-colors hover:bg-[#F2ECE3]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Right-side overlay mobile drawer (does not push or shift layout) */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-250 ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-[#132230]/45 backdrop-blur-[2px]"
          tabIndex={drawerOpen ? 0 : -1}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`fixed right-0 top-0 bottom-0 w-[82vw] max-w-[340px] bg-[#FCFAF7] shadow-2xl border-l border-[#E5DED4] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-[68px] items-center justify-between px-6 border-b border-[#E5DED4]">
            <span className="text-[20px] font-semibold tracking-[-0.03em] text-[#132230]">
              {SITE_CONFIG.shortBrand}
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DED4] text-[#132230] hover:bg-[#F2ECE3]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col px-6 py-6 gap-1">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className={`min-h-[48px] flex items-center text-[19px] font-medium border-b border-[#E5DED4]/60 ${
                pathname === '/' ? 'text-[#B39272]' : 'text-[#132230]'
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className={`min-h-[48px] flex items-center text-[19px] font-medium border-b border-[#E5DED4]/60 ${
                  isActive(link.href) ? 'text-[#B39272]' : 'text-[#132230]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto p-6 border-t border-[#E5DED4] bg-[#F2ECE3]/60 flex flex-col gap-3">
            <Link
              href="/resorts"
              onClick={() => setDrawerOpen(false)}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#132230] px-6 text-[15px] font-medium text-[#FCFAF7] hover:bg-[#B39272] hover:text-[#132230] transition-colors"
            >
              <span>Book a stay</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="min-h-[44px] inline-flex items-center justify-center rounded-full border border-[#132230]/20 text-[14px] font-medium text-[#132230] hover:bg-[#FCFAF7]"
            >
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
