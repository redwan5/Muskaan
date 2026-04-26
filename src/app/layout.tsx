import type { Metadata } from "next";
import { Epilogue, Public_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const epilogue = Epilogue({ 
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-epilogue",
});

const publicSans = Public_Sans({ 
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-public-sans",
});

export const metadata: Metadata = {
  title: "Muskaan - Luxury Modest Fashion",
  description: "Muskaan was born from the desire to merge traditional modesty with uncompromising luxury.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className={`${epilogue.variable} ${publicSans.variable} bg-background text-on-background min-h-screen flex flex-col font-body-md text-body-md antialiased selection:bg-primary-container selection:text-on-primary-container`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
