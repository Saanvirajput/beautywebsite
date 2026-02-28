'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronRight, CheckCircle2, RefreshCw } from 'lucide-react';
import Link from 'next/link';

const questions = [
    {
        id: 1,
        question: "How does your skin feel by midday?",
        options: [
            { label: "Oily / Shiny", type: "Oily" },
            { label: "Dry / Flaky", type: "Dry" },
            { label: "T-zone oily, cheeks dry", type: "Combination" },
            { label: "Normal / Comfortable", type: "Normal" }
        ]
    },
    {
        id: 2,
        question: "How often do you experience breakouts?",
        options: [
            { label: "Frequently", type: "Oily" },
            { label: "Rarely", type: "Dry" },
            { label: "Sometimes", type: "Combination" },
            { label: "Almost never", type: "Normal" }
        ]
    },
    {
        id: 3,
        question: "How does your skin react to new products?",
        options: [
            { label: "Easily irritated", type: "Sensitive" },
            { label: "Takes it well", type: "Normal" },
            { label: "Occasionally sensitive", type: "Combination" },
            { label: "No issues", type: "Oily" }
        ]
    }
];

export default function QuizPage() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [results, setResults] = useState(null);
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleOptionSelect = (type, label) => {
        const newAnswers = [...answers, { question: questions[step - 1].question, answer: label, type }];
        setAnswers(newAnswers);

        if (step < questions.length) {
            setStep(step + 1);
        } else {
            setStep('email');
        }
    };

    const calculateResult = () => {
        // Simple logic: most frequent type
        const counts = {};
        answers.forEach(a => {
            const type = a.type || questions.find(q => q.question === a.question)?.options.find(o => o.label === a.answer)?.type;
            if (type) {
                counts[type] = (counts[type] || 0) + 1;
            }
        });
        return Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || 'Normal';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const skinType = calculateResult();

        try {
            const res = await fetch('/api/quiz', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, skinType, quizAnswers: answers })
            });

            const data = await res.json();
            if (data.success) {
                setResults({ skinType, recommendations: data.recommendations });
                setStep('result');
                localStorage.setItem('skinType', skinType);
            }
        } catch (error) {
            console.error("Quiz submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="liquid-silver min-h-screen pt-48 pb-48 px-6">
            <div className="container-custom max-w-4xl mx-auto relative z-10">
                <AnimatePresence mode="wait">
                    {/* Intro Step */}
                    {step === 0 && (
                        <motion.div
                            key="intro"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            className="text-center"
                        >
                            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-12 shadow-[0_0_40px_rgba(254,0,26,0.2)] liquid-quad">
                                <Sparkles className="text-primary" size={40} />
                            </div>
                            <h1 className="text-6xl md:text-8xl font-black text-foreground uppercase tracking-[-0.05em] mb-8 italic leading-tight">
                                Skin <br /> <span className="text-primary italic">Intelligence.</span>
                            </h1>
                            <p className="text-foreground/60 text-xl md:text-2xl font-bold mb-16 max-w-2xl mx-auto uppercase tracking-widest leading-relaxed">
                                Unlock your personalized ritual in 60 seconds. Precision formula matching based on your skin's unique data points.
                            </p>
                            <button
                                onClick={() => setStep(step + 1)}
                                className="bg-primary text-white px-20 py-10 text-lg uppercase font-black tracking-[0.4em] transform hover:scale-105 transition-all shadow-2xl liquid-quad"
                            >
                                Begin Scan
                            </button>
                        </motion.div>
                    )}

                    {/* Question Steps */}
                    {typeof step === 'number' && step > 0 && step <= questions.length && (
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="glass-panel p-12 md:p-24 border border-white/10 shadow-3xl liquid-quad relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>

                            <p className="text-primary text-[10px] uppercase font-black tracking-[0.6em] mb-12 italic">Precision Scan 0{step} / 0{questions.length}</p>
                            <h2 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-[-0.05em] mb-16 italic leading-none">
                                {questions[step - 1].question}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {questions[step - 1].options.map((option, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleOptionSelect(option.type, option.label)}
                                        className="text-left p-10 bg-background/50 border-2 border-primary/10 hover:border-primary hover:bg-primary/5 text-foreground hover:text-primary transition-all group liquid-quad"
                                    >
                                        <p className="text-lg md:text-xl font-black uppercase tracking-widest italic group-hover:translate-x-4 transition-transform">{option.label}</p>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Email Step */}
                    {step === 'email' && (
                        <motion.div
                            key="email"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-panel p-12 md:p-24 border border-white/10 shadow-3xl liquid-quad text-center"
                        >
                            <h2 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-[-0.05em] mb-8 italic">Secure Results.</h2>
                            <p className="text-foreground/60 text-lg uppercase tracking-[0.3em] font-black mb-16">Enter your digital address to receive your custom profile.</p>

                            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-10">
                                <input
                                    type="email"
                                    required
                                    placeholder="yourname@domain.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-background border-2 border-primary/20 p-8 text-foreground text-center text-2xl font-black outline-none focus:border-primary liquid-quad transition-all"
                                />
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-primary text-white py-10 uppercase text-lg tracking-[0.5em] font-black italic liquid-quad hover:scale-105 transition-all shadow-2xl disabled:opacity-50"
                                >
                                    {isSubmitting ? 'Processing...' : 'Generate Profile'}
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {/* Result Step */}
                    {step === 'result' && results && (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center"
                        >
                            <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-12 shadow-[0_0_40px_rgba(254,0,26,0.4)] liquid-quad">
                                <CheckCircle2 size={40} />
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-[-0.05em] mb-4 italic">Profile Identified:</h2>
                            <h3 className="text-7xl md:text-[10rem] font-black text-primary uppercase tracking-[-0.08em] mb-16 italic leading-none">{results.skinType}.</h3>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-left">
                                {results.recommendations.map((product) => (
                                    <div key={product._id} className="glass-panel p-8 liquid-quad group">
                                        <div className="aspect-square bg-white/5 mb-6 overflow-hidden liquid-quad">
                                            <div className="w-full h-full flex items-center justify-center text-primary/10 text-6xl font-black italic">!</div>
                                        </div>
                                        <p className="text-foreground text-sm font-black uppercase tracking-tighter italic mb-4">{product.name}</p>
                                        <Link href={`/product/${product._id}`} className="text-primary text-[10px] font-black tracking-widest uppercase border-b border-primary/30 pb-1">Shop Ritual</Link>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => { setStep(0); setAnswers([]); setResults(null); }}
                                className="flex items-center gap-4 mx-auto text-foreground/40 hover:text-primary transition-all text-xs font-black uppercase tracking-[0.3em] italic"
                            >
                                <RefreshCw size={16} /> Re-scan Protocol
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
