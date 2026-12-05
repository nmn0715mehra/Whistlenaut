import React from 'react';
import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { WhatsAppButton } from '../components/layout/WhatsAppButton';
import { CookieConsent } from '../components/layout/CookieConsent';
import { ScrollFadeInit } from '../components/ui/ScrollFadeInit';
import { siteConfig } from '../config/siteConfig';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  verification: {
    google: siteConfig.gscVerification,
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif4.variable}`}>
      <head>
        {/* Google Consent Mode v2 - Must run before Google Tag Manager loads */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied'
              });
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body className="bg-[#F8F2E7] text-navy antialiased selection:bg-[#8CC3A3]/40 selection:text-navy min-h-screen flex flex-col font-sans">
        {/* Google Tag Manager */}
        {siteConfig.gtmId && siteConfig.gtmId !== '[GTM_ID]' && (
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtm.js?id=${siteConfig.gtmId}`}
          />
        )}
        <Navbar />
        <main id="main-content" className="flex-1 w-full">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
        <ScrollFadeInit />
      </body>
    </html>
  );
}
