'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, Bot } from 'lucide-react';

export default function AIAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Hello! I'm your Beauty Guide. How can I help you refine your ritual today?" }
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
            let response = "Based on our current editorial collection, I highly recommend our Silk Serum for that refined, glowing finish.";

            if (input.toLowerCase().includes('oily')) {
                response = "For oily skin types, our matte-formulated rituals in our collection are perfect for managing shine while maintaining health.";
            } else if (input.toLowerCase().includes('dry')) {
                response = "Dry skin requires deep hydration. Our Radiant Glow Moisturizer is designed for intense moisture and a supple feel.";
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
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.95 }}
                        className="absolute bottom-24 right-0 w-[350px] md:w-[400px] h-[550px] bg-white/95 backdrop-blur-2xl border border-primary/5 shadow-2xl flex flex-col overflow-hidden mrucha-bubbly"
                    >
                        {/* Chat Header */}
                        <div className="p-8 bg-background text-primary flex justify-between items-center relative overflow-hidden border-b border-primary/5">
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-10 h-10 bg-accent-blush/20 rounded-full flex items-center justify-center border border-primary/5">
                                    <Bot size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-heading text-primary italic">Beauty Guide</h4>
                                    <p className="text-[10px] text-primary/40 uppercase font-bold tracking-[0.2em]">Active Guide</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-primary/40 hover:text-primary transition-colors relative z-10">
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
                                    <div className={`max-w-[85%] p-5 ${m.role === 'user' ? 'bg-primary text-white shadow-md' : 'bg-accent-blush/10 border border-primary/5 text-primary'} text-xs font-medium leading-relaxed mrucha-bubbly`}>
                                        {m.content}
                                    </div>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-accent-blush/10 p-5 mrucha-bubbly border border-primary/5">
                                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="flex gap-1">
                                            <div className="w-1.5 h-1.5 bg-primary/40 rounded-full"></div>
                                            <div className="w-1.5 h-1.5 bg-primary/40 rounded-full"></div>
                                            <div className="w-1.5 h-1.5 bg-primary/40 rounded-full"></div>
                                        </motion.div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} className="p-4 border-t border-primary/5 flex gap-3 bg-bg-soft/10 items-center">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="How can we help you today?"
                                className="flex-1 min-w-0 bg-white border border-primary/10 p-4 text-xs font-medium outline-none focus:border-primary mrucha-bubbly transition-all text-primary placeholder:text-primary/30"
                            />
                            <button type="submit" className="w-12 h-12 flex-shrink-0 bg-primary text-white flex items-center justify-center mrucha-bubbly hover:scale-105 active:scale-95 transition-all shadow-lg">
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Float Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 bg-white text-primary flex items-center justify-center shadow-2xl mrucha-bubbly group border border-primary/5 relative z-[101]"
            >
                {isOpen ? <X size={28} /> : <MessageSquare size={28} className="group-hover:rotate-12 transition-transform text-primary" />}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 bg-primary text-white text-[8px] font-bold px-2 py-1 mrucha-bubbly shadow-xl">AI</span>
                )}
            </motion.button>
        </div>
    );
}
