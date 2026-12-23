import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative z-10 bg-slate-950 text-slate-400 border-t border-slate-800/80 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white">
                            <Code2 className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="font-bold text-base text-white">{personalInfo.name}</div>
                            <p className="text-xs font-mono text-slate-400">
                                {personalInfo.role} • {personalInfo.handle}
                            </p>
                        </div>
                    </div>

                    <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-xs font-semibold">
                        <a href="#projects" className="hover:text-white transition-colors">Systems</a>
                        <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
                        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
                        <a href="#about" className="hover:text-white transition-colors">About</a>
                        <a href="#blog" className="hover:text-white transition-colors">Notes</a>
                        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                    </nav>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:border-sky-500/60 hover:text-white transition-colors inline-flex items-center gap-2 text-xs font-bold"
                    >
                        <span>Back to Top</span>
                        <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                </div>

                <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500">
                    <p>&copy; 2026 {personalInfo.name}. Built with React &amp; Tailwind CSS.</p>
                    <p>{personalInfo.location}</p>
                </div>
            </div>
        </footer>
    );
}
