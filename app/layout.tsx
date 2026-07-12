import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TECDIT | Professional Web Design & SEO for Local Businesses",
  description: "High-converting, mobile-friendly websites built for local contractors, clinics, salons, and shops. Transparent process, zero-jargon, and local support you can trust.",
  keywords: [
    "web design agency",
    "local business website",
    "small business web design",
    "website redesign",
    "local SEO setup",
    "professional web developer",
    "TECDIT"
  ],
  authors: [{ name: "TECDIT Agency" }],
  openGraph: {
    title: "TECDIT | Professional Web Design & SEO for Local Businesses",
    description: "Convert visitors into customers with a fast, professional website. 100% Satisfaction Guarantee and no hidden fees.",
    type: "website",
    locale: "en_US",
    url: "https://tecdit.com", // Placeholder domain
    siteName: "TECDIT",
  },
  twitter: {
    card: "summary_large_image",
    title: "TECDIT | Professional Web Design & SEO for Local Businesses",
    description: "Convert visitors into customers with a fast, professional website.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeScript = `
    (function() {
      try {
        const theme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (theme === 'dark' || (!theme && prefersDark)) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (_) {}
    })()
  `;

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-50 selection:bg-teal-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
