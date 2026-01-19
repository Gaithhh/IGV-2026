import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indira Global Ventures | Student Founders Teaching Student Founders",
  description:
    "IGV teaches entrepreneurship to high-school students by high-school students. 2 weeks of theory, 4-6 weeks of building, one demo day that changes everything.",
  keywords: [
    "entrepreneurship",
    "high school",
    "startup",
    "student founders",
    "IGV",
    "Indira Global Ventures",
  ],
  authors: [{ name: "Indira Global Ventures" }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Indira Global Ventures",
    description:
      "Student founders teaching student founders. Launch real ventures in high school.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Safely get messages, fallback to empty object if it fails (e.g., for admin routes)
  let messages = {};
  try {
    messages = await getMessages();
  } catch (error) {
    // Admin routes don't have locale context, that's fine
    console.log("No messages available (likely admin route)");
  }
  
  const locale = routing.defaultLocale; // Default locale, will be handled by middleware

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body
        className={`${inter.variable} ${plusJakarta.variable} font-sans antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
