import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteProvider from "@/components/QuoteProvider";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: "Silicon Base Sourcing | Source. Secure. Deliver. Grow.", template: "%s | Silicon Base Sourcing" },
  metadataBase: new URL(siteConfig.siteUrl),
  description: "Product sourcing and procurement coordination for vehicles, machinery, healthcare and building materials.",
  openGraph: { title: "Silicon Base Sourcing", description: "Connecting your requirements to the right suppliers.", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <QuoteProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </QuoteProvider>
      </body>
    </html>
  );
}
