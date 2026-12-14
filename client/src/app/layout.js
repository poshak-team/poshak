import {
  Inter,
  Playfair_Display,
  Rampart_One,
  Montserrat,
  Poppins,
} from "next/font/google";
import PageShell from "./_components/PageShell";

import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const rampartOne = Rampart_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-rampart",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--poppins-font",
  display: "swap",
});

export const metadata = {
  title: "poshak",
  description:
    "Shop stylish, everyday, and seasonal clothing online at Poshak. Browse outfits, pick your size, and order easily.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`
        ${inter.variable}
        ${playfairDisplay.variable}
        ${rampartOne.variable}
        ${montserrat.variable}
        ${poppins.variable}
        h-full
      `}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <PageShell footer={<Footer />}>{children}</PageShell>
      </body>
    </html>
  );
}
