/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    cream: '#F7F3EA',
                    blush: '#F2C6C2',
                    olive: '#8C9A3C',
                    oliveDark: '#6F7F2F',
                    sage: '#C7CF8A',
                    pink: '#F6B8B5',
                    charcoal: '#2F2F2A',
                    gray: '#6B6B60',
                    muted: '#9A9A8C',
                },
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: "var(--primary)",
                secondary: "var(--secondary)",
                accent: "var(--accent)",
            },
            backgroundImage: {
                'olive-blush': 'linear-gradient(135deg, #8C9A3C, #F6B8B5)',
                'sage-cream': 'linear-gradient(180deg, #C7CF8A, #F7F3EA)',
            },
            fontFamily: {
                serif: ['var(--font-serif)', 'serif'],
                sans: ['var(--font-sans)', 'sans-serif'],
                elegant: ['var(--font-elegant)', 'serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out forwards',
                'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
};
