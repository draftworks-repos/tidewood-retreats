import type { Metadata } from 'next';
import { Urbanist } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-urbanist',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Tidewood Retreats — Eight Quiet Resorts Across India',
  description:
    'A curated collection of 8 coastal, forest, mountain, lake, and desert retreats across India. Direct booking requests, spa rituals, and regional open-fire dining.',
  openGraph: {
    title: 'Tidewood Retreats — Eight Quiet Resorts Across India',
    description:
      'A curated collection of 8 coastal, forest, mountain, lake, and desert retreats across India.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tidewood Retreats — Eight Quiet Resorts Across India',
    description:
      'A curated collection of 8 coastal, forest, mountain, lake, and desert retreats across India.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FCFAF7] text-[#132230] font-sans antialiased flex flex-col overflow-x-clip"
      >
        <SiteHeader />
        <main className="flex-1 w-full">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
