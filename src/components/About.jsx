import React from 'react';
import {
    Award,
    BookOpen,
    Briefcase,
    CheckCircle2,
    FileText,
    Globe,
    GraduationCap,
    Heart,
    MapPin,
} from 'lucide-react';
import {
    certificationsList,
    educationHistory,
    engineeringPillars,
    interestsList,
    languagesList,
    personalInfo,
    workExperience,
} from '../data/portfolioData';

export default function About({ onOpenResume }) {
    return (
        <section id="about" className="py-20 sm:py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="max-w-3xl space-y-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>Graduate Profile, Work Experience &amp; CV</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Computer Technology Graduate With{' '}
                            <span className="text-gradient-electric">Real Industry &amp; System Experience</span>
                        </h2>
                        <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                            Combining formal education at Kumasi Technical University with hospital records experience, digital marketing leadership, and full-stack engineering.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onOpenResume}
                        className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold bg-slate-900 dark:bg-sky-500 text-white hover:bg-slate-800 dark:hover:bg-sky-400 shadow-glow-sky transition-colors shrink-0"
                    >
                        <FileText className="w-4 h-4" />
                        <span>Open Printable CV</span>
                    </button>
                </div>

                {/* Row 1: Summary + 4 Pillars */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7 space-y-6">
                        <div className="rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-card-light dark:shadow-card-dark space-y-5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                                    <BookOpen className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                        Professional Summary
                                    </h3>
                                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                                        {personalInfo.educationLabel}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                                {personalInfo.bioFull}
                            </div>
                        </div>

                        {/* Quote Box */}
                        <div className="rounded-3xl bg-gradient-to-br from-sky-500/10 via-emerald-500/10 to-transparent border border-sky-500/20 p-6 sm:p-7">
                            <div className="text-xs font-mono uppercase tracking-wider font-bold text-sky-700 dark:text-sky-300 mb-2">
                                Personal Motto
                            </div>
                            <p className="text-base sm:text-lg font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                                &ldquo;{personalInfo.mission}&rdquo;
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-5 grid gap-4">
                        {engineeringPillars.map((pillar, idx) => (
                            <div
                                key={pillar.title}
                                className="rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:border-sky-500/50 transition-colors space-y-1.5"
                            >
                                <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
                                    0{idx + 1}
                                </span>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Row 2: Work Experience + Education */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Work Experience */}
                    <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-card-light dark:shadow-card-dark space-y-6">
                        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                    Work Experience
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Healthcare Systems, Marketing &amp; Registry Operations
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {workExperience.map((job) => (
                                <div
                                    key={job.role}
                                    className="relative pl-5 border-l-2 border-sky-500/40 space-y-2"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h4 className="text-base font-bold text-slate-900 dark:text-white">
                                            {job.role}
                                        </h4>
                                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-sky-500/10 text-sky-700 dark:text-sky-300">
                                            {job.period}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                        <span>{job.organization}</span>
                                        <span>•</span>
                                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-normal">
                                            <MapPin className="w-3 h-3" />
                                            {job.location}
                                        </span>
                                    </div>
                                    <ul className="space-y-1.5 pt-1">
                                        {job.bullets.map((b) => (
                                            <li
                                                key={b}
                                                className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                                            >
                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-1" />
                                                <span>{b}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education, Certifications, Languages */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-card-light dark:shadow-card-dark space-y-4">
                            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                                <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    Education
                                </h3>
                            </div>
                            <div className="space-y-4">
                                {educationHistory.map((edu) => (
                                    <div
                                        key={edu.degree}
                                        className="p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/70 dark:border-slate-800 space-y-1"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                                {edu.period} • {edu.status}
                                            </span>
                                        </div>
                                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                                            {edu.degree}
                                        </div>
                                        <div className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                                            {edu.institution}
                                        </div>
                                        <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                                            {edu.highlights}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-card-light dark:shadow-card-dark space-y-5">
                            <div className="space-y-2.5">
                                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                                    <Award className="w-4 h-4 text-amber-500" />
                                    <span>Certifications &amp; Activities</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {certificationsList.map((cert) => (
                                        <span
                                            key={cert}
                                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300"
                                        >
                                            {cert}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                                        <Globe className="w-3.5 h-3.5 text-sky-500" />
                                        <span>Languages</span>
                                    </div>
                                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                                        {languagesList.map((lang) => (
                                            <li key={lang.name} className="flex items-center justify-between">
                                                <span>{lang.name}</span>
                                                <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                                                    {lang.level}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                                        <Heart className="w-3.5 h-3.5 text-rose-500" />
                                        <span>Interests</span>
                                    </div>
                                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                                        {interestsList.map((item) => (
                                            <li key={item}>• {item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
