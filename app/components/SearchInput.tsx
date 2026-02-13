'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchInputProps {
    onSearch: (url: string) => void;
    loading: boolean;
}

export default function SearchInput({ onSearch, loading }: SearchInputProps) {
    const [url, setUrl] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Generate particles on focus
    useEffect(() => {
        if (isFocused) {
            const interval = setInterval(() => {
                setParticles(prev => {
                    const newParticle = {
                        id: Date.now(),
                        x: Math.random() * 100,
                        y: Math.random() * 100
                    };
                    return [...prev.slice(-10), newParticle];
                });
            }, 300);
            return () => clearInterval(interval);
        } else {
            setParticles([]);
        }
    }, [isFocused]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!url.trim() || loading) return;

        let targetUrl = url.trim();
        if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
            targetUrl = 'https://' + targetUrl;
        }
        onSearch(targetUrl);
    };

    const quickSuggestions = [
        { name: 'stripe.com', icon: '💳' },
        { name: 'linear.app', icon: '📐' },
        { name: 'vercel.com', icon: '▲' },
        { name: 'notion.so', icon: '📝' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.5 }}
            className="w-full max-w-2xl mx-auto px-6"
        >
            <form onSubmit={handleSubmit}>
                <div 
                    ref={containerRef}
                    className={`relative flex items-center glass rounded-2xl transition-all duration-500 ease-out overflow-visible ${isFocused ? 'ring-2 ring-[var(--accent-primary)] shadow-[0_0_60px_-10px_var(--glow-primary)]' : 'ring-1 ring-[var(--border-default)]'}`}
                >
                    {/* Futuristic scan line */}
                    <AnimatePresence>
                        {isFocused && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl"
                            >
                                <div className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-[var(--accent-primary)]/20 to-transparent animate-scan" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Animated corner decorations - positioned outside the container */}
                    <div className={`absolute -top-1 -left-1 w-5 h-5 border-l-2 border-t-2 rounded-tl-xl transition-all duration-300 ${isFocused ? 'border-[var(--accent-primary)]' : 'border-transparent'}`} />
                    <div className={`absolute -top-1 -right-1 w-5 h-5 border-r-2 border-t-2 rounded-tr-xl transition-all duration-300 ${isFocused ? 'border-[var(--accent-secondary)]' : 'border-transparent'}`} />
                    <div className={`absolute -bottom-1 -left-1 w-5 h-5 border-l-2 border-b-2 rounded-bl-xl transition-all duration-300 ${isFocused ? 'border-[var(--accent-secondary)]' : 'border-transparent'}`} />
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 border-r-2 border-b-2 rounded-br-xl transition-all duration-300 ${isFocused ? 'border-[var(--accent-primary)]' : 'border-transparent'}`} />

                    {/* Floating particles */}
                    <AnimatePresence>
                        {particles.map((particle) => (
                            <motion.div
                                key={particle.id}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 0.6, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                transition={{ duration: 1 }}
                                className="absolute w-1 h-1 rounded-full bg-[var(--accent-primary)]"
                                style={{ left: `${particle.x}%`, top: `${particle.y}%` }}
                            />
                        ))}
                    </AnimatePresence>

                    {/* Animated gradient background on focus */}
                    <motion.div
                        initial={false}
                        animate={{ opacity: isFocused ? 1 : 0 }}
                        className="absolute inset-0 bg-gradient-to-r from-[var(--accent-primary)]/5 via-transparent to-[var(--accent-secondary)]/5 pointer-events-none"
                    />

                    {/* Globe Icon with pulse effect */}
                    <div className="pl-5 pr-2 relative z-10">
                        <motion.div
                            animate={isFocused ? { scale: [1, 1.1, 1] } : {}}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <svg
                                className={`w-5 h-5 transition-colors duration-300 ${isFocused ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                            </svg>
                        </motion.div>
                        {/* Icon glow */}
                        {isFocused && (
                            <div className="absolute inset-0 w-5 h-5 bg-[var(--accent-primary)] blur-lg opacity-30" />
                        )}
                    </div>

                    {/* Input */}
                    <input
                        ref={inputRef}
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder="Enter any website URL..."
                        className="flex-1 relative z-10 py-4 px-2 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] bg-transparent outline-none min-w-0"
                        style={{ fontSize: '16px' }}
                    />

                    {/* Typing cursor indicator */}
                    {isFocused && !url && (
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute left-[72px] w-0.5 h-5 bg-[var(--accent-primary)] animate-blink"
                        />
                    )}

                    {/* Submit Button */}
                    <div className="pr-2 relative z-10">
                        <motion.button
                            type="submit"
                            disabled={loading || !url.trim()}
                            whileHover={{ scale: loading || !url.trim() ? 1 : 1.02 }}
                            whileTap={{ scale: loading || !url.trim() ? 1 : 0.98 }}
                            className={`relative px-5 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 ease-out outline-none overflow-hidden ${loading || !url.trim() ? 'bg-[var(--surface-3)] text-[var(--text-muted)] cursor-not-allowed' : 'bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white hover:shadow-[0_0_30px_-5px_var(--glow-primary)]'}`}
                        >
                            {/* Button shine effect */}
                            {!loading && url.trim() && (
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                    animate={{ x: ['-100%', '200%'] }}
                                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                />
                            )}
                            
                            {loading ? (
                                <span className="flex items-center gap-2 relative z-10">
                                    <motion.svg 
                                        className="w-4 h-4"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        viewBox="0 0 24 24"
                                    >
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </motion.svg>
                                    <span>Scanning</span>
                                </span>
                            ) : (
                                <span className="flex items-center gap-2 relative z-10">
                                    <span>Extract</span>
                                    <motion.svg 
                                        className="w-4 h-4" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        viewBox="0 0 24 24"
                                        animate={url.trim() ? { x: [0, 3, 0] } : {}}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </motion.svg>
                                </span>
                            )}
                        </motion.button>
                    </div>
                </div>

                {/* Status indicator */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-3 flex items-center justify-center gap-2"
                >
                    <span className={`w-2 h-2 rounded-full ${isFocused ? 'bg-[var(--accent-primary)] animate-pulse' : 'bg-[var(--text-muted)]'}`} />
                    <span className="text-xs text-[var(--text-muted)]">
                        {loading ? 'Analyzing fonts...' : isFocused ? 'Ready to scan' : 'System online'}
                    </span>
                </motion.div>

                {/* Quick suggestions */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <span className="text-xs text-[var(--text-muted)] mr-1">Quick access:</span>
                    {quickSuggestions.map((site, i) => (
                        <motion.button
                            key={site.name}
                            type="button"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + i * 0.1 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => { setUrl(site.name); inputRef.current?.focus(); }}
                            className="group flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] rounded-full bg-[var(--surface-2)] border border-[var(--border-default)] hover:bg-[var(--surface-3)] hover:border-[var(--accent-primary)]/30 hover:text-[var(--text-primary)] transition-all duration-200"
                        >
                            <span className="group-hover:scale-110 transition-transform">{site.icon}</span>
                            <span>{site.name}</span>
                        </motion.button>
                    ))}
                </div>
            </form>
        </motion.div>
    );
}
