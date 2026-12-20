import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { PersonaProvider } from "@/context/PersonaContext";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Samarth Patil",
    default: "Samarth Patil",
  },
  description:
    "Samarth Patil is an Information Science Engineering student at REVA University exploring backend development and cybersecurity.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#060608] text-white antialiased selection:bg-red-950 selection:text-red-200 min-h-screen flex flex-col relative`}
      >
        <PersonaProvider>
          <Toaster richColors position="bottom-right" theme="dark" />
          <SiteShell>{children}</SiteShell>
        </PersonaProvider>
      </body>
    </html>
  );
}



