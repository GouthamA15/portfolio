import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Masna Goutham Kumar — Portfolio",
  description:
    "Full Stack Developer & AI Systems Engineer building scalable systems at the intersection of AI and elegant interfaces.",
  keywords: ["Masna Goutham Kumar", "Portfolio", "Full Stack Developer", "AI Engineer"],
  authors: [{ name: "Masna Goutham Kumar" }],
  openGraph: {
    title: "Masna Goutham Kumar — Portfolio",
    description: "Full Stack Developer & AI Systems Engineer",
    type: "website",
  },
};

import { Syne, DM_Sans } from "next/font/google";
import ScrollProgress from "@/components/layout/ScrollProgress";
// If you want to use the AnimeBackground, uncomment the next line
// import AnimeBackground from "@/components/ui/AnimeBackground";

const syne = Syne({ 
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${syne.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <div className="noise-overlay" />
        {/* <AnimeBackground /> */}
        <ScrollProgress />
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(function(registrations) {
                  for(let registration of registrations) {
                    registration.unregister();
                  }
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
