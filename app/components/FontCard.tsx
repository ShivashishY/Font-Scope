'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FontInfo, FontAlternative, SearchLink } from '../types';

interface FontCardProps {
    font: FontInfo;
    index: number;
    previewText?: string;
}

export default function FontCard({ font, index, previewText }: FontCardProps) {
    const [fontLoaded, setFontLoaded] = useState(false);
    const [showAlternatives, setShowAlternatives] = useState(false);
    const [alternatives, setAlternatives] = useState<FontAlternative[]>([]);
    const [searchLinks, setSearchLinks] = useState<SearchLink[]>([]);
    const [loadingAlternatives, setLoadingAlternatives] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const isDataUrl = font.url.startsWith('data:');
    const displayUrl = isDataUrl
        ? font.url
        : `/api/font?url=${encodeURIComponent(font.url)}&referer=${encodeURIComponent(font.referer || '')}`;

    useEffect(() => {
        const fontId = `font-preview-${index}`;
        const existingStyle = document.getElementById(fontId);
        if (existingStyle) existingStyle.remove();

        const style = document.createElement('style');
        style.id = fontId;
        style.textContent = `
            @font-face {
                font-family: 'PreviewFont${index}';
                src: url('${displayUrl}');
                font-weight: ${font.weight || 'normal'};
                font-style: ${font.style || 'normal'};
            }
        `;
        document.head.appendChild(style);

        setTimeout(() => setFontLoaded(true), isDataUrl ? 100 : 800);

        return () => {
            const el = document.getElementById(fontId);
            if (el) el.remove();
        };
    }, [font, index, displayUrl, isDataUrl]);

    const findAlternatives = async () => {
        if (alternatives.length > 0) {
            setShowAlternatives(!showAlternatives);
            return;
        }

        setLoadingAlternatives(true);
        try {
            const response = await fetch('/api/match', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    family: font.family,
                    weight: font.weight,
                    style: font.style,
                    url: font.url,
                    referer: font.referer || ''
                })
            });

            const data = await response.json();
            if (data.alternatives) {
                setAlternatives(data.alternatives);
                setShowAlternatives(true);
            }
            if (data.searchLinks) {
                setSearchLinks(data.searchLinks);
            }
        } catch (error) {
            console.error('Failed to find alternatives:', error);
        } finally {
            setLoadingAlternatives(false);
        }
    };

    const formatBadgeStyle = (format: string): string => {
        const styles: Record<string, string> = {
            'WOFF2': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
            'WOFF': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
            'TRUETYPE': 'bg-violet-500/20 text-violet-400 border-violet-500/30',
            'TTF': 'bg-violet-500/20 text-violet-400 border-violet-500/30',
            'OPENTYPE': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
            'OTF': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
            'EOT': 'bg-red-500/20 text-red-400 border-red-500/30',
        };
        return styles[format.toUpperCase()] || 'bg-[var(--surface-2)] text-[var(--text-secondary)] border-[var(--border-default)]';
    };

    const cardClass = `group relative overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--surface-1)] transition-all duration-300 ease-out ${isHovered ? 'border-[var(--accent-primary)]/40 shadow-[0_0_40px_-10px_var(--glow-primary)]' : ''}`;
    
    const gradientBgClass = `absolute inset-0 opacity-0 transition-opacity duration-500 bg-gradient-to-br from-violet-500/5 via-transparent to-cyan-500/5 ${isHovered ? 'opacity-100' : ''}`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                duration: 0.5,
                ease: [0.23, 1, 0.32, 1],
                delay: index * 0.08
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={cardClass}
        >
            {/* Animated gradient background on hover */}
            <div className={gradientBgClass} />

            <div className="relative p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-[var(--text-primary)] truncate" title={font.family}>
                            {font.family}
                        </h3>
                        <p className="text-sm text-[var(--text-muted)] truncate mt-1" title={font.name}>
                            {font.name}
                        </p>
                    </div>
                    <span className={`ml-3 px-2.5 py-1 text-xs font-medium rounded-lg border ${formatBadgeStyle(font.format)}`}>
                        {font.format}
                    </span>
                </div>

                {/* Font Preview */}
                <div className="mb-5 p-6 rounded-xl bg-gradient-to-br from-[var(--surface-2)] to-[var(--surface-3)] border border-[var(--border-default)] min-h-[120px] flex items-center justify-center">
                    {fontLoaded ? (
                        <p
                            className="text-2xl text-[var(--text-primary)] text-center leading-relaxed"
                            style={{
                                fontFamily: `'PreviewFont${index}', sans-serif`,
                                fontStyle: font.style || 'normal',
                                fontWeight: font.weight || 'normal'
                            }}
                        >
                            {previewText || 'The quick brown fox jumps over the lazy dog'}
                        </p>
                    ) : (
                        <div className="flex flex-col items-center gap-3">
                            <div className="relative w-8 h-8">
                                <div className="absolute inset-0 rounded-full border-2 border-violet-500/30" />
                                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-500 animate-spin" />
                            </div>
                            <span className="text-sm text-[var(--text-muted)]">Loading font...</span>
                        </div>
                    )}
                </div>

                {/* Meta Info */}
                <div className="flex items-center gap-4 mb-5">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--surface-2)] border border-[var(--border-default)]">
                        <svg className="w-4 h-4 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                        </svg>
                        <span className="text-sm font-medium text-[var(--text-secondary)] tabular-nums">{font.weight || '400'}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--surface-2)] border border-[var(--border-default)]">
                        <svg className="w-4 h-4 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                        <span className="text-sm font-medium text-[var(--text-secondary)] capitalize">{font.style || 'Normal'}</span>
                    </div>
                </div>

                {/* Find Alternatives Button */}
                <motion.button
                    onClick={findAlternatives}
                    disabled={loadingAlternatives}
                    whileHover={{ scale: loadingAlternatives ? 1 : 1.01 }}
                    whileTap={{ scale: loadingAlternatives ? 1 : 0.99 }}
                    className={`w-full py-3.5 px-4 text-sm font-medium rounded-xl transition-all duration-200 ease-out border ${loadingAlternatives ? 'bg-[var(--surface-3)] text-[var(--text-muted)] border-white/5 cursor-not-allowed' : 'bg-gradient-to-r from-violet-500/10 to-cyan-500/10 text-violet-300 border-violet-500/30 hover:border-violet-500/50 hover:shadow-[0_0_20px_-5px_rgba(139,92,246,0.3)]'}`}
                >
                    {loadingAlternatives ? (
                        <span className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 rounded-full border-2 border-transparent border-t-violet-400 animate-spin" />
                            Finding alternatives...
                        </span>
                    ) : (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            {alternatives.length > 0 ? (showAlternatives ? 'Hide' : 'Show') + ' Free Alternatives' : 'Find Free Alternatives'}
                        </span>
                    )}
                </motion.button>

                {/* Alternatives Display */}
                <AnimatePresence>
                    {showAlternatives && alternatives.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                            className="mt-4 pt-4 border-t border-white/10"
                        >
                            <h4 className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                Free Alternatives
                            </h4>
                            <div className="space-y-2">
                                {alternatives.map((alt, i) => (
                                    <motion.a
                                        key={i}
                                        href={alt.downloadUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="block p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border-default)] hover:bg-[var(--surface-3)] hover:border-[var(--accent-primary)]/30 transition-all duration-200 group/alt"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1 min-w-0 mr-3">
                                                <div className="flex items-center gap-2">
                                                    <p className="font-medium text-[var(--text-primary)] text-sm group-hover/alt:text-[var(--accent-primary)] transition-colors">
                                                        {alt.family}
                                                    </p>
                                                    {alt.similarity != null && alt.similarity > 0 && (
                                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-md border ${
                                                            alt.similarity >= 80 ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                                                            alt.similarity >= 60 ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
                                                            'bg-[var(--surface-3)] text-[var(--text-muted)] border-[var(--border-default)]'
                                                        }`}>
                                                            {alt.similarity}% match
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-[var(--text-muted)] mt-1">
                                                    {alt.reason || alt.category}
                                                </p>
                                            </div>
                                            <svg className="w-4 h-4 text-[var(--text-muted)] group-hover/alt:text-[var(--accent-primary)] transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                            <p className="text-xs text-[var(--text-muted)] mt-4 flex items-center gap-2">
                                <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                All alternatives are free for commercial use
                            </p>

                            {/* Search on other sites */}
                            {searchLinks.length > 0 && (
                                <div className="mt-5 pt-4 border-t border-[var(--border-default)]">
                                    <h4 className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                                        Search &quot;{font.family}&quot; on
                                    </h4>
                                    <div className="space-y-2">
                                        {searchLinks.map((link, i) => (
                                            <motion.a
                                                key={i}
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.05 }}
                                                className="block p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border-default)] hover:bg-[var(--surface-3)] hover:border-blue-500/30 transition-all duration-200 group/link"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1 min-w-0 mr-3">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-base">{link.icon}</span>
                                                            <p className="font-medium text-[var(--text-primary)] text-sm group-hover/link:text-blue-400 transition-colors">
                                                                {link.name}
                                                            </p>
                                                        </div>
                                                        <p className="text-xs text-[var(--text-muted)] mt-1 ml-6">
                                                            {link.description}
                                                        </p>
                                                    </div>
                                                    <svg className="w-4 h-4 text-[var(--text-muted)] group-hover/link:text-blue-400 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                    </svg>
                                                </div>
                                            </motion.a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
