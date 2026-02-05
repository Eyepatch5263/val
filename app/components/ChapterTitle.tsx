'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface ChapterTitleProps {
    chapter?: string;
    title?: string;
    show: boolean;
}

export default function ChapterTitle({ chapter, title, show }: ChapterTitleProps) {
    if (!show || !chapter || !title) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-center mb-4"
            >
                <span
                    className="text-xs uppercase tracking-widest text-rose-300/60"
                    style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                >
                    {chapter}
                </span>
                <h2
                    className="text-xl text-white/90 font-light mt-1"
                    style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                >
                    {title}
                </h2>
            </motion.div>
        </AnimatePresence>
    );
}
