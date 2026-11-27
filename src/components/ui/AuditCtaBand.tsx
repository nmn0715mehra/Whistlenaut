import React from 'react';
import Link from 'next/link';

interface AuditCtaBandProps {
  heading?: string;
  subline?: string;
  buttonText?: string;
  buttonHref?: string;
}

export const AuditCtaBand: React.FC<AuditCtaBandProps> = ({
  heading = "Curious how to grow your business online?",
  subline = "Request a free consultation and get clear, honest guidance on where to start.",
  buttonText = "Get your first consultation free",
  buttonHref = "/free-seo-audit/",
}) => {
  return (
    <div className="w max-w-[1080px] mx-auto px-5 my-20 md:my-28 lg:my-32">
      <div className="band bg-[#17305B] text-[#F8F2E7] rounded-[32px] py-14 sm:py-16 px-8 sm:px-12 text-center shadow-card rv">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 text-[#F8F2E7] leading-tight">
          {heading}
        </h2>
        <p className="text-[#F8F2E7]/85 text-base sm:text-lg max-w-[32em] mx-auto mb-8 leading-relaxed">
          {subline}
        </p>
        <div>
          <Link
            href={buttonHref}
            className="btn s inline-flex items-center justify-center min-h-[50px] px-8 py-3.5 rounded-full font-semibold text-[#17305B] bg-[#8CC3A3] hover:translate-y-[-2px] transition-transform shadow-btn"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </div>
  );
};
