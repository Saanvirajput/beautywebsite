import { Inter, Bodoni_Moda, Kanit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import AddToCartModal from "@/components/cart/AddToCartModal";
import AIAssistant from "@/components/common/AIAssistant";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthContext";
import { Facebook, Instagram, Youtube } from "lucide-react";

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
  title: "BEAUTY — Premium Leisure Care",
  description: "High-end beauty and vacation essentials inspired by luxury leisure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body className={`${inter.variable} ${bodoni.variable} ${kanit.variable} antialiased`}>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <div className="flex flex-col min-h-screen">
                <Navbar />
                <AddToCartModal />
                <AIAssistant />
                <main className="flex-grow">
                  {children}
                </main>
                <footer className="footer-glow pt-32 pb-16 border-t border-white/10 relative overflow-hidden mask-blend-top">
                  <div className="container-custom px-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-24 text-center md:text-left">
                      {/* Quick Links */}
                      <div>
                        <h4 className="text-primary text-xl font-black uppercase italic tracking-tighter mb-10">Quick Links</h4>
                        <ul className="space-y-4">
                          <li><Link href="/" className="text-foreground/60 hover:text-primary transition-colors text-xs font-black uppercase tracking-widest italic">Home</Link></li>
                          <li><Link href="/shop" className="text-foreground/60 hover:text-primary transition-colors text-xs font-black uppercase tracking-widest italic">Shop All</Link></li>
                          <li><Link href="/shop?category=face" className="text-foreground/60 hover:text-primary transition-colors text-xs font-black uppercase tracking-widest italic">Face Rituals</Link></li>
                          <li><Link href="/shop?category=accessories" className="text-foreground/60 hover:text-primary transition-colors text-xs font-black uppercase tracking-widest italic">Accessories</Link></li>
                        </ul>
                      </div>

                      {/* Follow Us */}
                      <div className="flex flex-col items-center">
                        <h4 className="text-primary text-xl font-black uppercase italic tracking-tighter mb-10">Follow Us</h4>
                        <div className="flex gap-6">
                          {[
                            { icon: <Facebook size={18} />, label: 'Facebook' },
                            { icon: <Instagram size={18} />, label: 'Instagram' },
                            { icon: <Youtube size={18} />, label: 'Youtube' }
                          ].map((social, idx) => (
                            <div key={idx} className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all cursor-pointer shadow-lg hover:scale-110 liquid-quad">
                              {social.icon}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Support */}
                      <div className="md:text-right">
                        <h4 className="text-primary text-xl font-black uppercase italic tracking-tighter mb-10">Support</h4>
                        <ul className="space-y-4">
                          <li><Link href="/privacy" className="text-foreground/60 hover:text-primary transition-colors text-xs font-black uppercase tracking-widest italic">Privacy Policy</Link></li>
                          <li><Link href="/refund" className="text-foreground/60 hover:text-primary transition-colors text-xs font-black uppercase tracking-widest italic">Refund Policy</Link></li>
                          <li><Link href="/terms" className="text-foreground/60 hover:text-primary transition-colors text-xs font-black uppercase tracking-widest italic">Terms of Service</Link></li>
                          <li><Link href="/shipping" className="text-foreground/60 hover:text-primary transition-colors text-xs font-black uppercase tracking-widest italic">Shipping Policy</Link></li>
                        </ul>
                      </div>
                    </div>

                    <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                      <div className="text-4xl font-black text-primary tracking-[-0.05em] italic uppercase">BEAUTY.</div>
                      <p className="text-[10px] uppercase tracking-[0.4em] text-foreground/40 font-black italic" suppressHydrationWarning>
                        © {new Date().getFullYear()} PRECISE BEAUTY COLLECTIVE. ALL PROTOCOLS ACTIVE.
                      </p>
                    </div>
                  </div>
                </footer>
              </div>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
