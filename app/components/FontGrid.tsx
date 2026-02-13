'use client';

import { motion } from 'motion/react';
import { FontInfo } from '../types';
import FontCard from './FontCard';

interface FontGridProps {
    fonts: FontInfo[];
    previewText?: string;
}

export default function FontGrid({ fonts, previewText }: FontGridProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
            {fonts.map((font, index) => (
                <FontCard key={`${font.url}-${index}`} font={font} index={index} previewText={previewText} />
            ))}
        </motion.div>
    );
}
