import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/shared/navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading" });

export const metadata = {
  title: "Madhura Health Care | Pune's Trusted Medical Equipment Partner",
  description: "Pune's top supplier of CPAP, BiPAP, oxygen concentrators and hospital equipment. Authorised ResMed & Philips partner serving 5000+ patients since 2014.",
  keywords: ["CPAP", "BiPAP", "Oxygen Concentrator", "Hospital Bed", "Pune", "Medical Equipment", "ResMed", "Philips"],
  openGraph: {
    title: "Madhura Health Care",
    description: "Pune's top supplier of CPAP, BiPAP, oxygen concentrators and hospital equipment.",
    type: "website",
    locale: "en_IN",
    url: "https://madhurahealthcare.com/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "name": "Madhura Health Care",
    "url": "https://madhurahealthcare.com",
    "logo": "https://madhurahealthcare.com/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-9876543210",
      "contactType": "customer service"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "282, Mangalwar Peth, Shivaji Apartment, Near Kamla Nehru Hospital, Above Central Bank of India",
      "addressLocality": "Pune",
      "addressRegion": "Maharashtra",
      "postalCode": "411011",
      "addressCountry": "IN"
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.variable, plusJakarta.variable)}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
