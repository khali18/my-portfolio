import React, { useEffect, useMemo, useState } from 'react';
import {
    CheckCircle2,
    Cpu,
    ExternalLink,
    Github,
    Globe,
    HardDrive,
    Layers,
    LayoutGrid,
    List,
    Search,
    Server,
    Shield,
    Users,
    X,
} from 'lucide-react';
import { systems } from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';

const filterTabs = [
    { id: 'All', label: 'All Projects' },
    { id: 'Live', label: 'Live Online' },
    { id: 'Healthcare & AI', label: 'Healthcare & AI' },
    { id: 'E-Commerce & POS', label: 'E-Commerce & POS' },
    { id: 'Business & ERP', label: 'Business & ERP' },
    { id: 'Clean Energy & IoT', label: 'Clean Energy, AI & IoT' },
    { id: 'UI/UX, BI & Portals', label: 'UI/UX, BI & Portals' },
];

const statusBadgeStyles = {
    live: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    docs: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    repo: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    local: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
};

export default function Projects({ selectedProject, setSelectedProject }) {
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    const [modalTab, setModalTab] = useState('overview');

    useEffect(() => {
        if (!selectedProject) return;
        setModalTab('overview');
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKey = (e) => {
            if (e.key === 'Escape') setSelectedProject(null);
        };
        window.addEventListener('keydown', handleKey);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKey);
        };
    }, [selectedProject, setSelectedProject]);

    const tabCounts = useMemo(() => {
        const counts = { All: systems.length, Live: systems.filter((s) => s.status === 'live').length };
        for (const tab of filterTabs) {
            if (tab.id !== 'All' && tab.id !== 'Live') {
                counts[tab.id] = systems.filter((s) => s.category === tab.id).length;
            }
        }
        return counts;
    }, []);

    const filteredSystems = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return systems.filter((sys) => {
            const matchesTab =
                activeFilter === 'All'
                    ? true
                    : activeFilter === 'Live'
                      ? sys.status === 'live'
                      : sys.category === activeFilter;

            if (!matchesTab) return false;
            if (!q) return true;

            const haystack = [
                sys.title,
                sys.shortTitle,
                sys.category,
                sys.summary,
                sys.clientOrContext,
                ...sys.technologies,
            ]
                .join(' ')
                .toLowerCase();

            return haystack.includes(q);
        });
    }, [activeFilter, searchQuery]);

    return (
        <section
            id="projects"
            className="py-20 sm:py-24 relative z-10 bg-slate-100/70 dark:bg-obsidian-900/40 border-y border-slate-200/70 dark:border-slate-800/70"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="max-w-3xl mb-10 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-xs font-semibold">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Complete Portfolio Directory</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        All <span className="text-gradient-electric">21 Built Projects</span> &amp; Systems
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                        Every software application, live website, desktop POS, AI/ML system, Power BI dashboard, and UI/UX design I&apos;ve built—filter by category or search any technology to inspect architecture and links.
                    </p>
                </div>

                {/* Filter, Search & Layout Controls */}
                <div className="mb-10 space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        {/* Category Tabs */}
                        <div className="flex flex-wrap items-center gap-2">
                            {filterTabs.map((tab) => {
                                const active = activeFilter === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveFilter(tab.id)}
                                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                                            active
                                                ? 'bg-slate-900 dark:bg-sky-500 text-white shadow-sm'
                                                : 'bg-white dark:bg-obsidian-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                                        }`}
                                    >
                                        <span>{tab.label}</span>
                                        <span
                                            className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                                                active
                                                    ? 'bg-white/20 text-white'
                                                    : 'bg-slate-100 dark:bg-obsidian-800 text-slate-500 dark:text-slate-400'
                                            }`}
                                        >
                                            {tabCounts[tab.id]}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Search + View Mode */}
                        <div className="flex items-center gap-2.5">
                            <div className="relative flex-1 sm:w-64">
                                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search React, Python, Paystack, Power BI..."
                                    aria-label="Search projects by name or technology"
                                    className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-sky-500"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        aria-label="Clear search"
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>

                            <div className="flex items-center bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1">
                                <button
                                    type="button"
                                    onClick={() => setViewMode('grid')}
                                    aria-label="Grid view"
                                    className={`p-1.5 rounded-lg transition-colors ${
                                        viewMode === 'grid'
                                            ? 'bg-slate-900 dark:bg-sky-500 text-white'
                                            : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                                >
                                    <LayoutGrid className="w-4 h-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setViewMode('list')}
                                    aria-label="List view"
                                    className={`p-1.5 rounded-lg transition-colors ${
                                        viewMode === 'list'
                                            ? 'bg-slate-900 dark:bg-sky-500 text-white'
                                            : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                                >
                                    <List className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Empty Filter State */}
                {filteredSystems.length === 0 ? (
                    <div className="rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
                        <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
                            No projects matched &ldquo;{searchQuery}&rdquo; in {activeFilter}.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveFilter('All');
                                setSearchQuery('');
                            }}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-500 text-white hover:bg-sky-400"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : viewMode === 'grid' ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {filteredSystems.map((sys) => (
                            <article
                                key={sys.id}
                                className="group rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-card-light dark:shadow-card-dark hover:border-sky-500/60 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                            >
                                <div>
                                    <div onClick={() => setSelectedProject(sys)} className="cursor-pointer relative">
                                        <ProjectPreview system={sys} compact />
                                    </div>

                                    <div className="p-6 space-y-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border ${
                                                    statusBadgeStyles[sys.status] || statusBadgeStyles.local
                                                }`}
                                            >
                                                {sys.status === 'live' && (
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                )}
                                                {sys.statusLabel}
                                            </span>
                                            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                                {sys.category}
                                            </span>
                                        </div>

                                        <div onClick={() => setSelectedProject(sys)} className="cursor-pointer space-y-2">
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug">
                                                {sys.title}
                                            </h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                                                {sys.summary}
                                            </p>
                                        </div>

                                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/70 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                            <span>{sys.metrics[0]}</span>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5">
                                            {sys.technologies.slice(0, 5).map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                            {sys.technologies.length > 5 && (
                                                <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-obsidian-800 text-slate-500 dark:text-slate-400">
                                                    +{sys.technologies.length - 5}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedProject(sys)}
                                        className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-900 dark:bg-sky-500 text-white hover:bg-slate-800 dark:hover:bg-sky-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                                    >
                                        Inspect Case Study
                                    </button>

                                    {sys.liveUrl && (
                                        <a
                                            href={sys.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            title={sys.liveButtonLabel || 'Open Live Website'}
                                            aria-label={`${sys.shortTitle} live website`}
                                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white transition-colors"
                                        >
                                            <Globe className="w-3.5 h-3.5" />
                                            <span>Live</span>
                                        </a>
                                    )}

                                    {sys.githubUrl && (
                                        <a
                                            href={sys.githubUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            title="View GitHub Repository"
                                            aria-label={`${sys.shortTitle} GitHub repository`}
                                            className="p-2.5 rounded-xl bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-obsidian-700 transition-colors"
                                        >
                                            <Github className="w-4 h-4" />
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    /* Compact Engineering List View */
                    <div className="space-y-4">
                        {filteredSystems.map((sys) => (
                            <article
                                key={sys.id}
                                className="rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm hover:border-sky-500/50 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                            >
                                <div className="space-y-2 flex-1">
                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <span
                                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${
                                                statusBadgeStyles[sys.status] || statusBadgeStyles.local
                                            }`}
                                        >
                                            {sys.status === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                                            {sys.statusLabel}
                                        </span>
                                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                                            {sys.category} • {sys.clientOrContext}
                                        </span>
                                    </div>
                                    <h3
                                        onClick={() => setSelectedProject(sys)}
                                        className="text-lg font-bold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer"
                                    >
                                        {sys.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                                        {sys.summary}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        {sys.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedProject(sys)}
                                        className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-sky-500 text-white hover:bg-slate-800 dark:hover:bg-sky-400 transition-colors"
                                    >
                                        Inspect System
                                    </button>
                                    {sys.liveUrl && (
                                        <a
                                            href={sys.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white transition-colors"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" />
                                            <span>{sys.liveButtonLabel || 'Live Site'}</span>
                                        </a>
                                    )}
                                    {sys.githubUrl && (
                                        <a
                                            href={sys.githubUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-obsidian-700 transition-colors"
                                        >
                                            <Github className="w-3.5 h-3.5" />
                                            <span>Code</span>
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>

            {/* Deep-Dive Case Study Modal */}
            {selectedProject && (
                <div
                    className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 bg-obsidian-950/80 backdrop-blur-md overflow-y-auto"
                    onClick={() => setSelectedProject(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedProject.title}
                >
                    <div
                        className="relative w-full max-w-3xl my-6 rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedProject(null)}
                            aria-label="Close system case study"
                            className="absolute top-12 right-4 z-20 p-2 rounded-full bg-slate-950/80 text-white hover:bg-slate-800 border border-slate-700 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>

                        <ProjectPreview system={selectedProject} />

                        <div className="p-6 sm:p-8 space-y-6">
                            <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span
                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border ${
                                            statusBadgeStyles[selectedProject.status] || statusBadgeStyles.local
                                        }`}
                                    >
                                        {selectedProject.statusLabel}
                                    </span>
                                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                                        {selectedProject.category} • {selectedProject.clientOrContext}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                                    {selectedProject.title}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                                {[
                                    { id: 'overview', label: 'Overview & Impact' },
                                    { id: 'architecture', label: 'Architecture & Stack' },
                                    { id: 'features', label: 'Roles & Modules' },
                                ].map((t) => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => setModalTab(t.id)}
                                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                                            modalTab === t.id
                                                ? 'bg-slate-900 dark:bg-sky-500 text-white'
                                                : 'bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                                        }`}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>

                            {modalTab === 'overview' && (
                                <div className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                                            <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                                                Problem Addressed
                                            </div>
                                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                                {selectedProject.problem}
                                            </p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-sky-500/5 dark:bg-sky-500/10 border border-sky-500/20 space-y-1.5">
                                            <div className="text-xs font-mono uppercase tracking-wider font-bold text-sky-700 dark:text-sky-300">
                                                Solution Engineered
                                            </div>
                                            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                                                {selectedProject.solution}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2.5">
                                        <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                                            Verified System Highlights
                                        </div>
                                        <div className="grid gap-2">
                                            {selectedProject.metrics.map((metric) => (
                                                <div
                                                    key={metric}
                                                    className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm font-medium text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5"
                                                >
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                                    <span>{metric}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {modalTab === 'architecture' && (
                                <div className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-3.5">
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400">
                                                <LayoutGrid className="w-3.5 h-3.5" />
                                                <span>Client / UI Layer</span>
                                            </div>
                                            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                                {selectedProject.architecture.client}
                                            </p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                                <Server className="w-3.5 h-3.5" />
                                                <span>API &amp; Server Layer</span>
                                            </div>
                                            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                                {selectedProject.architecture.api}
                                            </p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                                                <Cpu className="w-3.5 h-3.5" />
                                                <span>Business Logic / ML</span>
                                            </div>
                                            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                                {selectedProject.architecture.intelligence}
                                            </p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400">
                                                <Shield className="w-3.5 h-3.5" />
                                                <span>Data Persistence</span>
                                            </div>
                                            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                                {selectedProject.architecture.storage}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                                            Full Technology Stack
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.technologies.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {modalTab === 'features' && (
                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                                            <Users className="w-3.5 h-3.5 text-sky-500" />
                                            <span>User Roles Supported</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.roles.map((role) => (
                                                <span
                                                    key={role}
                                                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300"
                                                >
                                                    {role}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2.5">
                                        <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                                            Implemented Modules &amp; Features
                                        </div>
                                        <ul className="space-y-2.5">
                                            {selectedProject.keyFeatures.map((feat) => (
                                                <li
                                                    key={feat}
                                                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                                                >
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                                                    <span>{feat}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {!selectedProject.liveUrl && !selectedProject.githubUrl && (
                                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 text-xs text-indigo-800 dark:text-indigo-200 flex items-start gap-2.5">
                                    <HardDrive className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                                    <span>
                                        This build is part of my local project archive and ready for a live demo walkthrough or source review on request.
                                    </span>
                                </div>
                            )}

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    {selectedProject.liveUrl && (
                                        <a
                                            href={selectedProject.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 shadow-glow-emerald transition-all"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            <span>{selectedProject.liveButtonLabel || 'Open Live Site'}</span>
                                        </a>
                                    )}
                                    {selectedProject.githubUrl && (
                                        <a
                                            href={selectedProject.githubUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-obsidian-700 transition-colors"
                                        >
                                            <Github className="w-4 h-4" />
                                            <span>Inspect Source on GitHub</span>
                                        </a>
                                    )}
                                </div>

                                <a
                                    href="#contact"
                                    onClick={() => setSelectedProject(null)}
                                    className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                                >
                                    Request walkthrough or demo →
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
