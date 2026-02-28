import { Inter, Bodoni_Moda, Kanit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-brand-serif",
});

const kanit = Kanit({
  subsets: ["latin"],
  weight: ['400', '700', '900'],
  style: ['italic', 'normal'],
  variable: "--font-brand-sans",
});

export const metadata = {
  title: "BEAUTY | ADMIN COMMAND CENTER",
  description: "Core management portal for Precise Beauty Collective",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body className={`${inter.variable} ${bodoni.variable} ${kanit.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
