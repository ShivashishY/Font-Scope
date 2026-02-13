'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HeroSection from './components/HeroSection';
import SearchInput from './components/SearchInput';
import FontGrid from './components/FontGrid';
import ThemeToggle from './components/ThemeToggle';
import { FontInfo } from './types';

export default function Home() {
  const [fonts, setFonts] = useState<FontInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  const [previewText, setPreviewText] = useState('');

  const handleSearch = async (targetUrl: string) => {
    setLoading(true);
    setError('');
    setFonts([]);
    setSearched(true);

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: targetUrl })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to extract fonts');
      }

      const sortedFonts = [...data.fonts].sort((a: FontInfo, b: FontInfo) => {
        const aIsItalic = a.style?.toLowerCase().includes('italic') ? 1 : 0;
        const bIsItalic = b.style?.toLowerCase().includes('italic') ? 1 : 0;
        if (aIsItalic !== bIsItalic) return aIsItalic - bIsItalic;

        const aWeight = parseInt(a.weight || '400');
        const bWeight = parseInt(b.weight || '400');
        const aDiff = Math.abs(aWeight - 400);
        const bDiff = Math.abs(bWeight - 400);
        return aDiff - bDiff;
      });

      sortedFonts.sort((a: FontInfo, b: FontInfo) => a.family.localeCompare(b.family));
      setFonts(sortedFonts);

      if (sortedFonts.length === 0) {
        setError('No fonts found on this website');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--background)] relative overflow-hidden transition-colors duration-300">
      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid opacity-50" />
        
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[var(--accent-primary)]/10 rounded-full blur-[150px] animate-pulse-glow" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[var(--accent-secondary)]/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <HeroSection />

        {/* Search Input */}
        <div className="mt-8">
          <SearchInput onSearch={handleSearch} loading={loading} />
        </div>

        {/* Results Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          {/* Error Message */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="mb-8 p-4 rounded-xl glass border border-red-500/30 text-red-400 text-center text-sm"
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading State */}
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20"
              >
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-violet-500/20" />
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-violet-500 animate-spin" />
                </div>
                <p className="text-[var(--text-secondary)] text-lg">Scanning website for fonts...</p>
                <p className="text-[var(--text-muted)] text-sm mt-2">This may take a few seconds</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results Header */}
          <AnimatePresence mode="wait">
            {fonts.length > 0 && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="mb-8"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <h2 className="text-lg font-medium text-white">
                    Found <span className="gradient-text font-semibold">{fonts.length}</span> {fonts.length === 1 ? 'font' : 'fonts'}
                  </h2>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Custom Preview Text */}
          {fonts.length > 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="mb-8"
            >
              <div className="relative max-w-xl">
                <input
                  type="text"
                  value={previewText}
                  onChange={(e) => setPreviewText(e.target.value)}
                  placeholder="Type custom preview text..."
                  className="w-full px-4 py-3.5 rounded-xl glass border border-white/10 text-sm text-white placeholder:text-[var(--text-muted)] focus:border-violet-500/50 focus:shadow-[0_0_20px_-10px_rgba(139,92,246,0.3)] transition-all duration-200 outline-none"
                />
                {previewText && (
                  <button
                    onClick={() => setPreviewText('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-white/10 text-[var(--text-muted)] hover:text-white transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* Font Grid */}
          <AnimatePresence mode="wait">
            {fonts.length > 0 && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <FontGrid fonts={fonts} previewText={previewText} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty State */}
          <AnimatePresence mode="wait">
            {searched && !loading && fonts.length === 0 && !error && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl glass border border-white/10 flex items-center justify-center">
                  <svg className="w-10 h-10 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-[var(--text-secondary)] text-lg">No fonts found on this website</p>
                <p className="text-[var(--text-muted)] text-sm mt-2">Try a different URL or check if the site uses web fonts</p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Footer */}
        <footer className="relative py-16 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-6">
            {/* Footer top */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-12">
              {/* Brand */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <span className="text-xl font-semibold text-white" style={{ fontFamily: 'var(--font-space)' }}>FontScope</span>
                </div>
                <p className="text-[var(--text-secondary)] text-sm max-w-sm">
                  A powerful tool for designers and developers to discover, analyze, and find alternatives for web typography.
                </p>
              </div>

              {/* Supported formats */}
              <div>
                <h4 className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider mb-4">Supported Formats</h4>
                <div className="flex flex-wrap gap-2">
                  {['WOFF2', 'WOFF', 'TTF', 'OTF'].map((format) => (
                    <span key={format} className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white/5 border border-white/10 text-[var(--text-secondary)]">
                      {format}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="p-6 rounded-2xl glass border border-white/5 mb-10">
              <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Important Notice
              </h4>
              <div className="space-y-3 text-sm text-[var(--text-secondary)]">
                <p>FontScope is a developer utility for inspecting and identifying web typography for testing and research purposes.</p>
                <p><span className="text-violet-400 font-medium">Respect Licenses:</span> Identifying a font does not grant usage rights. Ensure you have proper licenses for any fonts you use.</p>
                <p><span className="text-cyan-400 font-medium">No Circumvention:</span> This tool only detects fonts already sent to your browser. It does not bypass DRM or access protected files.</p>
              </div>
            </div>

            {/* Footer bottom */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
              <p className="text-sm text-[var(--text-muted)]">
                &copy; {new Date().getFullYear()} FontScope. Built for the design community.
              </p>
              <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                <span>Made with</span>
                <svg className="w-4 h-4 text-red-400 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span>for typography</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
