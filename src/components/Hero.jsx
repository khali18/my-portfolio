import React from 'react';
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    FileText,
    Github,
    Globe,
    GraduationCap,
    Layers,
    MapPin,
} from 'lucide-react';
import { heroHighlights, personalInfo, systems } from '../data/portfolioData';

export default function Hero({ onOpenResume, onSelectSystem }) {
    const liveSystems = systems.filter((s) => s.status === 'live');

    return (
        <section id="home" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
            {/* Soft Ambient Gradient Orbs */}
            <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-500/15 dark:bg-sky-500/10 blur-3xl" />
            <div className="pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-emerald-500/15 dark:bg-emerald-500/10 blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left Column */}
                    <div className="lg:col-span-7 space-y-7">
                        {/* Graduate Availability Badge */}
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span>{personalInfo.status}</span>
                        </div>

                        {/* Main Headline */}
                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                                Building smart{' '}
                                <span className="text-gradient-electric">software systems</span>{' '}
                                that automate work &amp; create impact.
                            </h1>

                            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                                Hi, I&apos;m{' '}
                                <strong className="font-bold text-slate-900 dark:text-white">
                                    {personalInfo.name}
                                </strong>{' '}
                                ({personalInfo.alternateName})—a{' '}
                                <strong className="font-semibold text-slate-800 dark:text-slate-100">
                                    B.Tech Computer Technology Graduate
                                </strong>{' '}
                                from Kumasi Technical University with practical experience in healthcare information systems, full-stack web apps, AI/ML tools, and data analytics across 21 built projects.
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center gap-3.5">
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 shadow-glow-sky transition-all hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                            >
                                <Layers className="w-4 h-4" />
                                <span>Explore All 21 Projects</span>
                                <ArrowRight className="w-4 h-4" />
                            </a>

                            <button
                                type="button"
                                onClick={onOpenResume}
                                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-slate-800 dark:text-slate-100 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-700 hover:border-sky-500/60 shadow-sm transition-all hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                            >
                                <FileText className="w-4 h-4 text-sky-500" />
                                <span>View Full CV</span>
                            </button>

                            <a
                                href={personalInfo.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-obsidian-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                            >
                                <Github className="w-4 h-4" />
                                <span>GitHub ({personalInfo.handle})</span>
                            </a>
                        </div>

                        {/* Quick-Launch Live Systems */}
                        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5">
                            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                <Globe className="w-3.5 h-3.5 text-emerald-500" />
                                <span>Quick Launch — Live Deployed Websites</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {liveSystems.map((sys) => (
                                    <button
                                        key={sys.id}
                                        type="button"
                                        onClick={() => onSelectSystem(sys)}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400 transition-colors shadow-sm"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        <span>{sys.shortTitle}</span>
                                        <ArrowUpRight className="w-3 h-3 opacity-60" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Graduate Profile Card */}
                    <div className="lg:col-span-5">
                        <div className="rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-card-light dark:shadow-card-dark space-y-6 relative overflow-hidden">
                            <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-sky-500/15 blur-2xl" />

                            {/* Portrait + Identity */}
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-sky-500/60 shadow-glow-sky shrink-0 bg-slate-800">
                                    <img
                                        src={personalInfo.avatarUrl}
                                        alt={personalInfo.name}
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>
                                <div className="space-y-1.5 min-w-0">
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-semibold">
                                        <GraduationCap className="w-3 h-3" />
                                        <span>KsTU B.Tech Graduate</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white truncate">
                                        {personalInfo.name}
                                    </h2>
                                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                                        {personalInfo.headlineRole}
                                    </p>
                                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                        <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                        <span>{personalInfo.location}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Verified Graduate Summary */}
                            <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
                                <div className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                                    Highlights From My CV
                                </div>
                                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <span>B.Tech Computer Technology (2024–2026) &amp; Diploma in IT</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <span>Healthcare Intern — Divine Netcare Hospital (HMS &amp; Expiry Tracker)</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                        <span>Social Media &amp; Marketing Manager — Blessings Wuss Clinic</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Core Tech Chips */}
                            <div className="flex flex-wrap gap-1.5">
                                {[
                                    'React / Next.js',
                                    'Node / Express',
                                    'Python / ML',
                                    'MongoDB / MySQL',
                                    'Power BI / DAX',
                                    'Figma / Photoshop',
                                    'Electron / PWA',
                                ].map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Card Footer CTA */}
                            <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800">
                                <button
                                    type="button"
                                    onClick={onOpenResume}
                                    className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400"
                                >
                                    Open Printable CV →
                                </button>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                                >
                                    <span>Hire / Contact</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Verified Metrics Strip */}
                <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {heroHighlights.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-2xl bg-white/85 dark:bg-obsidian-900/85 border border-slate-200/80 dark:border-slate-800 px-5 py-4 shadow-sm flex items-center gap-4"
                        >
                            <div className="text-3xl font-extrabold text-sky-600 dark:text-sky-400 font-mono">
                                {item.value}
                            </div>
                            <div>
                                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                                    {item.label}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                    {item.detail}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
