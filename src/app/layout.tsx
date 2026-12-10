import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import SmoothScroll from "@/components/SmoothScroll";

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://subroto-roy.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Subroto Roy | Forward Deployed Engineer & Full Stack Developer",
    template: "%s | Subroto Roy",
  },
  description:
    "Portfolio of Subroto Roy (Subroto, Jibon, Jibon Kumar, sub-dev), a Forward Deployed Engineer building scalable software and AI-powered solutions.",
  keywords: [
    "Subroto Roy",
    "Subroto",
    "developer subroto",
    "Jibon",
    "Jibon Kumar",
    "sub-dev",
    "jibon kumar sub-dev",
    "Forward Deployed Engineer",
    "Full Stack Developer",
    "AI Engineer",
    "Portfolio",
    "Subroto Roy portfolio",
  ],
  authors: [{ name: "Subroto Roy" }],
  creator: "Subroto Roy",
  publisher: "Subroto Roy",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Subroto Roy | Forward Deployed Engineer",
    description:
      "Portfolio of Subroto Roy (Subroto, Jibon, Jibon Kumar, sub-dev), a Forward Deployed Engineer building scalable software and AI-powered solutions.",
    siteName: "Subroto Roy Portfolio",
    images: [{ url: "/hero.png", width: 1200, height: 630, alt: "Subroto Roy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Subroto Roy | Forward Deployed Engineer",
    description:
      "Portfolio of Subroto Roy (Subroto, Jibon, Jibon Kumar, sub-dev).",
    images: ["/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Subroto Roy",
  alternateName: ["Subroto", "Jibon", "Jibon Kumar", "sub-dev", "jibon kumar sub-dev"],
  url: SITE_URL,
  jobTitle: "Forward Deployed Engineer",
  description:
    "Forward Deployed Engineer building scalable software and AI-powered solutions.",
  sameAs: [
    "https://github.com/subroto-webdev00",
    "https://www.linkedin.com/in/subroto-kumar-a8603a3a7/",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
