import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import AuthProvider from "./_components/providers/AuthProvider";
import ToastProvider from "./_components/providers/ToastProvider";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
   weight: ["300","400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "EU Placement | Jobs in Europe for Skilled Workers",
    template: "%s | EU Placement",
  },
  description:
    "EU Placement helps businesses hire skilled workers and assists candidates in securing legal full-time jobs across Europe. Recruitment, work permits, and post-arrival support.",
  keywords: [
    "jobs in Europe",
    "EU placement",
    "work in Poland",
    "European employment",
    "recruitment agency",
    "work permit Europe",
    "full-time jobs Europe",
  ],
  metadataBase: new URL("https://euplacement.com"),
  openGraph: {
    type: "website",
    siteName: "EU Placement",
    title: "EU Placement | Jobs in Europe for Skilled Workers",
    description:
      "Helping businesses hire skilled workers and candidates secure legal full-time jobs across Europe.",
    url: "https://euplacement.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "EU Placement | Jobs in Europe for Skilled Workers",
    description:
      "Helping businesses hire skilled workers and candidates secure legal full-time jobs across Europe.",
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
        className={`${dmSans.variable} antialiased`}
      >
        <AuthProvider>
          <ToastProvider />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
