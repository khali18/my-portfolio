import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ArchitectureExplorer from './components/ArchitectureExplorer';
import Skills from './components/Skills';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import AIChatWidget from './components/AIChatWidget';

export default function App() {
    const [isDark, setIsDark] = useState(true);
    const [isResumeOpen, setIsResumeOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="min-h-screen relative font-sans text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-obsidian-950 transition-colors duration-300">
            {/* Subtle Architectural Grid Layer */}
            <div className="pointer-events-none fixed inset-0 z-0 bg-architectural-grid opacity-80" />

            <Header
                isDark={isDark}
                setIsDark={setIsDark}
                onOpenResume={() => setIsResumeOpen(true)}
            />

            <main className="relative z-10">
                <Hero
                    onOpenResume={() => setIsResumeOpen(true)}
                    onSelectSystem={(sys) => setSelectedProject(sys)}
                />
                <Projects
                    selectedProject={selectedProject}
                    setSelectedProject={setSelectedProject}
                />
                <ArchitectureExplorer
                    onSelectSystem={(sys) => setSelectedProject(sys)}
                />
                <Skills />
                <About onOpenResume={() => setIsResumeOpen(true)} />
                <Blog />
                <Contact onOpenResume={() => setIsResumeOpen(true)} />
            </main>

            <Footer />

            <ResumeModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
            />

            <AIChatWidget onOpenResume={() => setIsResumeOpen(true)} />
        </div>
    );
}
