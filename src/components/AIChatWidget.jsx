import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bot, Send, Sparkles, X } from 'lucide-react';
import { aiAssistantKnowledge } from '../data/portfolioData';

const quickPrompts = [
    { label: 'Live websites', query: 'What live websites have you deployed?' },
    { label: 'CV & Graduate info', query: 'Tell me about her CV, degree, and work experience' },
    { label: 'All 21 projects', query: 'Tell me about all 21 projects built' },
    { label: 'Tech stack', query: 'What is your tech stack?' },
];

export default function AIChatWidget({ onOpenResume }) {
    const [isOpen, setIsOpen] = useState(false);
    const [inputMsg, setInputMsg] = useState('');
    const [messages, setMessages] = useState([
        {
            sender: 'bot',
            text: "Hi! I'm Sherifa's Portfolio Guide. Ask about her 21 projects, live website URLs, Computer Technology degree, work experience, or contact details.",
            timestamp: 'Now',
        },
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen, isTyping]);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen]);

    const answerQuery = (userText) => {
        const trimmed = userText.trim();
        if (!trimmed) return;
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        setMessages((prev) => [...prev, { sender: 'user', text: trimmed, timestamp: time }]);
        setInputMsg('');
        setIsTyping(true);

        setTimeout(() => {
            const lower = trimmed.toLowerCase();
            const match = aiAssistantKnowledge.find((item) =>
                item.keywords.some((kw) => lower.includes(kw))
            );

            const reply = match
                ? {
                      sender: 'bot',
                      text: match.answer,
                      actionLabel: match.actionLabel,
                      actionHref: match.actionHref,
                      actionAction: match.actionAction,
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  }
                : {
                      sender: 'bot',
                      text: "Sulemana Sherifa is a Computer Technology graduate from Kumasi Technical University with 21 built projects across web apps, AI/ML, desktop POS, Power BI dashboards, and UI/UX design. Ask about 'live websites', 'CV & degree', 'skills', or 'contact'!",
                      actionLabel: 'Explore All 21 Projects',
                      actionHref: '#projects',
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  };

            setMessages((prev) => [...prev, reply]);
            setIsTyping(false);
        }, 350);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        answerQuery(inputMsg);
    };

    return (
        <div className="no-print fixed bottom-5 right-5 z-40">
            {!isOpen && (
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-slate-900 dark:bg-sky-500 text-white shadow-glow-sky hover:scale-105 transition-transform text-xs font-bold border border-slate-700/60 dark:border-sky-400/50"
                >
                    <Bot className="w-4 h-4 text-emerald-400 dark:text-white" />
                    <span>Portfolio Guide</span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </button>
            )}

            {isOpen && (
                <div className="w-[340px] sm:w-[390px] h-[490px] rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
                    <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-sky-500 flex items-center justify-center">
                                <Bot className="w-4 h-4" />
                            </div>
                            <div>
                                <div className="text-xs font-bold">Sherifa&apos;s Portfolio Guide</div>
                                <div className="text-[10px] font-mono text-emerald-400">
                                    CV, Projects &amp; Hiring Q&amp;A
                                </div>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close portfolio guide"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-obsidian-950/80 text-xs">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                                        msg.sender === 'user'
                                            ? 'bg-sky-500 text-white rounded-br-none'
                                            : 'bg-white dark:bg-obsidian-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-bl-none shadow-sm'
                                    }`}
                                >
                                    <p>{msg.text}</p>
                                    {msg.actionLabel && (
                                        <div className="mt-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                                            {msg.actionAction === 'open-resume' ? (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setIsOpen(false);
                                                        onOpenResume();
                                                    }}
                                                    className="inline-flex items-center gap-1 font-bold text-sky-600 dark:text-sky-400 hover:underline"
                                                >
                                                    <span>{msg.actionLabel}</span>
                                                    <ArrowRight className="w-3 h-3" />
                                                </button>
                                            ) : (
                                                <a
                                                    href={msg.actionHref}
                                                    onClick={() => setIsOpen(false)}
                                                    className="inline-flex items-center gap-1 font-bold text-sky-600 dark:text-sky-400 hover:underline"
                                                >
                                                    <span>{msg.actionLabel}</span>
                                                    <ArrowRight className="w-3 h-3" />
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                Checking portfolio...
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    <div className="px-3 py-2 bg-white dark:bg-obsidian-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto">
                        {quickPrompts.map((qp) => (
                            <button
                                key={qp.label}
                                type="button"
                                onClick={() => answerQuery(qp.query)}
                                className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-obsidian-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-sky-500 hover:text-white transition-colors whitespace-nowrap"
                            >
                                {qp.label}
                            </button>
                        ))}
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="p-3 bg-white dark:bg-obsidian-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={inputMsg}
                            onChange={(e) => setInputMsg(e.target.value)}
                            placeholder="Ask about projects or CV..."
                            className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-obsidian-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                        />
                        <button
                            type="submit"
                            aria-label="Send question"
                            className="p-2 rounded-xl bg-sky-500 text-white hover:bg-sky-400 transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
