import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Edge Contour - Advanced Image Edge Detection",
  description: "Professional edge detection and contour analysis tool. Upload images and apply advanced edge detection algorithms with real-time preview and customizable parameters.",
  keywords: "edge detection, contour analysis, image processing, computer vision, canny edge, sobel filter",
  authors: [{ name: "Edge Contour Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Edge Contour - Advanced Image Edge Detection",
    description: "Professional edge detection and contour analysis tool with real-time preview",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edge Contour - Advanced Image Edge Detection",
    description: "Professional edge detection and contour analysis tool with real-time preview",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#1E40AF" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.className} antialiased bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 min-h-screen`}>
        <div className="relative min-h-screen">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-grid-slate-100 dark:bg-grid-slate-800 bg-[size:20px_20px] opacity-30" />
          
          {/* Main Content */}
          <div className="relative z-10">
            {children}
          </div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/20 dark:from-slate-900/20 dark:to-slate-900/20 pointer-events-none" />
        </div>
      </body>
    </html>
  );
}