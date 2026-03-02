import { Inter, Asul } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const asul = Asul({
  subsets: ["latin"],
  weight: ['400', '700'],
  variable: "--font-heading",
});

export const metadata = {
  title: "BEAUTY | ADMIN COMMAND CENTER",
  description: "Core management portal for Beauty",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body className={`${inter.variable} ${asul.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
