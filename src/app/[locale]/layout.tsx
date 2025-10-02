import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import Navbar from "@/components/Navbar";

const cairo = Cairo({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Patient Education Generator",
  description: "Demo app with i18n + RTL",
};

export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  const messages = (await import(`../../messages/${locale}.json`)).default;

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={`${cairo.className} antialiased`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />

          <div className="sm:px-4 px-2">{children}</div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
