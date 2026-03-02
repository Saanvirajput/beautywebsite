'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronRight, CheckCircle2, RefreshCw, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

/* ─── Quiz Questions ─────────────────────────────────────────────────── */
const questions = [
    {
        id: 1,
        question: "How does your skin feel 2–3 hours after washing?",
        subtitle: "This tells us about your skin's natural oil balance.",
        options: [
            { label: "Tight & uncomfortable", detail: "Your skin is stripping moisture fast — a sign of dry or dehydrated skin.", type: "Dry" },
            { label: "Shiny all over", detail: "Overactive sebaceous glands are producing excess oil.", type: "Oily" },
            { label: "Shiny nose & chin, dry cheeks", detail: "Classic combination pattern — two different zones with different needs.", type: "Combination" },
            { label: "Comfortable & balanced", detail: "Your skin's lipid barrier is functioning well.", type: "Normal" },
        ]
    },
    {
        id: 2,
        question: "Look closely at your pores — how would you describe them?",
        subtitle: "Pore size is a reliable indicator of oil production.",
        options: [
            { label: "Visibly enlarged, especially nose & chin", detail: "Enlarged pores go hand-in-hand with higher sebum output.", type: "Oily" },
            { label: "Barely visible", detail: "Minimal pores usually mean balanced-to-dry skin with low oil output.", type: "Dry" },
            { label: "Mixed — large in T-zone, small elsewhere", detail: "Classic combination behaviour — different zones, different habits.", type: "Combination" },
            { label: "Small and consistent", detail: "Uniform, small pores indicate good skin balance.", type: "Normal" },
        ]
    },
    {
        id: 3,
        question: "How does your skin react to a new product?",
        subtitle: "Reactivity helps us identify sensitivity and barrier health.",
        options: [
            { label: "Redness, tingling, or breakouts", detail: "High reactivity signals a compromised or naturally sensitive barrier.", type: "Sensitive" },
            { label: "Fine after a few days", detail: "Moderate tolerance — your skin needs a gradual intro to new actives.", type: "Combination" },
            { label: "No reaction, adapts quickly", detail: "A strong, resilient skin barrier.", type: "Normal" },
            { label: "Gets drier or flakier", detail: "Your skin is lacking lipids and reacts to changes in formulas.", type: "Dry" },
        ]
    },
    {
        id: 4,
        question: "Do you experience redness, itching, or skin flushes?",
        subtitle: "Sensitivity can be internal (barrier) or external (environment triggered).",
        options: [
            { label: "Yes, often and unpredictably", detail: "Highly sensitive skin with a weakened or reactive barrier.", type: "Sensitive" },
            { label: "Only in harsh weather", detail: "Environmentally-triggered sensitivity — common with dry skin types.", type: "Dry" },
            { label: "Sometimes after exercise or spicy food", detail: "Mild flushing, often circulatory — not true sensitivity.", type: "Normal" },
            { label: "Rarely or never", detail: "Well-regulated skin with good immunity balance.", type: "Oily" },
        ]
    },
    {
        id: 5,
        question: "What does your skin look like mid-afternoon?",
        subtitle: "Afternoon skin tells the story of your day's sebum cycle.",
        options: [
            { label: "Oil slick — needs blotting", detail: "Overproduction of sebum throughout the day.", type: "Oily" },
            { label: "Dull, tight, maybe flakey", detail: "Your skin is losing moisture and lipids faster than it can replenish.", type: "Dry" },
            { label: "Oily in T-zone, fine elsewhere", detail: "Predictable combination pattern — manageable with zone-targeted care.", type: "Combination" },
            { label: "Looks the same as morning", detail: "Healthy, self-regulating skin.", type: "Normal" },
        ]
    },
    {
        id: 6,
        question: "What is your primary skin concern?",
        subtitle: "Knowing your goal helps us tailor the recommendation.",
        options: [
            { label: "Acne & breakouts", detail: "You need non-comedogenic, pore-clarifying ingredients like salicylic acid or niacinamide.", type: "Oily" },
            { label: "Dullness & dehydration", detail: "Hyaluronic acid, ceramides, and gentle exfoliation will revive radiance.", type: "Dry" },
            { label: "Uneven texture or tone", detail: "AHAs, vitamin C, and balancing routines address this beautifully.", type: "Combination" },
            { label: "Redness & irritation", detail: "Calming ingredients like centella asiatica, aloe, and barrier-repair lipids are your allies.", type: "Sensitive" },
        ]
    },
    {
        id: 7,
        question: "How would you describe your skin by the end of the day?",
        subtitle: "End-of-day skin is the truest reflection of your skin's baseline.",
        options: [
            { label: "Very oily, pores clogged", detail: "Consistent high sebum output — oil-control is the priority.", type: "Oily" },
            { label: "Dry, sometimes uncomfortable", detail: "Your skin needs deep overnight nourishment to recover.", type: "Dry" },
            { label: "Mixed — some oiliness, some tightness", detail: "Combination skin that varies by zone and season.", type: "Combination" },
            { label: "Mostly comfortable", detail: "Your skin is in good health with minor seasonal adjustments needed.", type: "Normal" },
        ]
    },
];

/* ─── Skin Profile Data ─────────────────────────────────────────────── */
const SKIN_PROFILES = {
    Oily: {
        tagline: "High-performance, shine-control care.",
        description: "Your skin produces excess sebum, which can lead to enlarged pores, midday shine, and frequent breakouts. The good news: oily skin tends to age more slowly and has a natural protective layer. The key is balancing — not stripping — your oil.",
        keyNeeds: ["Pore-clarifying actives", "Lightweight hydration", "Oil-free SPF", "Gentle exfoliation"],
        avoid: ["Heavy creams", "Alcohol-based toners", "Pore-clogging oils"],
        ingredients: "Niacinamide · Salicylic Acid · Green Tea · Zinc",
        color: "from-amber-50 to-orange-50",
        accent: "text-orange-700",
        border: "border-orange-200",
    },
    Dry: {
        tagline: "Deep nourishment & barrier restoration.",
        description: "Your skin's lipid barrier isn't retaining moisture effectively, leading to tightness, flakiness, and sensitivity. Dry skin needs rich emollients and occlusives to lock moisture in and rebuild a healthy barrier over time.",
        keyNeeds: ["Rich moisturizers", "Ceramide barrier repair", "Gentle cleansers", "Hyaluronic acid layering"],
        avoid: ["Foaming cleansers with sulfates", "Alcohol-based products", "Over-exfoliation"],
        ingredients: "Ceramides · Shea Butter · Squalane · Hyaluronic Acid",
        color: "from-blue-50 to-indigo-50",
        accent: "text-indigo-700",
        border: "border-indigo-200",
    },
    Combination: {
        tagline: "Zone-specific balance & harmony.",
        description: "You have two skin types on one face — oily in the T-zone and drier on the cheeks. This calls for a flexible, zone-aware routine that addresses both areas without over-treating either.",
        keyNeeds: ["Balancing moisturizers", "T-zone targeted exfoliation", "Lightweight serums", "SPF that doesn't clog pores"],
        avoid: ["One-size-fits-all heavy creams", "Harsh acne treatments on dry zones"],
        ingredients: "Niacinamide · Aloe Vera · Lightweight Oils · Peptides",
        color: "from-green-50 to-teal-50",
        accent: "text-teal-700",
        border: "border-teal-200",
    },
    Sensitive: {
        tagline: "Gentle calm & barrier protection.",
        description: "Your skin barrier is easily disrupted, leading to redness, tingling, and reactivity. Sensitive skin needs minimal, well-tolerated ingredients and a focus on strengthening the barrier so it can better resist external triggers.",
        keyNeeds: ["Fragrance-free formulas", "Barrier-repair ingredients", "Calming actives", "Minimal ingredient lists"],
        avoid: ["Fragrance & essential oils", "Harsh exfoliants", "Too many new products at once"],
        ingredients: "Centella Asiatica · Allantoin · Ceramides · Aloe",
        color: "from-pink-50 to-rose-50",
        accent: "text-rose-700",
        border: "border-rose-200",
    },
    Normal: {
        tagline: "Maintenance & prevention.",
        description: "You've won the skin lottery. Normal skin is well-balanced, with small pores, no excess oil, and minimal sensitivity. Your focus should be on maintaining this balance and protecting against future damage.",
        keyNeeds: ["Antioxidant protection", "Consistent SPF", "Light hydration", "Preventive actives"],
        avoid: ["Over-treating with unnecessary actives", "Skipping SPF"],
        ingredients: "Vitamin C · Niacinamide · SPF · Hyaluronic Acid",
        color: "from-violet-50 to-purple-50",
        accent: "text-violet-700",
        border: "border-violet-200",
    },
};

/* ─── Component ─────────────────────────────────────────────────────── */
export default function QuizPage() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [selectedDetail, setSelectedDetail] = useState(null);
    const [results, setResults] = useState(null);
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [addedToCart, setAddedToCart] = useState({});

    const { addToCart } = useCart();

    const currentQ = questions[step - 1];

    const handleOptionSelect = (option) => {
        setSelectedDetail({ label: option.label, detail: option.detail });

        setTimeout(() => {
            const newAnswers = [...answers, { question: currentQ.question, answer: option.label, type: option.type }];
            setAnswers(newAnswers);
            setSelectedDetail(null);

            if (step < questions.length) {
                setStep(step + 1);
            } else {
                setStep('email');
            }
        }, 900);
    };

    const calculateResult = (ans) => {
        const counts = {};
        ans.forEach(a => { counts[a.type] = (counts[a.type] || 0) + 1; });
        return Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || 'Normal';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const skinType = calculateResult(answers);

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

    const handleAddToCart = (product) => {
        addToCart(product);
        setAddedToCart(prev => ({ ...prev, [product._id]: true }));
        setTimeout(() => setAddedToCart(prev => ({ ...prev, [product._id]: false })), 2000);
    };

    const profile = results ? SKIN_PROFILES[results.skinType] : null;
    const progress = typeof step === 'number' && step > 0 ? (step / questions.length) * 100 : 0;

    return (
        <div className="bg-background min-h-screen pt-36 pb-32 px-6">
            <div className="container-custom max-w-4xl mx-auto relative z-10">

                {/* Progress bar */}
                {typeof step === 'number' && step > 0 && step <= questions.length && (
                    <div className="mb-12 h-px bg-primary/10 relative overflow-hidden rounded-full">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-primary"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                        />
                    </div>
                )}

                <AnimatePresence mode="wait">

                    {/* ── Intro ───────────────────────────────────── */}
                    {step === 0 && (
                        <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center">
                            <div className="w-24 h-24 bg-accent-blush/30 rounded-full flex items-center justify-center mx-auto mb-12 shadow-sm">
                                <Sparkles className="text-primary" size={40} />
                            </div>
                            <h1 className="text-5xl md:text-8xl font-heading text-primary mb-8 leading-tight">
                                Skin<br /><span className="italic">Intelligence.</span>
                            </h1>
                            <p className="text-primary/60 text-lg mb-4 max-w-2xl mx-auto leading-relaxed">
                                7 science-backed questions. A detailed skin profile. Products matched to your exact needs.
                            </p>
                            <p className="text-primary/40 text-sm mb-16 uppercase tracking-widest">Takes about 2 minutes</p>
                            <button
                                onClick={() => setStep(1)}
                                className="bg-primary text-white border border-primary px-16 py-6 text-sm uppercase tracking-[0.3em] font-bold hover:bg-white hover:text-primary transition-all shadow-xl mrucha-bubbly"
                            >
                                Begin Analysis
                            </button>
                        </motion.div>
                    )}

                    {/* ── Questions ───────────────────────────────── */}
                    {typeof step === 'number' && step > 0 && step <= questions.length && (
                        <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>

                            <div className="bg-white p-10 md:p-16 border border-primary/10 shadow-2xl mrucha-bubbly relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blush/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />

                                <div className="flex items-center justify-between mb-8">
                                    <p className="text-primary/40 text-[10px] uppercase font-bold tracking-[0.6em]">
                                        Question {step} of {questions.length}
                                    </p>
                                    {step > 1 && (
                                        <button
                                            onClick={() => { setStep(step - 1); setAnswers(answers.slice(0, -1)); }}
                                            className="text-primary/30 hover:text-primary text-[10px] uppercase tracking-widest font-bold transition-colors"
                                        >
                                            ← Back
                                        </button>
                                    )}
                                </div>

                                <h2 className="text-3xl md:text-5xl font-heading text-primary mb-3 leading-tight">
                                    {currentQ.question}
                                </h2>
                                <p className="text-primary/50 text-sm mb-10 font-normal">{currentQ.subtitle}</p>

                                {/* Selected detail feedback */}
                                <AnimatePresence>
                                    {selectedDetail && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="mb-8 p-5 bg-primary/5 border-l-4 border-primary rounded-xl overflow-hidden"
                                        >
                                            <p className="text-xs text-primary/60 uppercase tracking-widest font-bold mb-1">Skin Insight</p>
                                            <p className="text-primary text-sm font-medium">{selectedDetail.detail}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {currentQ.options.map((option, i) => (
                                        <motion.button
                                            key={i}
                                            onClick={() => handleOptionSelect(option)}
                                            whileHover={{ scale: 1.01 }}
                                            whileTap={{ scale: 0.99 }}
                                            disabled={!!selectedDetail}
                                            className={`text-left p-8 border transition-all group mrucha-bubbly ${selectedDetail?.label === option.label
                                                ? 'border-primary bg-primary/5 shadow-md'
                                                : 'border-primary/8 bg-bg-soft/10 hover:border-primary hover:bg-accent-blush/20'
                                                }`}
                                        >
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <p className="text-primary font-bold tracking-tight mb-1">{option.label}</p>
                                                    <p className="text-primary/40 text-xs leading-relaxed">{option.detail}</p>
                                                </div>
                                                <ChevronRight size={16} className="text-primary/30 group-hover:text-primary mt-1 flex-shrink-0 transition-colors" />
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* ── Email ───────────────────────────────────── */}
                    {step === 'email' && (
                        <motion.div key="email" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-12 md:p-20 border border-primary/10 shadow-2xl mrucha-bubbly text-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                                <Sparkles className="text-primary" size={28} />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-heading text-primary mb-4">Almost there.</h2>
                            <p className="text-primary/60 text-base mb-12 max-w-sm mx-auto">Enter your email to receive your detailed skin profile and personalised product guide.</p>

                            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6">
                                <input
                                    type="email"
                                    required
                                    placeholder="yourname@domain.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white border border-primary/15 p-6 text-primary text-center text-lg font-normal outline-none focus:border-primary mrucha-bubbly transition-all"
                                />
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-primary text-white py-6 uppercase text-sm tracking-[0.35em] font-bold mrucha-bubbly hover:bg-white hover:text-primary border border-primary transition-all shadow-xl disabled:opacity-50 flex items-center justify-center gap-3"
                                >
                                    {isSubmitting ? 'Analysing...' : <><span>Reveal My Profile</span><ArrowRight size={16} /></>}
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {/* ── Result ──────────────────────────────────── */}
                    {step === 'result' && results && profile && (
                        <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">

                            {/* Profile Header */}
                            <div className="text-center">
                                <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                                    <CheckCircle2 size={36} />
                                </div>
                                <p className="text-primary/50 text-xs uppercase tracking-[0.5em] font-bold mb-3">Your Skin Profile</p>
                                <h2 className="text-7xl md:text-[9rem] font-heading text-primary leading-none italic mb-4">{results.skinType}.</h2>
                                <p className="text-primary/60 text-lg font-normal max-w-xl mx-auto">{profile.tagline}</p>
                            </div>

                            {/* Detailed Profile Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className={`bg-gradient-to-br ${profile.color} border ${profile.border} p-10 md:p-14 mrucha-bubbly`}
                            >
                                <h3 className={`text-xs uppercase tracking-[0.4em] font-bold mb-6 ${profile.accent}`}>What This Means For You</h3>
                                <p className="text-gray-700 text-base leading-relaxed mb-10">{profile.description}</p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div>
                                        <p className={`text-[10px] uppercase tracking-widest font-black mb-4 ${profile.accent}`}>Your Skin Needs</p>
                                        <ul className="space-y-2">
                                            {profile.keyNeeds.map((n, i) => (
                                                <li key={i} className="text-gray-700 text-sm flex items-start gap-2">
                                                    <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-current ${profile.accent}`} />
                                                    {n}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <p className={`text-[10px] uppercase tracking-widest font-black mb-4 ${profile.accent}`}>Best to Avoid</p>
                                        <ul className="space-y-2">
                                            {profile.avoid.map((a, i) => (
                                                <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                                                    <span className="mt-1 text-gray-400">✕</span>
                                                    {a}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <p className={`text-[10px] uppercase tracking-widest font-black mb-4 ${profile.accent}`}>Key Ingredients</p>
                                        <p className="text-gray-700 text-sm leading-relaxed">{profile.ingredients}</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Product Recommendations */}
                            {results.recommendations?.length > 0 && (
                                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                                    <h3 className="text-xs uppercase tracking-[0.5em] font-bold text-primary/40 mb-8 text-center">
                                        Recommended For Your Skin
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {results.recommendations.map((product, idx) => (
                                            <motion.div
                                                key={product._id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.5 + idx * 0.1 }}
                                                className="bg-white border border-primary/8 mrucha-bubbly group hover:shadow-xl hover:border-primary/20 transition-all flex flex-col"
                                            >
                                                {/* Product Image Area */}
                                                <div className="aspect-square bg-gradient-to-br from-accent-blush/20 to-bg-soft/40 relative rounded-2xl overflow-hidden mx-2 mt-2">
                                                    <div className="absolute inset-0 flex items-center justify-center text-primary/10 text-7xl font-heading select-none">
                                                        ✦
                                                    </div>
                                                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                                                </div>

                                                {/* Product Info */}
                                                <div className="p-6">
                                                    <p className="text-primary font-bold text-sm tracking-tight mb-1 leading-tight">{product.name}</p>
                                                    <div className="flex items-center justify-between mb-5">
                                                        <p className="text-primary text-lg font-heading">
                                                            ₹{product.discount > 0 ? product.price - product.discount : product.price}
                                                        </p>
                                                        {product.discount > 0 && (
                                                            <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded-full font-bold">
                                                                −₹{product.discount}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Buttons — stack vertically so nothing clips */}
                                                    <button
                                                        onClick={() => handleAddToCart(product)}
                                                        className={`w-full py-4 text-[10px] font-bold uppercase tracking-widest mrucha-bubbly transition-all flex items-center justify-center gap-2 mb-3 ${addedToCart[product._id]
                                                                ? 'bg-green-500 text-white'
                                                                : 'bg-primary text-white hover:bg-transparent hover:text-primary border-2 border-primary'
                                                            }`}
                                                    >
                                                        <ShoppingBag size={13} />
                                                        {addedToCart[product._id] ? '✓ Added to Cart' : 'Add to Cart'}
                                                    </button>
                                                    <Link
                                                        href={`/product/${product._id}`}
                                                        className="block w-full py-3 text-center border border-primary/20 text-primary/50 hover:border-primary hover:text-primary mrucha-bubbly transition-all text-[10px] font-bold uppercase tracking-widest"
                                                    >
                                                        View Product
                                                    </Link>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Re-take */}
                            <div className="text-center pt-4">
                                <button
                                    onClick={() => { setStep(0); setAnswers([]); setResults(null); setEmail(''); setSelectedDetail(null); setAddedToCart({}); }}
                                    className="inline-flex items-center gap-3 text-primary/40 hover:text-primary transition-all text-xs font-bold uppercase tracking-[0.3em]"
                                >
                                    <RefreshCw size={14} /> Retake Quiz
                                </button>
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </div>
    );
}
