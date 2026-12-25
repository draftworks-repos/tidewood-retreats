'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Check, Share2 } from 'lucide-react';

interface ResortShareBarProps {
  resortName: string;
}

export function ResortShareBar({ resortName }: ResortShareBarProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 mb-5">
      <div className="flex items-center gap-2 text-[14px] text-[#66717A] min-w-0">
        <Link
          href="/resorts"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-[#132230] font-medium hover:text-[#B39272] transition-colors shrink-0"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Resorts</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-[#132230]">{resortName}</span>
      </div>

      <button
        type="button"
        onClick={handleShare}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E5DED4] bg-white px-4 text-[13px] font-medium text-[#132230] hover:bg-[#F2ECE3] transition-colors shrink-0"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-[#132230]" aria-hidden="true" />
            <span>Link copied</span>
          </>
        ) : (
          <>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>Share</span>
          </>
        )}
      </button>
    </div>
  );
}
