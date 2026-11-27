import React from 'react';
import Link from 'next/link';

interface AuditCtaBandProps {
  heading?: string;
  subline?: string;
  buttonText?: string;
  buttonHref?: string;
}

export const AuditCtaBand: React.FC<AuditCtaBandProps> = ({
  heading = "Curious what’s holding your site back?",
  subline = "Request a free audit and get a clear PDF with the top fixes.",
  buttonText = "Get a free SEO audit",
  buttonHref = "/free-seo-audit/",
}) => {
  return (
    <div className="w max-w-[1080px] mx-auto px-5 my-14">
      <div className="band bg-[#17305B] text-[#F8F2E7] rounded-[30px] py-11 px-6 text-center shadow-card rv">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 text-[#F8F2E7] leading-tight">
          {heading}
        </h2>
        <p className="text-[#F8F2E7]/85 text-base sm:text-lg max-w-[32em] mx-auto mb-7">
          {subline}
        </p>
        <div>
          <Link
            href={buttonHref}
            className="btn s inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full font-semibold text-[#17305B] bg-[#8CC3A3] hover:translate-y-[-2px] transition-transform"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </div>
  );
};
