import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, FileText, ArrowUpRight, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navItems = [
    { label: 'Projects', href: '#projects' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Skills', href: '#skills' },
    { label: 'CV & Experience', href: '#about' },
    { label: 'Notes', href: '#blog' },
    { label: 'Contact', href: '#contact' },
];

export default function Header({ isDark, setIsDark, onOpenResume }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 18);

            const sections = ['home', ...navItems.map((item) => item.href.substring(1))];
            const scrollPos = window.scrollY + 180;

            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPos >= top && scrollPos < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape' && mobileMenuOpen) {
                setMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [mobileMenuOpen]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
                scrolled
                    ? 'bg-white/90 dark:bg-obsidian-950/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm'
                    : 'bg-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
                {/* Brand */}
                <a
                    href="#home"
                    className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl"
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white shadow-glow-sky group-hover:scale-105 transition-transform">
                        <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white leading-none">
                            {personalInfo.name}
                        </div>
                        <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-medium block mt-1">
                            B.Tech Computer Tech Graduate
                        </span>
                    </div>
                </a>

                {/* Desktop Nav */}
                <nav
                    aria-label="Primary navigation"
                    className="hidden lg:flex items-center gap-1 bg-slate-200/60 dark:bg-obsidian-900/80 p-1.5 rounded-full border border-slate-300/60 dark:border-slate-800"
                >
                    {navItems.map((item) => {
                        const isActive = activeSection === item.href.substring(1);
                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                                    isActive
                                        ? 'bg-slate-900 dark:bg-sky-500 text-white shadow-sm'
                                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-obsidian-800'
                                }`}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden sm:flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setIsDark(!isDark)}
                        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-obsidian-900/80 text-slate-700 dark:text-slate-300 hover:border-sky-500/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                        {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
                    </button>

                    <button
                        type="button"
                        onClick={onOpenResume}
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-obsidian-900/80 text-slate-800 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View CV</span>
                    </button>

                    <a
                        href="#contact"
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 shadow-glow-sky transition-all hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                        <span>Hire Me</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                </div>

                {/* Mobile Controls */}
                <div className="flex sm:hidden items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setIsDark(!isDark)}
                        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    >
                        {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                    </button>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={mobileMenuOpen}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-white/95 dark:bg-obsidian-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-2 shadow-2xl">
                    <div className="grid grid-cols-2 gap-2">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100/80 dark:bg-obsidian-900 hover:bg-sky-500 hover:text-white transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                    <div className="pt-2 grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setMobileMenuOpen(false);
                                onOpenResume();
                            }}
                            className="flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                        >
                            <FileText className="w-4 h-4" />
                            <span>View CV</span>
                        </button>
                        <a
                            href="#contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-emerald-500"
                        >
                            <span>Hire Me</span>
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
