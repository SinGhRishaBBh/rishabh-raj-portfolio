import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/context/UIContext";
import { Navigation } from "@/components/ui/Navigation";
import { GlobalControls } from "@/components/ui/GlobalControls";
import { ProfessionalView } from "@/components/ui/ProfessionalView";
import { BackButton } from "@/components/ui/BackButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rishabh Raj — AI Researcher | Machine Learning | Scientific AI",
  description:
    "Rishabh Raj is an AI researcher working across machine learning, deep learning, computer vision, scientific AI, genomics, and HPC.",
  keywords: [
    "Rishabh Raj",
    "AI Researcher",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Genomics AI",
    "Evo2",
    "AlphaGenome",
    "HPC",
    "CUDA",
    "SLURM",
  ],
  authors: [{ name: "Rishabh Raj" }],
  openGraph: {
    title: "Rishabh Raj — AI Researcher Portfolio",
    description:
      "Interactive portfolio of Rishabh Raj. AI Researcher specializing in Machine Learning, Deep Learning, Computer Vision, and Scientific AI.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishabh Raj — AI Researcher Portfolio",
    description:
      "Rishabh Raj is an AI researcher working across machine learning, deep learning, computer vision, scientific AI, genomics, and HPC.",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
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
      className={`${inter.variable} ${cinzel.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-ink-black text-foreground selection:bg-crimson selection:text-white">
        <UIProvider>
          <GlobalControls />
          <Navigation />
          <BackButton />
          <ProfessionalView />
          <main className="flex-1 flex flex-col relative z-10">{children}</main>
        </UIProvider>
      </body>
    </html>
  );
}
