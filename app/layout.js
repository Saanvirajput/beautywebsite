import { Inter, Asul } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import AddToCartModal from "@/components/cart/AddToCartModal";
import AIAssistant from "@/components/common/AIAssistant";
import AuroraBackground from "@/components/common/AuroraBackground";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthContext";
import { Facebook, Instagram, Youtube } from "lucide-react";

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
  title: "BEAUTY — Premium Luxury Care",
  description: "Sophisticated beauty essentials inspired by modern luxury.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body className={`${inter.variable} ${asul.variable} font-sans antialiased text-primary selection:bg-primary selection:text-white`}>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <AuroraBackground>
                <div className="flex flex-col min-h-screen relative z-10">
                  <Navbar />
                  <AddToCartModal />
                  <AIAssistant />
                  <main className="flex-grow">
                    {children}
                  </main>
                  <footer className="bg-white pt-32 pb-16 border-t border-primary/5">
                    <div className="container-custom px-6 relative z-10">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-24 text-center md:text-left">
                        {/* Quick Links */}
                        <div>
                          <h4 className="text-primary text-lg font-heading mb-8">Quick Links</h4>
                          <ul className="space-y-4">
                            <li><Link href="/" className="text-primary/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-semibold">Home</Link></li>
                            <li><Link href="/shop" className="text-primary/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-semibold">Shop All</Link></li>
                            <li><Link href="/shop?category=face" className="text-primary/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-semibold">Face Rituals</Link></li>
                            <li><Link href="/shop?category=accessories" className="text-primary/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-semibold">Accessories</Link></li>
                          </ul>
                        </div>

                        {/* Follow Us */}
                        <div className="flex flex-col items-center">
                          <h4 className="text-primary text-lg font-heading mb-8">Follow Us</h4>
                          <div className="flex gap-6">
                            {[
                              { icon: <Facebook size={18} />, label: 'Facebook' },
                              { icon: <Instagram size={18} />, label: 'Instagram' },
                              { icon: <Youtube size={18} />, label: 'Youtube' }
                            ].map((social, idx) => (
                              <div key={idx} className="w-12 h-12 rounded-full border border-primary/5 flex items-center justify-center text-primary hover:bg-accent-blush transition-all cursor-pointer shadow-sm hover:scale-105">
                                {social.icon}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Support */}
                        <div className="md:text-right">
                          <h4 className="text-primary text-lg font-heading mb-8">Support</h4>
                          <ul className="space-y-4">
                            <li><Link href="/privacy" className="text-primary/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-semibold">Privacy Policy</Link></li>
                            <li><Link href="/refund" className="text-primary/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-semibold">Refund Policy</Link></li>
                            <li><Link href="/terms" className="text-primary/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-semibold">Terms of Service</Link></li>
                            <li><Link href="/shipping" className="text-primary/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-semibold">Shipping Policy</Link></li>
                          </ul>
                        </div>
                      </div>

                      <div className="pt-12 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                        <div className="text-3xl font-heading text-primary tracking-tight">BEAUTY</div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-primary/40 font-semibold" suppressHydrationWarning>
                          © {new Date().getFullYear()} BEAUTY COLLECTIVE. ALL RIGHTS RESERVED.
                        </p>
                      </div>
                    </div>
                  </footer>
                </div>
              </AuroraBackground>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
