'use client';

import { useState } from 'react';

interface ResortDescriptionProps {
  shortText: string;
  extendedText: string;
}

export function ResortDescription({ shortText, extendedText }: ResortDescriptionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-4 max-w-[760px]">
      <p className="tw-body text-[#66717A]">
        {shortText}
        {expanded ? ` ${extendedText}` : ''}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="mt-2.5 min-h-[40px] inline-flex items-center text-[15px] font-medium text-[#132230] border-b border-[#132230]/40 hover:border-[#B39272] hover:text-[#B39272] transition-colors"
      >
        {expanded ? 'Read less' : 'Read more'}
      </button>
    </div>
  );
}
