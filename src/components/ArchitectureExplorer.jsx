import React, { useState } from 'react';
import {
    ArrowRight,
    Cpu,
    Database,
    Layers,
    Layout,
    Server,
    ShieldCheck,
    Workflow,
} from 'lucide-react';
import { architectureLayers, systems } from '../data/portfolioData';

const layerIcons = {
    frontend: Layout,
    backend: Server,
    data: Database,
    security: ShieldCheck,
    ml: Cpu,
};

export default function ArchitectureExplorer({ onSelectSystem }) {
    const [activeLayerId, setActiveLayerId] = useState(architectureLayers[0].id);
    const activeLayer =
        architectureLayers.find((layer) => layer.id === activeLayerId) || architectureLayers[0];

    const handleOpenByProjectName = (projectName) => {
        const match = systems.find(
            (s) =>
                s.shortTitle.toLowerCase() === projectName.toLowerCase() ||
                s.title.toLowerCase().includes(projectName.toLowerCase())
        );
        if (match && onSelectSystem) {
            onSelectSystem(match);
        }
    };

    return (
        <section id="architecture" className="py-20 sm:py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-3xl mb-12 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                        <Workflow className="w-3.5 h-3.5" />
                        <span>End-to-End Engineering</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        How I Architect <span className="text-gradient-electric">Full-Stack Systems</span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                        Select any architectural layer below to inspect the patterns, technologies, and concrete implementations across my repositories.
                    </p>
                </div>

                {/* Interactive Layer Explorer */}
                <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left Layer Selector */}
                    <div className="lg:col-span-4 space-y-2.5">
                        {architectureLayers.map((layer) => {
                            const Icon = layerIcons[layer.id] || Layers;
                            const isActive = layer.id === activeLayer.id;
                            return (
                                <button
                                    key={layer.id}
                                    type="button"
                                    onClick={() => setActiveLayerId(layer.id)}
                                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                                        isActive
                                            ? 'bg-slate-900 dark:bg-obsidian-800 border-sky-500 text-white shadow-glow-sky'
                                            : 'bg-white dark:bg-obsidian-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500/50'
                                    }`}
                                >
                                    <div
                                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                            isActive
                                                ? 'bg-sky-500 text-white'
                                                : 'bg-slate-100 dark:bg-obsidian-800 text-sky-600 dark:text-sky-400'
                                        }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-sm font-bold leading-snug">{layer.title}</div>
                                        <div
                                            className={`text-xs mt-0.5 leading-snug ${
                                                isActive ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                                            }`}
                                        >
                                            {layer.tagline}
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Architecture Detail Panel */}
                    <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-card-light dark:shadow-card-dark flex flex-col justify-between space-y-6">
                        <div className="space-y-6">
                            {/* Top Pipeline Diagram */}
                            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-obsidian-950/80 border border-slate-200/80 dark:border-slate-800">
                                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                                    System Request Flow
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                                    {architectureLayers.map((step) => {
                                        const StepIcon = layerIcons[step.id] || Layers;
                                        const highlighted = step.id === activeLayer.id;
                                        return (
                                            <button
                                                key={step.id}
                                                type="button"
                                                onClick={() => setActiveLayerId(step.id)}
                                                className={`px-2.5 py-2 rounded-xl border text-left transition-all ${
                                                    highlighted
                                                        ? 'bg-sky-500/15 border-sky-500 text-sky-700 dark:text-sky-300 font-bold'
                                                        : 'bg-white dark:bg-obsidian-900 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                                                }`}
                                            >
                                                <StepIcon className="w-3.5 h-3.5 mb-1" />
                                                <div className="text-[11px] truncate">{step.title.split(' ')[0]}</div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Layer Summary */}
                            <div className="space-y-2">
                                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                    {activeLayer.title}
                                </h3>
                                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {activeLayer.summary}
                                </p>
                            </div>

                            {/* Stack Badges */}
                            <div className="space-y-2">
                                <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                                    Technologies Applied
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {activeLayer.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Concrete Repo Implementations */}
                            <div className="space-y-3">
                                <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                                    Verified Implementations Across My Projects
                                </div>
                                <div className="grid gap-3">
                                    {activeLayer.examples.map((ex) => (
                                        <button
                                            key={ex.project}
                                            type="button"
                                            onClick={() => handleOpenByProjectName(ex.project)}
                                            className="text-left p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/80 dark:border-slate-800 hover:border-sky-500/50 transition-colors flex items-center justify-between gap-4 group"
                                        >
                                            <div className="space-y-0.5">
                                                <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400">
                                                    {ex.project}
                                                </div>
                                                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                                    {ex.detail}
                                                </div>
                                            </div>
                                            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500 shrink-0 transition-transform group-hover:translate-x-1" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
