import React from 'react';
import { Code2, Database, Server, CheckCircle2 } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const groupIcons = {
    frontend: Code2,
    backend: Server,
    'data-ml': Database,
};

export default function Skills() {
    return (
        <section
            id="skills"
            className="py-20 sm:py-24 relative z-10 bg-slate-100/70 dark:bg-obsidian-900/40 border-y border-slate-200/70 dark:border-slate-800/70"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-3xl mb-12 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-xs font-semibold">
                        <Code2 className="w-3.5 h-3.5" />
                        <span>Technical Capability Matrix</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Practical Skills Grounded in <span className="text-gradient-electric">Real Codebases</span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                        Every technology below is tied directly to systems I&apos;ve designed, built, and pushed to GitHub or live hosting.
                    </p>
                </div>

                {/* 3-Column Matrix */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {skillGroups.map((group) => {
                        const Icon = groupIcons[group.id] || Code2;
                        return (
                            <div
                                key={group.id}
                                className="rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-card-light dark:shadow-card-dark space-y-6"
                            >
                                <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100 dark:border-slate-800">
                                    <div className="w-11 h-11 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                            {group.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                                            {group.description}
                                        </p>
                                    </div>
                                </div>

                                <ul className="space-y-4">
                                    {group.items.map((skill) => (
                                        <li
                                            key={skill.name}
                                            className="p-3.5 rounded-2xl bg-slate-50 dark:bg-obsidian-950/60 border border-slate-200/70 dark:border-slate-800/80 space-y-1.5"
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                                    <span>{skill.name}</span>
                                                </span>
                                                <span
                                                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold ${
                                                        skill.tier === 'Production' || skill.tier === 'Core'
                                                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                                            : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                                                    }`}
                                                >
                                                    {skill.tier}
                                                </span>
                                            </div>
                                            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 pl-6">
                                                Used in: {skill.usedIn.join(', ')}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
