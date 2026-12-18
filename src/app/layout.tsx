import type { Metadata } from "next";
import { Manrope, DotGothic16 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { SmoothScrollProvider } from "@/context/SmoothScrollContext";
import Cursor from "@/components/ui/Cursor";
import Preloader from "@/components/ui/Preloader";
import PageTransition from "@/components/ui/PageTransition";
import AOSInit from "@/components/ui/AOSInit";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-man",
});

const dotGothic = DotGothic16({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dot",
});

export const metadata: Metadata = {
  title: "Eswar Karthik R M | Full-Stack Developer",
  description:
    "Full-Stack Developer with 1.5+ years of experience building scalable web, mobile (React Native/Expo), and real-time systems with Next.js, Node.js, Redis, Docker, and AWS.",
  openGraph: {
    title: "Eswar Karthik R M | Full-Stack Developer",
    description:
      "Full-Stack Developer with 1.5+ years of experience architecting scalable web, mobile, and real-time applications.",
    type: "website",
  },
  icons: {
    icon: "/profile.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${dotGothic.variable} antialiased`}
      >
        <ThemeProvider>
          <SmoothScrollProvider>
            <Cursor />
            <Preloader />
            <PageTransition />
            <AOSInit />
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
