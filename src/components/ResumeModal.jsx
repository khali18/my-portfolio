import React, { useEffect, useState } from 'react';
import {
    X,
    Printer,
    Mail,
    Phone,
    Github,
    Linkedin,
    MapPin,
    Check,
    Copy,
    ExternalLink,
    Globe,
} from 'lucide-react';
import {
    certificationsList,
    educationHistory,
    interestsList,
    languagesList,
    personalInfo,
    skillGroups,
    systems,
    workExperience,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKey);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard unavailable
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const cvFeaturedSystems = systems.filter((s) =>
        [
            'antenatal-pnc-system',
            'medai-gh',
            'school-ict-resource-system',
            'power-bi-analytics-dashboard',
            'faculty-science-portal',
            'youbuy-sentiment-ecommerce',
        ].includes(s.id)
    );

    return (
        <div
            className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 bg-obsidian-950/80 backdrop-blur-md overflow-y-auto"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Sulemana Sherifa Curriculum Vitae"
        >
            <div
                className="relative w-full max-w-4xl my-4 rounded-3xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Action Bar */}
                <div className="no-print sticky top-0 z-10 px-6 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span>Curriculum Vitae • {personalInfo.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 transition-colors"
                        >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                        </button>
                        <button
                            type="button"
                            onClick={handlePrint}
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-sky-500 hover:bg-sky-400 text-white transition-colors"
                        >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Print / Save PDF</span>
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close CV modal"
                            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Printable CV Sheet */}
                <div id="resume-print-root" className="p-6 sm:p-10 space-y-6 bg-white text-slate-900">
                    {/* CV Header */}
                    <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <img
                                src={personalInfo.avatarUrl}
                                alt={personalInfo.name}
                                className="w-16 h-20 rounded-xl object-cover object-top border border-slate-300 shrink-0"
                            />
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 uppercase">
                                    {personalInfo.name}
                                </h2>
                                <p className="text-xs sm:text-sm font-bold text-sky-700 mt-0.5 uppercase tracking-wide">
                                    {personalInfo.role}
                                </p>
                                <p className="text-xs text-slate-600 mt-1">{personalInfo.tagline}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-1 text-xs text-slate-700">
                            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 hover:text-sky-700">
                                <Mail className="w-3.5 h-3.5 text-sky-600" />
                                <span>{personalInfo.email}</span>
                            </a>
                            <div className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                                <span>{personalInfo.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="w-3.5 h-3.5 text-slate-600" />
                                <span>Kumasi, Ghana</span>
                            </div>
                            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-700">
                                <Github className="w-3.5 h-3.5 text-slate-800" />
                                <span>github.com/khali18</span>
                            </a>
                            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-700">
                                <Linkedin className="w-3.5 h-3.5 text-sky-700" />
                                <span>linkedin.com/in/sherifasulemana-8101a120b</span>
                            </a>
                            <a href={personalInfo.livePortfolioUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sky-700">
                                <Globe className="w-3.5 h-3.5 text-emerald-600" />
                                <span>mywebsite-portfoli.netlify.app</span>
                            </a>
                        </div>
                    </div>

                    {/* Professional Summary */}
                    <section className="space-y-1.5">
                        <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                            Professional Summary
                        </h3>
                        <p className="text-sm text-slate-700 leading-relaxed">{personalInfo.bioShort}</p>
                    </section>

                    {/* Work Experience */}
                    <section className="space-y-3">
                        <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                            Work Experience
                        </h3>
                        <div className="space-y-3">
                            {workExperience.map((job) => (
                                <div key={job.role} className="p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-900">{job.role}</h4>
                                            <div className="text-xs font-semibold text-sky-700">
                                                {job.organization} | {job.location}
                                            </div>
                                        </div>
                                        <span className="text-xs font-mono font-semibold text-slate-600">
                                            {job.period}
                                        </span>
                                    </div>
                                    <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-700">
                                        {job.bullets.map((b) => (
                                            <li key={b}>• {b}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Education */}
                    <section className="space-y-2">
                        <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                            Education
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {educationHistory.map((edu) => (
                                <div key={edu.degree} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                                    <div className="text-sm font-bold text-slate-900">{edu.degree}</div>
                                    <div className="text-xs font-semibold text-sky-700">{edu.institution}</div>
                                    <div className="text-xs font-mono text-slate-600">
                                        {edu.period} • {edu.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Key Projects */}
                    <section className="space-y-2.5">
                        <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                            Key Projects (21 Total Across Portfolio &amp; GitHub)
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {cvFeaturedSystems.map((sys) => (
                                <div key={sys.id} className="p-3.5 rounded-xl border border-slate-200 space-y-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <h4 className="text-xs font-bold text-slate-900">{sys.shortTitle}</h4>
                                        <div className="flex items-center gap-2 text-[11px] font-mono">
                                            {sys.liveUrl && (
                                                <a
                                                    href={sys.liveUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-0.5 text-emerald-700 hover:underline"
                                                >
                                                    <span>Live</span>
                                                    <ExternalLink className="w-3 h-3" />
                                                </a>
                                            )}
                                            {sys.githubUrl && (
                                                <a
                                                    href={sys.githubUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-0.5 text-sky-700 hover:underline"
                                                >
                                                    <span>Repo</span>
                                                    <ExternalLink className="w-3 h-3" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-700 line-clamp-2">{sys.summary}</p>
                                    <div className="text-[10px] font-mono text-slate-500">
                                        {sys.technologies.slice(0, 5).join(' • ')}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Technical Skills */}
                    <section className="space-y-2.5">
                        <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                            Technical Skills
                        </h3>
                        <div className="grid sm:grid-cols-3 gap-3">
                            {skillGroups.map((group) => (
                                <div key={group.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                                    <div className="text-xs font-bold text-slate-900">{group.title}</div>
                                    <ul className="space-y-0.5 text-[11px] text-slate-700">
                                        {group.items.map((item) => (
                                            <li key={item.name}>• {item.name}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Certifications, Interests & Languages */}
                    <section className="grid sm:grid-cols-3 gap-4 border-t border-slate-200 pt-4 text-xs">
                        <div>
                            <h4 className="font-mono uppercase font-bold text-slate-500 mb-1">Certifications</h4>
                            <p className="text-slate-700">{certificationsList.join(' • ')}</p>
                        </div>
                        <div>
                            <h4 className="font-mono uppercase font-bold text-slate-500 mb-1">Interests &amp; Hobbies</h4>
                            <p className="text-slate-700">{interestsList.join(' • ')}</p>
                        </div>
                        <div>
                            <h4 className="font-mono uppercase font-bold text-slate-500 mb-1">Languages</h4>
                            <p className="text-slate-700">
                                {languagesList.map((l) => `${l.name} (${l.level})`).join(' • ')}
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
