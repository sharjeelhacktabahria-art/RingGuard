import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://ringguard.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08111F",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "RingGuard — Protect Your Sound on Android",
  description:
    "RingGuard protects ringtone, notification, and alarm volumes, restores sound automatically, and schedules smart profiles for Android.",
  applicationName: "RingGuard",
  authors: [{ name: "RingGuard" }],
  creator: "RingGuard",
  publisher: "RingGuard",
  keywords: [
    "RingGuard",
    "Android volume protection",
    "ringtone volume control",
    "notification volume",
    "alarm volume",
    "sound profiles",
    "silent mode",
    "Android sound manager",
  ],
  category: "Utilities",
  alternates: {
    canonical: "/",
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "RingGuard — Protect Your Sound on Android",
    description:
      "Protect ringtone, notification, and alarm volumes with real-time monitoring and smart profiles.",
    type: "website",
    url: siteUrl,
    siteName: "RingGuard",
    locale: "en_US",
    images: [
      {
        url: "/logo.webp",
        width: 1200,
        height: 1200,
        alt: "RingGuard — Android sound protection and volume control",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RingGuard — Protect Your Sound on Android",
    description:
      "Guard Android volume levels and never miss an important call again.",
    images: ["/logo.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "RingGuard",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Android",
    description:
      "RingGuard protects ringtone, notification, alarm, and media volumes, restores configured sound levels, and provides smart profiles and timed sound modes.",
    url: siteUrl,
    downloadUrl: `${siteUrl}/RingGuard.apk`,
    image: `${siteUrl}/logo.webp`,
    screenshot: [
      `${siteUrl}/Dashbord.png`,
      `${siteUrl}/protections.png`,
      `${siteUrl}/Profiles.png`,
    ],
  };

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
