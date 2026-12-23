import React, { useState } from 'react';
import {
    Check,
    CheckCircle2,
    Copy,
    FileText,
    Github,
    Linkedin,
    Mail,
    MessageSquare,
    Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const inquiryTypes = [
    'Junior / Full-Stack Developer Role',
    'Software / Web Internship',
    'Custom Business System Website',
    'AI / Workflow Automation',
    'General Inquiry',
];

export default function Contact({ onOpenResume }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        inquiryType: inquiryTypes[0],
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [copiedDraft, setCopiedDraft] = useState(false);

    const buildFormattedBody = () => {
        return [
            `Hello Sheripha,`,
            ``,
            `Inquiry Type: ${formData.inquiryType}`,
            `From: ${formData.name} (${formData.email})`,
            formData.company ? `Organization: ${formData.company}` : null,
            ``,
            `Details:`,
            formData.message,
        ]
            .filter((line) => line !== null)
            .join('\n');
    };

    const buildMailtoHref = () => {
        const subject = encodeURIComponent(`[Portfolio] ${formData.inquiryType} — ${formData.name}`);
        const body = encodeURIComponent(buildFormattedBody());
        return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 2000);
        } catch {
            // Clipboard unavailable
        }
    };

    const handleCopyDraft = async () => {
        try {
            await navigator.clipboard.writeText(buildFormattedBody());
            setCopiedDraft(true);
            setTimeout(() => setCopiedDraft(false), 2000);
        } catch {
            // Clipboard unavailable
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="contact" className="py-20 sm:py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-3xl mb-12 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                        <Mail className="w-3.5 h-3.5" />
                        <span>Hiring &amp; Collaboration</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Let&apos;s Connect About a <span className="text-gradient-electric">Role or System Build</span>
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                        Looking for a dedicated junior developer, intern, or builder for a system website? Reach out directly via email, WhatsApp, or the form below.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Direct Channels */}
                    <div className="lg:col-span-5 space-y-5">
                        <div className="rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-card-light dark:shadow-card-dark space-y-5">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                    Direct Channels
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                                    Fastest ways to schedule an interview or discuss a project.
                                </p>
                            </div>

                            {/* Email Card + Copy */}
                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
                                <a
                                    href={`mailto:${personalInfo.email}`}
                                    className="flex items-center gap-3.5 min-w-0 group"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                                            Email
                                        </div>
                                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-600 dark:group-hover:text-sky-400">
                                            {personalInfo.email}
                                        </div>
                                    </div>
                                </a>

                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    aria-label="Copy email address"
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-obsidian-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500 shrink-0 inline-flex items-center gap-1.5"
                                >
                                    {copiedEmail ? (
                                        <>
                                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                                            <span>Copied</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" />
                                            <span>Copy</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* WhatsApp */}
                            <a
                                href={personalInfo.whatsapp}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/60 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                    <MessageSquare className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                                        WhatsApp / Phone
                                    </div>
                                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                                        {personalInfo.phone}
                                    </div>
                                </div>
                            </a>

                            {/* Profiles + CV */}
                            <div className="pt-2 space-y-3 border-t border-slate-100 dark:border-slate-800">
                                <div className="grid grid-cols-2 gap-3">
                                    <a
                                        href={personalInfo.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-200 hover:bg-slate-900 hover:text-white transition-colors text-xs font-bold"
                                    >
                                        <Github className="w-4 h-4" />
                                        <span>GitHub (@khali18)</span>
                                    </a>

                                    <a
                                        href={personalInfo.linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-colors text-xs font-bold"
                                    >
                                        <Linkedin className="w-4 h-4" />
                                        <span>LinkedIn</span>
                                    </a>
                                </div>

                                <button
                                    type="button"
                                    onClick={onOpenResume}
                                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500/60 text-xs font-bold transition-colors"
                                >
                                    <FileText className="w-4 h-4 text-sky-500" />
                                    <span>View / Print Interactive CV</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Message Composer */}
                    <div className="lg:col-span-7">
                        <div className="rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-card-light dark:shadow-card-dark">
                            {submitted ? (
                                <div className="py-8 space-y-5 text-center">
                                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-500 mx-auto flex items-center justify-center">
                                        <CheckCircle2 className="w-7 h-7" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                            Your Message Is Ready to Send
                                        </h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                                            Click below to open your email client pre-filled with your message for{' '}
                                            <strong className="text-slate-900 dark:text-white">{personalInfo.email}</strong>, or copy the formatted text directly.
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-center gap-3">
                                        <a
                                            href={buildMailtoHref()}
                                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-emerald-500 shadow-glow-sky hover:scale-[1.02] transition-transform"
                                        >
                                            <Send className="w-4 h-4" />
                                            <span>Open in Email App</span>
                                        </a>

                                        <button
                                            type="button"
                                            onClick={handleCopyDraft}
                                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-obsidian-700 transition-colors"
                                        >
                                            {copiedDraft ? (
                                                <>
                                                    <Check className="w-4 h-4 text-emerald-500" />
                                                    <span>Message Copied</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="w-4 h-4" />
                                                    <span>Copy Message</span>
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    <div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSubmitted(false);
                                                setFormData({
                                                    name: '',
                                                    email: '',
                                                    company: '',
                                                    inquiryType: inquiryTypes[0],
                                                    message: '',
                                                });
                                            }}
                                            className="text-xs font-semibold text-slate-500 hover:text-sky-500 underline"
                                        >
                                            Write a different message
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label htmlFor="contact-name" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                                Your Name *
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                required
                                                placeholder="Ama Mensah"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-obsidian-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label htmlFor="contact-email" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                                Email Address *
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                required
                                                placeholder="ama@company.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-obsidian-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label htmlFor="contact-company" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                                Company / Team
                                            </label>
                                            <input
                                                id="contact-company"
                                                type="text"
                                                placeholder="Tech Studio / Organization"
                                                value={formData.company}
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-obsidian-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label htmlFor="contact-type" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                                Topic
                                            </label>
                                            <select
                                                id="contact-type"
                                                value={formData.inquiryType}
                                                onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-obsidian-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                                            >
                                                {inquiryTypes.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label htmlFor="contact-message" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                            Message *
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            required
                                            rows={4}
                                            placeholder="Share details about the role, interview availability, or system you'd like to build..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-obsidian-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 shadow-glow-sky transition-all hover:scale-[1.01]"
                                    >
                                        <Send className="w-4 h-4" />
                                        <span>Prepare &amp; Send Message</span>
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
