import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

/* Variable fonts — wght axis only. The wdth axis was loaded solely for the
   old typographic wordmark; the real logo is now an image asset, and headlines
   stay normal width (client found Expanded too wide). */
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.riviera-marine.com"),
  title: {
    default: "Riviera Marine Solutions - Mobilising Success, Together",
    template: "%s | Riviera Marine Solutions",
  },
  description:
    "Built on decades of hands-on experience across the global energy sector. Through Solve, Grow and Improve we help clients overcome complex requirements, create commercial opportunities, and introduce technologies that improve safety, efficiency and performance.",
  keywords: [
    "marine solutions",
    "energy sector advisory",
    "global market access",
    "strategic procurement recovery",
    "sustainable asset management",
    "oil and gas",
    "offshore installation aids",
    "Singapore",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Riviera Marine Solutions - Mobilising Success, Together",
    description:
      "Independent in thinking. Fast in execution. Built to last. Solve, Grow and Improve for the global energy sector, from Singapore and Paris.",
    url: "https://www.riviera-marine.com",
    siteName: "Riviera Marine Solutions",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riviera Marine Solutions - Mobilising Success, Together",
    description:
      "Independent in thinking. Fast in execution. Built to last. Solve, Grow and Improve for the global energy sector, from Singapore and Paris.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${inter.variable} antialiased`}
      >
        <Header />
        <div id="main-content">
          {children}
        </div>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.riviera-marine.com/#organization",
                  "name": "Riviera Marine Solutions",
                  "url": "https://www.riviera-marine.com",
                  "logo": "https://www.riviera-marine.com/logo.png",
                  "description":
                    "Built on decades of hands-on experience across the global energy sector, with deep roots in Oil & Gas and a growing presence in renewable energy.",
                  "address": [
                    {
                      "@type": "PostalAddress",
                      "streetAddress": "The Gateway East, 152 Beach Road, #10-07",
                      "addressLocality": "Singapore",
                      "postalCode": "189720",
                      "addressCountry": "SG",
                    },
                    {
                      "@type": "PostalAddress",
                      "streetAddress": "10 Rue de la Grande Truanderie",
                      "addressLocality": "Paris",
                      "postalCode": "75001",
                      "addressCountry": "FR",
                    },
                  ],
                  "contactPoint": [
                    {
                      "@type": "ContactPoint",
                      "telephone": "+65-8830-2558",
                      "email": "sales@riviera-marine.com",
                      "contactType": "sales",
                      "areaServed": "Asia",
                    },
                    {
                      "@type": "ContactPoint",
                      "telephone": "+33-6-28-43-56-05",
                      "email": "sales@riviera-marine.com",
                      "contactType": "sales",
                      "areaServed": "Europe",
                    },
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.riviera-marine.com/#website",
                  "url": "https://www.riviera-marine.com",
                  "name": "Riviera Marine Solutions",
                  "publisher": {
                    "@id": "https://www.riviera-marine.com/#organization",
                  },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
