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
import { Providers } from "@/redux/providers";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
});

const rampartOne = Rampart_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-rampart-one",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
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
        <Providers>
          <Navbar />
          <PageShell footer={<Footer />}>{children}</PageShell>
        </Providers>
      </body>
    </html>
  );
}
