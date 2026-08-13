import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

/* Variable fonts — full wght axis by default; Archivo also loads the
   wdth axis (62–125) for the `font-stretch-expanded` Wordmark logotype
   (headlines stay normal width — client found Expanded too wide). */
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  axes: ["wdth"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.riviera-marine.com"),
  title: {
    default: "Riviera Marine Solutions - Your Gateway to the Energy Industry",
    template: "%s | Riviera Marine Solutions",
  },
  description:
    "Headquartered in Singapore, Riviera Marine Solutions is a niche advisory and sourcing house specialised in the Energy sector, delivering global market access, strategic procurement recovery, and sustainable asset management programs.",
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
    title: "Riviera Marine Solutions - Your Gateway to the Energy Industry",
    description:
      "Niche advisory and sourcing house specialised in the Energy sector, with a strong presence across Asia and Europe.",
    url: "https://www.riviera-marine.com",
    siteName: "Riviera Marine Solutions",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riviera Marine Solutions - Your Gateway to the Energy Industry",
    description:
      "Niche advisory and sourcing house specialised in the Energy sector, with a strong presence across Asia and Europe.",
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
                    "Niche advisory and sourcing house specialised in the Energy sector, headquartered in Singapore with a strong presence across Asia and Europe.",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "The Gateway East, 152 Beach Road, #10-07",
                    "addressLocality": "Singapore",
                    "postalCode": "189720",
                    "addressCountry": "SG",
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+65-8830-2558",
                    "email": "sales@riviera-marine.com",
                    "contactType": "sales",
                  },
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
