'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const FONTS = [
    { name: 'Space Grotesk', family: 'var(--font-space), sans-serif' },
    { name: 'Inter', family: 'var(--font-inter), sans-serif' },
    { name: 'Georgia', family: 'Georgia, serif' },
    { name: 'Courier', family: 'Courier New, monospace' },
    { name: 'Comic Sans', family: 'Comic Sans MS, cursive' },
    { name: 'Impact', family: 'Impact, sans-serif' },
    { name: 'Times', family: 'Times New Roman, serif' },
    { name: 'Arial', family: 'Arial, sans-serif' },
    { name: 'Verdana', family: 'Verdana, sans-serif' },
    { name: 'Trebuchet', family: 'Trebuchet MS, sans-serif' },
];

export default function HeroSection() {
    const [fontIndex, setFontIndex] = useState(0);
    const [mounted, setMounted] = useState(false);
    
    useEffect(() => {
        setMounted(true);
    }, []);
    
    const cycleFont = () => {
        setFontIndex((prev) => (prev + 1) % FONTS.length);
    };
    
    return (
        <section className="relative pt-20 pb-8 px-6 overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Gradient orbs */}
                <div className="absolute top-20 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse-glow" />
                <div className="absolute top-40 -right-32 w-80 h-80 bg-cyan-500/15 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
                <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-violet-500/10 rounded-full blur-[80px]" />
            </div>

            <div className="relative max-w-5xl mx-auto text-center">
                {/* Logo/Brand */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full glass border border-[var(--border-default)]"
                >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </div>
                    <span className="text-sm font-medium text-[var(--text-primary)]">FontScope</span>
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-violet-500/20 text-violet-600 dark:text-violet-300">Beta</span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-4"
                >
                    <span 
                        className="text-[var(--text-primary)] cursor-pointer hover:text-[var(--accent-primary)] transition-colors inline-block"
                        onClick={cycleFont}
                        style={mounted ? { fontFamily: FONTS[fontIndex].family } : undefined}
                    >
                        Search Any
                    </span>
                    <br />
                    <span 
                        className="gradient-text cursor-pointer inline-block"
                        onClick={cycleFont}
                        style={mounted ? { fontFamily: FONTS[fontIndex].family } : undefined}
                    >
                        Font
                    </span>
                </motion.h1>

                {/* Click to switch indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center justify-center gap-2 mb-6"
                >
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
                    <span className="text-sm text-[var(--text-muted)]">
                        {mounted ? FONTS[fontIndex].name : 'Space Grotesk'}
                    </span>
                    <span className="text-sm text-[var(--text-muted)]">·</span>
                    <button 
                        onClick={cycleFont}
                        className="text-sm text-[var(--accent-primary)] hover:underline cursor-pointer"
                    >
                        Click to switch
                    </button>
                </motion.div>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.25 }}
                    className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
                >
                    Enter any website URL and instantly extract all fonts. 
                    Preview typography live and discover free alternatives.
                </motion.p>

                {/* Stats/Features */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.4 }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm"
                >
                    {[
                        { icon: '⚡', label: 'Instant Analysis' },
                        { icon: '🎨', label: 'Live Preview' },
                        { icon: '✨', label: 'Free Alternatives' },
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface-2)] border border-[var(--border-default)]"
                        >
                            <span>{item.icon}</span>
                            <span className="text-[var(--text-secondary)]">{item.label}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
