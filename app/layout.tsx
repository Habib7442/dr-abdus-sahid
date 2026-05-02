import type { Metadata } from "next";
import { fraunces, inter, jetbrainsMono, notoBengali } from "./fonts";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://drabdussahid.com"),
  title: {
    default: "Dr. Abdus Sahid — Classical Homeopathy in Silchar, Assam",
    template: "%s | Dr. Abdus Sahid",
  },
  description:
    "Classical homeopathic physician in Silchar, Assam, with 11+ years of practice at Niramoy Health Care. Constitutional care for paediatric, auto-immune, and women's health.",
  applicationName: "Dr. Abdus Sahid",
  authors: [{ name: "Dr. Abdus Sahid" }],
  keywords: [
    "homeopathy doctor Silchar",
    "classical homeopathy Assam",
    "Niramoy Health Care",
    "BHMS MD homeopathy",
    "constitutional homeopathy",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Dr. Abdus Sahid",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "bn-IN": "/bn",
      "hi-IN": "/hi",
    },
  },
};
import { SmoothScroll } from "@/components/smooth-scroll";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        fraunces.variable,
        inter.variable,
        jetbrainsMono.variable,
        notoBengali.variable,
        "antialiased"
      )}
      suppressHydrationWarning
    >
      <head />
      <body className="min-h-dvh flex flex-col" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
