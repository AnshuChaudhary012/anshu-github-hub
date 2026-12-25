import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anshu Chaudhary — GitHub Projects Hub",
  description:
    "Interactive directory showcasing all 78+ public GitHub repositories and live Vercel deployments built by Anshu Chaudhary using Next.js, React, JavaScript, HTML, CSS, and Tailwind CSS.",
  openGraph: {
    title: "Anshu Chaudhary — GitHub Projects Hub",
    description:
      "Explore every public GitHub project, live demo, React hook lab, and SaaS interface built by Anshu Chaudhary.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const s=localStorage.getItem("color-scheme");document.querySelector('meta[name="color-scheme"]').content=s??"light dark";}catch{}`,
          }}
        />
      </head>
      <body className="min-h-dvh flex flex-col selection:bg-sky-500/25">
        {children}
      </body>
    </html>
  );
}
