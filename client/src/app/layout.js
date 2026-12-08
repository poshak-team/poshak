import {
  Inter,
  Playfair_Display,
  Rampart_One,
  Montserrat,
  Poppins,
} from "next/font/google";

import "./globals.css";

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
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "poshak",
  description: "Online Clothing Store Management System",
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
