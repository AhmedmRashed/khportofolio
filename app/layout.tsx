import type { Metadata } from "next";
import { LocaleProvider } from "@/components/providers/locale-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Khalifa Mohamed | Elite Performance Coach",
    template: "%s | Khalifa Mohamed"
  },
  description:
    "Khalifa Mohamed is a licensed personal trainer specializing in strength training, endurance, nutrition planning, motivational coaching, fitness programs, and individual assessment in Dairout, Assiut City.",
  keywords: [
    "Khalifa Mohamed",
    "personal trainer",
    "fitness coach",
    "Dairout Assiut personal trainer",
    "body transformation",
    "nutrition plan",
    "BMI calculator"
  ],
  authors: [{ name: "Khalifa Mohamed" }],
  creator: "Khalifa Mohamed",
  metadataBase: new URL("https://khalifa-performance.local"),
  openGraph: {
    title: "Khalifa Mohamed | Elite Performance Coach",
    description:
      "High-performance personal training, custom fitness programs, and nutrition coaching.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 1200,
        alt: "Khalifa Mohamed personal trainer"
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className="dark lang-en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <LocaleProvider>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
