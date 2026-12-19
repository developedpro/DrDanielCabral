import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/modules/Navbar";
import { Footer } from "@/components/modules/Footer";
import { WhatsAppButton } from "@/components/modules/WhatsAppButton";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} | Abogado`,
  description: "Asesoramiento y representación jurídica con atención personalizada.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col selection:bg-amber-400/30 selection:text-amber-100">
        <MotionProvider>
          <LanguageProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
