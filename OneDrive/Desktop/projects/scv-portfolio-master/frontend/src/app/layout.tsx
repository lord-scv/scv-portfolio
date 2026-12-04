import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import GrainOverlay from "@/components/ui/GrainOverlay";
import PageLoader from "@/components/ui/PageLoader";
import SmoothScroll from "@/components/ui/SmoothScroll";
import DotMatrixCanvas from "@/components/ui/DotMatrixCanvas";
import HudOverlay from "@/components/ui/HudOverlay";
import CommandPalette from "@/components/ui/CommandPalette";
import ProjectModal from "@/components/ui/ProjectModal";
import AskScvWidget from "@/components/ui/AskScvWidget";
import { PortfolioProvider } from "@/context/PortfolioContext";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: "Sai Chaitanya Vukkalkar | AI Engineer & Full-Stack Developer",
  description:
    "Engineering portfolio of Sai Chaitanya Vukkalkar, B.Tech CSE at CMRCET. Shipped 12+ AI, Full-Stack, WebSocket, and IoT projects.",
  openGraph: {
    title: "Sai Chaitanya Vukkalkar | AI Engineer & Full-Stack Developer",
    description:
      "Interactive WebGL & CRT engineering portfolio featuring MuseAI, GeoSlide, AskMate, Nexus, and Ask SCV AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-phosphor="emerald" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable} font-body-custom antialiased bg-black text-[#f0fdf4] selection:bg-emerald-500 selection:text-black overflow-x-clip`}
      >
        <PortfolioProvider>
          <PageLoader />
          <GrainOverlay />
          <DotMatrixCanvas />
          <CustomCursor />
          <HudOverlay />
          <CommandPalette />
          <ProjectModal />
          <AskScvWidget />
          <SmoothScroll>{children}</SmoothScroll>
        </PortfolioProvider>
      </body>
    </html>
  );
}
