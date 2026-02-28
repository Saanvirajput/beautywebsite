'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, Bot } from 'lucide-react';

export default function AIAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Hello! I'm your AI Beauty Guide. Need help picking the perfect ritual? Just ask!" }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulated AI response based on theme
        setTimeout(() => {
            let response = "Based on our current 'Diet Coke' inspired collection, I highly recommend our high-contrast Serum V.01 for that polished silver glow.";

            if (input.toLowerCase().includes('oily')) {
                response = "For oily skin types, our matte-formulated rituals in the Best Sellers collection are perfect.";
            } else if (input.toLowerCase().includes('dry')) {
                response = "Dry skin requires deep hydration. Our Radiant Silver Moisturizer is designed for maximum sheen and moisture.";
            }

            setMessages(prev => [...prev, { role: 'assistant', content: response }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="fixed bottom-10 right-10 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9, rotate: 2 }}
                        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9, rotate: -2 }}
                        className="absolute bottom-24 right-0 w-[350px] md:w-[400px] h-[550px] bg-[#0c0c0c]/95 backdrop-blur-2xl border border-white/10 shadow-[-20px_40px_100px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden liquid-quad"
                    >
                        {/* Chat Header */}
                        <div className="p-8 bg-zinc-900 text-white flex justify-between items-center relative overflow-hidden border-b border-white/5">
                            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.05)_0%,_transparent_70%)]"></div>
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/10">
                                    <Bot size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black uppercase tracking-tighter italic">AI Beauty Guide</h4>
                                    <p className="text-[10px] opacity-40 uppercase font-black italic tracking-widest">Active Protocol</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform relative z-10 opacity-60 hover:opacity-100">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-grow p-8 overflow-y-auto space-y-6 no-scrollbar">
                            {messages.map((m, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] p-6 ${m.role === 'user' ? 'bg-primary text-white liquid-quad rounded-tr-none shadow-lg' : 'bg-white/5 border border-white/10 text-white/90 liquid-quad rounded-tl-none'} text-sm font-bold leading-relaxed italic`}>
                                        {m.content}
                                    </div>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white/5 p-6 liquid-quad rounded-tl-none border border-white/10">
                                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="flex gap-1">
                                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                                        </motion.div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} className="p-6 border-t border-white/5 flex gap-4 bg-black/40">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask about rituals..."
                                className="flex-grow bg-white/5 border border-white/10 p-4 text-sm font-black italic outline-none focus:border-primary liquid-quad transition-all text-white placeholder:text-white/20"
                            />
                            <button type="submit" className="w-12 h-12 bg-primary text-white flex items-center justify-center liquid-quad hover:scale-105 active:scale-95 transition-all shadow-lg">
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Float Button */}
            <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 bg-zinc-900 text-white rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] liquid-quad group border border-white/10"
            >
                {isOpen ? <X size={28} /> : <MessageSquare size={28} className="group-hover:rotate-12 transition-transform text-primary" />}
                {!isOpen && (
                    <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-black px-2 py-1 liquid-quad shadow-xl">AI</span>
                )}
            </motion.button>
        </div>
    );
}
