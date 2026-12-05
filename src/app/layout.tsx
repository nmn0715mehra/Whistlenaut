import React from 'react';
import type { Metadata } from 'next';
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
        {/* Google Consent Mode v2 & Google Tag Manager */}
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
              ${siteConfig.gtmId && siteConfig.gtmId !== '[GTM_ID]'
                ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${siteConfig.gtmId}');`
                : ''
              }
            `,
          }}
        />
      </head>
      <body className="bg-[#F8F2E7] text-navy antialiased selection:bg-[#8CC3A3]/40 selection:text-navy min-h-screen flex flex-col font-sans">
        {/* Google Tag Manager (noscript) */}
        {siteConfig.gtmId && siteConfig.gtmId !== '[GTM_ID]' && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${siteConfig.gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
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
