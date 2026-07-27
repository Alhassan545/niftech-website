import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { PublicLayout } from "@/components/layout/public-layout";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://niftech-website.vercel.app"),
  title: {
    default: "NIFTECH | Digital Infrastructure, Cybersecurity, Cloud & Enterprise Solutions",
    template: "%s | NIFTECH Digital Infrastructure",
  },
  description:
    "NIFTECH provides cybersecurity, cloud infrastructure, hosting, enterprise systems, digital commerce platforms, and technology solutions that power businesses and institutions across Africa.",
  keywords: [
    "digital infrastructure Africa",
    "cybersecurity services",
    "cloud hosting",
    "enterprise systems",
    "managed IT services",
    "web hosting Sierra Leone",
    "cloud services",
    "custom software development",
    "prison management system",
    "school management system",
    "IT consulting",
    "digital transformation",
    "African technology company",
    "VPS hosting Africa",
    "ecommerce platform",
    "penetration testing",
    "SOC services",
    "NIFTECH",
    "NIFTECH Cloud",
    "NIFTECH Secure",
  ],
  authors: [{ name: "NIFTECH Digital Infrastructure" }],
  creator: "NIFTECH Digital Infrastructure",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://niftech-website.vercel.app",
    siteName: "NIFTECH Digital Infrastructure",
    title: "NIFTECH | Digital Infrastructure, Cybersecurity, Cloud & Enterprise Solutions",
    description:
      "Cybersecurity, cloud infrastructure, hosting, enterprise systems, digital commerce, and technology solutions powering businesses across Africa.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "NIFTECH | Africa's Digital Infrastructure Company",
    description:
      "Cybersecurity, cloud hosting, enterprise systems, and technology solutions for businesses across Africa.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://niftech-website.vercel.app/#organization",
      name: "NIFTECH Digital Infrastructure",
      url: "https://niftech-website.vercel.app",
      logo: "https://niftech-website.vercel.app/images/logo.png",
      description:
        "Cybersecurity, cloud infrastructure, hosting, enterprise systems, digital commerce platforms, and technology solutions powering businesses and institutions across Africa.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Freetown",
        addressCountry: "SL",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+232-76-646-665",
        contactType: "customer service",
        email: "alhassankoroma54@gmail.com",
        availableLanguage: ["English"],
      },
      founder: {
        "@type": "Person",
        name: "Engr. Alhassan Koroma",
        jobTitle: "Founder & CEO",
      },
      sameAs: [
        "https://www.linkedin.com/company/niftech",
        "https://x.com/niftech_sl",
        "https://www.facebook.com/niftechsl",
        "https://wa.me/23276646665",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://niftech-website.vercel.app/#website",
      url: "https://niftech-website.vercel.app",
      name: "NIFTECH Digital Infrastructure",
      publisher: {
        "@id": "https://niftech-website.vercel.app/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          <PublicLayout>{children}</PublicLayout>
        </Providers>
      </body>
    </html>
  );
}
