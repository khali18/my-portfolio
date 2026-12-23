import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Clock, Layers, X } from 'lucide-react';
import { engineeringNotes } from '../data/portfolioData';

function renderInlineFormatting(text) {
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={idx} className="font-bold text-slate-900 dark:text-white">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        if (part.startsWith('`') && part.endsWith('`')) {
            return (
                <code
                    key={idx}
                    className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-obsidian-800 font-mono text-xs text-sky-700 dark:text-sky-300"
                >
                    {part.slice(1, -1)}
                </code>
            );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
}

function FormattedArticleBody({ content }) {
    const blocks = content.trim().split('\n\n');
    return (
        <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {blocks.map((block, idx) => {
                if (block.startsWith('### ')) {
                    return (
                        <h3 key={idx} className="text-lg font-bold text-slate-900 dark:text-white pt-2">
                            {block.replace('### ', '')}
                        </h3>
                    );
                }

                const lines = block.split('\n');
                if (lines.every((l) => /^(\d+\.|-)\s/.test(l))) {
                    return (
                        <ul key={idx} className="space-y-2 pl-4 border-l-2 border-sky-500/40">
                            {lines.map((line, lIdx) => (
                                <li key={lIdx} className="leading-relaxed">
                                    {renderInlineFormatting(line.replace(/^(\d+\.|-)\s/, ''))}
                                </li>
                            ))}
                        </ul>
                    );
                }

                return <p key={idx}>{renderInlineFormatting(block)}</p>;
            })}
        </div>
    );
}

export default function Blog() {
    const [selectedArticle, setSelectedArticle] = useState(null);

    useEffect(() => {
        if (!selectedArticle) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKey = (e) => {
            if (e.key === 'Escape') setSelectedArticle(null);
        };
        window.addEventListener('keydown', handleKey);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKey);
        };
    }, [selectedArticle]);

    return (
        <section
            id="blog"
            className="py-20 sm:py-24 relative z-10 bg-slate-100/70 dark:bg-obsidian-900/40 border-y border-slate-200/70 dark:border-slate-800/70"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-3xl mb-12 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-xs font-semibold">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Engineering Case Notes</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Design Decisions Behind <span className="text-gradient-electric">My Systems</span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                        Short walkthroughs explaining how I approach usability, offline resilience, and system design.
                    </p>
                </div>

                {/* Notes Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {engineeringNotes.map((article) => (
                        <article
                            key={article.id}
                            onClick={() => setSelectedArticle(article)}
                            className="group rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-card-light dark:shadow-card-dark hover:border-sky-500/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between space-y-5"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                                    <span className="px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 font-semibold">
                                        {article.category}
                                    </span>
                                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                        <Clock className="w-3.5 h-3.5" />
                                        {article.readTime}
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug">
                                    {article.title}
                                </h3>

                                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {article.excerpt}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
                                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono">
                                    <Layers className="w-3.5 h-3.5 text-emerald-500" />
                                    {article.relatedSystem}
                                </span>
                                <span className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 group-hover:underline">
                                    <span>Read Note</span>
                                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* Article Reader Modal */}
            {selectedArticle && (
                <div
                    className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 bg-obsidian-950/80 backdrop-blur-md overflow-y-auto"
                    onClick={() => setSelectedArticle(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedArticle.title}
                >
                    <div
                        className="relative w-full max-w-2xl my-8 rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-9 shadow-2xl space-y-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedArticle(null)}
                            aria-label="Close case note"
                            className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-obsidian-800 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="space-y-3 pr-8">
                            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                                <span className="px-3 py-1 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-300 font-semibold">
                                    {selectedArticle.category}
                                </span>
                                <span className="text-slate-500 dark:text-slate-400">
                                    System: {selectedArticle.relatedSystem}
                                </span>
                                <span className="text-slate-500 dark:text-slate-400">
                                    • {selectedArticle.readTime}
                                </span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                                {selectedArticle.title}
                            </h2>
                        </div>

                        <FormattedArticleBody content={selectedArticle.content} />

                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                                Written by Sheripha Sulemana
                            </span>
                            <button
                                type="button"
                                onClick={() => setSelectedArticle(null)}
                                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-sky-500 text-white hover:bg-slate-800 dark:hover:bg-sky-400 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
