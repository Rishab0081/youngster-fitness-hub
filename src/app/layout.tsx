import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://youngsterfitnesshub.com"),
  title: {
    default: "Youngster Fitness Hub | Premium Gym in Virar East and Gaskopri",
    template: "%s | Youngster Fitness Hub"
  },
  description:
    "Premium fitness training, cardio, crossfit, strength and transformation programs at Youngster Fitness Hub.",
  keywords: [
    "Youngster Fitness Hub",
    "gym in Virar East",
    "gym in Chandansar",
    "gym in Gaskopri",
    "crossfit",
    "cardio",
    "personal training",
    "fat loss",
    "muscle building"
  ],
  openGraph: {
    title: "Youngster Fitness Hub",
    description:
      "Transform your body and build confidence with premium gym, crossfit, cardio and personal training programs.",
    url: "https://youngsterfitnesshub.com",
    siteName: "Youngster Fitness Hub",
    images: [
      {
        url: "/photos/709078396_1005815559049770_8227182095680324557_n.jpg",
        width: 1600,
        height: 900,
        alt: "Youngster Fitness Hub real gym floor and equipment"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Youngster Fitness Hub",
    description:
      "Premium fitness training, cardio, crossfit, strength and transformation programs.",
    images: ["/photos/709078396_1005815559049770_8227182095680324557_n.jpg"]
  },
  icons: {
    icon: "/icon.svg"
  },
  alternates: {
    canonical: "/"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050608"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
