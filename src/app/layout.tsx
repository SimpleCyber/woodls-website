import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Woodls - AI Voice Dictation | Write 5x Faster with AI",
  description:
    "Woodls is an AI-powered voice dictation tool that helps you write 5x faster. Dictate into any app on Windows 10 & 11 with high-accuracy speech-to-text.",
  alternates: {
    canonical: "https://woodls.vercel.app/",
  },
  openGraph: {
    type: "website",
    url: "https://woodls.vercel.app/",
    title: "Woodls - AI Voice Dictation | Write 5x Faster with AI",
    description:
      "AI-powered voice dictation that's so powerful it can replace your keyboard entirely.",
    images: [{ url: "https://woodls.vercel.app/assets/woodls.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Woodls - AI Voice Dictation | Write 5x Faster with AI",
    description:
      "AI-powered voice dictation that's so powerful it can replace your keyboard entirely.",
    images: ["https://woodls.vercel.app/assets/woodls.png"],
  },
  icons: {
    icon: "/assets/woodls.png",
    apple: "/assets/woodls.png",
  },
};

const jsonLdSoftware = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Woodls",
  operatingSystem: "Windows 10, Windows 11",
  applicationCategory: "ProductivityApplication",
  description:
    "AI-powered voice dictation tool for Windows. Write 5x faster with your voice.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

const jsonLdOrg = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Woodls",
  url: "https://woodls.vercel.app/",
  logo: "https://woodls.vercel.app/assets/woodls.png",
  sameAs: ["https://x.com/Satyam_yadav_04", "https://github.com/SimpleCyber"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSoftware) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </head>
      <body
        className={`${inter.variable} bg-slate-50 text-slate-900 overflow-x-hidden relative`}
      >
        {children}
      </body>
    </html>
  );
}
