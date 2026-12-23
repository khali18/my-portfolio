/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                obsidian: {
                    950: '#070B14',
                    900: '#0C1220',
                    850: '#111A2E',
                    800: '#17223B',
                    700: '#24324F',
                },
                navy: {
                    950: '#070B14',
                    900: '#0C1220',
                    850: '#111A2E',
                    800: '#17223B',
                    700: '#24324F',
                },
                electric: {
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                },
                emerald: {
                    accent: '#10b981',
                }
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
                display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
                serif: ['"Instrument Serif"', 'Georgia', 'serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            boxShadow: {
                'glow-sky': '0 10px 35px -10px rgba(14, 165, 233, 0.4)',
                'glow-emerald': '0 10px 35px -10px rgba(16, 185, 129, 0.35)',
                'card-dark': '0 20px 50px -15px rgba(0, 0, 0, 0.55)',
                'card-light': '0 20px 45px -15px rgba(15, 23, 42, 0.08)',
            },
            animation: {
                'fade-up': 'fadeUp 0.5s ease-out both',
            },
            keyframes: {
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
};
