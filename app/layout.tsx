import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import QuoteProvider from "@/components/QuoteProvider";
import { siteConfig } from "@/lib/site";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | International Sourcing from Abuja, Nigeria`,
    template: `%s | ${siteConfig.shortName}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-brand-dark"
        >
          Skip to main content
        </a>
        <JsonLd
          data={{
            "@type": "Organization",
            "@id": `${siteConfig.siteUrl}/#organization`,
            name: siteConfig.name,
            alternateName: siteConfig.shortName,
            legalName: siteConfig.legalName,
            foundingDate: "2023",
            url: siteConfig.siteUrl,
            logo: `${siteConfig.siteUrl}/logo/brand.png`,
            email: siteConfig.email,
            telephone: `+${siteConfig.whatsappNumber}`,
            address: {
              "@type": "PostalAddress",
              streetAddress: siteConfig.address.replace(/, Abuja$/, ""),
              addressLocality: "Abuja",
              addressCountry: "NG",
            },
          }}
        />
        <QuoteProvider>
          <Navbar />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </QuoteProvider>
      </body>
    </html>
  );
}
