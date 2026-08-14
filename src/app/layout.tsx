import type { Metadata } from "next";
import { Space_Grotesk, Inter, Poppins, Josefin_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  title: "Shivam Yadav — Software Engineer | Creative Engineer",
  description:
    "Award-worthy portfolio of Shivam Yadav — Software Engineer crafting premium digital experiences with React, Next.js, Three.js, and cutting-edge technology.",
  keywords: [
    "Shivam Yadav",
    "Software Engineer",
    "Creative Developer",
    "Web Developer",
    "React Developer",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Shivam Yadav" }],
  openGraph: {
    title: "Shivam Yadav — Software Engineer",
    description:
      "Crafting premium digital experiences with clean code and bold design.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/sy.svg",
        width: 800,
        height: 800,
        alt: "Shivam Yadav Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivam Yadav — Software Engineer",
    description:
      "Crafting premium digital experiences with clean code and bold design.",
    images: ["/sy.svg"],
  },
  icons: {
    icon: "/sy.svg",
    shortcut: "/sy.svg",
    apple: "/sy.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${poppins.variable} ${josefinSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-void text-cloud overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
