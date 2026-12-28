import { assetPath } from "@/lib/assets";
import type { Metadata } from "next";
import { DM_Sans, Kalam } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-dm-sans",
  display: "swap",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-handwriting",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Novo AI — The intelligence layer for health insurance",
  description:
    "Novo AI turns every claim, pre-authorization and medical document into intelligence so you can prevent Fraud, Waste and Abuse, uncover hidden trends and improve combined ratios.",
  metadataBase: new URL("https://heynovo.ai"),
  alternates: {
    canonical: "https://heynovo.ai/",
  },
  icons: {
    icon: [
      {
        url: assetPath("/assets/novo-favicon.png"),
        type: "image/png",
      },
    ],
  },
  openGraph: {
    siteName: "Novo AI",
    type: "website",
    url: "https://heynovo.ai/",
    title: "Novo AI — The intelligence layer for health insurance",
    description:
      "Novo AI turns every claim, pre-authorization and medical document into intelligence so you can prevent Fraud, Waste and Abuse, uncover hidden trends and improve combined ratios.",
    images: [
      {
        url: "https://heynovo.ai/__l5e/assets-v1/b404bce8-01f4-4e85-afc2-1474e02d7fc4/og.png",
        width: 1680,
        height: 945,
        alt: "Novo AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Novo AI — The intelligence layer for health insurance",
    description:
      "Novo AI turns every claim, pre-authorization and medical document into intelligence so you can prevent Fraud, Waste and Abuse, uncover hidden trends and improve combined ratios.",
    images: [
      "https://heynovo.ai/__l5e/assets-v1/b404bce8-01f4-4e85-afc2-1474e02d7fc4/og.png",
    ],
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Novo AI",
  url: "https://heynovo.ai/",
  logo: "https://heynovo.ai/__l5e/assets-v1/75840659-d016-43d7-8821-703661c844d2/novo-favicon.png",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${kalam.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-[#0b1c36] antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
