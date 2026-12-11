import type { Metadata, Viewport } from "next";
import { Anton, Roboto } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HexGlow } from "@/components/hex-glow";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "One Tribe Bologna | Ultimate Frisbee", template: "%s | One Tribe" },
  description: "One Tribe Bologna Ultimate Frisbee: squadre, corsi e comunità sportiva.",
};

export const viewport: Viewport = {
  themeColor: "#0d1410",
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${anton.variable} ${roboto.variable} antialiased`}
      >
        <ThemeProvider>
          <div className="noise-overlay" />
          <HexGlow />
          <SmoothScroll>{children}</SmoothScroll>
          <ScrollReveal />
        </ThemeProvider>
      </body>
    </html>
  );
}
